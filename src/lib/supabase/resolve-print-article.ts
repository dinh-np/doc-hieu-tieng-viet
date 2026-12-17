import { createClient } from '@/lib/supabase/server';
import { ARTICLE_SEED_DATA } from '@/lib/supabase/seed';
import { ReadingArticle } from '@/types/article';

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export type ArticleTable = 'one_page_articles' | 'reading_articles';

export interface ResolvedPrintArticle {
  article: ReadingArticle;
  sourceTable: ArticleTable;
}

async function fetchFromTable(
  table: ArticleTable,
  id: string
): Promise<ReadingArticle | null> {
  try {
    const supabase = await createClient();
    const isUuid = UUID_REGEX.test(id);
    const query = supabase.from(table).select('*');
    const { data, error } = await (isUuid
      ? query.eq('id', id)
      : query.eq('slug', id)
    ).maybeSingle();

    if (error || !data) return null;

    const sd = (data as { structured_data?: Record<string, unknown> }).structured_data;
    // Đảm bảo đây là bài đọc 5 bước có step_5_screen_to_paper (không lấy nhầm bài metacognition)
    if (!sd || !sd.step_5_screen_to_paper) return null;

    return data as ReadingArticle;
  } catch {
    return null;
  }
}

/**
 * Truy vấn bài đọc cho trang in Worksheet A4 theo `slug` hoặc `id` (UUID).
 * Thử bảng ưu tiên trước, nếu không thấy sẽ tự động fallback sang bảng còn lại
 * để cả `/read/[id]/print` lẫn `/read-pages/[id]/print` đều không bị 404.
 */
export async function resolvePrintArticle(
  id: string,
  primaryTable: ArticleTable
): Promise<ResolvedPrintArticle | null> {
  const secondaryTable: ArticleTable =
    primaryTable === 'one_page_articles' ? 'reading_articles' : 'one_page_articles';

  const primary = await fetchFromTable(primaryTable, id);
  if (primary) return { article: primary, sourceTable: primaryTable };

  const secondary = await fetchFromTable(secondaryTable, id);
  if (secondary) return { article: secondary, sourceTable: secondaryTable };

  if (id === 'nghich-ly-mat-bao') {
    return { article: ARTICLE_SEED_DATA as ReadingArticle, sourceTable: 'reading_articles' };
  }

  return null;
}
