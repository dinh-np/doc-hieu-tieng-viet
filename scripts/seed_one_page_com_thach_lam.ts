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

const SLUG = 'van-7-mot-thu-qua-cua-lua-non-com-thach-lam';
const TEXT_SOURCE_PATH = path.resolve(
  process.cwd(),
  'data_input',
  'van-7-mot-thu-qua-cua-lua-non-com-thach-lam.txt'
);

if (!fs.existsSync(TEXT_SOURCE_PATH)) {
  console.error(`❌ Không tìm thấy file nguồn văn bản: ${TEXT_SOURCE_PATH}`);
  console.error(
    '💡 Hãy chạy: python scripts/ocr_docx_to_text.py "<file.docx>" --out "data_input/van-7-mot-thu-qua-cua-lua-non-com-thach-lam.txt"'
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
      'Mở đầu bài tùy bút thật nhẹ nhàng và giàu chất thơ: Thạch Lam không nói ngay về hạt cốm, mà dẫn ta đi từ cơn gió mùa hạ lướt qua vừng sen, rồi dừng lại bên cánh đồng lúa nếp còn giọt sữa trắng thơm — gọi đó là "cái chất quý trong sạch của Trời".',
    pedagogical_focus:
      'Cảm nhận nguồn gốc tự nhiên tinh khiết của hạt cốm và giọng văn trữ tình nhẹ nhàng của Thạch Lam.',
  },
  {
    actor: 'student',
    ask_child_prompt:
      'Vì sao nhiều nơi khác cũng biết cách làm cốm nhưng không đâu làm được hạt cốm dẻo, thơm và ngon bằng ở làng Vòng gần Hà Nội?',
    pedagogical_focus:
      'Tìm chi tiết về sự khéo léo, bí quyết gia truyền được giữ gìn trân trọng của người làng Vòng.',
  },
  {
    actor: 'parent',
    say_aloud_script:
      'Chỉ một câu văn nhưng dựng lên cả bức tranh Hà Nội xưa thật duyên dáng: cô hàng cốm xinh xinh, áo quần gọn ghẽ, với dấu hiệu đặc biệt là chiếc đòn gánh hai đầu cong vút lên như chiếc thuyền rồng.',
    pedagogical_focus:
      'Quan sát hình ảnh biểu tượng và nét đẹp con người lao động Hà Nội 36 phố phường.',
  },
  {
    actor: 'student',
    ask_child_prompt:
      'Trong phong tục sêu tết, cốm thường đi đôi với quả gì? Con hãy tìm phép so sánh hai màu sắc và hai hương vị của cặp đôi ấy trong đoạn này nhé!',
    pedagogical_focus:
      'Phân tích giá trị văn hóa dân tộc và vẻ đẹp hài hòa về màu sắc – hương vị của "Hồng cốm tốt đôi".',
  },
  {
    actor: 'parent',
    say_aloud_script:
      'Đoạn kết là một bài học tuyệt đẹp về văn hóa thưởng thức: ăn cốm phải thong thả, ngẫm nghĩ mới thấy trọn hương lúa mới, lá sen già; và khi mua cốm hãy nâng niu thay vì thọc tay mân mê — vì đó là "lộc của Trời, cái khéo léo của người, và sự cố sức tiềm tàng của thần Lúa".',
    pedagogical_focus:
      'Rút ra thái độ trân trọng, biết ơn thiên nhiên và công sức người lao động qua nghệ thuật thưởng thức ẩm thực.',
  },
];

const HERO_IMAGE_URL = '/images/articles/van-7-mot-thu-qua-cua-lua-non-com-thach-lam.jpg';

const articlePayload = nfcDeep({
  title: 'Một thứ quà của lúa non: Cốm — Tùy bút của Thạch Lam (Ngữ văn 7)',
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
    author: 'Thạch Lam',
    genre: 'Tùy bút / Tản văn (trích Hà Nội băm sáu phố phường)',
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
        'Dựa vào nhan đề “Một thứ quà của lúa non: Cốm — Thạch Lam”, con hãy dự đoán: Tác giả sẽ kể về nguồn gốc hạt cốm làng Vòng, vẻ đẹp văn hóa của cốm và khuyên chúng ta thưởng thức cốm với thái độ như thế nào?',
    },
    step_1_think_aloud: {
      paragraphs: RAW_PARAGRAPHS.map((text, idx) => {
        const cfg = PARAGRAPH_COACHING[idx] || {
          actor: idx % 2 === 0 ? 'parent' : 'student',
          pedagogical_focus: 'Cảm nhận chất thơ và lòng trân trọng thiên nhiên trong tùy bút Thạch Lam.',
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
        word: 'nhuần thấm',
        compound_slug: 'nhuan-tham',
        anchor_text:
          'Nhuần (thấm đều, êm dịu) + Thấm (ngấm sâu vào) → Hương thơm lá sen ngấm sâu, lan tỏa dịu dàng vào làn gió.',
      },
      {
        word: 'khe khắt',
        compound_slug: 'khe-khat',
        anchor_text:
          'Nghiêm ngặt, tỉ mỉ và giữ gìn cẩn trọng từng chi tiết nhỏ trong bí quyết nghề gia truyền.',
      },
      {
        word: 'sêu tết',
        compound_slug: 'seu-tet',
        anchor_text:
          'Phong tục xưa: nhà trai đem lễ vật đặc sản (như hồng, cốm) đến biếu nhà gái nhân các dịp lễ tết sau khi đã đính hôn.',
      },
      {
        word: 'tơ hồng',
        compound_slug: 'to-hong',
        anchor_text:
          'Sợi chỉ đỏ se duyên theo truyền thuyết dân gian — hình ảnh biểu tượng cho tình duyên vợ chồng gắn bó.',
      },
      {
        word: 'thanh đạm',
        compound_slug: 'thanh-dam',
        anchor_text:
          'Thanh (nhẹ nhàng, trong sạch) + Đạm (nhạt, giản dị) → Vị ngọt nhẹ nhàng, tinh tế, mộc mạc mà không gắt.',
      },
      {
        word: 'thảo mộc',
        compound_slug: 'thao-moc',
        anchor_text:
          'Thảo (cỏ) + Mộc (cây) → Các loài cây cỏ tự nhiên ở đồng quê.',
      },
      {
        word: 'chút chiu',
        compound_slug: 'chut-chiu',
        anchor_text:
          'Nâng niu, chắt chiu, chăm chút hết mực từng chút một với tất cả sự trân trọng.',
      },
    ],
    keywords: [
      {
        term: 'Nhuần thấm',
        formula: 'Nhuần (thấm đều) + Thấm (ngấm sâu)',
        meaning: 'Hương thơm lan tỏa, thấm đượm nhẹ nhàng trong làn gió.',
      },
      {
        term: 'Khe khắt',
        formula: 'Từ láy gợi thái độ nghiêm cẩn',
        meaning: 'Nghiêm ngặt, cẩn trọng trong việc gìn giữ bí quyết truyền thống.',
      },
      {
        term: 'Sêu tết',
        formula: 'Phong tục cưới hỏi cổ truyền',
        meaning: 'Lễ vật quý nhà trai mang sang biếu nhà gái dịp lễ tết để gắn kết tình nghĩa.',
      },
      {
        term: 'Thanh đạm',
        formula: 'Thanh (trong, nhẹ) + Đạm (giản dị, không gắt)',
        meaning: 'Hương vị nhẹ nhàng, tinh khiết và mộc mạc.',
      },
      {
        term: 'Thảo mộc',
        formula: 'Thảo (cỏ) + Mộc (cây)',
        meaning: 'Cây cỏ tự nhiên nơi đồng quê nội cỏ.',
      },
      {
        term: 'Chút chiu',
        formula: 'Từ láy gợi cử chỉ trân quý',
        meaning: 'Nâng niu, nâng đỡ hết sức nhẹ nhàng và trân trọng.',
      },
    ],
    step_2_graphic_organizer: {
      type: 'cause_and_effect',
      title: 'Hành trình tạo nên giá trị & cách thưởng thức Cốm làng Vòng',
      slots: [
        {
          id: 'slot_1',
          label: 'Nguồn gốc tự nhiên tinh khiết của hạt cốm',
          expected_card_id: 'card_1',
        },
        {
          id: 'slot_2',
          label: 'Bàn tay con người & hình ảnh làng Vòng – Hà Nội',
          expected_card_id: 'card_2',
        },
        {
          id: 'slot_3',
          label: 'Giá trị văn hóa trong phong tục “Hồng cốm tốt đôi”',
          expected_card_id: 'card_3',
        },
        {
          id: 'slot_4',
          label: 'Nghệ thuật thưởng thức & thái độ trân trọng cốm',
          expected_card_id: 'card_4',
        },
      ],
      cards: [
        {
          id: 'card_1',
          text: 'Kết tinh từ giọt sữa trắng thơm trong bông lúa nếp non dưới ánh nắng — “cái chất quý trong sạch của Trời”',
        },
        {
          id: 'card_2',
          text: 'Bí quyết chế biến gia truyền trân trọng của cô gái làng Vòng cùng chiếc đòn gánh cong vút như thuyền rồng',
        },
        {
          id: 'card_3',
          text: 'Màu xanh ngọc thạch (thanh đạm) hòa hợp với màu đỏ ngọc lựu của hồng (ngọt sắc), nâng đỡ hạnh phúc lâu bền',
        },
        {
          id: 'card_4',
          text: 'Ăn từng chút ít, thong thả ngẫm nghĩ; nhẹ nhàng nâng đỡ để kính trọng lộc Trời, khéo léo của người và sự nhẫn nại của thần Lúa',
        },
      ],
    },
    step_3_reciprocal_cards: [
      {
        role: 'Predict',
        task: 'Dự đoán xem vì sao Thạch Lam lại mở đầu bài viết về cốm bằng hình ảnh "cơn gió mùa hạ lướt qua vừng sen trên hồ" chứ không tả ngay hạt cốm?',
      },
      {
        role: 'Clarify',
        task: 'Giải thích câu nói giàu chất thơ: "Trời sinh lá sen để bao bọc cốm, cũng như trời sinh cốm nằm ủ trong lá sen".',
      },
      {
        role: 'Question',
        task: 'Đặt một câu hỏi vì sao Thạch Lam lại lên tiếng nhắc nhở "Hỡi các bà mua hàng! Chớ có thọc tay mân mê thức quà thần tiên ấy..."?',
      },
      {
        role: 'Summarize',
        task: 'Tóm tắt 3 giá trị lớn của cốm làng Vòng mà Thạch Lam đã khắc họa (nguồn gốc tự nhiên – giá trị văn hóa – nghệ thuật thưởng thức).',
      },
    ],
    step_4_qar_questions: [
      {
        id: 'qar_1',
        level: 'right_there',
        level_name: 'Đọc Thẳng (Right There)',
        color_tag: 'amber-500',
        question:
          'Theo đoạn 1 và đoạn 2, hạt cốm làng Vòng được tạo nên từ đâu và nhờ yếu tố nào mà ngon hơn hẳn mọi nơi khác?',
        options: [
          'Từ gạo tẻ phơi khô trộn với đường phèn và lá dứa',
          'Từ giọt sữa trắng thơm của bông lúa nếp non đông lại dưới ánh nắng, cùng bí quyết chế biến truyền đời trân trọng, khe khắt của người làng Vòng',
          'Từ hạt sen trên hồ Tây nghiền mịn rồi ướp trong lá chuối',
          'Từ lúa nếp chín vàng đem rang giòn bằng chảo lớn',
        ],
        correct_index: 1,
        text_anchor: 'Đoạn 1 & Đoạn 2 — Nguồn gốc bông lúa non và bí quyết làng Vòng',
      },
      {
        id: 'qar_2',
        level: 'think_and_search',
        level_name: 'Suy Luận (Think & Search)',
        color_tag: 'emerald-500',
        question:
          'Trong đoạn 4, vì sao Thạch Lam ca ngợi "Hồng cốm tốt đôi" là sự hòa hợp tuyệt vời nhất cho lễ sêu tết?',
        options: [
          'Vì hồng và cốm là hai món ăn dễ bảo quản quanh năm',
          'Vì màu xanh tươi của cốm như ngọc thạch quý hòa hợp với màu đỏ thắm của hồng như ngọc lựu già; vị thanh đạm và ngọt sắc nâng đỡ nhau như ước mong hạnh phúc lâu bền',
          'Vì cả hai đều có vị ngọt sắc giống hệt nhau và cùng màu xanh lá sen',
          'Vì chỉ có người dân 36 phố phường mới được phép mua hồng và cốm',
        ],
        correct_index: 1,
        text_anchor: 'Đoạn 4 — So sánh sắc màu và hương vị của Hồng – Cốm',
      },
      {
        id: 'qar_3',
        level: 'think_and_search',
        level_name: 'Suy Luận (Think & Search)',
        color_tag: 'emerald-500',
        question:
          'Vì sao nhà văn khẳng định “Cốm không phải thức quà của người vội; ăn cốm phải ăn từng chút ít, thong thả và ngẫm nghĩ”?',
        options: [
          'Vì hạt cốm rất cứng nên phải nhai thật lâu mới nuốt được',
          'Vì chỉ khi ăn thong thả, tĩnh tâm mới cảm nhận trọn vẹn hương lúa mới, hoa cỏ dại, vị ngọt dịu thanh đạm, hơi ngát lá sen già và lòng biết ơn thiên nhiên, người lao động',
          'Vì cốm rất đắt tiền nên mỗi lần chỉ nên mua một ít',
          'Vì lá sen gói cốm rất khó mở nên cần nhiều thời gian',
        ],
        correct_index: 1,
        text_anchor: 'Đoạn 5 — Nghệ thuật thưởng thức cốm và thái độ kính trọng',
      },
      {
        id: 'qar_4',
        level: 'author_and_me',
        level_name: 'Suy Nghĩ Sâu (Author & Me)',
        color_tag: 'purple-500',
        question:
          'Lời nhắn nhủ của Thạch Lam “Phải nên kính trọng cái lộc của Trời, cái khéo léo của người, và sự cố sức tiềm tàng và nhẫn nại của thần Lúa” gợi cho em suy nghĩ gì về thái độ của chúng ta đối với thức ăn và công sức người lao động trong đời sống hôm nay?',
        open_ended: true,
        evaluation_criteria:
          'Rút ra được bài học biết ơn thiên nhiên và công sức người nông dân/nghệ nhân; ăn uống lịch sự, trân trọng, không lãng phí thức ăn và biết giữ gìn nét đẹp ẩm thực truyền thống dân tộc.',
      },
    ],
    step_5_screen_to_paper: {
      handwritten_task:
        'Viết một đoạn văn ngắn (6–8 câu) nêu cảm nhận của em về vẻ đẹp của hạt cốm làng Vòng qua ngòi bút Thạch Lam, hoặc kể lại ấn tượng của em khi thưởng thức một món quà quê mộc mạc mà thanh nhã.',
      offline_books: [
        {
          title: 'Hà Nội băm sáu phố phường',
          author: 'Thạch Lam',
          publisher: 'NXB Văn học / NXB Kim Đồng',
          highlight:
            'Tập bút ký tài hoa lưu giữ trọn vẹn hương sắc quà Hà Nội, vẻ đẹp thanh lịch và tấm lòng nhân hậu của Thạch Lam.',
        },
        {
          title: 'Miếng ngon Hà Nội',
          author: 'Vũ Bằng',
          publisher: 'NXB Văn học',
          highlight:
            'Tác phẩm tùy bút kinh điển cùng mạch cảm hứng ngợi ca ẩm thực tinh hoa đất Bắc, rất hay để đọc đối chiếu với Thạch Lam.',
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
