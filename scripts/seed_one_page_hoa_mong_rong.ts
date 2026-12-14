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

const SLUG = 'van-7-hoa-mong-rong-lam-hong';
const TEXT_SOURCE_PATH = path.resolve(
  process.cwd(),
  'data_input',
  'van-7-hoa-mong-rong-lam-hong.txt'
);

if (!fs.existsSync(TEXT_SOURCE_PATH)) {
  console.error(`❌ Không tìm thấy file nguồn văn bản: ${TEXT_SOURCE_PATH}`);
  console.error(
    '💡 Hãy chạy: python scripts/ocr_docx_to_text.py "<file.docx>" --out "data_input/van-7-hoa-mong-rong-lam-hong.txt"'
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
      'Đoạn mở đầu vẽ ra một bức tranh tháng tư cực kỳ trong trẻo và giàu giác quan: màu xanh non mỡ màng của lá bàng, lá sấu, bằng lăng (thị giác), làn hương ngọt ngào thoảng trong gió (khứu giác), cùng sắc vàng rộm của hoa móng rồng trên nền xanh mướt lá chuối tươi. Chuỗi từ láy như "rực rỡ", "mỡ màng", "chầm chậm", "nôn nao", "nâng niu", "trìu mến" khiến cảm xúc lan tỏa thật dịu êm.',
    pedagogical_focus:
      'Cảm thụ nghệ thuật miêu tả đa giác quan và giá trị biểu cảm của hệ thống từ láy trong tản văn.',
  },
  {
    actor: 'student',
    ask_child_prompt:
      'Mùi hương hoa móng rồng đã đưa nhân vật "tôi" quay về kí ức tuổi thơ bên bà nội. Con hãy tìm xem bọn trẻ đã tranh cãi hoa móng rồng thơm giống những mùi gì và bà nội đã hóa giải cuộc tranh cãi ấy ra sao?',
    pedagogical_focus:
      'Nhận diện mạch hồi tưởng từ hiện tại về quá khứ và vẻ đẹp hồn nhiên của kí ức tuổi thơ bên bà.',
  },
  {
    actor: 'parent',
    say_aloud_script:
      'Đoạn kết khép lại bằng dư âm lắng đọng: dù bà nội không còn nữa và chúng tôi ngày càng xa quê, sắc vàng và làn hương hoa móng rồng vẫn nằm sâu trong nỗi nhớ. Gánh hoa của bà lão qua chuyến đò sớm không chỉ bán hoa, mà đang mang "chút hồn quê thảo thơm" đến sưởi ấm lòng người nơi phố thị.',
    pedagogical_focus:
      'Hiểu ý nghĩa biểu tượng của hình ảnh "hồn quê thảo thơm" và tình cảm gắn bó với gia đình, quê hương.',
  },
];

const HERO_IMAGE_URL = '/images/articles/van-7-hoa-mong-rong-lam-hong.jpg';

const articlePayload = nfcDeep({
  title: 'Hoa móng rồng — Tản văn của Lam Hồng (Ngữ văn 7)',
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
    author: 'Lam Hồng',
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
        'Dựa vào nhan đề “Hoa móng rồng — Lam Hồng” và hình ảnh những bông hoa vàng rộm, con hãy dự đoán: Mùi hương đặc biệt của loài hoa tháng tư này sẽ đánh thức kí ức tuổi thơ và tình cảm gì trong lòng tác giả?',
    },
    step_1_think_aloud: {
      paragraphs: RAW_PARAGRAPHS.map((text, idx) => {
        const cfg = PARAGRAPH_COACHING[idx] || {
          actor: idx % 2 === 0 ? 'parent' : 'student',
          pedagogical_focus: 'Cảm nhận tình cảm sâu lắng với bà nội và quê hương trong tản văn.',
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
        word: 'mỡ màng',
        compound_slug: 'mo-mang',
        anchor_text:
          'Từ láy gợi hình: vẻ non tơ, bóng mượt, tràn đầy sức sống của tán lá non đầu hạ.',
      },
      {
        word: 'nôn nao',
        compound_slug: 'non-nao',
        anchor_text:
          'Từ láy gợi cảm xúc: cảm giác xao xuyến, bồn chồn, bồi hồi khó tả khi chạm vào một hương vị gợi nhớ kí ức.',
      },
      {
        word: 'vàng rộm',
        compound_slug: 'vang-rom',
        anchor_text:
          'Sắc vàng tươi thắm, chín rực và óng ả, nổi bật hẳn lên trên nền xanh mướt của lá chuối.',
      },
      {
        word: 'hồn hậu',
        compound_slug: 'hon-hau',
        anchor_text:
          'Hồn (chất phác, tự nhiên) + Hậu (nhân hậu, hiền lành) → Vẻ hiền từ, nhân hậu, mộc mạc và chân thành.',
      },
      {
        word: 'trìu mến',
        compound_slug: 'triu-men',
        anchor_text:
          'Biểu lộ tình cảm yêu thương sâu sắc, dịu dàng và nâng niu hết mực.',
      },
      {
        word: 'giao mùa',
        compound_slug: 'giao-mua',
        anchor_text:
          'Giao (chuyển tiếp, gặp gỡ) + Mùa → Khoảnh khắc chuyển giao tinh tế từ mùa này sang mùa khác (từ xuân sang hạ vào tháng tư).',
      },
      {
        word: 'thảo thơm',
        compound_slug: 'thao-thom',
        anchor_text:
          'Vừa gợi mùi hương thơm ngát của cỏ cây quê nhà, vừa gợi tấm lòng hiếu thảo, thơm thảo, đôn hậu của con người quê hương.',
      },
    ],
    keywords: [
      {
        term: 'Mỡ màng',
        formula: 'Từ láy gợi hình (sức sống của lá non)',
        meaning: 'Xanh non, mướt mát, bóng mượt và tràn đầy sức sống.',
      },
      {
        term: 'Nôn nao',
        formula: 'Từ láy gợi cảm xúc',
        meaning: 'Xao xuyến, bồi hồi, rạo rực nỗi nhớ thương khi bắt gặp hương hoa quen thuộc.',
      },
      {
        term: 'Hồn hậu',
        formula: 'Hồn (mộc mạc) + Hậu (nhân hậu)',
        meaning: 'Hiền từ, nhân hậu, chân chất và ấm áp.',
      },
      {
        term: 'Giao mùa',
        formula: 'Giao (chuyển tiếp) + Mùa',
        meaning: 'Thời điểm chuyển tiếp giữa hai mùa (tháng tư từ xuân sang hạ).',
      },
      {
        term: 'Thảo thơm',
        formula: 'Thảo (hiếu thảo / cỏ cây) + Thơm (hương thơm, lòng tốt)',
        meaning: 'Hương sắc thơm lành và tình nghĩa ấm áp, chân thành của quê hương.',
      },
    ],
    step_2_graphic_organizer: {
      type: 'cause_and_effect',
      title: 'Mạch cảm xúc từ bông hoa móng rồng tháng tư đến “hồn quê thảo thơm”',
      slots: [
        {
          id: 'slot_1',
          label: 'Khung cảnh tháng tư & cuộc gặp gỡ nơi phố nhỏ (Hiện tại)',
          expected_card_id: 'card_1',
        },
        {
          id: 'slot_2',
          label: 'Kí ức tuổi thơ hồn nhiên bên bà nội (Quá khứ)',
          expected_card_id: 'card_2',
        },
        {
          id: 'slot_3',
          label: 'Nỗi nhớ bà và quê hương theo năm tháng',
          expected_card_id: 'card_3',
        },
        {
          id: 'slot_4',
          label: 'Ý nghĩa gánh hoa của bà lão qua chuyến đò sớm (Hiện tại lắng đọng)',
          expected_card_id: 'card_4',
        },
      ],
      cards: [
        {
          id: 'card_1',
          text: 'Nắng tươi, lá xanh non mỡ màng; hương ngọt thoảng gió dẫn tôi ghé gánh hoa bà lão, ôm gói hoa vàng rộm trên lá chuối tươi đầy nâng niu',
        },
        {
          id: 'card_2',
          text: 'Bọn trẻ tranh cãi hương hoa giống chuối tiêu trứng cuốc, mít chín hay vani bánh kẹo; bà nội phân xử rồi bảo vin cành mềm hái hoa vào rổ',
        },
        {
          id: 'card_3',
          text: 'Bà không còn nữa, cháu ngày càng xa quê, nhưng sắc vàng và làn hương hoa móng rồng vẫn nằm sâu trong nỗi nhớ quê hương',
        },
        {
          id: 'card_4',
          text: 'Mỗi tháng tư lại tìm đến gánh hoa từ làng bên kia sông qua chuyến đò sớm — nơi mang “chút hồn quê thảo thơm” đến cho mọi người',
        },
      ],
    },
    step_3_reciprocal_cards: [
      {
        role: 'Predict',
        task: 'Dự đoán xem vì sao ở đầu bài nhân vật "tôi" mới chỉ ngửi thấy làn hương thoảng trong gió mà đã thấy "lòng nôn nao khó tả"?',
      },
      {
        role: 'Clarify',
        task: 'Giải thích nét đẹp hai tầng nghĩa của cụm từ “chút hồn quê thảo thơm” ở câu kết bài tản văn.',
      },
      {
        role: 'Question',
        task: 'Đặt một câu hỏi về vai trò của hình ảnh người bà nội (đoạn 2) và bà lão bán hoa (đoạn 1, đoạn 3) trong việc kết nối cảm xúc của bài viết.',
      },
      {
        role: 'Summarize',
        task: 'Tóm tắt trong 2–3 câu: Đoạn tản văn “Hoa móng rồng” của Lam Hồng kể lại điều gì và thể hiện tình cảm gì của nhân vật “tôi”?',
      },
    ],
    step_4_qar_questions: [
      {
        id: 'qar_1',
        level: 'right_there',
        level_name: 'Đọc Thẳng (Right There)',
        color_tag: 'amber-500',
        question:
          'Trong đoạn 2, bọn trẻ đã tranh cãi mùi thơm của hoa móng rồng giống những mùi hương nào?',
        options: [
          'Mùi hoa sen, mùi cốm mới và mùi lá bàng non',
          'Mùi chuối tiêu trứng cuốc, mùi mít chín và mùi vani của bánh kẹo trên phố',
          'Mùi hoa nhài, mùi quả nhãn chín và mùi lá chuối tươi',
          'Mùi hoa bằng lăng, mùi quả sấu chín và mùi cỏ đồng quê',
        ],
        correct_index: 1,
        text_anchor: 'Đoạn 2 — Cuộc tranh cãi hồn nhiên của bọn trẻ dưới gốc hoa móng rồng',
      },
      {
        id: 'qar_2',
        level: 'think_and_search',
        level_name: 'Suy Luận (Think & Search)',
        color_tag: 'emerald-500',
        question:
          'Việc tác giả sử dụng hàng loạt từ láy gợi hình, gợi cảm ở đoạn 1 (“rực rỡ”, “mỡ màng”, “chầm chậm”, “ngọt ngào”, “nôn nao”, “hít hà”, “nhẹ nhàng”, “nâng niu”, “trìu mến”) có tác dụng nghệ thuật gì?',
        options: [
          'Giải thích đặc điểm sinh học của cây hoa móng rồng vào tháng tư',
          'Khắc họa sống động vẻ đẹp tươi sáng của thiên nhiên tháng tư và diễn tả sâu sắc sự xao xuyến, nâng niu, yêu thương của nhân vật “tôi” trước bông hoa gắn với kí ức',
          'Nhấn mạnh sự ồn ào, vội vã của phố phường Hà Nội vào buổi sáng',
          'So sánh giá bán giữa hoa móng rồng và các loài hoa khác',
        ],
        correct_index: 1,
        text_anchor: 'Đoạn 1 — Giá trị biểu cảm của hệ thống từ láy trong tản văn',
      },
      {
        id: 'qar_3',
        level: 'think_and_search',
        level_name: 'Suy Luận (Think & Search)',
        color_tag: 'emerald-500',
        question:
          'Vì sao mỗi khi tháng tư về, nhân vật “tôi” luôn tìm đến gánh hàng hoa của bà lão vừa đi qua chuyến đò sớm sang phố?',
        options: [
          'Vì hoa ở gánh hàng bà lão rẻ hơn và tươi lâu hơn ngoài chợ lớn',
          'Vì gánh hoa nằm ngay trước cổng trường nên rất tiện đường đạp xe',
          'Vì sắc vàng và mùi hương hoa móng rồng giúp nhân vật “tôi” sống lại kí ức êm đềm bên bà nội và tìm thấy “chút hồn quê thảo thơm” giữa lòng phố thị',
          'Vì bà lão là người duy nhất biết cách hái hoa cho vào rổ',
        ],
        correct_index: 2,
        text_anchor: 'Đoạn 3 — Nỗi nhớ bà nội và “chút hồn quê thảo thơm”',
      },
      {
        id: 'qar_4',
        level: 'author_and_me',
        level_name: 'Suy Nghĩ Sâu (Author & Me)',
        color_tag: 'purple-500',
        question:
          'Trong cuộc sống của em, có loài hoa, mùi hương hay hình ảnh bình dị nào gắn liền với kí ức tuổi thơ bên ông bà, cha mẹ không? Hãy chia sẻ kỉ niệm đáng nhớ ấy!',
        open_ended: true,
        evaluation_criteria:
          'Kể được một hình ảnh/mùi hương cụ thể gắn với gia đình hoặc quê hương, nêu được một kỉ niệm chân thật và bày tỏ tình cảm yêu thương, trân trọng người thân.',
      },
    ],
    step_5_screen_to_paper: {
      handwritten_task:
        'Viết một đoạn văn ngắn (6–8 câu) miêu tả một loài hoa hoặc một kỉ niệm tuổi thơ gắn với ông bà/quê hương em, trong đó có sử dụng ít nhất 3 từ láy gợi hình hoặc gợi cảm giống tản văn “Hoa móng rồng”.',
      offline_books: [
        {
          title: 'Vừa nhắm mắt vừa mở cửa sổ',
          author: 'Nguyễn Ngọc Thuần',
          publisher: 'NXB Trẻ',
          highlight:
            'Những trang văn trong trẻo dạy ta lắng nghe mùi hương hoa cỏ trong khu vườn và trân quý tình thân gia đình.',
        },
        {
          title: 'Thương nhớ mười hai',
          author: 'Vũ Bằng',
          publisher: 'NXB Văn học',
          highlight:
            'Tập tùy bút giàu cảm xúc về hương sắc bốn mùa, cỏ cây và nỗi nhớ quê hương da diết qua từng độ giao mùa.',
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
