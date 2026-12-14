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

const SLUG = 'van-7-hoi-am-ngay-xua-tran-han';
const TEXT_SOURCE_PATH = path.resolve(
  process.cwd(),
  'data_input',
  'van-7-hoi-am-ngay-xua-tran-han.txt'
);

if (!fs.existsSync(TEXT_SOURCE_PATH)) {
  console.error(`❌ Không tìm thấy file nguồn văn bản: ${TEXT_SOURCE_PATH}`);
  console.error(
    '💡 Hãy chạy: python scripts/ocr_docx_to_text.py "<file.docx>" --out "data_input/van-7-hoi-am-ngay-xua-tran-han.txt"'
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
      'Đoạn mở đầu tạo ngay sự tương phản day dứt: hiện tại là cuộc “chạy đua” mệt mỏi, bon chen nơi phố thị trống rỗng, cô đơn — chính khoảng lặng trên chiếc ghế sofa cũ đã mở cánh cửa kí ức đưa nhân vật "tôi" trở về những phút giây quây quần bên gia đình.',
    pedagogical_focus:
      'Nhận diện tình huống khởi phát dòng hồi tưởng và nghĩa hàm ẩn của từ “chạy đua” đặt trong ngoặc kép.',
  },
  {
    actor: 'student',
    ask_child_prompt:
      'Trên con đường tan học ngày mưa, hình ảnh nhân hóa nào cho thấy thiên nhiên như đang hòa vui cùng tiếng cười giòn giã của bọn học trò?',
    pedagogical_focus:
      'Tìm biện pháp nhân hóa ("những hạt mưa đang bay ấy cũng mỉm cười") gợi tuổi thơ hồn nhiên.',
  },
  {
    actor: 'parent',
    say_aloud_script:
      'Cánh cửa hé mở, ánh nhìn chăm chú, cái vẫy tay, đón áo mưa treo lên và câu nói dịu dàng “Tắm rửa đi rồi ăn cơm con” — tình yêu của mẹ chẳng cần lời hoa mĩ, chỉ gói gọn trong những cử chỉ lặng thầm mà ấm áp vô ngần.',
    pedagogical_focus:
      'Cảm nhận tình mẫu tử giản dị, sâu nặng qua từng chi tiết đời thường.',
  },
  {
    actor: 'student',
    ask_child_prompt:
      'Khi tiếng sét làm tắt ngấm ánh điện ngay lúc bắt đầu bữa cơm, điều gì đã thắp sáng căn nhà và làm cho mâm cơm ngày mưa trở thành kí ức không thể phai mờ?',
    pedagogical_focus:
      'Phân tích hình ảnh giàu sức gợi (ánh nến ấm áp, câu chuyện thường ngày bên mâm cơm giữa trời mưa tuôn).',
  },
  {
    actor: 'parent',
    say_aloud_script:
      'Bữa cơm xong, cả nhà lên nhà trên bàn chuyện ngày mai rồi cùng xem bộ phim còn dang dở trên kênh VTV3. Câu văn “Chỉ cần được ở bên gia đình, giây phút nào cũng thật đáng quý” như một lời nhắc nhở chạm thẳng vào trái tim.',
    pedagogical_focus:
      'Rút ra giá trị thiêng liêng của những khoảnh khắc sum họp bình dị bên người thân.',
  },
  {
    actor: 'student',
    ask_child_prompt:
      'Giữa màn đêm mùa mưa kéo dài, bốn người chen chúc chung một chiếc giường đã nuôi dưỡng trong nhân vật "tôi" niềm hy vọng và giấc mơ tươi đẹp nào?',
    pedagogical_focus:
      'Hiểu sức mạnh nâng đỡ của tình cảm gia đình qua hình ảnh giấc mơ dắt tay nhau đi về phía mặt trời.',
  },
  {
    actor: 'parent',
    say_aloud_script:
      'Đoạn kết lắng sâu triết lí trưởng thành: bé thì mong mau lớn để tự do, lớn rồi lại khao khát trở về vòng tay bố mẹ và “hơi ấm ngày xưa”. Câu hỏi cuối bài để lại dư âm nhắc mỗi chúng ta hãy biết yêu thương, dành thời gian cho gia đình ngay hôm nay để không bao giờ phải hối tiếc!',
    pedagogical_focus:
      'Thấu hiểu nghịch lí trưởng thành, ý nghĩa nhan đề “Hơi ấm ngày xưa” và thông điệp sống trân trọng gia đình.',
  },
];

const HERO_IMAGE_URL = '/images/articles/van-7-hoi-am-ngay-xua-tran-han.jpg';

const articlePayload = nfcDeep({
  title: 'Hơi ấm ngày xưa — Tản văn của Trần Hàn (Ngữ văn 7)',
  slug: SLUG,
  category: 'ngu_van_7',
  target_grade: 7,
  estimated_minutes: 20,
  page_count: 1,
  hero_image_url: HERO_IMAGE_URL,
  content_raw: CONTENT_RAW,
  is_published: true,
  structured_data: {
    article_type: 'one_page',
    subject: 'Ngữ văn',
    author: 'Trần Hàn',
    genre: 'Tản văn',
    article_meta: {
      slug: SLUG,
      topic: 'ngu_van_7',
      target_grade: 7,
      word_count: WORD_COUNT,
      estimated_minutes: 20,
      page_count: 1,
    },
    step_0_immersion: {
      hero_image_url: HERO_IMAGE_URL,
      prediction_prompt:
        'Dựa vào nhan đề “Hơi ấm ngày xưa — Trần Hàn” và hình ảnh gian bếp xưa bình dị, con hãy dự đoán: Khi trưởng thành và cô đơn nơi phố thị, nhân vật “tôi” sẽ nhớ về những khoảnh khắc đời thường nào của gia đình ngày thơ ấu?',
    },
    step_1_think_aloud: {
      paragraphs: RAW_PARAGRAPHS.map((text, idx) => {
        const cfg = PARAGRAPH_COACHING[idx] || {
          actor: idx % 2 === 0 ? 'parent' : 'student',
          pedagogical_focus: 'Cảm nhận giá trị thiêng liêng của gia đình trong tản văn.',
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
        word: 'bon chen',
        compound_slug: 'bon-chen',
        anchor_text:
          'Chen lấn, vất vả mưu sinh, chạy đua căng thẳng giữa nhịp sống hối hả nơi phố thị.',
      },
      {
        word: 'quây quần',
        compound_slug: 'quay-quan',
        anchor_text:
          'Sum họp, tụ tập đầm ấm bên nhau trong không khí gần gũi, thân thương của gia đình.',
      },
      {
        word: 'giòn giã',
        compound_slug: 'gion-gia',
        anchor_text:
          'Từ láy gợi thanh: tiếng cười vang lên liên tiếp, trong trẻo, hồn nhiên và đầy sức sống.',
      },
      {
        word: 'nhá nhem',
        compound_slug: 'nha-nhem',
        anchor_text:
          'Khoảnh khắc chập choạng cuối chiều, ánh sáng mờ dần chuyển sang màn đêm tối.',
      },
      {
        word: 'miệt mài',
        compound_slug: 'miet-mai',
        anchor_text:
          'Liên tục, bền bỉ không ngừng nghỉ — dùng để nhân hóa cơn mưa bên ngoài làm nổi bật sự ấm cúng bên trong nhà.',
      },
      {
        word: 'chen chúc',
        compound_slug: 'chen-chuc',
        anchor_text:
          'Nằm sát cạnh nhau trong không gian nhỏ hẹp nhưng lại gợi cảm giác gần gũi, chở che và ấm áp tình thân.',
      },
      {
        word: 'hối tiếc',
        compound_slug: 'hoi-tiec',
        anchor_text:
          'Hối (ân hận) + Tiếc (tiếc nuối) → Cảm giác day dứt, tiếc thương cho những điều quý giá đã trôi qua không lấy lại được.',
      },
    ],
    keywords: [
      {
        term: 'Bon chen',
        formula: 'Từ ghép gợi nhịp sống phố thị',
        meaning: 'Xô bồ, ganh đua, vất vả tìm chỗ đứng giữa cuộc đời rộng lớn.',
      },
      {
        term: 'Quây quần',
        formula: 'Từ láy gợi sự sum họp',
        meaning: 'Tụ họp đầm ấm, gắn bó bên những người thân yêu.',
      },
      {
        term: 'Giòn giã',
        formula: 'Từ láy gợi âm thanh vui tươi',
        meaning: 'Tiếng cười vang, rộn rã, hồn nhiên của tuổi học trò.',
      },
      {
        term: 'Nhá nhem',
        formula: 'Từ láy chỉ thời khắc giao chiều – tối',
        meaning: 'Chập choạng tối, khi ánh ngày dần tắt.',
      },
      {
        term: 'Hối tiếc',
        formula: 'Hối (ân hận) + Tiếc (tiếc nuối)',
        meaning: 'Day dứt, tiếc thương vì đã bỏ lỡ khoảng thời gian quý báu bên gia đình.',
      },
    ],
    step_2_graphic_organizer: {
      type: 'cause_and_effect',
      title: 'Hành trình kí ức “Hơi ấm ngày xưa” & thông điệp trân trọng gia đình',
      slots: [
        {
          id: 'slot_1',
          label: 'Hoàn cảnh hiện tại khơi nguồn nỗi nhớ (Đoạn 1)',
          expected_card_id: 'card_1',
        },
        {
          id: 'slot_2',
          label: 'Buổi chiều mưa tan học & tình mẹ dịu dàng (Đoạn 2–3)',
          expected_card_id: 'card_2',
        },
        {
          id: 'slot_3',
          label: 'Bữa cơm ánh nến, tối xem tivi & giấc ngủ chung (Đoạn 4–6)',
          expected_card_id: 'card_3',
        },
        {
          id: 'slot_4',
          label: 'Suy ngẫm về trưởng thành & ước muốn của tác giả (Đoạn 7)',
          expected_card_id: 'card_4',
        },
      ],
      cards: [
        {
          id: 'card_1',
          text: 'Mệt mỏi sau cuộc “chạy đua” nơi phố thị không người thân, nằm trên ghế sofa cũ nhớ phút giây quây quần bên gia đình',
        },
        {
          id: 'card_2',
          text: 'Cười giòn giã dưới mưa cùng bạn học; về đến nhà mẹ đã hé cửa chờ, vẫy tay, treo áo mưa và giục tắm rửa ăn cơm',
        },
        {
          id: 'card_3',
          text: 'Mất điện cả nhà ăn cơm dưới ánh nến kể chuyện nhỏ nhặt, tối xem phim VTV3, đêm bốn người chen chúc chung giường mơ đi về phía mặt trời',
        },
        {
          id: 'card_4',
          text: 'Bé mong mau lớn, lớn lại thèm “hơi ấm ngày xưa” — ước dành nhiều thời gian cho gia đình hơn để không phải hối tiếc',
        },
      ],
    },
    step_3_reciprocal_cards: [
      {
        role: 'Predict',
        task: 'Dự đoán xem vì sao cơn mưa và sự cố mất điện trong đoạn 4 không làm bữa cơm gia đình trở nên buồn bã, mà trái lại trở thành kỉ niệm đẹp nhất?',
      },
      {
        role: 'Clarify',
        task: 'Giải thích ý nghĩa ẩn dụ của cụm từ “cuộc ‘chạy đua’” (đoạn 1) và “hơi ấm ngày xưa” (nhan đề & đoạn 7).',
      },
      {
        role: 'Question',
        task: 'Đặt một câu hỏi suy ngẫm về nghịch lí ở đoạn 7: “Thuở nhỏ, ai cũng mong muốn được mau mau trưởng thành... Ấy vậy mà khi thời gian trôi qua, chúng ta lại muốn trở về làm những đứa trẻ ngây ngô...”',
      },
      {
        role: 'Summarize',
        task: 'Tóm tắt trong 2–3 câu: Mạch cảm xúc và bài học sâu sắc nhất mà tản văn “Hơi ấm ngày xưa” muốn gửi tới người đọc là gì?',
      },
    ],
    step_4_qar_questions: [
      {
        id: 'qar_1',
        level: 'right_there',
        level_name: 'Đọc Thẳng (Right There)',
        color_tag: 'amber-500',
        question:
          'Những sinh hoạt giản dị nào trong buổi tối ngày mưa đã gắn kết cả gia đình nhân vật “tôi” trong đoạn 4, 5 và 6?',
        options: [
          'Đi ăn nhà hàng sang trọng rồi dạo phố xem pháo hoa đêm giao thừa',
          'Ăn cơm bên ánh nến kể chuyện thường ngày khi mất điện, cùng xem bộ phim dang dở trên kênh VTV3 và bốn người chen chúc ngủ chung trên một chiếc giường',
          'Cùng nhau làm bài tập toán đến nửa đêm dưới ánh đèn học sáng trưng',
          'Thu dọn hành lí chuẩn bị chuyển nhà lên thành phố lớn sinh sống',
        ],
        correct_index: 1,
        text_anchor: 'Đoạn 4, 5 & 6 — Những khoảnh khắc sum họp đầm ấm của gia đình',
      },
      {
        id: 'qar_2',
        level: 'think_and_search',
        level_name: 'Suy Luận (Think & Search)',
        color_tag: 'emerald-500',
        question:
          'Tác dụng của việc tác giả đặt hiện tại (đoạn 1: cuộc “chạy đua” bon chen, phòng vắng cô đơn) đối lập với quá khứ (đoạn 2–6: ánh nến, tiếng cười, vòng tay gia đình) là gì?',
        options: [
          'Chứng minh cuộc sống ở thành phố không có tivi và điện sáng như ở quê',
          'Làm nổi bật giá trị ấm áp, bình yên vô giá của mái ấm gia đình và khắc sâu nỗi nhớ da diết của người con khi trưởng thành sống xa nhà',
          'Khuyên học sinh không nên đi học xa nhà hay đến làm việc ở thành phố',
          'Kể lại diễn biến thời tiết của một cơn bão lớn vào buổi tối',
        ],
        correct_index: 1,
        text_anchor: 'Đoạn 1 đối chiếu với Đoạn 2–6 — Nghệ thuật tương phản hiện tại & quá khứ',
      },
      {
        id: 'qar_3',
        level: 'think_and_search',
        level_name: 'Suy Luận (Think & Search)',
        color_tag: 'emerald-500',
        question:
          'Câu hỏi kết thúc bài viết “Ai rồi cũng phải trưởng thành, liệu có mấy người còn nhớ về những năm tháng tuổi thơ êm đềm ấy?” mang ý nghĩa gì?',
        options: [
          'Hỏi để kiểm tra trí nhớ của người đọc về các chi tiết trong bài',
          'Gợi nỗi băn khoăn, nhắc nhở nhẹ nhàng mà thấm thía: giữa guồng quay bận rộn khi lớn lên, mỗi người đừng bao giờ đánh mất kí ức tuổi thơ và hãy biết trân trọng thời gian bên gia đình',
          'Khẳng định rằng khi trưởng thành thì chắc chắn không ai còn nhớ tuổi thơ nữa',
          'Bày tỏ mong muốn không bao giờ phải lớn lên hay đi làm',
        ],
        correct_index: 1,
        text_anchor: 'Đoạn 7 — Ý nghĩa câu hỏi tu từ khép lại tản văn',
      },
      {
        id: 'qar_4',
        level: 'author_and_me',
        level_name: 'Suy Nghĩ Sâu (Author & Me)',
        color_tag: 'purple-500',
        question:
          'Đọc lời tâm sự “tôi ước gì mình có thể dành nhiều thời gian cho gia đình hơn để không phải hối tiếc như bây giờ”, ngay ở tuổi 12 hôm nay, em có thể làm những việc nhỏ bé, thiết thực nào để gìn giữ “hơi ấm” cho gia đình mình?',
        open_ended: true,
        evaluation_criteria:
          'Nêu được ít nhất 2 hành động cụ thể, chân thành trong đời sống hằng ngày (ví dụ: tắt điện thoại/tivi để trò chuyện cùng bố mẹ trong bữa cơm, chia sẻ chuyện trường lớp, phụ giúp việc nhà, nói lời cảm ơn và quan tâm đến người thân).',
      },
    ],
    step_5_screen_to_paper: {
      handwritten_task:
        'Viết một đoạn văn ngắn (6–8 câu) kể lại một khoảnh khắc sum họp giản dị nhưng ấm áp nhất của gia đình em (như một bữa cơm ngày mưa, một tối mất điện hay buổi trò chuyện trước khi đi ngủ) và chia sẻ cảm xúc của em.',
      offline_books: [
        {
          title: 'Cho tôi xin một vé đi tuổi thơ',
          author: 'Nguyễn Nhật Ánh',
          publisher: 'NXB Trẻ',
          highlight:
            'Cuốn sách hồn nhiên, dí dỏm mà sâu lắng đánh thức những kí ức tuổi thơ trong trẻo và tình yêu thương gia đình.',
        },
        {
          title: 'Vừa nhắm mắt vừa mở cửa sổ',
          author: 'Nguyễn Ngọc Thuần',
          publisher: 'NXB Trẻ',
          highlight:
            'Những trang văn dịu dàng về tình cha con, khu vườn tuổi thơ và cách nâng niu từng khoảnh khắc bình dị bên người thân.',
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
