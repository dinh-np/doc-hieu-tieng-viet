### 2. File: `.antigravity/project_context.md`
```markdown 
# PROJECT CONTEXT: DOC_HIEU_TIENG_VIET

## 1. Problem Statement & Core Objectives
* **Target Audience:** Vietnamese middle school students (focusing on Grade 7) suffering from reading comprehension decline and passive skimming caused by short-form video overexposure.
* **System Mission:** Build a 15-minute nightly PWA based on an international 6-step (0-5) reading methodology, integrated with a mathematical Sino-Vietnamese (Hán - Việt) Etymology Dictionary and a physical paper-book bridge.
* **Remote Parenting Scenario:** The father often works away from home. Voice/video communication runs independently via Zalo, while the Web App drives synchronized real-time interactive pedagogy using a single shared family account.

## 2. Technology Stack
* **Framework:** Next.js 15+ (App Router, React 19, TypeScript strict mode).
* **Styling & UI:** Tailwind CSS v4, Lucide React, Radix UI Primitives. 
  * **Design System:** Corporate Light Theme inspired by Krones (Primary color: `#0066AB`, Backgrounds: `#ffffff`, `#f8f9fa`, Typography: `Noto Sans` & `Be Vietnam Pro` loaded with full `["vietnamese", "latin", "latin-ext"]` subsets in `src/app/layout.tsx`, plus Unicode `NFC` normalization via `src/lib/utils/vietnamese-text.ts` to prevent split diacritics).
* **Backend & DB:** Supabase (PostgreSQL, Row Level Security, Supabase Auth via Magic Link/Google).
* **AI & Automation SDK:** `@google/genai` (Gemini API with Structured Outputs `responseSchema` for automated Sino-Vietnamese etymology extraction and dictionary expansion).
* **Realtime Sync:** Supabase Realtime Broadcast Channels (Two-way sync: Child View - Con ↔ Parent Co-pilot - Cha Mẹ).
* **State Management:** Zustand (`useReadingSession.ts`).
* **Mobile-First & Touch Interaction:** Fully responsive components with strict event propagation isolation on mobile devices.
* **Print & Offline:** Tailwind `@media print` layouts — A4 Portrait Worksheet (`PrintableWorksheetA4.tsx` on `/read/[id]/print` and `/read-pages/[id]/print`) and 2-column A4 Metacognition / Word `.doc` export.
* **Hosting:** Vercel Edge Platform.

## 3. Pedagogical 6-Step Engine (0-5)
1. **Step 0 (Book-page Immersion & Prediction):** Immerse in authentic full-text reading (A4 book simulation with native sticky scroll progress) and formulate intuitive predictions before deep analysis.
2. **Step 1 (Think-Aloud):** Parent models metacognitive processes (Visualizing, Connecting, Clarifying, Inferring). Child echoes on the subsequent paragraph. Supports multi-paragraph auto-role assignment.
2. **Step 2 (Graphic Organizers):** Unified Click/Tap-to-Place interaction (no drag-and-drop) across Laptop, iPad, and Mobile with a Fixed Bottom Answer Tray (`fixed bottom-0 z-30`, collapsible, horizontal snap-scroll on mobile / 2-column grid on desktop), `×` remove/swap support, and dynamic bottom offset for floating `🦉 Hỏi - Đáp` and `QR` buttons.
3. **Step 3 (Reciprocal Teaching):** Single-column auto-expanding Accordion (`flex flex-col gap-4`, `h-auto`) for 4 task cards (Predict, Clarify, Question, Summarize) — eliminating 2×2 grid / 3D flip overflow — with enlarged typography (`text-base`), auto-growing `<textarea>`, collapsed `line-clamp-2` answer preview, and automatic progression to the next card.
4. **Step 4 (QAR Framework):** Three question tiers: Right There (literal), Think & Search (synthesis), Author & Me (inference).
5. **Step 5 (Screen-to-Paper Bridge):** Hand-drawn paper tasks, curated physical book recommendations, and dynamic Supabase-backed A4 Portrait Printable Worksheet (`PrintableWorksheetA4.tsx` + `resolvePrintArticle`) accessible at both `/read/[id]/print` and `/read-pages/[id]/print`.

## 4. Long-form Reading Module (`/read-pages`)
* Parallel catalog and reading experience for multi-page articles (e.g., "1 Trang").
* Utilizes Supabase table `one_page_articles` filtered strictly to `article_type = 'one_page'` (excluding `metacognition` articles so `/read-pages` and `/metacognition-read` never overlap). Currently hosts **12 published articles**: `hai-luu-ky-bi-nhiet-cau` (`khoa-hoc`), `phan-tich-nhan-vat-nguoi-bo-vua-nham-mat-vua-mo-cua-so` (`ngu_van_7`), `van-7-pho-ga-vu-bang` (*Phở gà — Vũ Bằng*, 10p, 628w), `van-7-thang-6-them-nhan-vu-bang` (*Tháng Sáu thèm nhãn Hưng Yên — Vũ Bằng*, 3p, 397w), `van-7-mot-thu-qua-cua-lua-non-com-thach-lam` (*Một thứ quà của lúa non: Cốm — Thạch Lam*, 5p, 621w), `van-7-hoa-mong-rong-lam-hong` (*Hoa móng rồng — Lam Hồng*, 3p, 303w), `van-7-thuong-nho-muoi-hai-vu-bang` (*Mùa xuân của tôi — Vũ Bằng*, 5p, 294w), `van-7-thang-ba-ret-nang-ban-vu-bang` (*Tháng Ba, rét nàng Bân — Vũ Bằng*, 7p, 609w), `van-7-hoi-am-ngay-xua-tran-han` (*Hơi ấm ngày xưa — Trần Hàn*, 7p, 826w), `van-7-ve-giua-khu-vuon-cua-me-trinh-bich-thuy` (*Về giữa khu vườn của mẹ — Trịnh Bích Thủy*, 6p, 411w), `van-7-sai-gon-toi-yeu-minh-huong` (*Sài Gòn tôi yêu — Minh Hương*, 3p, 227w), and `van-7-san-nha-nguyen-ngoc-tu` (*Sân nhà — Nguyễn Ngọc Tư*, 5p, 727w, local hero `/images/articles/van-7-san-nha-nguyen-ngoc-tu.jpg`).
* Supports offline `.docx` ingestion (including tilted scanned image `.docx` with pixel-variance auto-deskewing) via `scripts/ocr_docx_to_text.py` (`easyocr.Reader(['vi'])` + NFC normalization) and per-article seed scripts (`scripts/seed_one_page_*.ts`).
* Utilizes the same 6-step (0–5) reading engine optimized for extensive immersion.

## 5. Dual Dictionary & Gamification Module (`/dictionary` & `/games`)
* **Sino-Vietnamese Etymology (`Từ điển Hán - Việt`):**
  * Mathematical formula layout: `Root A (meaning) + Root B (meaning) ➔ Compound Meaning`.
  * English Cognitive Anchor (`🇬🇧 english_equivalent`): Bridges Grade 7 English vocabulary (e.g., `"Prosperous / Flourishing"`, `"Form / Take shape"`, `"Mechanism"`) to abstract Sino-Vietnamese compounds.
  * Morpheme tree: Click any root to explore related compounds sharing that root.
  * Contextual popover embedded directly into reading passages plus mini guessing quizzes.
* **Pure Vietnamese Sensory Dictionary (`Từ điển Thuần Việt`):**
  * Table `public.thuan_viet_dictionary` (with curated fallback entries in `src/lib/supabase/thuan-viet-seed.ts`): `word`, `word_type` (`tu_lay`, `tu_tuong_hinh`, `tu_tuong_thanh`, `tu_da_nghia`, `khac`), `simple_meaning`, `mental_image`, `context_clue`, `english_equivalent`, `example_sentence`, `synonyms`, `grade_level`, `subject_tag`, `quiz_data`.
  * Helps 12-year-olds visualize evocative Vietnamese words (`khúc khích`, `lênh đênh`, `gắn bó`, `dở dang`, `ngập ngừng`, `bỡ ngỡ`...) through sensory mental imagery (`mental_image`) and context clues.
* **Centralized Vocabulary Arena (`/games` - Đấu Trường Từ Vựng):**
  * **Mode 1 (🧩 Thợ Rèn Hình Vị - Hán Việt):** Combine 2 root morphemes (`han_viet_roots`) matching the target compound meaning (`han_viet_compounds`).
  * **Mode 2 (🎨 Bức Họa Ngôn Từ - Thuần Việt):** Guess pure Vietnamese words from `mental_image` or cloze `example_sentence`.
  * **Mode 3 (⚔️ Đấu Trường Thực Chiến - Tổng Hợp):** *Flashcard Blitz* (15s countdown timer matching meanings + `🇬🇧 english_equivalent`) and *Bác Sĩ Câu Văn* (diagnosing and fixing contextually misused words).
  * Features Score, Combo Streak, visual countdown bar, Web Audio API sound effects, `canvas-confetti`, and `localStorage` high score persistence.
* **Dynamic Supabase Rendering on PWA:**
  * `/dictionary` (`src/app/dictionary/page.tsx` & `DictionaryClient.tsx`), `/dictionary/[slug]`, and `/games` (`src/app/games/page.tsx` & `GamesClient.tsx`) dynamically query `han_viet_compounds`, `compound_root_links`, `han_viet_roots`, and `thuan_viet_dictionary` from Supabase (`force-dynamic`).
* **Normalized Relational Schema in Supabase (`supabase/migrations/create_thuan_viet_dictionary.sql`):**
  * `han_viet_roots` (**375+** root morphemes: `id`, `hanzi`, `reading_vi`, `root_meaning`, `created_at`).
  * `han_viet_compounds` (**413+** compounds: `id`, `word`, `slug`, `full_meaning`, `english_equivalent`, `example_sentence`, `math_formula`, `subject_tag`, `grade_level`, `quiz_data`, `created_at`).
  * `compound_root_links` (**800+** N-N links: `id`, `compound_id`, `root_id`, `position_order` 1 or 2, `related_words`).
  * `thuan_viet_dictionary` (**348+** entries: `id`, `word`, `word_type`, `simple_meaning`, `mental_image`, `context_clue`, `english_equivalent`, `example_sentence`, `synonyms`, `grade_level`, `subject_tag`, `quiz_data`, `created_at`).
* **Unified Cross-Dictionary Search (`src/app/dictionary/DictionaryClient.tsx`):**
  * Searches simultaneously across both `han_viet_compounds` and `thuan_viet_dictionary` whenever the search query is non-empty (`.normalize('NFC')`), displaying `📘 Hán - Việt` / `✨ Thuần Việt` badges, dynamic match counts on tabs (`Xem tất cả kết quả`, `Từ điển Hán - Việt`, `Từ điển Thuần Việt`), and an `X` quick-clear button.
* **Automated Seeding, Scraping & Expansion Pipeline:**
  * `scripts/seed_han_viet.ts` (`npm run seed:hanviet`): Seeds core textbook compounds, roots, links, and interactive quizzes into Supabase.
  * `src/lib/agents/han_viet_scraper.ts` & `scripts/extract_han_viet.ts`: Gemini-powered agent that extracts new Sino-Vietnamese compounds (including `english_equivalent`) from passages.
  * `scripts/expand_han_viet.ts` (`npm run expand:hanviet`): Upgraded CLI generator scanning general middle-school academic vocabulary, social life, science journalism, and **Root Morpheme Genealogy ("Gia phả hình vị")** from `han_viet_roots`. Supports targeted CLI word lists via `--words="phán xét, liên kết, mật độ, phân bố, lục địa, bồi tụ, ..."`.
  * `scripts/expand_thuan_viet.ts` (`npm run expand:thuanviet`): Upgraded CLI seeder and Gemini expander for Pure Vietnamese sensory, psychological, literary, and daily communication vocabulary (`thuan_viet_dictionary`). Supports targeted CLI word lists via `--words="đóng khung, đóng, khung, gắn bó, dở dang"`.

## 6. Interactive Vietnamese Grammar Module (`/grammar` - Phẫu Thuật Cấu Trúc Câu)
* **Pedagogical Framework:** Designed for Grade 7 (12-year-old) students with strong logic & English skills who struggle with complex Vietnamese syntax. Converts dry grammar theory into visual **Sentence Anatomy** based on research by Nguyễn Hiến Lê - Trương Văn Chình and GS. Diệp Quang Ban across a 4-Level Cognitive Progression:
  * **[Tab 1] Level 1 (`sentence_core` / `pick_core`, `level_order: 1`):** 🦴 *Khung Xương Câu* (Chủ từ + Thuật từ / Vị từ làm đỉnh — `🇬🇧 Subject + Verb Core`) with an interactive **X-Ray "Lọc Xương"** filter that fades out peripheral modifiers.
  * **[Tab 2] Level 2 (`sentence_slicing` / `slice_slash`, `level_order: 2`):** ✂️ *Dao Mổ Tách Câu* (slicing long textbook compound sentences into independent clauses with `/`).
  * **[Tab 3] Level 3 (`connectors_logic` / `drag_logic_arrow`, `level_order: 3`):** 🔗 *Mũi Tên Logic* (mapping `Nhờ/Do/Vì... nên...`, `Mặc dù... nhưng...` into Cause ➔ Effect / Contrast diagrams).
  * **[Tab 4] Level 4 (`topic_comment`, `level_order: 4`):** 🔜 *Cấu Trúc Đề - Thuyết & Từ Vị Theo Ngữ Cảnh* (`🇬🇧 Topic - Comment & Part of Speech vs. Syntactic Role`).
* **Schema & Fallback Seed:**
  * Table `public.grammar_exercises` (`supabase/migrations/create_grammar_exercises.sql`) and seed runner `scripts/seed_grammar.ts` (`npm run seed:grammar`).
  * Curated seed bank `src/data/grammar-seed.ts` (16 Grade 7 textbook exercises across History, Geography, Literature, and Science) synced to Supabase with instant local fallback.

## 7. 3-Phase Metacognition Reading Module (`/metacognition-read`)
* **Pedagogical Framework:** Independent 3-Phase Metacognition reader (`Planning – Monitoring – Evaluating`) combining **Simple Explanations (`💡 Giải thích giản đơn:` in bold)**, **Parent Think-Aloud Modeling (Ba làm mẫu)**, and **6-Symbol Marking Text** (`[?]`, `[!]`, `[*]`, `[C]`, `[P]`, `[KL]`):
  * **Phase 1 (Planning):** Active Recall question + Prediction prompt (supporting text-selection Marking Text & **`🦉 Hỏi - Đáp`** via `data-selection-chunk-id="planning"`, excluding `<textarea>`/`<input>`) + Sticky 6-Symbol Marking Text Legend Bar (`sticky top-[86px] lg:top-14 z-30`).
  * **Phase 2 (Monitoring):** 2-column split screen (60% Original Text with interactive Han-Viet etymology pop-ups — 40% **`💡 Giải thích giản đơn:`** in bold, Parent Think-Aloud modeling, and Student 5-word reflection journal). Both columns support text-selection Marking Text & **`🦉 Hỏi - Đáp`** via `<TextSelectionToolbar variant="floating" />` (`z-50`, `data-selection-chunk-id={chunk.chunk_id}`) and both `han_viet_Popup` / `han_viet_popups` field conventions with substring keyword matching.
  * **Phase 3 (Evaluating):** 3-level QAR challenge (with Parent/Teacher hints), Interactive Mindmap Matrix Table, 3-2-1 Reflection + Traffic Light (`🟢🟡🔴`), and Golden Takeaway box.
* **Curated Articles (21 Published Articles on Supabase: 17 in Seed + 4 Ngữ văn 7):**
  1. `"Mindset - Bài 1 - Sức mạnh của Tư duy - Growth Mindset"` (`id: "growth-mindset-suc-manh-tu-duy"`, `subject: "Kỹ năng sống"`, 4 chunks).
  2. `'Mindset - Bài 2: Não bộ cần phải được tập "Gym" để không bị đóng khung'` (`id: "mindset-nao-bo-la-co-bap"`, `subject: "Kỹ năng sống"`, 3 chunks).
  3. `"Mindset - Bài 3: Nhận Diện Hai Kiểu Tư Duy — Tư duy Cố Định và Tư duy Phát Triển"` (`id: "mindset-hai-kieu-tu-duy"`, `subject: "Kỹ năng sống"`, 3 chunks).
  4. `"Mindset - Bài 4: Thất Bại Là 'Dấu Chấm Hết' Hay 'Tín Hiệu Để Nhìn Lại Mình'?"` (`id: "mindset-giai-ma-that-bai"`, `subject: "Kỹ năng sống"`, 3 chunks).
  5. `"Mindset – Bài 6: Sức Mạnh Kỳ Diệu Của Chữ 'CHƯA'"` (`id: "mindset-suc-manh-chu-chua"`, `subject: "Kỹ năng sống"`, 3 chunks).
  6. `"Mindset – Bài 7: Cởi Bỏ Nhãn Dán Và Tập Trung Vào Quá Trình"` (`id: "mindset-coi-bo-nhan-dan"`, `subject: "Kỹ năng sống"`, 3 chunks).
  7. `"Mindset – Bài 8: Cái Tôi Của Bạn — Bức Tượng Thạch Cao Hay Người Đi Thám Hiểm?"` (`id: "mindset-cai-toi-buc-tuong-hay-tham-hiem"`, `subject: "Kỹ năng sống"`, 3 chunks).
  8. `"Critical Thinking - 1: Tư Duy 'Bọt Biển' Hay Tư Duy 'Đãi Vàng'?"` (`id: "critical-thinking-1-bot-bien-hay-dai-vang"`, `subject: "Tư duy phản biện"`, 3 chunks).
  9. `"Critical Thinking - 2: Phân Biệt Sự Thật (Fact) Và Ý Kiến (Opinion)"` (`id: "critical-thinking-2-su-that-va-y-kien"`, `subject: "Tư duy phản biện"`, 3 chunks).
  10. `"Critical Thinking - 3: Ba Câu Hỏi 'Bảo Vệ' Trước Mọi Thông Tin"` (`id: "critical-thinking-3-ba-cau-hoi-bao-ve"`, `subject: "Tư duy phản biện"`, 3 chunks).
  11. `"Critical Thinking - 4: Ứng Xử Với AI — 'Trợ Lý Gợi Ý' Chứ Không Phải 'Bách Khoa Toàn Thư Luôn Đúng'"` (`id: "critical-thinking-4-ung-xu-voi-ai"`, `subject: "Tư duy phản biện"`, 3 chunks).
  12. `"Critical Thinking - 5: 'Còn Góc Nhìn Nào Khác Không?' — Thoát Khỏi Bẫy Thiên Vị"` (`id: "critical-thinking-5-con-goc-nhin-nao-khac"`, `subject: "Tư duy phản biện"`, 3 chunks).
  13. `"Lịch sử 7 - Bài 6: Sự hình thành và phát triển của các vương quốc phong kiến ở Đông Nam Á (Thế kỉ VII – X)"` (`id: "lich-su-7-bai-6-dong-nam-a"`, `subject: "Lịch sử"`, 3 chunks).
  14. `"Địa lí 7 - Bài 5: Vị trí địa lí, đặc điểm tự nhiên châu Á — Bức tranh thiên nhiên kỳ vĩ và phân hóa đa dạng"` (`id: "dia-li-7-bai-5-thien-nhien-chau-a"`, `subject: "Địa lý"`, 3 chunks).
  15. `"Ôn thi HK1 — Bài 4: Giữ chữ tín"` (`id: "on-thi-hk1-bai-4-giu-chu-tin"`, `subject: "Giáo dục công dân"`, 7 chunks — full 6 Q&A + examples + 30s summary table).
  16. `"Ôn thi HK1 — Bài 5: Bảo tồn di sản văn hóa"` (`id: "on-thi-hk1-bai-5-bao-ton-di-san-van-hoa"`, `subject: "Giáo dục công dân"`, 7 chunks — full 4 core Q&A + Điều 14 Luật DSVH + comparison table + 2 exam traps + 2-step scenario formula + 30s summary).
  17. `"Ôn thi HK1 — Bài 6: Ứng phó với tâm lí căng thẳng"` (`id: "on-thi-hk1-bai-6-ung-pho-voi-tam-li-cang-thang"`, `subject: "Giáo dục công dân"`, 7 chunks — full 5 core Q&A + 4-step breathing exercise 3–5m + 4 Positive/Negative pairs + 3-step essay formula + 30s summary).
  18. `"Hơi ấm ngày xưa — Tản văn của Trần Hàn (Ngữ văn 7)"` (`slug: "van-7-hoi-am-ngay-xua"`, `subject: "Ngữ văn"`, 7 chunks 1:1 from `data_input/van-7-hoi-am-ngay-xua-tran-han.txt`, seeded via `scripts/seed_metacog_hoi_am_ngay_xua.ts`).
  19. `"Về giữa khu vườn của mẹ — Tản văn của Trịnh Bích Thủy (Ngữ văn 7)"` (`slug: "van-7-ve-giua-khu-vuon-cua-me"`, `subject: "Ngữ văn"`, 6 chunks 1:1 from `data_input/van-7-ve-giua-khu-vuon-cua-me-trinh-bich-thuy.txt`, seeded via `scripts/seed_metacog_ve_giua_khu_vuon_cua_me.ts`).
  20. `"Sân nhà — Tản văn của Nguyễn Ngọc Tư (Ngữ văn 7)"` (`slug: "van-7-san-nha"`, `subject: "Ngữ văn"`, 5 chunks 1:1 from `data_input/van-7-san-nha-nguyen-ngoc-tu.txt`, seeded via `scripts/seed_metacog_san_nha.ts`).
  21. `"Ngữ văn 7 — Văn mẫu biểu cảm: Người mẹ (theo mạch ca dao)"` (`slug: "van-7-bieu-cam-ve-me-ca-dao"`, `subject: "Ngữ văn"`, 6 chunks 1:1 from `data_input/van-7-bieu-cam-ve-me-ca-dao.txt` with Text-to-Text links to the 3 tản văn & Mindmap outline, seeded via `scripts/seed_metacog_bieu_cam_ve_me.ts`).
* **Print & Export:** Built-in **🖨️ Xuất bản in A4** (`@media print` 2-column worksheet) and **📄 Tải file Word (`.doc`)** generator.
* **Data & Sync:** Defined in `src/types/metacognition.ts`, seeded via `src/data/metacognition-seed.ts`, `scripts/seed_metacognition.ts`, and `scripts/seed_metacog_*.ts` into `public.one_page_articles` with `category = 'metacognition'` and `structured_data.article_type = 'metacognition'` (using distinct slugs from `/read-pages`). Route `src/app/metacognition-read/[id]/page.tsx` checks UUID regex before querying `.eq('id', id)` vs `.eq('slug', id)` to avoid PostgreSQL `22P02` errors on non-seed Supabase articles.

## 8. Vietnamese Proverbs & Life Skills Module (`/proverbs` - Kho Tàng Tục Ngữ Việt Nam)
* **Pedagogical Framework:** Built for 12-year-olds (Grade 7) to cultivate life skills, decode cultural metaphors (based on Lê Văn Hòe's *Tục ngữ lược giải*), develop dialectical critical thinking, and build a bank of sharp essay evidence for social/narrative writing.
* **Interactive Features (`src/app/proverbs/page.tsx` & `src/app/proverbs/ProverbsClient.tsx`):**
  * **3 Thematic Pillars:** `🌾 Thiên nhiên & Lao động` (`nature_labor`), `🤝 Đạo đức & Quan hệ xã hội` (`morality_society`), `🧠 Kỹ năng sống & Ứng xử` (`skills_conduct`), plus localized Vietnamese sub-category tags (`SUB_CATEGORY_LABELS`).
  * **Interactive Flip Cards:** Front displays the proverb, English anchor (`🇬🇧 english_anchor`), keywords, and **🖼️ Nghĩa đen (Hình ảnh gốc)**; flipping reveals **💎 Nghĩa bóng (Bài học cốt lõi)**.
  * **💡 Lăng Kính Tuổi 12 Drawer:** Expandable section containing `life_skill_note`, `dialectical_view` (critical thinking & exceptions), `essay_evidence_usage`, and `sample_sentence` with a 1-click Copy button for essay writing.
  * **🎮 Mini-Game "Tục Ngữ Ứng Chiến":** Situational multiple-choice quiz testing real-life application of proverbs with instant explanation, score counter, and confetti.
* **Schema & Seed Pipeline:**
  * Table `public.proverbs` (`supabase/migrations/create_proverbs_table.sql`) with public `SELECT` RLS.
  * Seeded with **54 curated proverbs** via `src/data/proverbs-seed.ts` and `scripts/seed_proverbs.ts` (`npm run seed:proverbs`).

## 9. Responsive Mobile Navigation & Multi-Platform PWA Installer (`Header.tsx` & `InstallAppButton.tsx`)
* **2-Row Mobile Navbar (`src/components/shared/Header.tsx`):**
  * **Row 1 (Mobile) / Left & Right (Desktop):** Logo + "Đọc Hiểu Tiếng Việt" on the left; **Hộ chiếu** (`/passport`) + **Cài App** (`<InstallAppButton />`) on the right. No offline/sync badge clutter.
  * **Row 2 (Mobile) / Center (Desktop):** 10 navigation items (`Trang chủ` with `compactOnLg`, `Bài ngắn`, `1 Trang`, `Siêu Nhận Thức`, `Đọc dài` `/long-read`, `Từ điển`, `Tục Ngữ`, `Cấu trúc câu`, `Đấu trường`, and highlighted **`🦉 Hỏi - Đáp`** `/ask`) evenly distributed within `max-w-7xl` (`sticky top-0 z-40 bg-white/95 backdrop-blur-md`, `lg:overflow-visible`) with active route highlighting and zero horizontal overflow (`overflow-x: clip` on `html, body` in `src/app/globals.css` so viewport `position: sticky` works across all pages).
* **Smart PWA Install Button (`src/components/InstallAppButton.tsx`):**
  * Automatically hides (`return null`) when running in installed standalone mode (`display-mode: standalone` or `navigator.standalone`), using `useSyncExternalStore` for hydration-safe client detection.
  * Triggers native `beforeinstallprompt` on Chrome / Edge / Android, and opens device-specific 2-step installation modals rendered via `createPortal(..., document.body)` (`z-[100]`, `max-h-[90vh] overflow-y-auto`, `Esc` key dismiss) so `<Header />`'s `backdrop-blur-md` never clips the modal on desktop/mobile.

## 10. 5-Source Hybrid RAG Deep Dive Q&A (`🦉 Hỏi - Đáp` & `/ask`)
* **Unified `pgvector` Knowledge Base (`supabase/migrations/create_knowledge_rag.sql`):**
  * `public.knowledge_embeddings` (`vector(768)` with HNSW cosine index and `UNIQUE(source_type, source_id)`) + RPC `match_knowledge_chunks(query_embedding, match_threshold, match_count, priority_article_id)`.
  * **Embedding & Sync (`src/lib/rag/embedding.ts`, `scripts/sync_knowledge_embeddings.ts`, `npm run sync:rag`):** Uses `gemini-embedding-001` (`outputDimensionality: 768`, fallback `text-embedding-004`) to index **981 chunks** from all 5 sources (`reading_articles` [3], `one_page` [54, incl. 10 Ngu van 7 literary articles], `metacognition` [109, incl. 28 chunks for 4 Ngu van 7 articles], `han_viet_compounds` [413], `thuan_viet_dictionary` [348], `proverbs` [54]).
* **RAG API (`src/app/api/qa-rag/route.ts`):** `POST /api/qa-rag` embeds the student's question, retrieves priority-boosted chunks via `match_knowledge_chunks` (plus optional `fullArticleContent` and `mode: 'default' | 'mindmap'`), and generates answers as **"Thầy Cú Feynman"** via Gemini (`gemini-3.1-flash-lite` with fallback) across 4 specialized modes (1: Lê Văn Đức / Hoàng Phê dictionary entry; 2: Diệp Quang Ban / SGK grammar breakdown; 3: Everyday Feynman analogy; 4: Full-article **Indented Mindmap** `# 🎯`, `## 📌`, `- **...**` without the 100–150 word cap), returning NFC-normalized `{ answer, sources, mode }`.
* **Frontend UI (`DeepDiveChatPanel.tsx`, `DeepDiveDrawer.tsx`, `TextSelectionToolbar.tsx`, `/ask`):**
  * `src/components/rag/DeepDiveChatPanel.tsx`: **Thầy Cú Feynman** chat panel featuring optional **`🌳 Tóm tắt bài đọc thành sơ đồ tư duy dạng thụt lề`** action (`showMindmapAction`), nested indented Mindmap renderer (`border-l-2 border-amber-200 pl-3` + **`📋 Copy Mindmap`**), a pinned **`✂️ ĐOẠN VĂN ĐANG PHÂN TÍCH:`** bar below the subheader (persisting across the full conversation, non-truncated, `max-h-28` scrollable), 6 quick prompts (including Dictionary lookup #1 & Grammar analysis #6), expandable citations (`sources`), and `sessionStorage` persistence per article.
  * `src/components/rag/DeepDiveDrawer.tsx` & `src/components/reading/TextSelectionToolbar.tsx`: Floating **`🦉 Hỏi - Đáp`** button (`no-print print:hidden`) opening a Slide-over Drawer (Desktop) / Bottom Sheet (Mobile), paired with the shared `TextSelectionToolbar` (6 Marking Text symbols + **`🦉 Hỏi - Đáp`**) across `read/[id]/page.tsx`, `read-pages/[id]/page.tsx`, `metacognition-read/[id]/MetacognitionReaderClient.tsx`, and `long-read/[id]/LongReadClient.tsx`.
  * `src/app/ask/page.tsx` & `src/app/ask/AskClient.tsx`: Standalone `/ask` Q&A page (`force-dynamic`, `revalidate = 0`) with article-scope filter.

## 11. Unlimited Long Reading & Indented Mindmap Module (`📚 Đọc dài` `/long-read`)
* **Database, WYSIWYG Editor & PIN-Protected API (`supabase/migrations/create_long_articles.sql`, `src/lib/supabase/long-articles.ts`, `src/components/editor/RichTextEditor.tsx`, `src/lib/utils/rich-text.ts`):**
  * Table `public.long_articles` (`id`, `slug`, `title`, `subject`, `grade`, `content`, `word_count`, `created_at`, `updated_at`) with public `SELECT` RLS so students read freely without a PIN.
  * Write operations (`POST /api/long-articles`, `PATCH /api/long-articles/[id]`, `DELETE /api/long-articles/[id]`) require header `x-admin-pin` matching `process.env.LONG_READ_ADMIN_PIN || '2026'` (verified via `POST /api/long-articles/verify-pin`).
  * Create/Edit modal uses `<RichTextEditor />` with live word count (`countRichTextWords` stripping HTML tags), NFC normalization + XSS sanitization (`normalizeArticleHtml`), and backward compatibility for legacy plain-text `\n` articles.
* **Single-Column Reader, Editable Mindmap Box & Dual A4 Print (`src/app/long-read/page.tsx`, `src/app/long-read/[id]/page.tsx`, `LongReadClient.tsx`):**
  * **Main Reading Canvas (`max-w-4xl mx-auto`):** Sticky sub-toolbar (`sticky top-[88px] lg:top-16 z-30`) with `A-/A+` font controls and **`🖨️ In A4 luyện trên giấy`**, formatted HTML article view, and `<DeepDiveDrawer fullArticleContent={plainTextContent} />` floating pop-up (**Thầy Cú Feynman**).
  * **Bottom Editable Mindmap Box:** Clicking **`🌳 Tóm tắt bài đọc thành sơ đồ tư duy dạng thụt lề`** calls `/api/qa-rag` (`mode: 'mindmap'`), hides the trigger button, converts hierarchical Markdown (`# 🎯`, `## 📌`, nested `- ...`) into nested HTML via `mindmapMarkdownToHtml`, and loads it into `<RichTextEditor />` inside the Mindmap Box (persisted to `localStorage` under `long_read_mindmap_v1:${articleKey}`, with **`🖨️ Xuất / In Mindmap A4`**, **`📋 Copy`**, and **`🔄 Tạo lại`**).
  * **Unified Text Selection Across Article & Mindmap Box:** `useReadingTextSelection` uses `extraContainerRefs: [mindmapAreaRef]` and `allowContentEditable: true` so selecting text inside either the original article or the editable Mindmap Box pops up `<TextSelectionToolbar variant="floating" />` (`z-50`, 6 Marking Text symbols + **`🦉 Hỏi - Đáp`**).
  * **Dual A4 Print Isolation (`@media print`):** Setting `document.body.setAttribute('data-print-target', 'article' | 'mindmap')` isolates printing so **`🖨️ In A4 luyện trên giấy`** prints only the clean article + handwritten summary box (hiding the Mindmap Box), whereas **`🖨️ Xuất / In Mindmap A4`** prints only **`Sơ đồ tư duy: [Tên bài đọc]`** + the edited Mindmap content.
```
