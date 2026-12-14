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

const SLUG = 'van-7-thuong-nho-muoi-hai-vu-bang';
const TEXT_SOURCE_PATH = path.resolve(
  process.cwd(),
  'data_input',
  'van-7-thuong-nho-muoi-hai-vu-bang.txt'
);

if (!fs.existsSync(TEXT_SOURCE_PATH)) {
  console.error(`❌ Không tìm thấy file nguồn văn bản: ${TEXT_SOURCE_PATH}`);
  console.error(
    '💡 Hãy chạy: python scripts/ocr_docx_to_text.py "<file.docx>" --out "data_input/van-7-thuong-nho-muoi-hai-vu-bang.txt"'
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
      'Mở đầu đoạn trích thật nồng nhiệt! Vũ Bằng khẳng định yêu mùa xuân và tháng Giêng là lẽ tự nhiên của lòng người bằng hàng loạt câu hỏi tu từ kết hợp điệp ngữ "ai bảo được...", "ai cấm được..." gắn với những quy luật vĩnh hằng như non – nước, bướm – hoa, mẹ – con.',
    pedagogical_focus:
      'Cảm nhận giọng văn trữ tình say đắm và tác dụng của phép điệp ngữ kết hợp so sánh quy luật tự nhiên.',
  },
  {
    actor: 'student',
    ask_child_prompt:
      'Tác giả thừa nhận mình cũng yêu sông xanh, núi tím, trăng mới in ngần và mộng ước mơ — nhưng vì sao lại nhấn mạnh "yêu nhất mùa xuân không phải là vì thế"? Con đoán đoạn sau sẽ nói điều gì đặc biệt hơn?',
    pedagogical_focus:
      'Nhận diện cách chuyển ý tài hoa, tạo điểm nhấn để làm nổi bật nét riêng của mùa xuân Bắc Việt.',
  },
  {
    actor: 'parent',
    say_aloud_script:
      'Đây là câu văn nổi tiếng bậc nhất của Vũ Bằng! Chỉ một câu mà hội tụ đủ 5 nét đặc trưng khó trộn lẫn của mùa xuân Bắc Việt – Hà Nội: mưa riêu riêu, gió lành lạnh, tiếng nhạn kêu trong đêm xanh, tiếng trống chèo vọng lại từ thôn xóm xa xa và câu hát huê tình thơ mộng.',
    pedagogical_focus:
      'Khai thác vẻ đẹp đa giác quan (xúc giác, thị giác, thính giác) của cảnh sắc mùa xuân đất Bắc.',
  },
  {
    actor: 'student',
    ask_child_prompt:
      'Giữa khung cảnh đất trời "mang mang" ấy, người yêu cảnh bước ra ngoài cảm thấy lòng mình say sưa điều gì dù không hề uống rượu mạnh?',
    pedagogical_focus:
      'Cảm nhận chiều sâu tâm hồn người yêu thiên nhiên và niềm say mê "sự sống" tinh khôi.',
  },
  {
    actor: 'parent',
    say_aloud_script:
      'Đoạn kết bùng nổ sức sống! Con hãy chú ý hai hình ảnh so sánh tuyệt đẹp cho "nhựa sống ở trong người": căng lên như máu trong lộc loài nai và như mầm non cây cối phải trồi ra thành những cái lá nhỏ li ti "giơ tay vẫy" những cặp uyên ương — vừa giàu chất tạo hình vừa rộn ràng niềm vui sống.',
    pedagogical_focus:
      'Phân tích sức gợi của phép so sánh và nhân hóa miêu tả sự giao hòa giữa con người và mùa xuân.',
  },
];

const HERO_IMAGE_URL = '/images/articles/van-7-thuong-nho-muoi-hai-vu-bang.jpg';

const articlePayload = nfcDeep({
  title: 'Mùa xuân của tôi — Trích "Thương nhớ mười hai" (Vũ Bằng, Ngữ văn 7)',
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
    genre: 'Tùy bút (trích Thương nhớ mười hai — Tháng Giêng mơ về trăng non rét ngọt)',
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
        'Dựa vào nhan đề “Mùa xuân của tôi — Trích Thương nhớ mười hai (Vũ Bằng)” và khung cảnh hoa đào, hoa cải đất Bắc, con hãy dự đoán: Mùa xuân Bắc Việt – Hà Nội trong nỗi nhớ của nhà văn hiện lên qua những âm thanh, tiết trời và cảm xúc rạo rực nào?',
    },
    step_1_think_aloud: {
      paragraphs: RAW_PARAGRAPHS.map((text, idx) => {
        const cfg = PARAGRAPH_COACHING[idx] || {
          actor: idx % 2 === 0 ? 'parent' : 'student',
          pedagogical_focus: 'Cảm nhận tình yêu thiên nhiên và nỗi nhớ quê hương tha thiết của Vũ Bằng.',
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
        word: 'mê luyến',
        compound_slug: 'me-luyen',
        anchor_text:
          'Mê (say đắm) + Luyến (quyến luyến, lưu luyến) → Yêu say đắm, gắn bó thiết tha không rời.',
      },
      {
        word: 'mưa riêu riêu',
        compound_slug: 'mua-rieu-rieu',
        anchor_text:
          'Từ láy gợi hình: làn mưa xuân rất nhỏ, bay lất phất nhẹ nhàng đặc trưng của miền Bắc tháng Giêng.',
      },
      {
        word: 'hát huê tình',
        compound_slug: 'hat-hue-tinh',
        anchor_text:
          'Lối hát giao duyên, hát đối đáp tình tứ của trai gái làng quê Bắc Bộ trong các lễ hội mùa xuân.',
      },
      {
        word: 'mang mang',
        compound_slug: 'mang-mang',
        anchor_text:
          'Từ láy gợi không gian rộng lớn, mờ ảo, mênh mang và bảng lảng chất thơ của đất trời mùa xuân.',
      },
      {
        word: 'thú giang hồ',
        compound_slug: 'thu-giang-ho',
        anchor_text:
          'Niềm vui tự do, phóng khoáng khi dạo bước phiêu du ngắm cảnh non sông trời đất.',
      },
      {
        word: 'nhựa sống',
        compound_slug: 'nhua-song',
        anchor_text:
          'Hình ảnh ẩn dụ chỉ nguồn sinh lực dồi dào, tươi trẻ, căng tràn bên trong con người và vạn vật khi xuân về.',
      },
      {
        word: 'uyên ương',
        compound_slug: 'uyen-uong',
        anchor_text:
          'Loài chim nước luôn đi có đôi có cặp — hình ảnh biểu tượng cho lứa đôi hạnh phúc, gắn bó trong mùa xuân.',
      },
    ],
    keywords: [
      {
        term: 'Mê luyến',
        formula: 'Mê (say mê) + Luyến (quyến luyến)',
        meaning: 'Yêu say đắm, gắn bó tha thiết.',
      },
      {
        term: 'Mưa riêu riêu',
        formula: 'Từ láy gợi hình (đặc sản tiết trời xuân Bắc Bộ)',
        meaning: 'Mưa bụi lất phất nhỏ li ti, dịu nhẹ trên nền gió lành lạnh.',
      },
      {
        term: 'Mang mang',
        formula: 'Từ láy gợi cảm giác không gian',
        meaning: 'Mênh mang, bảng lảng, sâu rộng và đầy chất thơ.',
      },
      {
        term: 'Thú giang hồ',
        formula: 'Giang (sông) + Hồ (hồ) → Phóng khoáng phiêu du',
        meaning: 'Niềm vui tự do, thong dong đi dạo thưởng ngoạn cảnh sắc trời đất.',
      },
      {
        term: 'Uyên ương',
        formula: 'Từ Hán – Việt (đôi chim luôn sánh bước)',
        meaning: 'Hình ảnh biểu tượng cho cặp đôi gắn bó, quấn quýt hạnh phúc.',
      },
    ],
    step_2_graphic_organizer: {
      type: 'cause_and_effect',
      title: 'Bức tranh “Mùa xuân của tôi” & sức sống diệu kì trong tùy bút Vũ Bằng',
      slots: [
        {
          id: 'slot_1',
          label: 'Quy luật tự nhiên của tình yêu mùa xuân và tháng Giêng',
          expected_card_id: 'card_1',
        },
        {
          id: 'slot_2',
          label: '5 nét đặc trưng riêng của mùa xuân Bắc Việt – Hà Nội',
          expected_card_id: 'card_2',
        },
        {
          id: 'slot_3',
          label: 'Cảm xúc của người yêu cảnh giữa trời đất mang mang',
          expected_card_id: 'card_3',
        },
        {
          id: 'slot_4',
          label: 'Sức sống căng trào của con người và cây cỏ khi xuân về',
          expected_card_id: 'card_4',
        },
      ],
      cards: [
        {
          id: 'card_1',
          text: 'Tự nhiên như non thương nước, bướm thương hoa, trăng thương gió, mẹ yêu con — không ai cấm được người mê luyến mùa xuân',
        },
        {
          id: 'card_2',
          text: 'Mưa riêu riêu, gió lành lạnh, tiếng nhạn kêu trong đêm xanh, tiếng trống chèo vọng lại từ thôn xóm xa xa và câu hát huê tình thơ mộng',
        },
        {
          id: 'card_3',
          text: 'Thấy một cái thú giang hồ êm ái như nhung; không cần rượu mạnh mà lòng vẫn say sưa “có lẽ là sự sống!”',
        },
        {
          id: 'card_4',
          text: 'Ngồi yên không chịu được; nhựa sống căng lên như máu trong lộc loài nai, như mầm non trồi ra lá nhỏ li ti giơ tay vẫy cặp uyên ương',
        },
      ],
    },
    step_3_reciprocal_cards: [
      {
        role: 'Predict',
        task: 'Dự đoán xem vì sao ở đoạn 3 Vũ Bằng lại gọi đây là “Mùa xuân của tôi” và nhấn mạnh “mùa xuân Bắc Việt, mùa xuân của Hà Nội”?',
      },
      {
        role: 'Clarify',
        task: 'Giải thích hình ảnh “nhựa sống ở trong người căng lên như máu căng lên trong lộc của loài nai” ở đoạn 5.',
      },
      {
        role: 'Question',
        task: 'Đặt một câu hỏi về lí do tác giả dùng câu cảm thán “không cần uống rượu mạnh cũng như lòng mình say sưa một cái gì đó – có lẽ là sự sống!”',
      },
      {
        role: 'Summarize',
        task: 'Tóm tắt trong 2–3 câu: Mùa xuân Bắc Việt trong đoạn trích hiện lên với vẻ đẹp nào và gợi lên cảm xúc gì trong lòng tác giả?',
      },
    ],
    step_4_qar_questions: [
      {
        id: 'qar_1',
        level: 'right_there',
        level_name: 'Đọc Thẳng (Right There)',
        color_tag: 'amber-500',
        question:
          'Trong đoạn 3, “mùa xuân của tôi – mùa xuân Bắc Việt, mùa xuân của Hà Nội” được tác giả khắc họa bằng những dấu hiệu đặc trưng nào?',
        options: [
          'Nắng chói chang, tiếng ve kêu râm ran và hoa phượng đỏ rực sân trường',
          'Mưa riêu riêu, gió lành lạnh, tiếng nhạn kêu trong đêm xanh, tiếng trống chèo vọng lại từ thôn xóm xa xa và câu hát huê tình',
          'Gió bấc rét buốt, sương muối phủ kín núi đồi và cây cối trút sạch lá',
          'Mưa rào bất chợt, mùi cốm mới làng Vòng và tiếng rao đêm phố cổ',
        ],
        correct_index: 1,
        text_anchor: 'Đoạn 3 — 5 nét đặc trưng của mùa xuân Bắc Việt, Hà Nội',
      },
      {
        id: 'qar_2',
        level: 'think_and_search',
        level_name: 'Suy Luận (Think & Search)',
        color_tag: 'emerald-500',
        question:
          'Việc tác giả sử dụng điệp ngữ “ai bảo được…”, “ai cấm được…” gắn với các cặp non – nước, bướm – hoa, trăng – gió, mẹ – con ở đoạn 1 nhằm mục đích gì?',
        options: [
          'Phê phán những người không thích thời tiết lạnh của tháng Giêng',
          'Khẳng định tình yêu mùa xuân và tháng Giêng là quy luật tự nhiên, vĩnh hằng và sâu nặng của lòng người, không gì có thể ngăn cản được',
          'Kể lại một câu chuyện cổ tích về tình yêu thiên nhiên ở Bắc Việt',
          'So sánh xem giữa mùa xuân và các mùa khác thì mùa nào dài hơn',
        ],
        correct_index: 1,
        text_anchor: 'Đoạn 1 — Biện pháp điệp ngữ khẳng định tình yêu mùa xuân tự nhiên',
      },
      {
        id: 'qar_3',
        level: 'think_and_search',
        level_name: 'Suy Luận (Think & Search)',
        color_tag: 'emerald-500',
        question:
          'Trong đoạn 5, phép so sánh và nhân hóa (“nhựa sống… căng lên như máu căng lên trong lộc của loài nai, như mầm non của cây cối… phải trồi ra thành những cái lá nhỏ li ti giơ tay vẫy những cặp uyên ương”) diễn tả điều gì?',
        options: [
          'Sự mệt mỏi, uể oải của con người khi trời có mưa phùn kéo dài',
          'Cảnh săn bắt hươu nai trong rừng sâu vào dịp đầu năm mới',
          'Sức sống dạt dào, rạo rực, căng tràn không thể kìm nén và sự giao hòa kì diệu giữa tâm hồn con người với thiên nhiên mùa xuân',
          'Quá trình quang hợp của các loài cây lá nhỏ vào buổi sáng sớm',
        ],
        correct_index: 2,
        text_anchor: 'Đoạn 5 — So sánh và nhân hóa sức sống mùa xuân căng trào',
      },
      {
        id: 'qar_4',
        level: 'author_and_me',
        level_name: 'Suy Nghĩ Sâu (Author & Me)',
        color_tag: 'purple-500',
        question:
          'Đọc những dòng văn say đắm về mùa xuân Hà Nội của Vũ Bằng (viết khi tác giả đang sống xa quê hương miền Bắc), em cảm nhận được tình cảm gì ẩn sau từng câu chữ và điều gì ở mùa xuân quê hương em khiến em yêu thích nhất?',
        open_ended: true,
        evaluation_criteria:
          'Cảm nhận được tình yêu thiên nhiên nồng nàn hòa quyện cùng nỗi nhớ quê hương đất Bắc da diết của Vũ Bằng; đồng thời chia sẻ được ít nhất 1–2 hình ảnh, âm thanh hoặc cảm xúc chân thật về mùa xuân nơi em sống.',
      },
    ],
    step_5_screen_to_paper: {
      handwritten_task:
        'Viết một đoạn văn ngắn (6–8 câu) miêu tả “Mùa xuân của em” với ít nhất 2 giác quan (thị giác, thính giác hoặc xúc giác) và 1 biện pháp so sánh hoặc nhân hóa giống phong cách tùy bút Vũ Bằng.',
      offline_books: [
        {
          title: 'Thương nhớ mười hai',
          author: 'Vũ Bằng',
          publisher: 'NXB Văn học',
          highlight:
            'Bản tình ca tuyệt đẹp về thiên nhiên, phong tục và hương sắc 12 tháng miền Bắc viết bằng nỗi nhớ quê hương sâu nặng.',
        },
        {
          title: 'Hà Nội băm sáu phố phường',
          author: 'Thạch Lam',
          publisher: 'NXB Kim Đồng / NXB Văn học',
          highlight:
            'Tập bút ký tài hoa đồng điệu với Vũ Bằng trong tình yêu tha thiết dành cho cảnh sắc và nếp sống thanh lịch của Hà Nội.',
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
