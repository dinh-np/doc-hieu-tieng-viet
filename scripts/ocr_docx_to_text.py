#!/usr/bin/env python3
"""
Reusable offline extractor for .docx files (supports both plain-text .docx and image-based scanned .docx).

Usage:
  python scripts/ocr_docx_to_text.py "<input.docx>" --out "<output.txt>" [--dump-images "<dir>"] [--force-ocr]

Behavior:
  1. Reads word/document.xml paragraphs & tables in order.
  2. If the .docx contains substantial plain text (>= 80 chars, unless --force-ocr), writes NFC-normalized text directly.
  3. Otherwise extracts embedded images from word/media/* in actual document reading order (via word/_rels/document.xml.rels + w:drawing/a:blip)
     and runs offline Vietnamese OCR using easyocr.Reader(['vi']) — 100% local, zero cloud API calls.
"""

from __future__ import annotations

import argparse
import io
import os
import re
import sys
import unicodedata
import xml.etree.ElementTree as ET
import zipfile
from pathlib import Path

W_NS = "http://schemas.openxmlformats.org/wordprocessingml/2006/main"
A_NS = "http://schemas.openxmlformats.org/drawingml/2006/main"
R_NS = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"


def normalize_nfc(text: str) -> str:
    return unicodedata.normalize("NFC", text)


def natural_sort_key(name: str):
    return [int(part) if part.isdigit() else part.lower() for part in re.split(r"(\d+)", name)]


def extract_plain_text_and_image_order(docx_path: Path) -> tuple[list[str], list[str]]:
    """Return (non_empty_paragraphs, ordered_media_zip_paths)."""
    paragraphs: list[str] = []
    ordered_images: list[str] = []

    with zipfile.ZipFile(docx_path, "r") as zf:
        # Build rId -> target map from word/_rels/document.xml.rels
        rid_to_target: dict[str, str] = {}
        rels_name = "word/_rels/document.xml.rels"
        if rels_name in zf.namelist():
            rels_root = ET.fromstring(zf.read(rels_name))
            for rel in rels_root:
                rid = rel.attrib.get("Id")
                target = rel.attrib.get("Target", "")
                if rid and target:
                    norm_target = target.lstrip("/")
                    if not norm_target.startswith("word/"):
                        norm_target = f"word/{norm_target}"
                    rid_to_target[rid] = norm_target

        doc_xml = ET.fromstring(zf.read("word/document.xml"))
        body = doc_xml.find(f"{{{W_NS}}}body")
        if body is not None:
            for elem in body:
                tag = elem.tag.split("}")[-1]
                if tag == "p":
                    txt = "".join(t.text or "" for t in elem.iter(f"{{{W_NS}}}t")).strip()
                    if txt:
                        paragraphs.append(normalize_nfc(txt))
                    for blip in elem.iter(f"{{{A_NS}}}blip"):
                        rid = blip.attrib.get(f"{{{R_NS}}}embed")
                        if rid and rid in rid_to_target:
                            target = rid_to_target[rid]
                            if target in zf.namelist() and target not in ordered_images:
                                ordered_images.append(target)
                elif tag == "tbl":
                    for row in elem.findall(f".//{{{W_NS}}}tr"):
                        cells = []
                        for cell in row.findall(f"./{{{W_NS}}}tc"):
                            cell_lines = []
                            for p in cell.findall(f"./{{{W_NS}}}p"):
                                t = "".join(x.text or "" for x in p.iter(f"{{{W_NS}}}t")).strip()
                                if t:
                                    cell_lines.append(t)
                            if cell_lines:
                                cells.append(" / ".join(cell_lines))
                        if cells:
                            paragraphs.append(normalize_nfc(" | ".join(cells)))

        # Fallback: include any word/media/* image not referenced via blip
        media_entries = sorted(
            [
                n
                for n in zf.namelist()
                if n.startswith("word/media/")
                and n.lower().endswith((".png", ".jpg", ".jpeg", ".webp", ".bmp", ".tif", ".tiff"))
            ],
            key=natural_sort_key,
        )
        for m in media_entries:
            if m not in ordered_images:
                ordered_images.append(m)

    return paragraphs, ordered_images


def estimate_image_skew_deg(img) -> float:
    """Estimate page tilt angle (-6..+6 deg) by maximizing horizontal dark-pixel row variance."""
    import numpy as np
    from PIL import Image

    gray = img.convert("L")
    # Downscale for speed
    w, h = gray.size
    if w > 800:
        gray = gray.resize((800, int(h * 800 / w)), Image.BILINEAR)

    best_angle = 0.0
    best_score = -1.0
    for step in range(-24, 25):  # -6.0 to +6.0 deg in 0.25 deg increments
        angle = step * 0.25
        rot = gray.rotate(angle, resample=Image.BILINEAR, fillcolor=255)
        arr = np.array(rot)
        # Ink mask (dark pixels)
        ink = (arr < 180).astype(np.float32)
        row_sums = ink.sum(axis=1)
        score = float(np.var(row_sums))
        if score > best_score:
            best_score = score
            best_angle = angle
    return best_angle


def group_ocr_lines_into_paragraphs(results: list, page_width: int, page_height: int = 1000) -> str:
    """
    Sort EasyOCR detections top-to-bottom, merge detections on the same visual line,
    and detect paragraph breaks via vertical gaps or first-line indentation.
    """
    if not results:
        return ""

    items = []
    for bbox, text, conf in results:
        cleaned = normalize_nfc(text.strip())
        if not cleaned:
            continue
        xs = [pt[0] for pt in bbox]
        ys = [pt[1] for pt in bbox]
        x_min, x_max = min(xs), max(xs)
        y_min, y_max = min(ys), max(ys)
        items.append(
            {
                "x_min": x_min,
                "x_max": x_max,
                "y_min": y_min,
                "y_max": y_max,
                "y_mid": (y_min + y_max) / 2.0,
                "height": max(1.0, y_max - y_min),
                "text": cleaned,
                "conf": conf,
            }
        )

    if not items:
        return ""

    # Median line height for dynamic tolerance
    heights = sorted(it["height"] for it in items)
    med_h = heights[len(heights) // 2]

    # Sort roughly by y_mid then x_min
    items.sort(key=lambda it: (it["y_mid"], it["x_min"]))

    # Cluster into visual lines (tightened y tolerance after pixel deskew)
    lines: list[list[dict]] = []
    for it in items:
        placed = False
        for line in reversed(lines[-5:]):
            avg_y = sum(x["y_mid"] for x in line) / len(line)
            if abs(it["y_mid"] - avg_y) <= med_h * 0.50:
                line.append(it)
                placed = True
                break
        if not placed:
            lines.append([it])

    # Sort each line left-to-right and sort lines top-to-bottom
    line_records = []
    for line in lines:
        line.sort(key=lambda x: x["x_min"])
        text_joined = " ".join(x["text"] for x in line)
        line_records.append(
            {
                "x_min": line[0]["x_min"],
                "x_max": line[-1]["x_max"],
                "y_min": min(x["y_min"] for x in line),
                "y_max": max(x["y_max"] for x in line),
                "height": sum(x["height"] for x in line) / len(line),
                "text": text_joined,
            }
        )
    line_records.sort(key=lambda r: r["y_min"])

    # Estimate left margin (15th percentile of x_min)
    x_mins = sorted(r["x_min"] for r in line_records)
    left_margin = x_mins[max(0, int(len(x_mins) * 0.15))]

    paragraphs: list[str] = []
    current_para: list[str] = []
    prev_line = None

    for rec in line_records:
        is_new_para = False
        if prev_line is not None:
            v_gap = rec["y_min"] - prev_line["y_max"]
            indented = (rec["x_min"] - left_margin) > (med_h * 0.95)
            prev_short = (prev_line["x_max"] < page_width * 0.78) and prev_line["text"].endswith(
                (".", "?", "!", '"', "”", "…")
            )
            if v_gap > med_h * 0.85 or indented or prev_short:
                is_new_para = True

        if is_new_para and current_para:
            paragraphs.append(" ".join(current_para))
            current_para = [rec["text"]]
        else:
            current_para.append(rec["text"])
        prev_line = rec

    if current_para:
        paragraphs.append(" ".join(current_para))

    return normalize_nfc("\n\n".join(paragraphs))


def run_offline_ocr(docx_path: Path, image_paths: list[str], dump_dir: Path | None) -> str:
    import easyocr
    import numpy as np
    from PIL import Image

    if dump_dir is not None:
        dump_dir.mkdir(parents=True, exist_ok=True)

    print(f"[OCR] Initializing offline EasyOCR (vi)...", file=sys.stderr)
    reader = easyocr.Reader(["vi"], gpu=False, verbose=False)

    page_texts: list[str] = []
    with zipfile.ZipFile(docx_path, "r") as zf:
        for idx, zip_img in enumerate(image_paths, start=1):
            raw_bytes = zf.read(zip_img)
            img = Image.open(io.BytesIO(raw_bytes)).convert("RGB")
            if dump_dir is not None:
                out_img = dump_dir / f"page_{idx}_{Path(zip_img).name}"
                img.save(out_img)
                print(f"[OCR] Dumped image -> {out_img}", file=sys.stderr)

            skew = estimate_image_skew_deg(img)
            if abs(skew) >= 0.5:
                print(f"[OCR] Auto-deskewing {zip_img} by {skew:+.2f} deg...", file=sys.stderr)
                img = img.rotate(skew, resample=Image.BICUBIC, expand=True, fillcolor=(255, 255, 255))

            print(f"[OCR] Running EasyOCR on {zip_img} ({img.width}x{img.height})...", file=sys.stderr)
            results = reader.readtext(np.array(img), detail=1, paragraph=False)
            page_text = group_ocr_lines_into_paragraphs(results, img.width, img.height)
            page_texts.append(f"<!-- PAGE {idx}: {Path(zip_img).name} -->\n{page_text}")

    return normalize_nfc("\n\n".join(page_texts))


def main() -> int:
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    if hasattr(sys.stderr, "reconfigure"):
        sys.stderr.reconfigure(encoding="utf-8")

    parser = argparse.ArgumentParser(description="Extract Vietnamese text from .docx (plain text or offline EasyOCR).")
    parser.add_argument("docx", type=Path, help="Path to input .docx file")
    parser.add_argument("--out", type=Path, default=None, help="Optional output .txt file path (UTF-8 NFC)")
    parser.add_argument("--dump-images", type=Path, default=None, help="Optional directory to save extracted images")
    parser.add_argument("--force-ocr", action="store_true", help="Force OCR on embedded images even if text exists")
    args = parser.parse_args()

    if not args.docx.exists():
        print(f"ERROR: File not found: {args.docx}", file=sys.stderr)
        return 1

    plain_paras, image_paths = extract_plain_text_and_image_order(args.docx)
    plain_text = normalize_nfc("\n\n".join(plain_paras))

    use_ocr = args.force_ocr or (len(plain_text) < 80 and len(image_paths) > 0)

    if use_ocr:
        if not image_paths:
            print("ERROR: No embedded images found for OCR.", file=sys.stderr)
            return 1
        print(
            f"[INFO] Detected image-based .docx ({len(plain_text)} plain chars, {len(image_paths)} images). Running offline OCR.",
            file=sys.stderr,
        )
        ocr_body = run_offline_ocr(args.docx, image_paths, args.dump_images)
        header = f"{plain_text}\n\n" if plain_text else ""
        final_text = normalize_nfc(f"{header}{ocr_body}").strip() + "\n"
    else:
        print(f"[INFO] Extracted plain text directly from XML ({len(plain_paras)} paragraphs).", file=sys.stderr)
        final_text = plain_text.strip() + "\n"

    if args.out:
        args.out.parent.mkdir(parents=True, exist_ok=True)
        args.out.write_text(final_text, encoding="utf-8")
        print(f"[DONE] Saved UTF-8 NFC text ({len(final_text)} chars) -> {args.out}", file=sys.stderr)
    else:
        print(final_text)

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
