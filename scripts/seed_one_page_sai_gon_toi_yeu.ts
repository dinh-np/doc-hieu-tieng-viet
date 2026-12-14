import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ Thiếu NEXT_PUBLIC_SUPABASE_URL hoặc SUPABASE_SERVICE_ROLE_KEY trong .env.local');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

function nfcDeep<T>(value: T): T {
  if (typeof value === 'string') {
    return value.normalize('NFC') as unknown as T;
  }
  if (Array.isArray(value)) {
    return value.map((item) => nfcDeep(item)) as unknown as T;
  }
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      out[k] = nfcDeep(v);
    }
    return out as T;
  }
  return value;
}

const SLUG = 'van-7-sai-gon-toi-yeu-minh-huong';
const TEXT_SOURCE_PATH = path.resolve(
  process.cwd(),
  'data_input',
  'van-7-sai-gon-toi-yeu-minh-huong.txt'
);

if (!fs.existsSync(TEXT_SOURCE_PATH)) {
  console.error(`❌ Không tìm thấy file nguồn văn bản: ${TEXT_SOURCE_PATH}`);
  console.error(
    '💡 Hãy chạy: python scripts/ocr_docx_to_text.py "<file.docx>" --out "data_input/van-7-sai-gon-toi-yeu-minh-huong.txt"'
  );
  process.exit(1);
}

const RAW_PARAGRAPHS = fs
  .readFileSync(TEXT_SOURCE_PATH, 'utf-8')
  .normalize('NFC')
  .split(/\r?\n\s*\r?\n/)
  .map((p) => p.trim())
  .filter(Boolean);

const CONTENT_RAW = RAW_PARAGRAPHS.join('\n\n');
const WORD_COUNT = CONTENT_RAW.split(/\s+/).filter(Boolean).length;

interface CoachingConfig {
  actor: 'parent' | 'student';
  say_aloud_script?: string;
  ask_child_prompt?: string;
  pedagogical_focus: string;
}

const PARAGRAPH_COACHING: CoachingConfig[] = [
  {
    actor: 'parent',
    say_aloud_script:
      'Đoạn mở đầu tuôn trào tình yêu say đắm qua điệp ngữ “Tôi yêu...” lặp lại liên tiếp 5 lần! Tác giả yêu cả những mảng đối lập rất riêng của Sài Gòn: nắng ngọt – cây mưa bất ngờ, trời ui ui – trong vắt như thủy tinh, phố phường náo động giờ cao điểm – sáng tinh sương tĩnh lặng dưới hàng cây xanh.',
    pedagogical_focus:
      'Nhận diện biện pháp điệp ngữ, liệt kê và nghệ thuật đối lập làm nổi bật tình yêu tha thiết với Sài Gòn.',
  },
  {
    actor: 'student',
    ask_child_prompt:
      'Vì sao khi có người nghĩ mình nói quá (“cường điệu”), tác giả lại mỉm cười dẫn ra hai câu ca dao “Yêu nhau yêu cả đường đi / Ghét nhau ghét cả tông chi họ hàng”?',
    pedagogical_focus:
      'Hiểu cách vận dụng ca dao dân gian một cách hóm hỉnh, duyên dáng để lí giải tình yêu trọn vẹn, bao dung.',
  },
  {
    actor: 'parent',
    say_aloud_script:
      'Đoạn kết khắc họa nét đẹp đáng quý nhất làm nên linh hồn Sài Gòn: sự bao dung, hào phóng, không phân biệt Bắc – Trung – Nam – Hoa – Khơ-me mà “chỉ toàn là người Sài Gòn cả”. Hình ảnh nhân hóa “dang hai cánh tay mở rộng” cho thấy một thành phố ấm áp, sẵn sàng đãi ngộ thân tình những ai siêng năng, chịu khó.',
    pedagogical_focus:
      'Phân tích phép nhân hóa và ca ngợi phong cách sống cởi mở, nghĩa tình, đoàn kết của đất và người Sài Gòn.',
  },
];

const HERO_IMAGE_URL = '/images/articles/van-7-sai-gon-toi-yeu-minh-huong.jpg';

const articlePayload = nfcDeep({
  title: 'Sài Gòn tôi yêu — Tản văn của Minh Hương (Ngữ văn 7)',
  slug: SLUG,
  category: 'ngu_van_7',
  target_grade: 7,
  estimated_minutes: 15,
  page_count: 1,
  hero_image_url: HERO_IMAGE_URL,
  content_raw: CONTENT_RAW,
  is_published: true,
  structured_data: {
    article_type: 'one_page',
    subject: 'Ngữ văn',
    author: 'Minh Hương',
    genre: 'Tùy bút / Tản văn',
    article_meta: {
      slug: SLUG,
      topic: 'ngu_van_7',
      target_grade: 7,
      word_count: WORD_COUNT,
      estimated_minutes: 15,
      page_count: 1,
    },
    step_0_immersion: {
      hero_image_url: HERO_IMAGE_URL,
      prediction_prompt:
        'Dựa vào nhan đề “Sài Gòn tôi yêu — Minh Hương” và bức ảnh đại lộ Sài Gòn rợp bóng cây xanh trong nắng sớm, con hãy dự đoán: Tác giả yêu Sài Gòn ở những khoảnh khắc thời tiết, nhịp sống và nét tính cách con người nào?',
    },
    step_1_think_aloud: {
      paragraphs: RAW_PARAGRAPHS.map((text, idx) => {
        const cfg = PARAGRAPH_COACHING[idx] || {
          actor: idx % 2 === 0 ? 'parent' : 'student',
          pedagogical_focus: 'Cảm nhận tình yêu chân thành với thiên nhiên và con người Sài Gòn.',
        };
        return {
          id: `p${idx + 1}`,
          actor: cfg.actor,
          text,
          parent_coaching: {
            ...(cfg.say_aloud_script ? { say_aloud_script: cfg.say_aloud_script } : {}),
            ...(cfg.ask_child_prompt ? { ask_child_prompt: cfg.ask_child_prompt } : {}),
            pedagogical_focus: cfg.pedagogical_focus,
          },
        };
      }),
    },
    inline_vocabulary: [
      {
        word: 'cây mưa nhiệt đới',
        compound_slug: 'cay-mua',
        anchor_text:
          'Cách nói đậm chất phương ngữ Nam Bộ: những cơn mưa rào nhiệt đới trút xuống bất ngờ, dày hạt và thẳng đứng như những cột mưa.',
      },
      {
        word: 'trái chứng',
        compound_slug: 'trai-chung',
        anchor_text:
          'Thay đổi thất thường, trái ngược đột ngột khó đoán (đang ui ui buồn bã bỗng trong vắt như thủy tinh) — đặc trưng thời tiết Sài Gòn.',
      },
      {
        word: 'dập dìu',
        compound_slug: 'dap-diu',
        anchor_text:
          'Từ láy gợi hình: cảnh xe cộ, người qua lại nối tiếp nhau đông đúc, nhộn nhịp mà nhịp nhàng trên phố phường.',
      },
      {
        word: 'tinh sương',
        compound_slug: 'tinh-suong',
        anchor_text:
          'Lúc sáng sớm tinh mơ khi màn sương còn đọng, không khí mát dịu và trong lành nhất trong ngày.',
      },
      {
        word: 'cường điệu',
        compound_slug: 'cuong-dieu',
        anchor_text:
          'Cường (mạnh, phóng đại) + Điệu (giọng điệu) → Nói quá lên, phóng đại mức độ so với bình thường.',
      },
      {
        word: 'tông chi họ hàng',
        compound_slug: 'tong-chi-ho-hang',
        anchor_text:
          'Tất cả họ hàng, dòng tộc thân thích gần xa — xuất hiện trong câu ca dao nhấn mạnh tình cảm yêu/ghét trọn vẹn.',
      },
      {
        word: 'vô hình trung',
        compound_slug: 'vo-hinh-trung',
        anchor_text:
          'Trong cái không thấy hình dáng → Tự nhiên, không chủ định trước mà hóa thành như vậy (tự lúc nào đã coi Sài Gòn là quê hương).',
      },
    ],
    keywords: [
      {
        term: 'Cây mưa',
        formula: 'Phương ngữ Nam Bộ (gọi cơn mưa lớn bất chợt)',
        meaning: 'Cơn mưa rào nhiệt đới đổ xuống bất ngờ, xối xả rồi tạnh nhanh.',
      },
      {
        term: 'Trái chứng',
        formula: 'Từ ghép gợi tính cách thất thường',
        meaning: 'Biến đổi đột ngột, đỏng đảnh nhưng lại tạo nên nét duyên riêng của thời tiết Sài Gòn.',
      },
      {
        term: 'Tinh sương',
        formula: 'Sáng sớm tinh mơ còn hơi sương',
        meaning: 'Thời khắc sớm mai thanh sạch, mát dịu và yên bình trên những con đường rợp cây xanh.',
      },
      {
        term: 'Cường điệu',
        formula: 'Cường (mạnh, quá) + Điệu (lời nói)',
        meaning: 'Nói phóng đại lên để nhấn mạnh cảm xúc.',
      },
      {
        term: 'Vô hình trung',
        formula: 'Vô (không) + Hình (hình dáng) + Trung (trong)',
        meaning: 'Tự nhiên mà thành, không cố ý nhưng sâu sắc bền chặt.',
      },
    ],
    step_2_graphic_organizer: {
      type: 'cause_and_effect',
      title: 'Những vẻ đẹp làm nên tình yêu “Sài Gòn tôi yêu” của Minh Hương',
      slots: [
        {
          id: 'slot_1',
          label: 'Thiên nhiên & thời tiết “trái chứng” đầy duyên dáng',
          expected_card_id: 'card_1',
        },
        {
          id: 'slot_2',
          label: 'Nhịp sống đa sắc màu (náo động và tĩnh lặng)',
          expected_card_id: 'card_2',
        },
        {
          id: 'slot_3',
          label: 'Tình yêu chân thành, trọn vẹn qua lời ca dao',
          expected_card_id: 'card_3',
        },
        {
          id: 'slot_4',
          label: 'Tấm lòng bao dung, hào phóng của đất và người Sài Gòn',
          expected_card_id: 'card_4',
        },
      ],
      cards: [
        {
          id: 'card_1',
          text: 'Nắng sớm ngọt ngào, chiều lộng gió, cây mưa nhiệt đới bất ngờ; trời đang ui ui bỗng trong vắt lại như thủy tinh',
        },
        {
          id: 'card_2',
          text: 'Phố phường náo động dập dìu giờ cao điểm hòa cùng đêm khuya thưa thớt và sáng tinh sương mát dịu dưới hàng cây xanh',
        },
        {
          id: 'card_3',
          text: 'Dẫn ca dao “Yêu nhau yêu cả đường đi / Ghét nhau ghét cả tông chi họ hàng” để bày tỏ tình yêu không cường điệu',
        },
        {
          id: 'card_4',
          text: 'Không phân biệt Bắc – Trung – Nam – Hoa – Khơ-me; dang hai cánh tay mở rộng đón người trăm nẻo và đãi ngộ thân tình ai chịu khó',
        },
      ],
    },
    step_3_reciprocal_cards: [
      {
        role: 'Predict',
        task: 'Dự đoán xem nếu tác giả chỉ khen Sài Gòn vào những lúc đẹp trời, êm ả mà không nhắc tới “giờ cao điểm náo động” hay “thời tiết trái chứng”, tình yêu trong bài sẽ thay đổi ra sao?',
      },
      {
        role: 'Clarify',
        task: 'Giải thích nét thú vị của cụm từ Nam Bộ “những cây mưa nhiệt đới bất ngờ” và hình ảnh nhân hóa “Sài Gòn bao giờ cũng dang hai cánh tay mở rộng”.',
      },
      {
        role: 'Question',
        task: 'Đặt một câu hỏi vì sao người từ trăm nẻo đất nước sống lâu ở Sài Gòn lại “cứ ngỡ là mình đã sinh ra ở đây và vô hình trung đã thừa nhận nơi đây là quê quán của mình”?',
      },
      {
        role: 'Summarize',
        task: 'Tóm tắt trong 2–3 câu: Qua đoạn trích “Sài Gòn tôi yêu”, Sài Gòn hiện lên với hai vẻ đẹp lớn nào (về thiên nhiên/nhịp sống và về con người)?',
      },
    ],
    step_4_qar_questions: [
      {
        id: 'qar_1',
        level: 'right_there',
        level_name: 'Đọc Thẳng (Right There)',
        color_tag: 'amber-500',
        question:
          'Trong đoạn 1, tác giả Minh Hương đã bày tỏ tình yêu với những nét đối lập nào của thiên nhiên và nhịp sống Sài Gòn?',
        options: [
          'Bốn mùa xuân hạ thu đông rõ rệt với tuyết rơi mùa đông',
          'Nắng sớm ngọt ngào – cây mưa nhiệt đới bất ngờ; trời ui ui buồn bã – trong vắt như thủy tinh; phố phường náo động giờ cao điểm – sáng tinh sương tĩnh lặng, đêm khuya thưa thớt',
          'Cánh đồng lúa chín vàng và những con đò nhỏ trên sông',
          'Rừng núi trập trùng và sương mù dày đặc quanh năm',
        ],
        correct_index: 1,
        text_anchor: 'Đoạn 1 — Các cặp hình ảnh đối lập về thời tiết và nhịp sống Sài Gòn',
      },
      {
        id: 'qar_2',
        level: 'think_and_search',
        level_name: 'Suy Luận (Think & Search)',
        color_tag: 'emerald-500',
        question:
          'Việc tác giả lặp lại điệp ngữ “Tôi yêu...” 5 lần ở đoạn 1 kết hợp trích dẫn câu ca dao “Yêu nhau yêu cả đường đi / Ghét nhau ghét cả tông chi họ hàng” có tác dụng nghệ thuật gì?',
        options: [
          'Tạo nhịp điệu dồn dập, nhấn mạnh tình yêu Sài Gòn tha thiết, chân thành, yêu trọn vẹn cả những nét “trái chứng” hay ồn ào chứ không hề cường điệu',
          'Chứng minh tác giả thuộc rất nhiều câu ca dao tục ngữ dân gian',
          'Phê phán tình trạng kẹt xe dập dìu vào những giờ cao điểm ở thành phố',
          'So sánh Sài Gòn với các thành phố du lịch nổi tiếng khác trên thế giới',
        ],
        correct_index: 0,
        text_anchor: 'Đoạn 1 & Đoạn 2 — Điệp ngữ “Tôi yêu...” và vận dụng ca dao',
      },
      {
        id: 'qar_3',
        level: 'think_and_search',
        level_name: 'Suy Luận (Think & Search)',
        color_tag: 'emerald-500',
        question:
          'Câu văn “Ở trên đất này, không có người Bắc, không có người Trung, người Nam, người Hoa, người Khơ-me... mà chỉ toàn là người Sài Gòn cả” cùng hình ảnh “dang hai cánh tay mở rộng” ca ngợi phẩm chất nào của Sài Gòn?',
        options: [
          'Sự đông đúc và tốc độ xây dựng nhà cao tầng nhanh chóng của đô thị',
          'Tấm lòng bao dung, cởi mở, hòa hợp, đoàn kết mọi vùng miền dân tộc và sự trân trọng, đãi ngộ thân tình dành cho người siêng năng chịu khó',
          'Lịch sử lâu đời của hệ thống cây xanh trên các đại lộ trung tâm',
          'Khí hậu nhiệt đới mát mẻ quanh năm rất dễ sinh sống',
        ],
        correct_index: 1,
        text_anchor: 'Đoạn 3 — Phong cách sống bao dung, nghĩa tình của đất và người Sài Gòn',
      },
      {
        id: 'qar_4',
        level: 'author_and_me',
        level_name: 'Suy Nghĩ Sâu (Author & Me)',
        color_tag: 'purple-500',
        question:
          'Theo em, điều gì ở nơi em đang sinh sống (thiên nhiên, nhịp sống hay tính cách con người) khiến em tự hào và gắn bó nhất? Hãy dùng cấu trúc điệp ngữ “Em yêu...” để chia sẻ 2–3 điều em yêu nhé!',
        open_ended: true,
        evaluation_criteria:
          'Nêu được 2–3 nét đặc trưng cụ thể về cảnh sắc, nhịp sống hoặc con người nơi em sống; thể hiện được tình cảm chân thành, tự hào và có sử dụng cấu trúc điệp ngữ “Em yêu...” mạch lạc.',
      },
    ],
    step_5_screen_to_paper: {
      handwritten_task:
        'Viết một đoạn văn ngắn (6–8 câu) chủ đề “Nơi em sống trong trái tim em”, bắt đầu bằng câu “Em yêu...” và sử dụng ít nhất 1 phép so sánh hoặc nhân hóa giống cách viết giàu cảm xúc của Minh Hương.',
      offline_books: [
        {
          title: 'Sài Gòn năm xưa',
          author: 'Vương Hồng Sển',
          publisher: 'NXB Tổng hợp TP.HCM / NXB Trẻ',
          highlight:
            'Tác phẩm biên khảo – tùy bút đặc sắc giúp hiểu sâu về lịch sử, phong tục và nét tính cách hào sảng của người Sài Gòn xưa.',
        },
        {
          title: 'Hà Nội băm sáu phố phường',
          author: 'Thạch Lam',
          publisher: 'NXB Văn học / NXB Kim Đồng',
          highlight:
            'Tuyệt phẩm viết về tình yêu Hà Nội, rất hay để đọc song song và cảm nhận nét duyên riêng của hai thành phố lớn đất Việt.',
        },
      ],
    },
  },
});

async function main() {
  console.log(
    `🚀 Đang upsert bài đọc 1 trang "${SLUG}" (${RAW_PARAGRAPHS.length} đoạn, ${WORD_COUNT} từ) vào public.one_page_articles...`
  );

  const { data, error } = await supabase
    .from('one_page_articles')
    .upsert(articlePayload, { onConflict: 'slug' })
    .select('id, title, slug, category, target_grade, estimated_minutes, page_count, is_published')
    .single();

  if (error) {
    console.error('❌ Lỗi khi upsert vào one_page_articles:', error);
    process.exit(1);
  }

  console.log('✅ Upsert thành công:', data);
}

main().catch((err) => {
  console.error('❌ Lỗi không mong đợi:', err);
  process.exit(1);
});
