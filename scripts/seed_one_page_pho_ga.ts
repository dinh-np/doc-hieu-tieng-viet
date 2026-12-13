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

const SLUG = 'van-7-pho-ga-vu-bang';
const TEXT_SOURCE_PATH = path.resolve(process.cwd(), 'data_input', 'van-7-pho-ga-vu-bang.txt');

if (!fs.existsSync(TEXT_SOURCE_PATH)) {
  console.error(`❌ Không tìm thấy file nguồn văn bản: ${TEXT_SOURCE_PATH}`);
  console.error('💡 Hãy chạy: python scripts/ocr_docx_to_text.py "<file.docx>" --out "data_input/van-7-pho-ga-vu-bang.txt"');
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
      'Mở đầu tản văn, Vũ Bằng đặt ngay một tình huống rất thú vị ở Hà Nội xưa: thứ Sáu và thứ Hai không có thịt bò. Cách ví von "như gái nhớ trai, như trai nhớ gái" vừa hóm hỉnh vừa cho thấy niềm say mê phở đặc biệt của người Hà Nội.',
    pedagogical_focus: 'Nhận diện giọng điệu hóm hỉnh, giàu cảm xúc của cái tôi tác giả trong tản văn.',
  },
  {
    actor: 'student',
    ask_child_prompt:
      'Vì sao ông chủ phở Tráng nhất quyết “treo đòn gánh” vào hai ngày không thịt bò? Con hãy chú ý những từ ngữ trong ngoặc kép mà tác giả dùng ở đoạn này nhé!',
    pedagogical_focus: 'Phân tích thái độ cực đoan nhưng rất cá tính của người bán phở và công dụng dấu ngoặc kép.',
  },
  {
    actor: 'parent',
    say_aloud_script:
      'Cha thấy mạch văn chuyển rất tự nhiên: ban đầu nhiều người "thạo phở" cũng phản đối phở gà giống Tráng, nhưng vì thói quen buổi sáng thiếu bát phở nóng không chịu được nên dần ăn rồi thành quen.',
    pedagogical_focus: 'Theo dõi sự chuyển biến tâm lí thực khách từ định kiến sang đón nhận.',
  },
  {
    actor: 'student',
    ask_child_prompt:
      'Đây là đoạn văn tinh tế nhất bài! Con hãy tìm những màu sắc hiện lên trong bát phở gà và cho biết Vũ Bằng đã so sánh phở gà với ai, phở bò với ai?',
    pedagogical_focus: 'Cảm thụ nghệ thuật miêu tả đa giác quan và phép so sánh tương phản (thanh tân vs hào khí).',
  },
  {
    actor: 'parent',
    say_aloud_script:
      'Ngoài thịt gà thái mỏng, bát phở còn có gan, mề, lòng, tiết thái nhỏ đệm vào cho "vui mắt và vui miệng" — đúng chất sành ăn, thưởng thức bằng cả thị giác lẫn vị giác.',
    pedagogical_focus: 'Quan sát chi tiết nghệ thuật ẩm thực truyền thống.',
  },
  {
    actor: 'student',
    ask_child_prompt:
      'Một hai hàng phở muốn "cải cách" đã chế biến phần nhân đệm (gan, mề, lòng, tiết) theo cách mới nào khác với cách luộc truyền thống?',
    pedagogical_focus: 'Đọc tìm chi tiết đối chiếu giữa cách làm truyền thống và cách làm cải cách.',
  },
  {
    actor: 'parent',
    say_aloud_script:
      'Tác giả đánh giá rất công bằng: xào lên thì thơm thật nhưng lại "ngấy", làm mất đi vẻ "thanh nhã" — chính là linh hồn mà người yêu phở gà tìm kiếm.',
    pedagogical_focus: 'Nắm bắt quan điểm thẩm mĩ tinh tế của Vũ Bằng về ẩm thực.',
  },
  {
    actor: 'student',
    ask_child_prompt:
      'Vì đánh mất vẻ thanh nhã đó, kết cục của phong trào “phở gà xào nhân” ở Hà Nội ra sao?',
    pedagogical_focus: 'Rút ra mối quan hệ nguyên nhân – kết quả trong đoạn tản văn.',
  },
  {
    actor: 'parent',
    say_aloud_script:
      'Câu văn ngắn nhưng đúc kết trọn bí quyết ngon của phở gà: nước ngọt từ xương (không mì chính), thịt không xác mà béo mềm không ngấy — tất cả quy về một chữ “thanh”.',
    pedagogical_focus: 'Xác định từ khóa trung tâm (“thanh”) làm nên bản sắc của món ăn.',
  },
  {
    actor: 'student',
    ask_child_prompt:
      'Đoạn kết nhắc tới hàng phở gánh dưới gốc si phố Huyền Trân Công Chúa có điểm gì trái ngược hoàn toàn với phở Tráng ở đầu bài?',
    pedagogical_focus: 'Nhận diện kết cấu đầu cuối tương ứng và niềm tự tôn nghề nghiệp của người bán phở Hà Nội.',
  },
];

const HERO_IMAGE_URL =
  'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&q=80&w=1600';

const articlePayload = nfcDeep({
  title: 'Phở gà — Tản văn của Vũ Bằng (Ngữ văn 7)',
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
    genre: 'Tản văn / Tùy bút',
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
        'Dựa vào nhan đề “Phở gà — Vũ Bằng”, con hãy dự đoán: Tác giả sẽ miêu tả hương vị, màu sắc của bát phở gà khác với phở bò ở điểm nào và thể hiện tình cảm gì với ẩm thực Hà Nội?',
    },
    step_1_think_aloud: {
      paragraphs: RAW_PARAGRAPHS.map((text, idx) => {
        const cfg = PARAGRAPH_COACHING[idx] || {
          actor: idx % 2 === 0 ? 'parent' : 'student',
          pedagogical_focus: 'Cảm nhận chi tiết nghệ thuật và giọng điệu tản văn Vũ Bằng.',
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
        word: 'treo đòn gánh',
        compound_slug: 'treo-don-ganh',
        anchor_text:
          'Cách nói hình ảnh, hóm hỉnh chỉ việc người bán hàng rong tạm nghỉ bán hẳn, không gánh hàng ra phố nữa.',
      },
      {
        word: 'đoảng vị',
        compound_slug: 'doang-vi',
        anchor_text:
          'Đoảng (thiếu trọn vẹn, kém cỏi) + Vị (mùi vị) → Vị ăn nhạt nhẽo, rời rạc, kém đậm đà (trong góc nhìn định kiến ban đầu của phở Tráng).',
      },
      {
        word: 'đại thể',
        compound_slug: 'dai-the',
        anchor_text:
          'Đại (lớn, tổng thể) + Thể (khối thống nhất) → Tổng thể hài hòa, thống nhất giữa bánh phở, thịt và nước dùng.',
      },
      {
        word: 'xanh lưu ly',
        compound_slug: 'xanh-luu-ly',
        anchor_text:
          'Sắc xanh trong trẻo, óng ánh như đá quý lưu ly — dùng để tả màu cuộng hành sống nổi bật trong bát nước dùng trong.',
      },
      {
        word: 'thanh tân',
        compound_slug: 'thanh-tan',
        anchor_text:
          'Thanh (trong trẻo, nhẹ nhàng) + Tân (mới mẻ, tươi trẻ) → Vẻ đẹp tươi tắn, trẻ trung, nhẹ nhàng và tinh khiết.',
      },
      {
        word: 'thanh nhã',
        compound_slug: 'thanh-nha',
        anchor_text:
          'Thanh (trong sáng, nhẹ) + Nhã (nhã nhặn, lịch sự, tinh tế) → Vẻ đẹp nhẹ nhàng, trang nhã, không cầu kì hay gây ngấy.',
      },
      {
        word: 'xác',
        compound_slug: 'xac-thit',
        anchor_text:
          'Chỉ thớ thịt bị nấu quá kĩ hoặc thịt gà già nên khô bã, nhạt nhẽo, không còn độ ngọt mềm béo tự nhiên.',
      },
    ],
    keywords: [
      {
        term: 'Treo đòn gánh',
        formula: 'Nghĩa chuyển hình ảnh (từ gánh hàng rong)',
        meaning: 'Nghỉ bán hẳn, không gánh phở ra phố trong hai ngày không có thịt bò.',
      },
      {
        term: 'Đoảng vị',
        formula: 'Đoảng (kém, không trọn) + Vị (hương vị)',
        meaning: 'Vị ăn nhạt nhẽo, kém đậm đà, không hòa quyện.',
      },
      {
        term: 'Đại thể',
        formula: 'Đại (lớn, chung) + Thể (chỉnh thể)',
        meaning: 'Một chỉnh thể thống nhất, hòa hợp trọn vẹn giữa các thành phần.',
      },
      {
        term: 'Thanh tân',
        formula: 'Thanh (trong trẻo) + Tân (mới mẻ)',
        meaning: 'Tươi trẻ, trong sáng, dịu dàng và tinh khôi.',
      },
      {
        term: 'Thanh nhã',
        formula: 'Thanh (nhẹ nhàng, trong) + Nhã (tinh tế, tao nhã)',
        meaning: 'Nhẹ nhàng, tinh tế, dễ chịu và không gây cảm giác ngấy.',
      },
      {
        term: 'Xác',
        formula: 'Từ thuần Việt (miêu tả trạng thái thịt)',
        meaning: 'Thịt bị khô bã, mất vị ngọt và độ béo mềm.',
      },
    ],
    step_2_graphic_organizer: {
      type: 'venn',
      title: 'So sánh phong vị Phở gà – Phở bò & hai cá tính bán phở Hà Nội',
      slots: [
        {
          id: 'slot_1',
          label: 'Phong vị & hình ảnh ẩn dụ của bát phở gà (sáng mùa thu)',
          expected_card_id: 'card_1',
        },
        {
          id: 'slot_2',
          label: 'Phong vị & hình ảnh ẩn dụ của bát phở bò',
          expected_card_id: 'card_2',
        },
        {
          id: 'slot_3',
          label: 'Bí quyết tạo nên cái phần “thanh” của bát phở gà ngon',
          expected_card_id: 'card_3',
        },
        {
          id: 'slot_4',
          label: 'Sự đối lập thú vị giữa Phở Tráng và hàng phở gốc si phố Huyền Trân Công Chúa',
          expected_card_id: 'card_4',
        },
      ],
      cards: [
        {
          id: 'card_1',
          text: 'Thanh nhã, nước dùng thật trong, sắc vàng – xanh lưu ly – đỏ ớt, ví như “nàng con gái thanh tân”',
        },
        {
          id: 'card_2',
          text: 'Đậm đà, mạnh mẽ, được ví như “một chàng trai mà hào khí bốc lên ngùn ngụt”',
        },
        {
          id: 'card_3',
          text: 'Nước ngọt bằng xương (không mì chính), dùng gà mái thơm mềm, thịt không xác, béo mềm mà không ngấy',
        },
        {
          id: 'card_4',
          text: 'Phở Tráng thà “treo đòn gánh” không bán phở gà; hàng phở gốc si quanh năm chỉ bán phở gà dù làm được phở bò ngon',
        },
      ],
    },
    step_3_reciprocal_cards: [
      {
        role: 'Predict',
        task: 'Dự đoán xem vì sao ở đoạn cuối tác giả lại kể chuyện hàng phở gánh dưới gốc si phố Huyền Trân Công Chúa sau khi đã mở đầu bằng câu chuyện phở Tráng?',
      },
      {
        role: 'Clarify',
        task: 'Giải thích nét nghĩa hóm hỉnh và tinh tế của các từ đặt trong dấu ngoặc kép: “chuyên môn ăn phở”, “treo đòn gánh”, “sánh đôi”, “đại thể” và “thanh”.',
      },
      {
        role: 'Question',
        task: 'Đặt một câu hỏi về lí do phong trào “phở gà xào nhân” dù ăn rất thơm nhưng vẫn không thể phát triển rộng rãi ở Hà Nội.',
      },
      {
        role: 'Summarize',
        task: 'Tóm tắt trong 2–3 câu: Qua đoạn tản văn “Phở gà”, Vũ Bằng đã giúp người đọc cảm nhận được vẻ đẹp riêng nào của món phở gà Hà Nội?',
      },
    ],
    step_4_qar_questions: [
      {
        id: 'qar_1',
        level: 'right_there',
        level_name: 'Đọc Thẳng (Right There)',
        color_tag: 'amber-500',
        question:
          'Trong đoạn 4, những gam màu nào hòa quyện trong bát nước dùng thật trong để tạo nên vẻ đẹp riêng của bát phở gà?',
        options: [
          'Thịt bò tái đỏ hồng, hành chần trắng và nước béo vàng sậm',
          'Thịt gà thái nhỏ, sợi da gà vàng màu nhạt, cuộng hành sống xanh lưu ly, rau thơm xanh nhàn nhạt và vài miếng ớt đỏ',
          'Gan, mề xào mộc nhĩ đen đậm và hành tây chiên vàng giòn',
          'Bánh phở trắng đục, tiêu đen và chanh xanh cắt múi',
        ],
        correct_index: 1,
        text_anchor: 'Đoạn 4 — Miêu tả màu sắc và phong vị bát phở gà sáng mùa thu',
      },
      {
        id: 'qar_2',
        level: 'think_and_search',
        level_name: 'Suy Luận (Think & Search)',
        color_tag: 'emerald-500',
        question:
          'Phép so sánh bát phở gà với “một nàng con gái thanh tân” và bát phở bò với “một chàng trai mà hào khí bốc lên ngùn ngụt” có tác dụng nghệ thuật gì?',
        options: [
          'Chứng minh phở gà ngon hơn hẳn và đáng ăn hơn phở bò',
          'Khắc họa sinh động phong vị riêng biệt của từng món: phở gà dịu dàng, tinh tế, thanh nhã còn phở bò nồng nàn, mạnh mẽ — thể hiện cái tôi sành ăn và tinh tế của Vũ Bằng',
          'Phê phán những người chỉ thích ăn phở bò như ông chủ phở Tráng',
          'Giải thích quy trình chế biến nước dùng bằng xương gà và xương bò',
        ],
        correct_index: 1,
        text_anchor: 'Đoạn 4 — So sánh phong vị phở gà và phở bò',
      },
      {
        id: 'qar_3',
        level: 'think_and_search',
        level_name: 'Suy Luận (Think & Search)',
        color_tag: 'emerald-500',
        question:
          'Dấu ngoặc kép trong các từ ngữ như “chuyên môn ăn phở”, “treo đòn gánh”, “sánh đôi”, “đại thể”, “thanh” được tác giả sử dụng chủ yếu nhằm công dụng nào?',
        options: [
          'Đánh dấu tên riêng của các quán phở nổi tiếng tại Hà Nội',
          'Trích dẫn nguyên văn lời định nghĩa từ sách giáo khoa ẩm thực',
          'Đánh dấu các từ ngữ được dùng theo nghĩa đặc biệt, hàm ý hóm hỉnh hoặc nhấn mạnh sắc thái tinh tế, cốt lõi của món ăn',
          'Báo hiệu các từ mượn tiếng nước ngoài chưa được Việt hóa',
        ],
        correct_index: 2,
        text_anchor: 'Các đoạn 1, 2, 9 — Công dụng dấu ngoặc kép trong tản văn',
      },
      {
        id: 'qar_4',
        level: 'author_and_me',
        level_name: 'Suy Nghĩ Sâu (Author & Me)',
        color_tag: 'purple-500',
        question:
          'Qua đoạn trích “Phở gà” (trích “Miếng ngon Hà Nội”), em ấn tượng nhất với chi tiết nào và em cảm nhận được tình cảm gì của nhà văn Vũ Bằng dành cho ẩm thực và con người Hà Nội?',
        open_ended: true,
        evaluation_criteria:
          'Nêu được ít nhất 1 chi tiết ấn tượng (màu sắc bát phở, phép so sánh nàng con gái thanh tân, cái phần “thanh”, hay niềm tự hào nghề nghiệp của phở Tráng / hàng phở gốc si phố Huyền Trân Công Chúa) và chỉ ra được sự am hiểu tinh tế, tình yêu tha thiết, trân trọng văn hóa ẩm thực Hà Nội của Vũ Bằng.',
      },
    ],
    step_5_screen_to_paper: {
      handwritten_task:
        'Viết một đoạn văn tản văn ngắn (6–8 câu) miêu tả một món ăn quen thuộc của gia đình hoặc quê hương em bằng ít nhất 2 giác quan (màu sắc, hương thơm, vị giác) và sử dụng 1 phép so sánh đặc sắc giống cách viết của Vũ Bằng.',
      offline_books: [
        {
          title: 'Miếng ngon Hà Nội',
          author: 'Vũ Bằng',
          publisher: 'NXB Văn học',
          highlight:
            'Tuyệt phẩm tùy bút viết về 15 thức quà tinh hoa đất Bắc bằng nỗi nhớ thương tha thiết và ngòi bút tài hoa, giàu chất thơ.',
        },
        {
          title: 'Hà Nội băm sáu phố phường',
          author: 'Thạch Lam',
          publisher: 'NXB Kim Đồng / NXB Văn học',
          highlight:
            'Tập bút ký kinh điển khắc họa nếp sống thanh lịch, quà bánh và tâm hồn người Hà Nội xưa qua lăng kính tinh tế, đằm thắm.',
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
