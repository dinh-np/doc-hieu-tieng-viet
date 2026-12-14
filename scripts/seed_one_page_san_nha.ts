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

const SLUG = 'van-7-san-nha-nguyen-ngoc-tu';
const TEXT_SOURCE_PATH = path.resolve(
  process.cwd(),
  'data_input',
  'van-7-san-nha-nguyen-ngoc-tu.txt'
);

if (!fs.existsSync(TEXT_SOURCE_PATH)) {
  console.error(`❌ Không tìm thấy file nguồn văn bản: ${TEXT_SOURCE_PATH}`);
  console.error(
    '💡 Hãy chạy: python scripts/ocr_docx_to_text.py "<file.docx>" --out "data_input/van-7-san-nha-nguyen-ngoc-tu.txt"'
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
      'Mở đầu tản văn đầy xúc động bằng lời tự trách của má khi nhà còn nghèo, nhưng người con lại "cười giòn" đáp trả bằng cả danh sách yêu thương: củ khoai lang ấm, bộ quần áo chắt mót từ từng lọn rau, chiếc xe đạp từ tháng lương ba và "cả một vạt sân vàng nắng".',
    pedagogical_focus:
      'Cảm nhận giọng văn Nam Bộ mộc mạc, gần gũi và tấm lòng trân quý, biết ơn của người con.',
  },
  {
    actor: 'student',
    ask_child_prompt:
      'Bữa hai chín Tết, "bức tranh" sân nhà nhỏ bằng hai tàng cây trứng cá hiện lên đẹp rực rỡ nhờ những sắc màu nào? Vì sao nhân vật "tôi" lại đứng ngẩn ngơ đầy tự hào?',
    pedagogical_focus:
      'Khám phá vẻ đẹp bình dị của sân nhà ngày Tết và niềm vui lao động hồn nhiên của tuổi thơ.',
  },
  {
    actor: 'parent',
    say_aloud_script:
      'Sang mùa mưa, sân nhà lại có sức sống khác hẳn: mưa "xập xoài", cá rô ốm nhách xăng xái lóc lên sân, đất vỡ ra rồi đủ ba nắng lại ráo hoảnh. Cách tác giả tách chữ “sân - thiên - đường” cho thấy mảnh sân nhỏ bé ấy thực sự là thế giới diệu kì của tuổi thơ.',
    pedagogical_focus:
      'Cảm thụ ngôn ngữ giàu chất phương ngữ Nam Bộ và cách nhấn mạnh “sân - thiên - đường”.',
  },
  {
    actor: 'student',
    ask_child_prompt:
      'Con hãy tìm những trò chơi, âm thanh và sinh vật bé nhỏ đã làm nên "tuổi thần tiên" đáng nhớ của nhân vật "tôi" trên mảnh sân nhà ấy!',
    pedagogical_focus:
      'Đọc tìm chi tiết về thế giới tuổi thơ trong trẻo, hòa mình cùng thiên nhiên.',
  },
  {
    actor: 'parent',
    say_aloud_script:
      'Đoạn kết là cao trào làm cay mắt người đọc! Trên cùng mảnh "sân - thiên - đường" nơi con chơi đùa, ba má chưa một lần được thảnh thơi: sáng quét lá, chiều bó rau, trưa tháng mười quây lúa mồ hôi bê bết đến mức hơi nước dưới đệm lúa làm con tưởng đó là mồ hôi của ba má. Bởi thế con mới khẳng định: ba má thiệt thòi nhất, còn con lúc ấy "giàu có, đầy đủ lắm, má à"!',
    pedagogical_focus:
      'Thấu hiểu sự đối lập giữa "thiên đường tuổi thơ" của con với sự hi sinh thầm lặng của cha mẹ, rút ra ý nghĩa sâu sắc của sự "giàu có".',
  },
];

const HERO_IMAGE_URL = '/images/articles/van-7-san-nha-nguyen-ngoc-tu.jpg';

const articlePayload = nfcDeep({
  title: 'Sân nhà — Tản văn của Nguyễn Ngọc Tư (Ngữ văn 7)',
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
    author: 'Nguyễn Ngọc Tư',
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
        'Dựa vào nhan đề “Sân nhà — Nguyễn Ngọc Tư” và hình ảnh ngôi nhà lá Nam Bộ giản dị giữa rặng dừa xanh, con hãy dự đoán: Mảnh sân nhỏ của gia đình nghèo ngày xưa chứa đựng những kỉ niệm tuổi thơ và tình thương cha mẹ sâu nặng nào?',
    },
    step_1_think_aloud: {
      paragraphs: RAW_PARAGRAPHS.map((text, idx) => {
        const cfg = PARAGRAPH_COACHING[idx] || {
          actor: idx % 2 === 0 ? 'parent' : 'student',
          pedagogical_focus: 'Cảm nhận tình cảm gia đình sâu lắng trong tản văn Nguyễn Ngọc Tư.',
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
        word: 'thắt thẻo chắt mót',
        compound_slug: 'that-theo-chat-mot',
        anchor_text:
          'Dành dụm, gom góp hết sức tằn tiện, chắt chiu từng đồng nhỏ từ công sức lao động vất vả để lo cho con.',
      },
      {
        word: 'lên giồng',
        compound_slug: 'len-giong',
        anchor_text:
          'Phương ngữ Nam Bộ: đào đất đắp thành từng luống đất cao (giồng) để trồng rau màu tránh ngập nước.',
      },
      {
        word: 'hàng ba',
        compound_slug: 'hang-ba',
        anchor_text:
          'Phương ngữ Nam Bộ: phần hiên trước của ngôi nhà, nơi cả nhà hay ngồi hóng mát, làm việc hay trò chuyện.',
      },
      {
        word: 'xập xoài',
        compound_slug: 'xap-xoai',
        anchor_text:
          'Phương ngữ Nam Bộ: rơi lác đác rồi nặng hạt dần, chập chờn báo hiệu mùa mưa sắp ập về.',
      },
      {
        word: 'gạch đụi',
        compound_slug: 'gach-dui',
        anchor_text:
          'Trò chơi dân gian tuổi thơ (kẻ ô trên sân đất rồi nhảy lò cò/đẩy mảnh gạch).',
      },
      {
        word: 'Mụ bà nắn lộn',
        compound_slug: 'mu-ba-nan-lon',
        anchor_text:
          'Cách nói hóm hỉnh, thân thương của các bà má miền Tây khi trêu con gái tinh nghịch, leo trèo hiếu động như con trai.',
      },
      {
        word: 'sân - thiên - đường',
        compound_slug: 'san-thien-duong',
        anchor_text:
          'Cách viết nhấn nhá đặc biệt của Nguyễn Ngọc Tư để tôn vinh mảnh sân nhỏ bé là bầu trời tuổi thơ trọn vẹn, diệu kì nhất.',
      },
    ],
    keywords: [
      {
        term: 'Thắt thẻo chắt mót',
        formula: 'Thành ngữ gợi sự tằn tiện, hi sinh',
        meaning: 'Gom góp vất vả từng đồng nhỏ từ lọn rau, bó cải để mua sắm cho con.',
      },
      {
        term: 'Hàng ba',
        formula: 'Phương ngữ Nam Bộ',
        meaning: 'Hiên trước của ngôi nhà miền quê Nam Bộ.',
      },
      {
        term: 'Lên giồng',
        formula: 'Phương ngữ Nam Bộ (nông nghiệp)',
        meaning: 'Đào mương lấy đất đắp thành từng luống cao trồng rau.',
      },
      {
        term: 'Xập xoài',
        formula: 'Từ láy phương ngữ Nam Bộ',
        meaning: 'Mưa bắt đầu rơi dày dần, dập dìu báo hiệu mùa mưa tới.',
      },
      {
        term: 'Sân - thiên - đường',
        formula: 'Phép ẩn dụ kết hợp tách nhịp bằng dấu gạch nối',
        meaning: 'Mảnh sân nhỏ nhưng chứa trọn tuổi thơ thần tiên và tình yêu thương vô bờ của ba má.',
      },
    ],
    step_2_graphic_organizer: {
      type: 'cause_and_effect',
      title: 'Hai góc nhìn trên mảnh “sân - thiên - đường” trong tản văn Nguyễn Ngọc Tư',
      slots: [
        {
          id: 'slot_1',
          label: 'Những món quà yêu thương ba má dành cho con dù nhà nghèo (Đoạn 1)',
          expected_card_id: 'card_1',
        },
        {
          id: 'slot_2',
          label: '“Bức tranh” sân nhà ngày Tết & mùa mưa sinh động (Đoạn 2–3)',
          expected_card_id: 'card_2',
        },
        {
          id: 'slot_3',
          label: '“Tuổi thần tiên” đầy ắp niềm vui của con trên sân (Đoạn 4)',
          expected_card_id: 'card_3',
        },
        {
          id: 'slot_4',
          label: 'Nỗi nhọc nhằn của ba má & sự “giàu có” của người con (Đoạn 5)',
          expected_card_id: 'card_4',
        },
      ],
      cards: [
        {
          id: 'card_1',
          text: 'Củ khoai lang ấm tan chợ, áo mới từ từng lọn rau bó cải, chiếc xe đạp nhỏ từ tháng lương ba và cả vạt sân vàng nắng',
        },
        {
          id: 'card_2',
          text: 'Hàng trăm đóa vạn thọ vàng rực quanh tàu chuối xanh rờn bữa 29 Tết; mùa mưa xách rổ bắt cá rô lóc lên sân',
        },
        {
          id: 'card_3',
          text: 'Bạn bè dễ thương, xích đu dây chuối, dế gáy te te, trốn ngủ trưa chơi gạch đụi nhảy dây, nghe chim sâu chim sẻ ríu rít',
        },
        {
          id: 'card_4',
          text: 'Ba má sớm quét lá, chiều bó rau, trưa tháng mười quây lúa mồ hôi bê bết — ba má thiệt thòi nhất, còn con giàu có đầy đủ yêu thương',
        },
      ],
    },
    step_3_reciprocal_cards: [
      {
        role: 'Predict',
        task: 'Dự đoán xem vì sao ở đoạn 1 má buồn vì nghĩ con thiệt thòi khi nhà nghèo, nhưng đọc đến cuối bài ta lại thấy chính ba má mới là người thiệt thòi nhiều nhất?',
      },
      {
        role: 'Clarify',
        task: 'Giải thích nét giàu cảm xúc của hình ảnh: “Mỗi lần giở đệm lúa lên, hơi nước ướt đầm mặt đất, không hiểu sao, tôi cứ tưởng đấy là mồ hôi của má ba mình.”',
      },
      {
        role: 'Question',
        task: 'Đặt một câu hỏi về hiệu quả của các từ ngữ địa phương Nam Bộ (má, bây, tàng cây, hàng ba, lên giồng, xập xoài, gạch đụi, Mụ bà nắn lộn...) trong bài tản văn.',
      },
      {
        role: 'Summarize',
        task: 'Tóm tắt trong 2–3 câu: Qua hình ảnh “Sân nhà”, nhân vật “tôi” muốn nhắn gửi điều gì đến má và người đọc?',
      },
    ],
    step_4_qar_questions: [
      {
        id: 'qar_1',
        level: 'right_there',
        level_name: 'Đọc Thẳng (Right There)',
        color_tag: 'amber-500',
        question:
          'Trong đoạn 1, để chứng minh mình chẳng hề “thiệt thòi gì đâu”, nhân vật “tôi” đã nhắc lại những món quà yêu thương nào của ba má?',
        options: [
          'Đồ chơi điện tử hiện đại, những chuyến du lịch xa và quần áo hàng hiệu',
          'Củ khoai lang còn ấm khi tan chợ, bộ quần áo mới má chắt mót từ từng lọn rau bó cải, chiếc xe đạp nhỏ từ tháng lương của ba và một vạt sân vàng nắng',
          'Một ngôi nhà gạch hai tầng rộng lớn và vườn cây ăn trái bạt ngàn',
          'Những cuốn truyện tranh đắt tiền và chiếc đồng hồ đeo tay mới',
        ],
        correct_index: 1,
        text_anchor: 'Đoạn 1 — Những món quà mộc mạc chứa đầy tình thương của ba má',
      },
      {
        id: 'qar_2',
        level: 'think_and_search',
        level_name: 'Suy Luận (Think & Search)',
        color_tag: 'emerald-500',
        question:
          'So sánh hoạt động của người con (đoạn 4) và của ba má (đoạn 5) trên cùng một mảnh “sân - thiên - đường”, em nhận thấy sự đối lập giàu ý nghĩa nào?',
        options: [
          'Người con thích làm vườn hơn còn ba má lại thích ngồi chơi dưới bóng cây trứng cá',
          'Với con, mảnh sân là thiên đường hồn nhiên của trò chơi và mơ mộng; còn với ba má, mảnh sân là nơi sớm tối tất tả quét lá, bó rau, phơi quây lúa dưới nắng nóng — ba má đã gánh hết nhọc nhằn để giữ cho con tuổi thơ trọn vẹn',
          'Người con ít khi ra sân chơi vì sợ nắng nóng mùa tháng mười',
          'Ba má muốn mở rộng sân nhà lớn hơn nhưng chưa đủ tiền mua đất',
        ],
        correct_index: 1,
        text_anchor: 'Đoạn 4 & Đoạn 5 — Đối lập giữa tuổi thơ hồn nhiên của con và nỗi vất vả của ba má',
      },
      {
        id: 'qar_3',
        level: 'think_and_search',
        level_name: 'Suy Luận (Think & Search)',
        color_tag: 'emerald-500',
        question:
          'Vì sao ở câu kết, dù thừa nhận hồi 10–12 tuổi “nhà mình nghèo”, nhân vật “tôi” vẫn khẳng định: “Còn con lúc ấy giàu có, đầy đủ lắm, má à”?',
        options: [
          'Vì thực ra gia đình nhân vật “tôi” có rất nhiều đất ruộng và tiền tiết kiệm',
          'Vì sự “giàu có” thực sự không chỉ đo bằng tiền bạc vật chất, mà bằng tình yêu thương vô điều kiện, sự chắt chiu hi sinh của ba má và một tuổi thơ tràn ngập niềm vui, thiên nhiên ấm áp',
          'Vì nhân vật “tôi” nói đùa cho má bớt buồn thôi chứ vẫn thấy rất thiếu thốn',
          'Vì bạn bè xung quanh hồi ấy cũng đều có hoàn cảnh giống như vậy',
        ],
        correct_index: 1,
        text_anchor: 'Đoạn 5 — Quan niệm sâu sắc về sự “giàu có, đầy đủ” từ tình yêu thương gia đình',
      },
      {
        id: 'qar_4',
        level: 'author_and_me',
        level_name: 'Suy Nghĩ Sâu (Author & Me)',
        color_tag: 'purple-500',
        question:
          'Chi tiết “Mỗi lần giở đệm lúa lên, hơi nước ướt đầm mặt đất, không hiểu sao, tôi cứ tưởng đấy là mồ hôi của má ba mình” gợi cho em suy nghĩ gì về công ơn cha mẹ? Hãy kể một việc nhỏ ba mẹ đã âm thầm làm vì em khiến em nhớ mãi!',
        open_ended: true,
        evaluation_criteria:
          'Cảm nhận được sự thấu hiểu, xót thương và lòng biết ơn sâu sắc của người con trước giọt mồ hôi vất vả của cha mẹ; đồng thời liên hệ chân thành với một kỉ niệm cụ thể về sự chăm lo thầm lặng của bố mẹ mình.',
      },
    ],
    step_5_screen_to_paper: {
      handwritten_task:
        'Viết một đoạn văn ngắn (6–8 câu) chia sẻ suy nghĩ của em về câu nói: “Còn con lúc ấy giàu có, đầy đủ lắm, má à”, và nói một lời cảm ơn chân thành gửi tới ba mẹ mình.',
      offline_books: [
        {
          title: 'Tạp văn Nguyễn Ngọc Tư (Yêu người ngóng núi / Ngày mai của những ngày mai)',
          author: 'Nguyễn Ngọc Tư',
          publisher: 'NXB Trẻ',
          highlight:
            'Những trang tản văn ngọt ngào đậm chất miền Tây Nam Bộ, giàu lòng trắc ẩn và nâng niu từng kí ức gia đình bình dị.',
        },
        {
          title: 'Vừa nhắm mắt vừa mở cửa sổ',
          author: 'Nguyễn Ngọc Thuần',
          publisher: 'NXB Trẻ',
          highlight:
            'Góc nhìn trong veo của đứa trẻ về khu vườn, tình thân và sự giàu có của tâm hồn biết yêu thương.',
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
