Mục đích: Quy định các quy tắc bất biến trong suốt quá trình code, tránh trường hợp AI tự ý thay đổi kiến trúc hoặc quên các ràng buộc kỹ thuật quan trọng.

# CONTINUITY SKILL & DEVELOPMENT INVARIANTS
Whenever the AI performs code generation or refactoring in `Doc_Hieu_Tieng_Viet`, strictly adhere to these invariants:

## 1. No Embedded WebRTC / Video Call
* NEVER install or integrate WebRTC, LiveKit, Agora, or in-app calling libraries.
* Keep the app lightweight and free of media server overhead. Voice/video communication between parent and child is handled externally via Zalo. The app solely handles lightweight real-time interaction packets over Supabase WebSockets.

## 2. Dual-View on a Single Shared Account
* Do not build separate parent and student account role hierarchies. Both devices log into a single family account.
* **Child View (`/read/[id]`):** Zero hints, zero answer keys, zero distractions. Focus purely on reading and interacting.
* **Parent View (`/read/[id]/parent`):** Full director script, "Pedagogical Trap" warnings, remote step navigation controls, and answer telemetry.

## 3. Strict Master JSON Schema Invariance (`structured_data`) & Article Type Separation
* Any newly added article MUST adhere 100% to the TypeScript interface of `structured_data`. Never skip any of the 5 steps, vocabulary anchors, or offline reading tasks.
* Long-form articles (`page_count > 0`) should be isolated to `/read-pages` keeping `/read` explicitly for short warmup articles.
* Within `one_page_articles`, strictly separate standard 1-page articles (`article_type: 'one_page'`) from 3-phase Metacognition articles (`article_type: 'metacognition'`, `category: 'metacognition'`) so `/read-pages` and `/metacognition-read` never display duplicate entries.

## 4. Print Media Invariance
* The `/read/[id]/print` route must render correctly on standard A4 Landscape paper when triggering `Ctrl + P` / `Cmd + P`.
* All navigation bars, headers, buttons, and footers must be completely hidden under `@media print`. The page layout must split into two balanced columns separated by a central fold line.

## 5. State Resilience & Session Recovery
* All user actions (drag-and-drop matches, QAR answers) must update the Zustand store immediately and auto-save (debounced) to Supabase `user_reading_sessions`.
* If a page is refreshed or connectivity fluctuates, the session must restore the exact step and current state without data loss.

## 6. Dynamic Content Rendering
* All Next.js page routes fetching data from Supabase (e.g., `/read` list) must disable static caching to ensure fresh data pipeline syncing from Python scripts.
* Use `export const dynamic = 'force-dynamic';` and `export const revalidate = 0;`.
* **CRITICAL RULE:** These route segment configs CANNOT be exported from a Client Component (files with `'use client'`). If `page.tsx` is a Client Component, you MUST place these exports in a Server Component `layout.tsx` inside the same directory to prevent runtime/build errors.

## 7. Mobile-First & Touch Event Isolation
* **Responsive Layouts & 2-Row Header:** Interactive elements (e.g. flip cards, drag-and-drops) must degrade gracefully on mobile (e.g. `grid-cols-1 md:grid-cols-2`). The global `<Header />` (`src/components/shared/Header.tsx`) must maintain its 2-row `flex-wrap lg:flex-nowrap` structure on mobile so the right-side action buttons (`Hộ chiếu` and `<InstallAppButton />` `Cài App`) never overflow off the right edge of 360px–412px viewports.
* **Z-Index, Portals & Sizing:** Avoid fixed absolute heights for containers containing dynamic content; use `min-h` and allow relative wrappers to grow. Active overlay items must explicitly elevate their stacking context (e.g., `z-50`–`z-[100]`). Any `position: fixed` modal or popover triggered from inside `<Header />` (which uses `backdrop-blur-md` / `backdrop-filter`) MUST render via `createPortal(..., document.body)` so the sticky header does not act as a containing block and clip the overlay.
* **Touch Isolation:** Ensure nested interactive inputs (textareas, buttons) inside clickable cards contain `onClick={(e) => e.stopPropagation()}` and `onTouchStart={(e) => e.stopPropagation()}` to guarantee typing/scrolling doesn't accidentally trigger parent container actions.

## 8. Offline `.docx` OCR & Local Hero Media for Literary Articles (`/read-pages`)
* **Never reproduce copyrighted literary works via AI generation:** Always extract text locally from the user's `.docx` using `scripts/ocr_docx_to_text.py` (reads `word/document.xml` for plain-text `.docx`, or extracts `word/media/image*` with pixel-variance auto-deskew and offline `easyocr.Reader(['vi'])` for scanned `.docx`), proofread via targeted word-level fixes into `data_input/<slug>.txt` (Unicode NFC), and have `scripts/seed_one_page_*.ts` read the `.txt` file at runtime.
* **Local Hero Images:** Save user-supplied article cover photos into `public/images/articles/<slug>.jpg` and reference them as `/images/articles/<slug>.jpg` so they work reliably offline in PWA mode without broken external links.
* **Safe Upsert & Targeted RAG Sync:** Always upsert into `public.one_page_articles` with `{ onConflict: 'slug' }` (`target_grade` integer, `category: 'ngu_van_7'`, `structured_data.article_type: 'one_page'`), and sync only the new article's chunks into `public.knowledge_embeddings` (`source_type: 'one_page'`, omitting `updated_at`) so existing articles and embeddings are never overwritten.