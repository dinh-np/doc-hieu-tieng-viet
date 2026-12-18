# SKILL: 5-STEP READING ENGINE IMPLEMENTATION

When implementing components in `src/components/reading-engine/`, follow these UI and logic rules:

### Step 0: Book Immersion & Prediction (`Step0BookImmersion.tsx`)
* Render dynamic `prediction_prompt` per article (priority: `article.prediction_prompt` ➔ `structured_data.step_0_immersion.prediction_prompt` ➔ `structured_data.prediction_prompt` ➔ `structured_data.step_1_think_aloud.prediction_prompt` ➔ title-based fallback) — never hardcode article-specific prompts.

### Step 1: Think-Aloud
* Decompose passage content into an array of identifiable sentence blocks (`id`).
* **Child Screen:** The active paragraph has a subtle focus border; inactive paragraphs remain slightly dimmed (`opacity-60`) to prevent skimming ahead.
* **Parent Screen:** Each paragraph has a "Show Script" toggle. The parent script renders in soft green, large readable typography for quick glancing while on a Zalo call.

### Step 2: Graphic Organizer (`Step2GraphicOrganizer.tsx`)
* Use a single unified **Click/Tap-to-Place** workflow across Laptop, iPad, and Mobile (no `draggable`/`onDrop`): tap a card in the collapsible **Fixed Bottom Answer Tray** (`fixed bottom-0 z-30`, horizontal `no-scrollbar` scroll on mobile/iPad, 2-column grid on desktop), then tap any slot to place or swap it; each filled slot provides a `×` button to return the card to the tray.
* Provide a crisp Web Audio API chime on correct placement, a gentle horizontal shake on mismatch, generous bottom padding (`pb-40 sm:pb-44`), and `onTrayStateChange` so parent pages lift floating `QR` & `🦉 Hỏi - Đáp` buttons above the tray.

### Step 3: Reciprocal Cards (`Step3ReciprocalCards.tsx`)
* Render the 4 role-reversal tasks (`1. Dự Đoán`, `2. Làm Rõ`, `3. Đặt Câu Hỏi`, `4. Tóm Tắt`) as a **single-column auto-expanding Accordion** (`flex flex-col gap-4 w-full`, `h-auto`) — never use 2×2 fixed-height 3D flip cards.
* Use readable typography (`text-base sm:text-lg` header, `text-base` task & auto-growing `<textarea>`, `text-sm` 3-strategy hint box), keep `✓ Xong` inside the bottom padding (`pt-4 mt-4`), and show a `line-clamp-2` answer preview when completed and collapsed.

### Step 4: QAR Framework
* Render 3 distinct highlighter action buttons:
  * Amber: `Right There` (Literal text search)
  * Emerald: `Think & Search` (Synthesis)
  * Purple: `Author & Me` (Inference)
* Validate selection against `correct_index`. Correct answers trigger a mini confetti blast and notify the parent device via Realtime broadcast.

### Step 5: Screen-to-Paper Bridge (`Step5ReadingLog.tsx` & `PrintableWorksheetA4.tsx`)
* Prominently display **"In Worksheet A4"** pointing to `${basePath}/${articleId}/print` (`/read-pages/[id]/print` or `/read/[id]/print`), backed by `resolvePrintArticle` (Supabase `one_page_articles` + `reading_articles` fallback) rendering an A4 Portrait worksheet with student info fields, handwritten task, 14 dotted lines, and `print:hidden` toolbar (`Quay lại bài đọc`, `In ngay (A4)`).
* Display up to two curated physical book recommendations featuring cover art, title, author, publisher, and educational relevance summary.

---

### 3-Phase Metacognition Reading Engine (`/metacognition-read` & `MetacognitionReaderClient.tsx`)
* **Phase 1 (Planning):** Active Recall warmup + Prediction prompt (supporting text-selection Marking Text & **`🦉 Hỏi - Đáp`** via `data-selection-chunk-id="planning"`, excluding `<textarea>`/`<input>`) + Sticky 6-symbol Marking Text legend (`[?]`, `[!]`, `[*]`, `[C]`, `[P]`, `[KL]`).
* **Phase 2 (Monitoring):** 60/40 two-column split layout:
  * **Left Column (60%):** Original text with inline interactive Han-Viet etymology popups (`🔑` rendered via `createPortal(..., document.body)` with Auto-Flip Top/Bottom `rect.top < 245` and viewport horizontal clamping, supporting both `han_viet_Popup` and `han_viet_popups` with substring keyword matching).
  * **Right Column (40%):** Socratic question (`🤔 Hỏi xoáy`), bold **`💡 Giải thích giản đơn:`** (`<strong>`), Parent Think-Aloud modeling (`🧠 Ba làm mẫu`), and Student 5-word reflection journal (`✍️ Góc của con`). Both Left and Right columns support text selection (`data-selection-chunk-id={chunk.chunk_id}`) triggering `<TextSelectionToolbar variant="floating" />` (`z-50`).
* **Phase 3 (Evaluating):** 3-tier QAR questions, Mindmap Matrix, 3-2-1 Reflection + Traffic Light (`🟢🟡🔴`), and Golden Takeaway box.
* **Curated & Seeded Articles (`src/data/metacognition-seed.ts`, `scripts/seed_metacognition.ts`, `scripts/seed_metacog_*.ts`):**
  * **21 published articles:** 7 Growth Mindset lessons (`Mindset - Bài 1, Bài 2, Bài 3, Bài 4, Bài 6, Bài 7, Bài 8`) + 5 Critical Thinking lessons (`Critical Thinking - 1, 2, 3, 4, 5`) + 3 Grade 7 GDCD HK1 Review lessons (`Ôn thi HK1 — Bài 4, Bài 5, Bài 6`) + 2 Grade 7 Textbook lessons (`Lịch sử 7 - Bài 6`, `Địa lí 7 - Bài 5`) + **4 Grade 7 Ngữ văn articles** (`van-7-hoi-am-ngay-xua` [7 chunks], `van-7-ve-giua-khu-vuon-cua-me` [6 chunks], `van-7-san-nha` [5 chunks], `van-7-bieu-cam-ve-me-ca-dao` [6 chunks + Text-to-Text & Mindmap]), all normalized to Unicode NFC and stored in `public.one_page_articles` with `category = 'metacognition'` and `structured_data.article_type = 'metacognition'`.
* **Print & Export:** Supports both `@media print` 2-column A4 worksheet and `.doc` Word export.
* **Thầy Cú Feynman Deep Dive Q&A & Shared Selection Toolbar (`TextSelectionToolbar`, `DeepDiveDrawer`, `/ask`, `/long-read`):**
  * `/read/[id]`, `/read-pages/[id]`, `/metacognition-read/[id]`, and `/long-read/[id]` embed `<DeepDiveDrawer />` (`no-print print:hidden`, floating **`🦉 Hỏi - Đáp`** button) connected to `POST /api/qa-rag` (`pgvector` 5-source RAG + `fullArticleContent` on `/long-read/[id]`).
  * `/long-read/[id]` (`LongReadClient.tsx`) uses a spacious 1-column layout (`max-w-4xl mx-auto`) with a bottom **`🌳 Tóm tắt bài đọc thành sơ đồ tư duy dạng thụt lề`** trigger that converts AI Markdown via `mindmapMarkdownToHtml` into an editable `<RichTextEditor />` Mindmap Box with dual A4 print isolation (`data-print-target="article" | "mindmap"`).
  * `src/components/reading/TextSelectionToolbar.tsx` (`TextSelectionToolbar` at `z-50`, `useReadingTextSelection` supporting `extraContainerRefs` and `allowContentEditable`, `MarkedHighlightsList`) provides the shared 6-symbol Marking Text + **`🦉 Hỏi - Đáp`** toolbar across `/read/[id]`, `/read-pages/[id]`, `/long-read/[id]` (covering both the main article and the editable Mindmap Box), and `MetacognitionReaderClient.tsx` (`variant="inline"`), passing highlighted excerpts directly into `DeepDiveDrawer`.