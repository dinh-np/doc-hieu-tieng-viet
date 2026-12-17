'use client';

import Link from 'next/link';
import { ArrowLeft, Printer, Pencil, BookOpen } from 'lucide-react';
import { ReadingArticle } from '@/types/article';

interface PrintableWorksheetA4Props {
  article: ReadingArticle;
  backHref: string;
}

const WRITING_LINES = 14;

export function PrintableWorksheetA4({ article, backHref }: PrintableWorksheetA4Props) {
  const data = article.structured_data;
  const step5 = data.step_5_screen_to_paper;
  const offlineBooks = step5?.offline_books || [];

  return (
    <div className="min-h-screen bg-slate-100 print:bg-white py-6 px-3 sm:px-6 print:p-0 text-slate-900">
      {/* Thanh công cụ trên màn hình — ẩn hoàn toàn khi in */}
      <div className="print:hidden max-w-[210mm] mx-auto mb-4 flex flex-wrap items-center justify-between gap-3 bg-white rounded-2xl border border-gray-200 px-4 py-3 shadow-xs">
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-bold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>← Quay lại bài đọc</span>
        </Link>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0066ab] hover:opacity-95 active:scale-[0.99] text-white text-sm font-extrabold shadow-sm transition-all cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          <span>🖨️ In ngay (A4)</span>
        </button>
      </div>

      {/* Tờ giấy Worksheet chuẩn khổ A4 */}
      <article className="worksheet-a4 max-w-[210mm] min-h-[282mm] mx-auto bg-white rounded-2xl print:rounded-none shadow-lg print:shadow-none border border-gray-200 print:border-0 px-6 py-7 sm:px-10 sm:py-9 print:px-0 print:py-0 flex flex-col justify-between">
        <div className="space-y-6">
          {/* Tiêu đề Worksheet */}
          <header className="border-b-2 border-slate-900 pb-4 space-y-2">
            <div className="flex items-center justify-between gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
              <span>Phiếu Thực Hành Giấy Bút (Bước 5 — A4)</span>
              <span>
                Lớp {article.target_grade} · {article.estimated_minutes} phút
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug">
              {article.title}
            </h1>
          </header>

          {/* Dòng ghi thông tin học sinh */}
          <section className="grid grid-cols-1 sm:grid-cols-12 gap-3 text-sm text-slate-800 bg-slate-50/70 print:bg-transparent border border-slate-300 rounded-xl px-4 py-3">
            <div className="sm:col-span-6 flex items-baseline gap-2">
              <span className="font-bold whitespace-nowrap">Họ và tên:</span>
              <span className="flex-1 border-b border-dotted border-slate-500 h-5" />
            </div>
            <div className="sm:col-span-3 flex items-baseline gap-2">
              <span className="font-bold whitespace-nowrap">Lớp:</span>
              <span className="flex-1 border-b border-dotted border-slate-500 h-5" />
            </div>
            <div className="sm:col-span-3 flex items-baseline gap-2">
              <span className="font-bold whitespace-nowrap">Ngày:</span>
              <span className="flex-1 border-b border-dotted border-slate-500 h-5 text-center text-xs text-slate-400">
                / &nbsp;&nbsp;&nbsp;&nbsp; /
              </span>
            </div>
          </section>

          {/* Nhiệm vụ giấy bút (Bước 5) */}
          <section className="rounded-xl border-2 border-slate-800/80 bg-amber-50/40 print:bg-transparent p-4 space-y-2">
            <div className="flex items-center gap-2 text-slate-900">
              <Pencil className="w-4 h-4 text-amber-600 print:text-slate-900 shrink-0" />
              <h2 className="text-sm font-black uppercase tracking-wider">
                Nhiệm Vụ Giấy Bút (Bước 5)
              </h2>
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-slate-900 font-medium">
              {step5?.handwritten_task}
            </p>
          </section>

          {/* Dòng kẻ chấm rộng thoáng để viết tay đoạn văn 6-8 câu */}
          <section className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Bài viết của em:
            </p>
            <div className="border border-slate-300 rounded-xl px-4 pt-2 pb-4 bg-white">
              {Array.from({ length: WRITING_LINES }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-9 border-b border-dotted border-slate-400 w-full"
                />
              ))}
            </div>
          </section>

          {/* Sách giấy gợi ý (rút gọn gọn đẹp trên A4) */}
          {offlineBooks.length > 0 && (
            <section className="space-y-2 pt-1">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Sách thực tế gợi ý đọc thêm:</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {offlineBooks.slice(0, 2).map((book, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-slate-300 px-3 py-2 text-xs leading-relaxed"
                  >
                    <p className="font-bold text-slate-900">
                      • {book.title}{' '}
                      <span className="font-normal text-slate-600">
                        ({book.author} — {book.publisher})
                      </span>
                    </p>
                    <p className="text-slate-600 mt-0.5">{book.highlight}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Chân trang: Nhận xét & Chữ ký Phụ huynh */}
        <footer className="mt-6 pt-4 border-t border-slate-300 flex items-end justify-between gap-6 text-xs text-slate-700">
          <div className="flex-1 space-y-2">
            <p className="font-bold text-slate-800">Nhận xét / Động viên của Cha - Mẹ:</p>
            <div className="h-6 border-b border-dotted border-slate-400 w-full" />
          </div>
          <div className="text-center shrink-0 min-w-[140px]">
            <p className="font-bold text-slate-800">Chữ ký Cha - Mẹ</p>
            <div className="h-10 border-b border-slate-400 mt-1" />
          </div>
        </footer>
      </article>

      <style>{`
        @page {
          size: A4 portrait;
          margin: 14mm;
        }
        @media print {
          html, body {
            background: #ffffff !important;
            margin: 0 !important;
            padding: 0 !important;
          }
          .worksheet-a4 {
            max-width: 100% !important;
            min-height: auto !important;
            box-shadow: none !important;
            border: none !important;
          }
        }
      `}</style>
    </div>
  );
}
