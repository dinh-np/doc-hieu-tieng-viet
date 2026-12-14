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

const SLUG = 'van-7-ve-giua-khu-vuon-cua-me-trinh-bich-thuy';
const TEXT_SOURCE_PATH = path.resolve(
  process.cwd(),
  'data_input',
  'van-7-ve-giua-khu-vuon-cua-me-trinh-bich-thuy.txt'
);

if (!fs.existsSync(TEXT_SOURCE_PATH)) {
  console.error(`❌ Không tìm thấy file nguồn văn bản: ${TEXT_SOURCE_PATH}`);
  console.error(
    '💡 Hãy chạy: python scripts/ocr_docx_to_text.py "<file.docx>" --out "data_input/van-7-ve-giua-khu-vuon-cua-me-trinh-bich-thuy.txt"'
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
      'Chỉ một câu mở đầu mà đã mở ra cả một không gian thư thái: giàn bầu gió chiều mát rượi, chén nước chè và giọng kể chuyện quê nhà của mẹ — đối lập hoàn toàn với những ngày tất bật ngoài cuộc sống.',
    pedagogical_focus: 'Cảm nhận không gian bình yên mở đầu mạch cảm xúc của tản văn.',
  },
  {
    actor: 'student',
    ask_child_prompt:
      'Khi đã nhiều tuổi và đi qua hơn nửa đời vất vả nuôi con, khu vườn đóng vai trò đặc biệt gì trong cuộc sống hằng ngày của mẹ?',
    pedagogical_focus: 'Nhận diện biện pháp nhân hóa ("Khu vườn trở thành người bạn sớm chiều của mẹ").',
  },
  {
    actor: 'parent',
    say_aloud_script:
      'Đoạn 3 miêu tả khu vườn nhỏ mà đẹp như một bức tranh có hồn! Con hãy chú ý phép nhân hóa cực kỳ dịu dàng: "từng chiếc lá nụ hoa như cũng biết reo cười, trò chuyện" và "mấy cây chanh, gốc chuối, bụi gừng cuối vườn cũng thương mẹ mà lớn nhanh" — vì mẹ đã gửi trọn nỗi nhớ thương con cái vào từng gốc cây.',
    pedagogical_focus:
      'Phân tích nghệ thuật liệt kê kết hợp nhân hóa làm nổi bật tình yêu thương của mẹ thấm vào từng loài cây.',
  },
  {
    actor: 'student',
    ask_child_prompt:
      'Khi trở về với khu vườn của mẹ, nhân vật "tôi" thích làm những việc giản dị nào để xua tan nắng nóng, bụi bặm và chia sẻ cùng mẹ?',
    pedagogical_focus: 'Đọc tìm các chi tiết đa giác quan (mát lạnh nước giếng, hương thoang thoảng hoa thiên lý, tặng áo mới).',
  },
  {
    actor: 'parent',
    say_aloud_script:
      'Câu văn "Dù ngoài kia có sóng gió bao nhiêu thì với tôi, vườn của mẹ vẫn là nơi bình yên nhất" dùng hình ảnh ẩn dụ "sóng gió" để chỉ những vất vả, thử thách cuộc đời — còn khu vườn của mẹ chính là bến đỗ ân tình luôn chờ con trở về.',
    pedagogical_focus: 'Hiểu phép ẩn dụ "sóng gió" và ý nghĩa điểm tựa tinh thần của mái ấm gia đình.',
  },
  {
    actor: 'student',
    ask_child_prompt:
      'Đoạn kết dùng những câu văn ngắn kết hợp phép so sánh cuối bài ("Như vườn mẹ vẫn luôn đong đầy yêu thương...") để gợi lên dư âm cảm xúc gì trong lòng người đọc?',
    pedagogical_focus: 'Cảm nhận dư âm dịu dàng, sâu lắng của hình ảnh khu vườn đồng nhất với trái tim người mẹ.',
  },
];

const HERO_IMAGE_URL = '/images/articles/van-7-ve-giua-khu-vuon-cua-me-trinh-bich-thuy.jpg';

const articlePayload = nfcDeep({
  title: 'Về giữa khu vườn của mẹ — Tản văn của Trịnh Bích Thủy (Ngữ văn 7)',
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
    author: 'Trịnh Bích Thủy',
    genre: 'Tản văn',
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
        'Dựa vào nhan đề “Về giữa khu vườn của mẹ — Trịnh Bích Thủy” và bức ảnh khu vườn xanh mướt luống rau, giàn bầu, con hãy dự đoán: Khu vườn nhỏ của mẹ mang vẻ đẹp gì và có ý nghĩa tinh thần thế nào với người con đi xa?',
    },
    step_1_think_aloud: {
      paragraphs: RAW_PARAGRAPHS.map((text, idx) => {
        const cfg = PARAGRAPH_COACHING[idx] || {
          actor: idx % 2 === 0 ? 'parent' : 'student',
          pedagogical_focus: 'Cảm nhận tình mẫu tử sâu lắng qua hình ảnh khu vườn quê nhà.',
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
        word: 'tất bật',
        compound_slug: 'tat-bat',
        anchor_text:
          'Từ láy gợi nhịp sống hối hả, bận rộn, vội vã mưu sinh nơi phố thị.',
      },
      {
        word: 'quanh quẩn',
        compound_slug: 'quanh-quan',
        anchor_text:
          'Từ láy chỉ sự đi lại loanh quanh trong phạm vi gần gũi (trong nhà, ngoài vườn, đầu xóm) của người mẹ tuổi xế chiều.',
      },
      {
        word: 'lúc lỉu',
        compound_slug: 'luc-liu',
        anchor_text:
          'Từ láy gợi hình: trái bầu, trái mướp mọc rất sai, nặng trĩu từng chùm trên giàn.',
      },
      {
        word: 'xanh um',
        compound_slug: 'xanh-um',
        anchor_text:
          'Màu xanh đậm, rậm rạp, mướt mát và tràn đầy sức sống của các vạt rau cải, rau húng.',
      },
      {
        word: 'đơn sơ',
        compound_slug: 'don-so',
        anchor_text:
          'Đơn (đơn giản) + Sơ (mộc mạc) → Giản dị, mộc mạc, không cầu kì nhưng chứa đựng niềm vui chân thành.',
      },
      {
        word: 'thoang thoảng',
        compound_slug: 'thoang-thoang',
        anchor_text:
          'Từ láy gợi mùi hương dịu nhẹ của giàn hoa thiên lý bay phảng phất trong làn gió chiều.',
      },
      {
        word: 'chan chứa ân tình',
        compound_slug: 'chan-chua-an-tinh',
        anchor_text:
          'Tràn đầy, đong đầy tình yêu thương sâu nặng và nghĩa tình ấm áp của người mẹ dành cho con.',
      },
    ],
    keywords: [
      {
        term: 'Tất bật',
        formula: 'Từ láy gợi trạng thái bận rộn',
        meaning: 'Hối hả, vội vã với nhiều công việc lo toan hằng ngày.',
      },
      {
        term: 'Lúc lỉu',
        formula: 'Từ láy gợi hình (cây sai quả)',
        meaning: 'Nhiều quả mọc dày, trĩu nặng đung đưa trên giàn.',
      },
      {
        term: 'Đơn sơ',
        formula: 'Đơn (giản đơn) + Sơ (mộc mạc)',
        meaning: 'Mộc mạc, bình dị, thanh thản (niềm hạnh phúc giản dị của mẹ).',
      },
      {
        term: 'Thoang thoảng',
        formula: 'Từ láy gợi cảm giác khứu giác',
        meaning: 'Hương hoa thơm dịu nhẹ, phảng phất trong gió.',
      },
      {
        term: 'Ân tình',
        formula: 'Ân (ơn nghĩa) + Tình (tình cảm yêu thương)',
        meaning: 'Tình cảm sâu nặng, gắn bó và đầy yêu thương trong gia đình.',
      },
    ],
    step_2_graphic_organizer: {
      type: 'cause_and_effect',
      title: 'Khu vườn của mẹ — Bến đỗ bình yên và yêu thương',
      slots: [
        {
          id: 'slot_1',
          label: 'Mẹ tuổi già và khu vườn — “người bạn sớm chiều” (Đoạn 2)',
          expected_card_id: 'card_1',
        },
        {
          id: 'slot_2',
          label: 'Vẻ đẹp tươi tốt, có hồn của khu vườn nhỏ (Đoạn 3)',
          expected_card_id: 'card_2',
        },
        {
          id: 'slot_3',
          label: 'Niềm vui bình yên của người con khi trở về (Đoạn 1 & 4)',
          expected_card_id: 'card_3',
        },
        {
          id: 'slot_4',
          label: 'Ý nghĩa thiêng liêng của vườn mẹ trước “sóng gió” cuộc đời (Đoạn 5–6)',
          expected_card_id: 'card_4',
        },
      ],
      cards: [
        {
          id: 'card_1',
          text: 'Hơn nửa đời vất vả nuôi con đã qua, mẹ quanh quẩn trong nhà ngoài vườn, gửi trọn thương nhớ vào từng loài cây tự tay trồng',
        },
        {
          id: 'card_2',
          text: 'Bầu mướp sai lúc lỉu, cải húng xanh um, ớt cà lung linh; lá hoa như biết reo cười, cây chanh chuối gừng thương mẹ mà lớn nhanh',
        },
        {
          id: 'card_3',
          text: 'Múc gàu nước giếng mát lạnh, ngồi dưới giàn bầu, giàn hoa thiên lý uống nước chè, tặng mẹ áo mới và kể vui buồn phố thị',
        },
        {
          id: 'card_4',
          text: 'Là nơi bình yên nhất lưu giữ tuổi thơ êm đềm, luôn đong đầy yêu thương và bữa cơm quê chan chứa ân tình chờ đàn con cháu trở về',
        },
      ],
    },
    step_3_reciprocal_cards: [
      {
        role: 'Predict',
        task: 'Dự đoán xem vì sao ở đoạn 3 tác giả lại nói “Bao thương nhớ mẹ lại gửi vào khu vườn” và sau đó cây cối trong vườn đều tươi tốt đến lạ?',
      },
      {
        role: 'Clarify',
        task: 'Giải thích ý nghĩa ẩn dụ của từ “sóng gió” trong câu: “Dù ngoài kia có sóng gió bao nhiêu thì với tôi, vườn của mẹ vẫn là nơi bình yên nhất.”',
      },
      {
        role: 'Question',
        task: 'Đặt một câu hỏi về tác dụng của hình ảnh nhân hóa “từng chiếc lá nụ hoa như cũng biết reo cười, trò chuyện” và “cũng thương mẹ mà lớn nhanh”.',
      },
      {
        role: 'Summarize',
        task: 'Tóm tắt trong 2–3 câu: Qua hình ảnh khu vườn, bài tản văn “Về giữa khu vườn của mẹ” ca ngợi vẻ đẹp nào của người mẹ và tình cảm gì của người con?',
      },
    ],
    step_4_qar_questions: [
      {
        id: 'qar_1',
        level: 'right_there',
        level_name: 'Đọc Thẳng (Right There)',
        color_tag: 'amber-500',
        question:
          'Trong đoạn 3, những loài cây trái và rau hoa nào xuất hiện tươi tốt trong khu vườn nhỏ của mẹ?',
        options: [
          'Rừng thông, đồi chè, cây phong lá đỏ và hoa anh đào',
          'Giàn bầu, giàn mướp trái sai lúc lỉu; vạt cải, rau húng xanh um; hàng ớt, hàng cà; cây chanh, gốc chuối, bụi gừng và những khóm hoa rạng rỡ',
          'Cây sấu, cây bằng lăng, cây phượng vĩ và hoa móng rồng ven phố',
          'Cánh đồng lúa nếp non và vừng sen rộng lớn giữa hồ',
        ],
        correct_index: 1,
        text_anchor: 'Đoạn 3 — Liệt kê sinh động các loài cây trái trong khu vườn của mẹ',
      },
      {
        id: 'qar_2',
        level: 'think_and_search',
        level_name: 'Suy Luận (Think & Search)',
        color_tag: 'emerald-500',
        question:
          'Biện pháp nhân hóa trong các câu “Khu vườn trở thành người bạn sớm chiều của mẹ”, “từng chiếc lá nụ hoa như cũng biết reo cười, trò chuyện”, “cây chanh, gốc chuối, bụi gừng… cũng thương mẹ mà lớn nhanh” có tác dụng gì?',
        options: [
          'Giải thích kĩ thuật bón phân và tưới nước giúp cây nhanh lớn',
          'Làm khu vườn hiện lên sống động, gần gũi có tâm hồn; qua đó thể hiện sự chăm chút cần mẫn, tấm lòng nhân hậu của mẹ và tình cảm gắn bó giữa mẹ với khu vườn',
          'Chứng minh cây cối trong vườn nhà mẹ có thể nói chuyện bằng tiếng người',
          'So sánh khu vườn nhỏ ở quê với công viên rộng lớn ở thành phố',
        ],
        correct_index: 1,
        text_anchor: 'Đoạn 2 & Đoạn 3 — Phép nhân hóa khu vườn và cây cỏ',
      },
      {
        id: 'qar_3',
        level: 'think_and_search',
        level_name: 'Suy Luận (Think & Search)',
        color_tag: 'emerald-500',
        question:
          'Vì sao với nhân vật “tôi”, “vườn của mẹ vẫn là nơi bình yên nhất” dù ngoài kia có bao nhiêu “sóng gió”?',
        options: [
          'Vì ở vườn mẹ không bao giờ có nắng nóng hay gió bão',
          'Vì ở đó lưu giữ tuổi thơ êm đềm, luôn có mẹ dịu dàng chờ đợi, sẻ chia vui buồn và có bữa cơm quê chan chứa ân tình giúp con được chữa lành sau mọi lo toan tất bật',
          'Vì nhân vật “tôi” chỉ thích ăn rau cải, bầu bí do mẹ trồng',
          'Vì ở thành phố không có giàn hoa thiên lý và giếng nước',
        ],
        correct_index: 1,
        text_anchor: 'Đoạn 4, 5 & 6 — Khu vườn của mẹ là bến đỗ bình yên và yêu thương',
      },
      {
        id: 'qar_4',
        level: 'author_and_me',
        level_name: 'Suy Nghĩ Sâu (Author & Me)',
        color_tag: 'purple-500',
        question:
          'Đọc hình ảnh người mẹ cười thật hiền với “niềm hạnh phúc đơn sơ và lòng lại trông ngóng con cháu về chơi”, em cảm nhận thế nào về tình yêu thương thầm lặng của cha mẹ/ông bà và em sẽ làm gì để luôn mang lại niềm vui giản dị cho người thân?',
        open_ended: true,
        evaluation_criteria:
          'Bày tỏ được lòng biết ơn, thấu hiểu tình thương vô điều kiện của cha mẹ/ông bà và nêu được những việc làm cụ thể, chân thành hằng ngày (trò chuyện, hỏi thăm, phụ giúp việc nhà, chăm cây cùng ông bà/bố mẹ, trân trọng những bữa cơm gia đình).',
      },
    ],
    step_5_screen_to_paper: {
      handwritten_task:
        'Viết một đoạn văn ngắn (6–8 câu) miêu tả một góc nhỏ bình yên gắn với gia đình em (như khu vườn của ông bà, ban công trồng cây hay gian bếp của mẹ), trong đó có sử dụng ít nhất 1 phép nhân hóa giống tản văn “Về giữa khu vườn của mẹ”.',
      offline_books: [
        {
          title: 'Vừa nhắm mắt vừa mở cửa sổ',
          author: 'Nguyễn Ngọc Thuần',
          publisher: 'NXB Trẻ',
          highlight:
            'Khu vườn tuổi thơ kỳ diệu nơi từng loài hoa, chiếc lá gắn kết tình yêu thương sâu sắc giữa hai cha con.',
        },
        {
          title: 'Hương rừng Cà Mau',
          author: 'Sơn Nam',
          publisher: 'NXB Trẻ',
          highlight:
            'Những trang văn giàu tình quê, ca ngợi vẻ đẹp mộc mạc của thiên nhiên vườn tược và con người Nam Bộ nghĩa tình.',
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
