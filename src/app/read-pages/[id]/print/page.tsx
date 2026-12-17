import type { Metadata } from 'next';
import Link from 'next/link';
import { resolvePrintArticle } from '@/lib/supabase/resolve-print-article';
import { PrintableWorksheetA4 } from '@/components/reading-engine/PrintableWorksheetA4';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

interface PrintPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PrintPageProps): Promise<Metadata> {
  const { id } = await params;
  const resolved = await resolvePrintArticle(id, 'one_page_articles');
  return {
    title: resolved ? `In Worksheet A4 — ${resolved.article.title}` : 'Bản in Worksheet A4',
  };
}

export default async function ReadPagesPrintPage({ params }: PrintPageProps) {
  const { id } = await params;
  const resolved = await resolvePrintArticle(id, 'one_page_articles');

  if (!resolved) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 p-6 bg-slate-50 text-slate-800">
        <p className="text-lg font-bold">Không tìm thấy bài đọc để in Worksheet A4.</p>
        <Link
          href="/read-pages"
          className="px-4 py-2 rounded-xl bg-[#0066ab] text-white text-sm font-bold hover:opacity-90"
        >
          ← Quay lại danh sách bài đọc
        </Link>
      </div>
    );
  }

  const backHref =
    resolved.sourceTable === 'one_page_articles' ? `/read-pages/${id}` : `/read/${id}`;

  return <PrintableWorksheetA4 article={resolved.article} backHref={backHref} />;
}
