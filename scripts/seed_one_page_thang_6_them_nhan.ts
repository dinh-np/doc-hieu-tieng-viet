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

const SLUG = 'van-7-thang-6-them-nhan-vu-bang';
const TEXT_SOURCE_PATH = path.resolve(
  process.cwd(),
  'data_input',
  'van-7-thang-6-them-nhan-vu-bang.txt'
);

if (!fs.existsSync(TEXT_SOURCE_PATH)) {
  console.error(`❌ Không tìm thấy file nguồn văn bản: ${TEXT_SOURCE_PATH}`);
  console.error(
    '💡 Hãy chạy: python scripts/ocr_docx_to_text.py "<file.docx>" --out "data_input/van-7-thang-6-them-nhan-vu-bang.txt"'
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
      'Đoạn mở đầu mang đậm chất tùy bút Vũ Bằng: chỉ từ một hình ảnh hiện tại ("gặp ai ăn nhãn") mà kí ức tháng Sáu xưa ùa về sống động. Cách nói quá hóm hỉnh "trời sầu đất thảm, quỷ khốc, thần kinh!" cùng rặng nhãn sum sê che lấp cả bầu trời khiến ta cảm nhận ngay độ ngon khó cưỡng của nhãn Hưng Yên, nhãn Cót.',
    pedagogical_focus:
      'Nhận diện mạch hồi tưởng của cái tôi trữ tình và hiệu quả của biện pháp tu từ nói quá.',
  },
  {
    actor: 'student',
    ask_child_prompt:
      'Vũ Bằng đã so sánh cảm giác "say nhãn" với điều gì? Con hãy tìm điểm khác nhau thú vị giữa miếng long nhãn Lạng Sơn và những quả nhãn lồng, nhãn điếc ăn hằng ngày nhé!',
    pedagogical_focus:
      'Phân tích phép so sánh tinh tế, vốn am hiểu tường tận về sản vật và cách thưởng thức chè sen ngày oi bức.',
  },
  {
    actor: 'parent',
    say_aloud_script:
      'Đoạn kết là đỉnh cao cảm xúc của đoạn trích! Từ quả nhãn bé nhỏ, tác giả mở rộng thành tình yêu đất nước tha thiết qua điệp ngữ "Tôi yêu..." và một chuỗi dài đặc sản quê hương đi vào ca dao tục ngữ — đọc lên nghe như bản nhạc tự hào về non sông gấm vóc.',
    pedagogical_focus:
      'Cảm nhận sự thăng hoa từ tình yêu ẩm thực đến tình yêu quê hương, đất nước qua biện pháp điệp ngữ và liệt kê.',
  },
];

const HERO_IMAGE_URL = '/images/articles/van-7-thang-6-them-nhan-vu-bang.jpg';

const articlePayload = nfcDeep({
  title: 'Tháng Sáu thèm nhãn Hưng Yên — Tùy bút của Vũ Bằng (Ngữ văn 7)',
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
    author: 'Vũ Bằng',
    genre: 'Tùy bút / Tản văn (trích Thương nhớ mười hai)',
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
        'Dựa vào nhan đề “Tháng Sáu thèm nhãn Hưng Yên — Vũ Bằng”, con hãy dự đoán: Ngoài hương vị ngọt thơm của trái nhãn tháng Sáu, tác giả còn gửi gắm nỗi nhớ và tình cảm sâu nặng gì qua đoạn tùy bút này?',
    },
    step_1_think_aloud: {
      paragraphs: RAW_PARAGRAPHS.map((text, idx) => {
        const cfg = PARAGRAPH_COACHING[idx] || {
          actor: idx % 2 === 0 ? 'parent' : 'student',
          pedagogical_focus: 'Cảm nhận chất trữ tình và tình yêu quê hương trong tùy bút Vũ Bằng.',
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
        word: 'trảy nhãn',
        compound_slug: 'tray-nhan',
        anchor_text:
          'Từ thuần Việt (phương ngữ Bắc Bộ): hái, bẻ từng chùm quả nhãn ngay trên cây.',
      },
      {
        word: 'sum sê',
        compound_slug: 'sum-se',
        anchor_text:
          'Từ láy gợi hình: cành lá và chùm quả mọc rậm rạp, xanh tốt, đan dày che rợp cả một khoảng trời.',
      },
      {
        word: '“gia dụng”',
        compound_slug: 'gia-dung',
        anchor_text:
          'Gia (nhà, gia đình) + Dụng (dùng) → Dùng riêng trong gia đình; đặt trong ngoặc kép mang sắc thái hóm hỉnh chỉ việc mua hẳn nhiều cây nhãn ăn dần cả mùa.',
      },
      {
        word: 'ngọt lừ lừ',
        compound_slug: 'ngot-lu-lu',
        anchor_text:
          'Vị ngọt đậm, đằm thắm, lan tỏa từ từ êm dịu khiến người ăn như chếnh choáng say.',
      },
      {
        word: 'long nhãn',
        compound_slug: 'long-nhan',
        anchor_text:
          'Cùi nhãn đã bóc bỏ vỏ, tách hạt rồi sấy khô thành màu vàng cánh gián, vừa làm món ăn ngọt vừa là vị thuốc quý.',
      },
      {
        word: 'nhãn lồng, nhãn điếc',
        compound_slug: 'nhan-long',
        anchor_text:
          'Những giống nhãn quý nổi tiếng cùi dày toàn diện, giòn ngọt, hạt nhỏ (nhãn điếc có hạt lép xíu), rất hợp bóc cùi lồng hạt sen nấu chè.',
      },
      {
        word: 'trời sầu đất thảm, quỷ khốc, thần kinh',
        compound_slug: 'quy-khoc-than-kinh',
        anchor_text:
          'Thành ngữ gốc Hán (quỷ khóc, thần khiếp sợ) được Vũ Bằng vận dụng theo lối nói quá đầy hóm hỉnh để nhấn mạnh độ ngon tuyệt đỉnh của nhãn Hưng Yên, nhãn Cót.',
      },
    ],
    keywords: [
      {
        term: 'Trảy nhãn',
        formula: 'Từ thuần Việt (hành động thu hoạch quả)',
        meaning: 'Hái, bẻ từng chùm quả nhãn chín trên cây.',
      },
      {
        term: 'Sum sê',
        formula: 'Từ láy gợi hình',
        meaning: 'Cành lá và chùm quả mọc dày đặc, um tùm che rợp cả bầu trời.',
      },
      {
        term: 'Gia dụng',
        formula: 'Gia (gia đình) + Dụng (sử dụng)',
        meaning: 'Mua sắm để dùng riêng trong nhà (cách nói hóm hỉnh khi mua cả năm mười cây nhãn).',
      },
      {
        term: 'Long nhãn',
        formula: 'Long (rồng / cùi sấy quý) + Nhãn (quả nhãn)',
        meaning: 'Cùi nhãn tách hạt sấy khô, thơm ngọt và có thể dùng nấu chè hoặc làm thuốc.',
      },
      {
        term: 'Quỷ khốc, thần kinh',
        formula: 'Quỷ khốc (quỷ khóc) + Thần kinh (thần sợ hãi)',
        meaning: 'Cách nói quá hóm hỉnh cực tả sự ngon tuyệt vời đến mức khó tin.',
      },
    ],
    step_2_graphic_organizer: {
      type: 'cause_and_effect',
      title: 'Mạch cảm xúc từ trái nhãn tháng Sáu đến tình yêu đất nước',
      slots: [
        {
          id: 'slot_1',
          label: 'Kí ức mùa nhãn tháng Sáu xưa ở Hà Nội',
          expected_card_id: 'card_1',
        },
        {
          id: 'slot_2',
          label: 'Cảm giác “say nhãn” đầy thi vị của tác giả',
          expected_card_id: 'card_2',
        },
        {
          id: 'slot_3',
          label: 'Phân biệt long nhãn Lạng Sơn và nhãn lồng, nhãn điếc',
          expected_card_id: 'card_3',
        },
        {
          id: 'slot_4',
          label: 'Tình yêu quê hương, đất nước thăng hoa ở đoạn kết',
          expected_card_id: 'card_4',
        },
      ],
      cards: [
        {
          id: 'card_1',
          text: 'Ông Hương Tam mời mua cây nhãn; rặng nhãn Hưng Yên, nhãn Cót sum sê che trời; nhiều nhà mua năm mười cây “gia dụng” ăn hết mùa',
        },
        {
          id: 'card_2',
          text: 'Ví như say rượu nếp cẩm: uống vào ngọt lừ lừ, say nhè nhẹ, êm đềm, lơ mơ hai ba ngày',
        },
        {
          id: 'card_3',
          text: 'Long nhãn Lạng Sơn cùi dày phần trên, mỏng phía dưới; nhãn lồng, nhãn điếc cùi dày toàn diện, thường lồng hạt sen nấu chè chiều oi bức',
        },
        {
          id: 'card_4',
          text: 'Yêu đất nước giàu sản vật và yêu con người Việt Nam đã đưa thức ngon vùng miền vào ca dao tục ngữ lưu truyền muôn đời',
        },
      ],
    },
    step_3_reciprocal_cards: [
      {
        role: 'Predict',
        task: 'Dự đoán xem vì sao ở cuối bài viết về quả nhãn, Vũ Bằng lại nhắc đến rất nhiều đặc sản khác trên khắp đất nước (cam Xã Đoài, xoài Bình Định, bưởi Đoan Hùng, nhút Thanh Chương...)?',
      },
      {
        role: 'Clarify',
        task: 'Giải thích ý nghĩa thú vị của câu “quả là... trời sầu đất thảm, quỷ khốc, thần kinh!” và dấu ngoặc kép ở từ “gia dụng” trong đoạn 1.',
      },
      {
        role: 'Question',
        task: 'Đặt một câu hỏi về sự khác biệt hình dáng miếng cùi giữa long nhãn Lạng Sơn với nhãn lồng, nhãn điếc mà tác giả quan sát tỉ mỉ trong đoạn 2.',
      },
      {
        role: 'Summarize',
        task: 'Tóm tắt trong 2–3 câu: Đoạn tùy bút “Tháng Sáu thèm nhãn Hưng Yên” thể hiện vẻ đẹp gì của trái nhãn và tình cảm gì của nhà văn Vũ Bằng?',
      },
    ],
    step_4_qar_questions: [
      {
        id: 'qar_1',
        level: 'right_there',
        level_name: 'Đọc Thẳng (Right There)',
        color_tag: 'amber-500',
        question:
          'Theo quan sát của tác giả ở đoạn 2, miếng long nhãn làm bằng nhãn Lạng Sơn có đặc điểm gì khác với nhãn lồng, nhãn điếc ăn hằng ngày?',
        options: [
          'Long nhãn Lạng Sơn có hạt to hơn và vị chua thanh hơn nhãn lồng',
          'Long nhãn Lạng Sơn có cùi dày ở phần trên, mỏng về phía dưới; còn nhãn lồng, nhãn điếc cùi dày toàn diện, thường bóc ra lồng hạt sen nấu chè',
          'Long nhãn Lạng Sơn chỉ bán ở Hà Nội còn nhãn lồng chỉ có ở Lạng Sơn',
          'Long nhãn Lạng Sơn không bao giờ làm người ăn bị say nhãn',
        ],
        correct_index: 1,
        text_anchor: 'Đoạn 2 — Quan sát miếng long nhãn Lạng Sơn và nhãn lồng, nhãn điếc',
      },
      {
        id: 'qar_2',
        level: 'think_and_search',
        level_name: 'Suy Luận (Think & Search)',
        color_tag: 'emerald-500',
        question:
          'Biện pháp tu từ so sánh cảm giác “say nhãn” với “say rượu nếp cẩm” (ngọt lừ lừ, say nhè nhẹ, say êm đềm, say lơ mơ) có tác dụng gì?',
        options: [
          'Cảnh báo người đọc không nên ăn nhãn vì nhãn có chứa cồn như rượu',
          'Gợi tả cụ thể, tinh tế dư vị ngọt ngào, dịu êm và sức quyến rũ khó quên của trái nhãn tháng Sáu trong kí ức tác giả',
          'Chứng minh rượu nếp cẩm ngon hơn và đắt tiền hơn quả nhãn',
          'Giải thích nguyên nhân khoa học khiến ăn nhãn bị nóng trong người',
        ],
        correct_index: 1,
        text_anchor: 'Đoạn 2 — Phép so sánh cảm giác say nhãn',
      },
      {
        id: 'qar_3',
        level: 'think_and_search',
        level_name: 'Suy Luận (Think & Search)',
        color_tag: 'emerald-500',
        question:
          'Ở đoạn 3, việc tác giả kết hợp điệp ngữ “Tôi yêu...” với phép liệt kê hàng loạt đặc sản vùng miền (cam Xã Đoài, xoài Bình Định, bưởi Đoan Hùng, nhãn Hưng Yên, tương Bần, cá rô Đầm Sét...) nhằm thể hiện điều gì?',
        options: [
          'Giới thiệu thực đơn các món ăn đắt đỏ nhất ở nhà hàng Hà Nội',
          'Khắc họa sự giàu đẹp, phong phú của sản vật quê hương và bày tỏ lòng tự hào, tình yêu tha thiết với đất nước, con người và kho tàng văn hóa dân gian Việt Nam',
          'So sánh xem đặc sản vùng nào ngon nhất trong tất cả các tỉnh thành',
          'Kể lại hành trình du lịch xuyên Việt của tác giả vào mùa hè',
        ],
        correct_index: 1,
        text_anchor: 'Đoạn 3 — Điệp ngữ “Tôi yêu...” và liệt kê đặc sản dân gian',
      },
      {
        id: 'qar_4',
        level: 'author_and_me',
        level_name: 'Suy Nghĩ Sâu (Author & Me)',
        color_tag: 'purple-500',
        question:
          'Từ câu văn “Tôi yêu đất nước tôi vì mỗi vùng có những con cá lá rau, những hoa thơm trái ngọt nổi tiếng...”, em hãy kể tên 1–2 đặc sản ở quê hương em (hoặc vùng miền em từng đến) và chia sẻ cảm xúc tự hào của em về thức quà ấy!',
        open_ended: true,
        evaluation_criteria:
          'Nêu được tên 1–2 đặc sản cụ thể gắn với địa danh (ví dụ: cốm Làng Vòng, vải thiều Lục Ngạn, bưởi Năm Roi, bánh pía Sóc Trăng...), mô tả ngắn nét đặc trưng về hương vị/hình ảnh và bày tỏ tình cảm yêu mến, tự hào về quê hương.',
      },
    ],
    step_5_screen_to_paper: {
      handwritten_task:
        'Viết một đoạn văn ngắn (6–8 câu) chia sẻ cảm nhận của em về một loại trái cây mùa hè hoặc đặc sản quê hương em yêu thích, trong đó có sử dụng ít nhất 1 phép so sánh và 1 phép liệt kê giống phong cách tùy bút Vũ Bằng.',
      offline_books: [
        {
          title: 'Thương nhớ mười hai',
          author: 'Vũ Bằng',
          publisher: 'NXB Văn học',
          highlight:
            'Tác phẩm tùy bút bất hủ viết về vẻ đẹp thiên nhiên, phong tục và sản vật mười hai tháng đất Bắc bằng nỗi nhớ quê hương da diết.',
        },
        {
          title: 'Miếng ngon Hà Nội',
          author: 'Vũ Bằng',
          publisher: 'NXB Văn học',
          highlight:
            'Tập tùy bút đặc sắc ca ngợi nghệ thuật ẩm thực tinh tế của người Hà Nội qua ngòi bút tài hoa, giàu cảm xúc.',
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
