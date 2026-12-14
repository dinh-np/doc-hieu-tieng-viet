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

const SLUG = 'van-7-thang-ba-ret-nang-ban-vu-bang';
const TEXT_SOURCE_PATH = path.resolve(
  process.cwd(),
  'data_input',
  'van-7-thang-ba-ret-nang-ban-vu-bang.txt'
);

if (!fs.existsSync(TEXT_SOURCE_PATH)) {
  console.error(`❌ Không tìm thấy file nguồn văn bản: ${TEXT_SOURCE_PATH}`);
  console.error(
    '💡 Hãy chạy: python scripts/ocr_docx_to_text.py "<file.docx>" --out "data_input/van-7-thang-ba-ret-nang-ban-vu-bang.txt"'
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
      'Chỉ hai câu mở đầu đã gợi ngay tính chất "kỳ ảo" khó đoán của tháng Ba đất Bắc: bảo còn rét cũng không đúng, bảo hết rét rồi cũng chẳng đúng — đặt ra sự tò mò ngay lập tức cho người đọc.',
    pedagogical_focus: 'Nhận diện luận điểm mở đầu nêu đặc điểm giao mùa kỳ ảo của tháng Ba.',
  },
  {
    actor: 'student',
    ask_child_prompt:
      'Trong buổi sáng tháng Ba ở đoạn 2, con hãy tìm các hình ảnh so sánh ("trời trong như...", "đất sạch như...") và tác dụng kì diệu của sương móc ban đêm lên phố phường nhé!',
    pedagogical_focus: 'Cảm thụ nghệ thuật miêu tả buổi sáng thanh sạch bằng thị giác và thính giác.',
  },
  {
    actor: 'parent',
    say_aloud_script:
      'Ngòi bút Vũ Bằng tinh tế ở mọi giác quan: đi giầy mà vẫn cảm nhận được hơi mát của đất sương thấm vào lòng như đi chân không; ánh sáng từ mây hồng tỏa ra "trắng như sữa, nhẹ như bông" khiến ai cũng tin chắc "hôm nay chắc nắng to" và chọn ngay bộ quần áo mỏng.',
    pedagogical_focus: 'Phân tích nghệ thuật miêu tả tinh tế tạo sự chuẩn bị tâm lí cho cú chuyển bất ngờ ở đoạn sau.',
  },
  {
    actor: 'student',
    ask_child_prompt:
      'Điều gì bất ngờ xảy ra ngay khi nhân vật "anh" vừa tỉnh giấc trưa? Tiếng reo ngoài vườn là tiếng của những gì?',
    pedagogical_focus: 'Quan sát bước ngoặt thời tiết "đương nắng thành râm" — rét nàng Bân ùa về trên cánh gió.',
  },
  {
    actor: 'parent',
    say_aloud_script:
      'Chỉ hai câu ngắn nhưng là nhịp cầu chuyển ý cực duyên: Vũ Bằng ví tháng Ba huyền ảo đất Bắc như "một cô gái có sắc đẹp nghiêng thành nghiêng nước".',
    pedagogical_focus: 'Nhận diện phép so sánh trung tâm làm sáng rõ vẻ đẹp kiêu kì của tháng Ba.',
  },
  {
    actor: 'student',
    ask_child_prompt:
      'Vì sao tác giả ví sự đỏng đảnh của thời tiết tháng Ba như Dương Quý Phi làm nũng vua Đường Minh Hoàng? Thái độ của người Bắc trước cả nắng chói chan lẫn rét đột ngột ra sao?',
    pedagogical_focus: 'Hiểu điển tích lịch sử và tình yêu thiên nhiên nồng hậu "yêu không kì quản" của người đất Bắc.',
  },
  {
    actor: 'parent',
    say_aloud_script:
      'Đoạn kết toát lên chất lãng mạn rất riêng của Vũ Bằng: ông không tin cái rét tháng Ba khắc nghiệt làm "bà già chết cóng", mà nhìn nó bằng đôi mắt nghệ sĩ — một "cái rét thơ mộng" giữa bầu trời đầy hương và ngát hoa.',
    pedagogical_focus: 'Cảm nhận cái tôi trữ tình lãng mạn, giàu tình yêu quê hương đất Bắc trong tùy bút Vũ Bằng.',
  },
];

const HERO_IMAGE_URL = '/images/articles/van-7-thang-ba-ret-nang-ban-vu-bang.jpg';

const articlePayload = nfcDeep({
  title: 'Tháng Ba, rét nàng Bân — Trích "Thương nhớ mười hai" (Vũ Bằng, Ngữ văn 7)',
  slug: SLUG,
  category: 'ngu_van_7',
  target_grade: 7,
  estimated_minutes: 18,
  page_count: 1,
  hero_image_url: HERO_IMAGE_URL,
  content_raw: CONTENT_RAW,
  is_published: true,
  structured_data: {
    article_type: 'one_page',
    subject: 'Ngữ văn',
    author: 'Vũ Bằng',
    genre: 'Tùy bút (trích Thương nhớ mười hai — Tháng Ba, rét nàng Bân)',
    article_meta: {
      slug: SLUG,
      topic: 'ngu_van_7',
      target_grade: 7,
      word_count: WORD_COUNT,
      estimated_minutes: 18,
      page_count: 1,
    },
    step_0_immersion: {
      hero_image_url: HERO_IMAGE_URL,
      prediction_prompt:
        'Dựa vào nhan đề “Tháng Ba, rét nàng Bân — Vũ Bằng” và hình ảnh Tháp Rùa trong làn sương bảng lảng, con hãy dự đoán: Thời tiết tháng Ba đất Bắc thay đổi kỳ ảo ra sao và tác giả sẽ so sánh tháng Ba với hình ảnh thú vị nào?',
    },
    step_1_think_aloud: {
      paragraphs: RAW_PARAGRAPHS.map((text, idx) => {
        const cfg = PARAGRAPH_COACHING[idx] || {
          actor: idx % 2 === 0 ? 'parent' : 'student',
          pedagogical_focus: 'Cảm nhận vẻ đẹp huyền ảo và tình yêu quê hương đất Bắc của Vũ Bằng.',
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
        word: 'kỳ ảo',
        compound_slug: 'ky-ao',
        anchor_text:
          'Kỳ (lạ lùng, đặc biệt) + Ảo (huyền ảo, biến hóa) → Đẹp lạ lùng, biến hóa bất ngờ đầy mê hoặc.',
      },
      {
        word: 'xanh ngăn ngắt',
        compound_slug: 'xanh-ngan-ngat',
        anchor_text:
          'Sắc xanh thẳm, trong vắt, sâu rộng và thuần khiết đến tận chân trời.',
      },
      {
        word: 'thiêm thiếp',
        compound_slug: 'thiem-thiep',
        anchor_text:
          'Từ láy gợi trạng thái đang ngủ say êm đềm, mơ màng lúc sáng sớm.',
      },
      {
        word: 'sương móc',
        compound_slug: 'suong-moc',
        anchor_text:
          'Hơi nước đọng thành hạt sương mịn rơi xuống ban đêm, gột rửa hoa lá và bụi đường phố.',
      },
      {
        word: 'nghiêng thành nghiêng nước',
        compound_slug: 'nghieng-nuoc-nghieng-thanh',
        anchor_text:
          'Thành ngữ gốc Hán (khuynh quốc khuynh thành): ca ngợi sắc đẹp tuyệt trần có sức làm say đắm lòng người.',
      },
      {
        word: 'lệ chi',
        compound_slug: 'le-chi',
        anchor_text:
          'Tên Hán – Việt của quả vải thiều — thứ quả quý xưa từng có tích quân sĩ rong ngựa đường xa tiến cung cho Dương Quý Phi.',
      },
      {
        word: 'bất ưng',
        compound_slug: 'bat-ung',
        anchor_text:
          'Đột nhiên, bất chợt, không hẹn trước mà ùa về.',
      },
    ],
    keywords: [
      {
        term: 'Kỳ ảo',
        formula: 'Kỳ (kì lạ, độc đáo) + Ảo (biến hóa mơ hồ)',
        meaning: 'Biến đổi bất ngờ, lạ lùng và đầy sức quyến rũ như phép màu.',
      },
      {
        term: 'Xanh ngăn ngắt',
        formula: 'Từ láy tăng cường sắc độ màu xanh',
        meaning: 'Xanh sâu, xanh thẳm và trong vắt một màu.',
      },
      {
        term: 'Nghiêng nước nghiêng thành',
        formula: 'Thành ngữ (khuynh quốc khuynh thành)',
        meaning: 'Sắc đẹp tuyệt đỉnh, kiêu kì khiến ai ngắm nhìn cũng phải say mê.',
      },
      {
        term: 'Lệ chi',
        formula: 'Từ Hán – Việt (tên quả vải)',
        meaning: 'Quả vải chín ngọt, gắn với điển tích Dương Quý Phi làm nũng vua Đường Minh Hoàng.',
      },
      {
        term: 'Bất ưng',
        formula: 'Từ cổ / văn chương (bất chợt)',
        meaning: 'Đột ngột, bất ngờ trở về không báo trước.',
      },
    ],
    step_2_graphic_organizer: {
      type: 'cause_and_effect',
      title: 'Diễn biến một ngày tháng Ba kỳ ảo & tình yêu đất Bắc của Vũ Bằng',
      slots: [
        {
          id: 'slot_1',
          label: 'Buổi sáng tháng Ba trong trẻo, thanh sạch',
          expected_card_id: 'card_1',
        },
        {
          id: 'slot_2',
          label: 'Bước ngoặt bất ngờ buổi trưa – chiều (rét nàng Bân)',
          expected_card_id: 'card_2',
        },
        {
          id: 'slot_3',
          label: 'Phép so sánh tài hoa dành cho tháng Ba đất Bắc',
          expected_card_id: 'card_3',
        },
        {
          id: 'slot_4',
          label: 'Tình cảm và cái nhìn thơ mộng của tác giả ở đoạn kết',
          expected_card_id: 'card_4',
        },
      ],
      cards: [
        {
          id: 'card_1',
          text: 'Trời trong như ngọc, đất sạch như lau, mây hồng kéo tới, chim hót ríu ran, ánh sáng trắng như sữa, nhẹ như bông tưởng chắc nắng to',
        },
        {
          id: 'card_2',
          text: 'Gió, mây, cây, lá reo xôn xao; đương nắng chuyển thành râm, rét cuối chạp đầu xuân trở về trên cánh gió chỉ trong khoảnh khắc',
        },
        {
          id: 'card_3',
          text: 'Ví như cô gái có sắc đẹp nghiêng thành nghiêng nước, có quyền làm nũng như Dương Quý Phi làm nũng vua Đường Minh Hoàng',
        },
        {
          id: 'card_4',
          text: 'Yêu không kì quản cả nắng lẫn rét; xem cái rét tháng Ba bất ưng trở về là “cái rét thơ mộng” của một trời đầy hương và ngát hoa',
        },
      ],
    },
    step_3_reciprocal_cards: [
      {
        role: 'Predict',
        task: 'Dự đoán xem vì sao ở đoạn 3 nhân vật "anh" vừa tin chắc “hôm nay chắc nắng to” và mặc quần áo mỏng, thì sang đoạn 4 tác giả lại cho thời tiết đổi ngay sang gió rét?',
      },
      {
        role: 'Clarify',
        task: 'Giải thích ý nghĩa hóm hỉnh và giàu liên tưởng của câu: “Người đẹp mà làm nũng thì lại càng đẹp hơn” khi nói về tháng Ba đất Bắc.',
      },
      {
        role: 'Question',
        task: 'Đặt một câu hỏi về lí do Vũ Bằng nhắc tới hai câu thành ngữ dân gian “chó già le lưỡi” và “bà già chết cóng” nhưng lại không tin cái rét tháng Ba đáng sợ như thế.',
      },
      {
        role: 'Summarize',
        task: 'Tóm tắt trong 2–3 câu: Qua đoạn tùy bút “Tháng Ba, rét nàng Bân”, tháng Ba đất Bắc hiện lên có nét gì độc đáo và tình cảm của Vũ Bằng ra sao?',
      },
    ],
    step_4_qar_questions: [
      {
        id: 'qar_1',
        level: 'right_there',
        level_name: 'Đọc Thẳng (Right There)',
        color_tag: 'amber-500',
        question:
          'Trong đoạn 2 và đoạn 3, buổi sáng tháng Ba đất Bắc hiện lên với những hình ảnh, âm thanh và ánh sáng nào?',
        options: [
          'Bầu trời xám xịt, mưa rào xối xả và lá vàng rụng đầy vỉa hè',
          'Trời trong như ngọc, đất sạch như lau, mây hồng từ phía đông, chim hót ríu ran, lá cây lóng lánh sau sương móc và ánh sáng trắng như sữa, nhẹ như bông',
          'Nắng gay gắt từ lúc 5 giờ sáng và tiếng ve sầu kêu inh ỏi khắp phố',
          'Sương muối phủ trắng mái nhà và gió mùa đông bắc thổi mạnh suốt sáng',
        ],
        correct_index: 1,
        text_anchor: 'Đoạn 2 & Đoạn 3 — Bức tranh buổi sáng tháng Ba tinh khôi',
      },
      {
        id: 'qar_2',
        level: 'think_and_search',
        level_name: 'Suy Luận (Think & Search)',
        color_tag: 'emerald-500',
        question:
          'Phép so sánh tháng Ba với “một cô gái có sắc đẹp nghiêng thành nghiêng nước” hay làm nũng như Dương Quý Phi (đoạn 5–6) có tác dụng nghệ thuật gì?',
        options: [
          'Chê trách thời tiết tháng Ba thay đổi thất thường gây bất tiện cho mọi người',
          'Gợi tả sinh động vẻ đẹp kiêu kì, đỏng đảnh, bất ngờ mà vô cùng duyên dáng của tháng Ba đất Bắc — càng “làm nũng” lại càng khiến người Bắc say mê, yêu mến',
          'Kể lại chi tiết lịch sử về cách trồng trái lệ chi thời nhà Đường',
          'Khuyên mọi người luôn mang theo áo ấm khi đi ra đường vào tháng Ba',
        ],
        correct_index: 1,
        text_anchor: 'Đoạn 5 & Đoạn 6 — Phép so sánh tháng Ba với người đẹp làm nũng',
      },
      {
        id: 'qar_3',
        level: 'think_and_search',
        level_name: 'Suy Luận (Think & Search)',
        color_tag: 'emerald-500',
        question:
          'Vì sao ở đoạn cuối tác giả viết “không muốn tin rằng cái rét tháng ba có thể làm cho ‘bà già chết cóng’” mà chỉ thích nghĩ đó là “cái rét thơ mộng”?',
        options: [
          'Vì tháng Ba thực chất chưa bao giờ có gió lạnh ở miền Bắc',
          'Vì qua lăng kính lãng mạn và tình yêu quê hương sâu nặng, Vũ Bằng luôn nâng niu vẻ đẹp êm dịu, giàu hương hoa và thi vị của mùa xuân đất Bắc',
          'Vì tác giả chưa từng trải qua đợt rét nàng Bân nào ở Hà Nội',
          'Vì tác giả muốn sửa lại các câu thành ngữ dân gian cho hay hơn',
        ],
        correct_index: 1,
        text_anchor: 'Đoạn 7 — Cái nhìn lãng mạn về “cái rét thơ mộng” tháng Ba',
      },
      {
        id: 'qar_4',
        level: 'author_and_me',
        level_name: 'Suy Nghĩ Sâu (Author & Me)',
        color_tag: 'purple-500',
        question:
          'Nơi em đang sống có kiểu thời tiết giao mùa hay cơn mưa/đợt lạnh bất chợt nào khiến em ấn tượng không? Từ cách Vũ Bằng nhìn “cái rét bất ưng” thành “cái rét thơ mộng”, em học được điều gì về cách cảm nhận cuộc sống?',
        open_ended: true,
        evaluation_criteria:
          'Kể được một khoảnh khắc thời tiết giao mùa gần gũi ở quê hương/nơi sống và rút ra được thái độ sống tinh tế, lạc quan, biết tìm thấy vẻ đẹp ngay trong những đổi thay bất ngờ của thiên nhiên.',
      },
    ],
    step_5_screen_to_paper: {
      handwritten_task:
        'Viết một đoạn văn ngắn (6–8 câu) miêu tả một buổi sáng hoặc một khoảnh khắc giao mùa chuyển trời bất ngờ ở nơi em ở, trong đó có sử dụng ít nhất 2 phép so sánh giàu hình ảnh (như “trời trong như ngọc”, “ánh sáng trắng như sữa”) học từ Vũ Bằng.',
      offline_books: [
        {
          title: 'Thương nhớ mười hai',
          author: 'Vũ Bằng',
          publisher: 'NXB Văn học',
          highlight:
            'Tuyển tập tùy bút trữ tình khắc họa trọn vẹn 12 tháng đất Bắc với rét nàng Bân, hoa xoan, nhãn Hưng Yên và nỗi nhớ quê hương sâu nặng.',
        },
        {
          title: 'Miếng ngon Hà Nội',
          author: 'Vũ Bằng',
          publisher: 'NXB Văn học',
          highlight:
            'Tác phẩm tùy bút đặc sắc tôn vinh hương vị ẩm thực và tâm hồn tinh tế của người Hà Nội xưa.',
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
