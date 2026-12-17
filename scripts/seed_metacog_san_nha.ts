/**
 * SCRIPT NẠP BÀI ĐỌC SIÊU NHẬN THỨC 3 PHA (NGỮ VĂN 7 — TẢN VĂN)
 * Bài 3: "Sân nhà" — Nguyễn Ngọc Tư (5 chặng tương ứng 1:1 với 5 đoạn văn gốc)
 *
 * Chạy bằng:
 *   npx tsx scripts/seed_metacog_san_nha.ts
 */

import fs from 'node:fs';
import path from 'node:path';
import * as dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';
import type { ChunkData, HanVietPopItem, MarkingSymbol, MetacognitionArticle } from '../src/types/metacognition';

dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

function cleanVietnameseText(str: string): string {
  if (!str) return '';
  const cleaned = str.replace(/([\p{L}])\s+([\u0300-\u036f]+)/gu, '$1$2');
  return cleaned.normalize('NFC');
}

function deepCleanNFC<T>(val: T): T {
  if (typeof val === 'string') {
    return cleanVietnameseText(val) as unknown as T;
  }
  if (Array.isArray(val)) {
    return val.map((item) => deepCleanNFC(item)) as unknown as T;
  }
  if (val !== null && typeof val === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
      out[k] = deepCleanNFC(v);
    }
    return out as T;
  }
  return val;
}

/**
 * Bọc `**...**` quanh lần xuất hiện đầu tiên của từng từ khóa trong đoạn văn gốc
 * mà tuyệt đối không làm thay đổi bất kỳ chữ cái hay dấu câu nào của tác giả.
 */
function highlightFirstOccurrences(paragraph: string, terms: string[]): string {
  let result = paragraph;
  for (const rawTerm of terms) {
    const term = rawTerm.normalize('NFC');
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(?<!\\*\\*)${escaped}(?!\\*\\*)`, 'i');
    if (!regex.test(result)) {
      throw new Error(`Không tìm thấy từ khóa "${term}" trong đoạn văn: ${paragraph.slice(0, 60)}...`);
    }
    result = result.replace(regex, (match) => `**${match}**`);
  }

  // Kiểm tra toàn vẹn 100%: bỏ ** phải trùng khít đoạn gốc
  if (result.replace(/\*\*/g, '') !== paragraph) {
    throw new Error('Phát hiện sai lệch văn bản gốc sau khi gắn thẻ in đậm từ khóa!');
  }
  return result;
}

const SLUG = 'van-7-san-nha';
const TEXT_SOURCE_PATH = path.resolve(
  process.cwd(),
  'data_input',
  'van-7-san-nha-nguyen-ngoc-tu.txt'
);

if (!fs.existsSync(TEXT_SOURCE_PATH)) {
  console.error(`❌ Không tìm thấy file văn bản gốc: ${TEXT_SOURCE_PATH}`);
  process.exit(1);
}

const RAW_PARAGRAPHS = fs
  .readFileSync(TEXT_SOURCE_PATH, 'utf-8')
  .normalize('NFC')
  .split(/\r?\n\s*\r?\n/)
  .map((p) => cleanVietnameseText(p.trim()))
  .filter(Boolean);

if (RAW_PARAGRAPHS.length !== 5) {
  console.error(`❌ Kỳ vọng đúng 5 đoạn văn gốc nhưng đọc được ${RAW_PARAGRAPHS.length} đoạn.`);
  process.exit(1);
}

interface ChunkBlueprint {
  chunk_id: string;
  title: string;
  highlight_terms: string[];
  han_viet_Popup: HanVietPopItem[];
  feynman_explanation: ChunkData['feynman_explanation'];
  selected_symbols: MarkingSymbol[];
}

const CHUNK_BLUEPRINTS: ChunkBlueprint[] = [
  {
    chunk_id: 'sn-chunk-1',
    title: 'Chặng 1: Lời tâm sự của má & “Gia tài” tuổi thơ trên vạt sân vàng nắng',
    highlight_terms: ['thiệt buồn', 'thiệt thòi', 'thắt thẻo', 'chắt mót'],
    han_viet_Popup: [
      {
        term: 'thiệt buồn',
        formula: 'Phương ngữ Nam Bộ (Thiệt = Thật, rất)',
        meaning: 'Rất buồn, buồn day dứt vì má cứ áy náy sợ hồi nhỏ con mình phải chịu thiếu thốn.',
        english_anchor: 'Deeply sad / Truly sorrowful',
      },
      {
        term: 'thiệt thòi',
        formula: 'Từ ghép chỉ sự chịu phần kém hơn',
        meaning: 'Chịu thiếu thốn, kém may mắn hơn bạn bè cùng trang lứa — điều mà nhân vật “tôi” lập tức phủ nhận bằng nụ cười giòn.',
        english_anchor: 'Disadvantaged / Deprived',
      },
      {
        term: 'thắt thẻo',
        formula: 'Từ láy gợi hình & gợi cảm',
        meaning: 'Gợi sự eo hẹp, chắt chiu từng đồng bạc lẻ, lo toan từng miếng ăn tấm áo cho con.',
        english_anchor: 'Scrimp / Pinch pennies',
      },
      {
        term: 'chắt mót',
        formula: 'Chắt [Gạn lọc từng giọt] + Mót [Nhặt nhạnh từng chút]',
        meaning: 'Gom góp tỉ mỉ từng lọn rau, bó cải nhỏ nhoi để dành dụm sắm bộ quần áo mới cho con.',
        english_anchor: 'Scrape together / Save bit by bit',
      },
    ],
    feynman_explanation: {
      dialogue_question:
        '🤔 Hỏi xoáy: Tại sao má thì “buồn thiệt buồn” vì nhà nghèo, còn nhân vật “tôi” lại “cười giòn” khẳng định mình chẳng thiệt thòi chút nào?',
      dialogue_answer:
        '💡 Giải thích giản đơn: Hai mẹ con đang dùng hai “chiếc cân” khác nhau! Má cân bằng vật chất (tiền bạc, nhà cửa) nên thấy áy náy. Còn người con cân bằng tình thương: củ khoai lang còn ấm tay má, áo mới từ từng bó rau má chắt mót, chiếc xe đạp từ tháng lương của ba và cả “một vạt sân vàng nắng”. Đong bằng yêu thương thì tuổi thơ ấy quá đỗi giàu có!',
      metacognition_modeling:
        '🧠 Ba làm mẫu (Think-Aloud & Fix-up): Đọc câu đầu có chữ “bây” và “thiệt buồn”, ba nhận ra ngay chất giọng Nam Bộ mộc mạc đặc trưng của nhà văn Nguyễn Ngọc Tư. Ba dừng lại áp dụng Fix-up ở hai từ “thắt thẻo chắt mót” và gắn ký hiệu [*]: chỉ 4 chữ ngắn mà gói trọn bao nhọc nhằn thương con của má!',
    },
    selected_symbols: ['*', 'C'],
  },
  {
    chunk_id: 'sn-chunk-2',
    title: 'Chặng 2: “Bức tranh” sân nhà nhỏ xíu & Niềm tự hào ngày hai chín Tết',
    highlight_terms: ['lọt thỏm', 'giồng', 'hàng ba', 'rập rờn', 'ngẩn ngơ'],
    han_viet_Popup: [
      {
        term: 'lọt thỏm',
        formula: 'Từ láy tượng hình mức độ cao',
        meaning: 'Nằm gọn lỏn, nhỏ bé giữa ngôi nhà xam xám thấp tè và những luống rau rộng xanh biếc.',
        english_anchor: 'Tucked deep inside',
      },
      {
        term: 'giồng',
        formula: 'Phương ngữ Nam Bộ (Đất lên giồng)',
        meaning: 'Luống đất được đắp cao lên giữa vườn để trồng rau, trồng hoa màu tránh úng nước mùa mưa.',
        english_anchor: 'Raised garden bed',
      },
      {
        term: 'hàng ba',
        formula: 'Phương ngữ Nam Bộ (Hiên nhà)',
        meaning: 'Khoảng hiên phía trước ngôi nhà miền Tây — nơi cả nhà hay ngồi hóng mát, trò chuyện.',
        english_anchor: 'Front veranda / Porch',
      },
      {
        term: 'rập rờn',
        formula: 'Từ láy tượng hình chuyển động',
        meaning: 'Những bông hẹ tím đung đưa, lay động mềm mại theo làn gió suốt hai mùa nắng mưa.',
        english_anchor: 'Swaying gently',
      },
      {
        term: 'ngẩn ngơ',
        formula: 'Từ láy gợi trạng thái cảm xúc',
        meaning: 'Say mê, lặng người ngắm nhìn đến quên cả thời gian trước vẻ đẹp rực rỡ do chính tay mình gieo trồng.',
        english_anchor: 'Mesmerized / Enchanted',
      },
    ],
    feynman_explanation: {
      dialogue_question:
        '🤔 Hỏi xoáy: Nhà nghèo chỉ trồng toàn hoa bình dị (hẹ kiểng, vạn thọ, mồng gà), sao bữa hai chín Tết cô bé lại “ngẩn ngơ” thấy sân đẹp như một “bức tranh”?',
      dialogue_answer:
        '💡 Giải thích giản đơn: Vì hai lý do cực kỳ dễ thương! Thứ nhất là màu sắc phối nhau quá đẹp: xanh rờn của tàu lá chuối phơi gói bánh làm nền cho hàng trăm đóa hoa vàng rực rỡ. Thứ hai — quan trọng nhất — những bông hoa ấy nở ra từ chính “bàn tay nhỏ nhoi, xương xẩu” của cô bé! Món đồ tự tay mình làm ra bao giờ cũng quý gấp trăm lần đồ mua ngoài tiệm.',
      metacognition_modeling:
        '🧠 Ba làm mẫu (Think-Aloud & Fix-up): Gặp các từ địa phương miền Tây như “giồng”, “hàng ba”, “dữ vậy”, ba dùng Fix-up dựa vào ngữ cảnh (lấy đất lên giồng → luống đất trồng rau; sát hàng ba → sát hiên nhà) và bấm pop-up 🔑 kiểm tra lại. Ba gắn [!] ở chi tiết cuối: “tự hào nhìn sự sống nở hoa từ bàn tay nhỏ nhoi”!',
    },
    selected_symbols: ['!', '*'],
  },
  {
    chunk_id: 'sn-chunk-3',
    title: 'Chặng 3: Mùa mưa cá rô lóc lên sân & Cái tên kỳ diệu “sân - thiên - đường”',
    highlight_terms: ['xập xoài', 'lóp ngóp', 'xăng xái', 'sân - thiên - đường', 'ráo hoảnh'],
    han_viet_Popup: [
      {
        term: 'xập xoài',
        formula: 'Từ láy / Phương ngữ Nam Bộ',
        meaning: 'Mưa lất phất, sà xuống từng đợt báo hiệu thời khắc giao mùa từ nắng sang mưa.',
        english_anchor: 'Sweeping drizzle',
      },
      {
        term: 'lóp ngóp',
        formula: 'Từ láy tượng hình dáng điệu',
        meaning: 'Loay hoay, chật vật mà đầy hào hứng khi đứa trẻ xách rổ chạy ra sân mưa bắt cá rô.',
        english_anchor: 'Scrambling eagerly',
      },
      {
        term: 'xăng xái',
        formula: 'Từ láy + Biện pháp nhân hóa',
        meaning: 'Hăng hái, vội vã, nhiệt tình — nhân hóa mấy con cá rô mùa mưa lóc lên sân thật sinh động, dí dỏm.',
        english_anchor: 'Eagerly / Bustlingly',
      },
      {
        term: 'sân - thiên - đường',
        formula: 'Cách viết tách nhịp bằng dấu gạch nối (-)',
        meaning:
          'Nhấn mạnh từng tiếng một cách trân trọng: mảnh sân đất nhỏ xíu ấy trong mắt đứa trẻ chính là cả một thiên đường tuổi thơ trọn vẹn!',
        english_anchor: 'Paradise courtyard',
      },
      {
        term: 'ráo hoảnh',
        formula: 'Phương ngữ Nam Bộ (Ráo + Hoảnh)',
        meaning: 'Khô ráo hoàn toàn, sạch bong không còn chút bùn lầy nào chỉ sau ba ngày nắng.',
        english_anchor: 'Bone-dry / Spotless',
      },
    ],
    feynman_explanation: {
      dialogue_question:
        '🤔 Hỏi xoáy: Tại sao Nguyễn Ngọc Tư không viết liền “sân thiên đường” mà lại cố ý thêm dấu gạch nối thành “sân - thiên - đường”?',
      dialogue_answer:
        '💡 Giải thích giản đơn: Con hãy thử đọc to lên sẽ thấy ngay phép màu! Khi có dấu gạch nối, giọng ta tự nhiên đọc chậm lại, ngân rõ từng tiếng “sân – thiên – đường” đầy tự hào và nâng niu. Dù chỉ là sân đất nứt nẻ mùa nắng, lầy lội mùa mưa, nhưng có cá rô lóc lên sân, có nắng hong khô sạch bong thì đó chính là “công viên giải trí 5 sao” của tuổi thơ miền Tây!',
      metacognition_modeling:
        '🧠 Ba làm mẫu (Think-Aloud & Fix-up): Thấy cách viết lạ “sân - thiên - đường”, ba dùng chiến lược Fix-up dừng lại hỏi: “Sao tác giả lại gạch nối giữa các tiếng?”. À, để buộc mắt mình đọc chậm và cảm nhận sự thiêng liêng, diệu kỳ của mảnh sân nhỏ! Ba đánh dấu ngay [!] vào cụm từ đắt giá này.',
    },
    selected_symbols: ['!', 'C'],
  },
  {
    chunk_id: 'sn-chunk-4',
    title: 'Chặng 4: Tuổi thần tiên dưới khoảng trời lồng lộng & Những trò chơi dân dã',
    highlight_terms: ['lồng lộng', 'tuổi thần tiên', 'rầy', 'thẩn thơ', 'thấp tha thấp thỏm'],
    han_viet_Popup: [
      {
        term: 'lồng lộng',
        formula: 'Từ láy gợi không gian rộng mở',
        meaning: 'Khoáng đạt, mênh mông, gió thổi tự do — sân tuy nhỏ nhưng bầu trời tuổi thơ phía trên lại vô tận.',
        english_anchor: 'Vast and airy',
      },
      {
        term: 'tuổi thần tiên',
        formula: 'Ẩn dụ ngợi ca tuổi thơ',
        meaning: 'Quãng đời thơ ấu hồn nhiên, diệu kỳ, ngập tràn niềm vui và tưởng tượng đẹp như cổ tích.',
        english_anchor: 'Fairy-tale childhood',
      },
      {
        term: 'rầy',
        formula: 'Phương ngữ Nam Bộ',
        meaning: 'La mắng nhẹ nhàng vì lo con trốn ngủ trưa ra nắng chơi sẽ mệt — tiếng rầy mà chứa đầy thương yêu.',
        english_anchor: 'Scold gently',
      },
      {
        term: 'thẩn thơ',
        formula: 'Từ láy gợi dáng vẻ mơ mộng',
        meaning: 'Đi lại chậm rãi, thả hồn theo thiên nhiên, nghe chim cãi nhau và ngắm bướm bay.',
        english_anchor: 'Wandering dreamily',
      },
      {
        term: 'thấp tha thấp thỏm',
        formula: 'Từ láy 4 tiếng (biến thể láy tăng cường)',
        meaning: 'Gợi nhịp cánh bướm nhỏ bay lên hạ xuống chập chờn, dè dặt mà thật đáng yêu trên mảnh sân.',
        english_anchor: 'Fluttering hesitantly',
      },
    ],
    feynman_explanation: {
      dialogue_question:
        '🤔 Hỏi xoáy: Sân nhà chỉ nhỏ bằng hai tàng cây trứng cá, sao tác giả bảo nó chứa trọn cả “tuổi thần tiên” mà lớn lên vẫn nhớ tiếc?',
      dialogue_answer:
        '💡 Giải thích giản đơn: Không cần đồ chơi đắt tiền hay khu vui chơi rộng lớn! Một sợi dây chuối cột cành cây thành xích đu, con dế gáy te te dưới tấm đá chẻ, trận nhảy dây trốn ngủ trưa bị má rầy, rồi lúc một mình nghe chim sẻ cãi nhau... Sự giàu có của tuổi thơ không đo bằng diện tích mét vuông mặt đất, mà đo bằng “khoảng trời lồng lộng” của trí tưởng tượng và niềm vui tự do!',
      metacognition_modeling:
        '🧠 Ba làm mẫu (Think-Aloud): Ba gắn ký hiệu [C] (Kết nối) và [P] (Dự đoán) ở cuối Chặng 4: Nãy giờ toàn thấy mảnh sân hiện lên qua đôi mắt hồn nhiên đầy tiếng cười của đứa con — ba đoán sang đoạn cuối tác giả sẽ chuyển góc quay sang hình ảnh ba má trên chính mảnh sân ấy để tạo bước ngoặt cảm xúc!',
    },
    selected_symbols: ['C', 'P'],
  },
  {
    chunk_id: 'sn-chunk-5',
    title: 'Chặng 5: Nỗi vất vả của ba má trên sân & Lời khẳng định “con giàu có, đầy đủ lắm”',
    highlight_terms: ['thảnh thơi', 'xao xác', 'Mụ bà nắn lộn', 'thoăn thoắt', 'tất tả'],
    han_viet_Popup: [
      {
        term: 'thảnh thơi',
        formula: 'Từ láy gợi trạng thái nhàn nhã',
        meaning: 'Ung dung, rảnh rang vui chơi — điều mà ba má chưa từng có được mỗi khi bước ra sân nhà.',
        english_anchor: 'Leisurely / Carefree',
      },
      {
        term: 'xao xác',
        formula: 'Từ láy tượng thanh',
        meaning: 'Tiếng chổi quét lá khô buổi sớm hòa trong tiếng gà gáy — âm thanh quen thuộc của sự tảo tần.',
        english_anchor: 'Rustling softly',
      },
      {
        term: 'Mụ bà nắn lộn',
        formula: 'Thành ngữ dân gian Nam Bộ hóm hỉnh',
        meaning:
          'Cách nói đùa thân thương của má khi thấy con gái nghịch ngợm, leo trèo nhảy phịch từ trên cây xuống hệt như con trai.',
        english_anchor: 'Playfully teasing idiom',
      },
      {
        term: 'thoăn thoắt',
        formula: 'Từ láy tượng hình tốc độ khéo léo',
        meaning: 'Đôi bàn tay má làm việc cực kỳ nhanh nhẹn, quen việc bó từng bó rau cho kịp buổi chợ sớm mai.',
        english_anchor: 'Nimbly / Deftly',
      },
      {
        term: 'tất tả',
        formula: 'Từ láy gợi dáng vẻ vội vã, nhọc nhằn',
        meaning: 'Hối hả, bận rộn lo toan không lúc nào ngơi nghỉ của ba má giữa trưa nắng quây lúa trên sân.',
        english_anchor: 'Hurriedly / Toiling',
      },
    ],
    feynman_explanation: {
      dialogue_question:
        '🤔 Hỏi xoáy: Đây là cú “lật ngược” cảm xúc đỉnh cao nhất bài! Tại sao cùng một mảnh sân mà với con là “thiên đường”, còn với ba má lại là mồ hôi và tất tả?',
      dialogue_answer:
        '💡 Giải thích giản đơn: Bởi vì **ba má đã gánh hết phần nắng nóng, nhọc nhằn về phía mình để giữ lại phần mát lành, hồn nhiên cho con**! Nhìn chi tiết đắt giá nhất đoạn: giở đệm lúa lên thấy mặt đất ướt đầm hơi nước mà đứa con cứ ngỡ đó là “mồ hôi của má ba mình”. Chính vì nhận ra sự hy sinh lặng thầm ấy, câu kết mới bật lên đầy yêu thương: ba má mới là người thiệt thòi nhất, còn con thì “giàu có, đầy đủ lắm, má à”!',
      metacognition_modeling:
        '🧠 Ba làm mẫu (Think-Aloud & Fix-up): Đọc đến hai câu cuối, ba dừng lại đối chiếu Chặng 1 với Chặng 5: Chặng 1 mở ra bằng nỗi buồn của má (“nhà mình nghèo quá, má không lo cho bây được đủ đầy...”), Chặng 5 đáp lời trọn vẹn bằng câu hỏi tu từ dịu dàng “Má không tin con sao?”. Một vòng tròn cảm xúc khép lại thật sâu lắng! Ba gắn ngay [KL] và [*].',
    },
    selected_symbols: ['KL', '*'],
  },
];

const BUILT_CHUNKS: ChunkData[] = CHUNK_BLUEPRINTS.map((bp, idx) => ({
  chunk_id: bp.chunk_id,
  order: idx + 1,
  title: bp.title,
  original_text: highlightFirstOccurrences(RAW_PARAGRAPHS[idx], bp.highlight_terms),
  han_viet_Popup: bp.han_viet_Popup,
  feynman_explanation: bp.feynman_explanation,
  student_reflection: {
    selected_symbols: bp.selected_symbols,
    thought_note: '',
  },
}));

const ARTICLE: MetacognitionArticle = deepCleanNFC({
  id: SLUG,
  slug: SLUG,
  article_type: 'metacognition',
  category: 'metacognition',
  subject: 'Ngữ văn',
  grade: 7,
  title: 'Sân nhà — Tản văn của Nguyễn Ngọc Tư (Ngữ văn 7)',
  subtitle:
    'Đọc sâu tản văn Nam Bộ bằng Siêu nhận thức 3 Pha: giải mã phương ngữ & từ láy gợi hình 🔑, bóc tách hình ảnh “sân - thiên - đường” và thấu hiểu sự hy sinh lặng thầm của ba má đằng sau tuổi thơ “giàu có” của con.',
  target_time_minutes: 25,
  planning: {
    active_recall_question:
      'Con hãy nhớ lại góc sân, khoảng ban công hay nơi con hay chơi đùa nhất hồi bé: nơi đó có trò chơi, cây cối hay kỷ niệm nào khiến con nhớ mãi? Và con có từng để ý ba mẹ thường làm những công việc vất vả gì ở chính khoảng không gian đó không?',
    prediction_prompt:
      'Đọc nhan đề giản dị “Sân nhà” của nhà văn Nam Bộ Nguyễn Ngọc Tư, con thử đoán xem: Vì sao một mảnh sân đất nhỏ xíu ở nhà nghèo lại có thể trở thành “thiên đường” trong ký ức tuổi thơ của nhân vật “tôi”?',
  },
  chunks: BUILT_CHUNKS,
  evaluating: {
    qar_questions: [
      {
        type: 'right_there',
        level_label: 'Cấp độ 1: Tìm ngay trong bài (Right There)',
        question:
          'Trên mảnh sân nhà chỉ nhỏ bằng hai tàng cây trứng cá, nhân vật “tôi” đã gắn bó với những hình ảnh thiên nhiên và trò chơi tuổi thơ nào (Chặng 2, 3, 4), còn ba má đã làm những công việc gì trên sân (Chặng 5)?',
        hint: 'Con đối chiếu Chặng 2–4 (trồng vạn thọ, mồng gà dịp Tết; xách rổ bắt cá rô mùa mưa; xích đu dây chuối, nghe dế gáy, nhảy dây, ngắm chim bướm) với Chặng 5 (sớm quét lá, chiều thoăn thoắt bó rau cho buổi chợ mai, trưa tháng mười ngồi quây lúa giữa nắng nóng).',
      },
      {
        type: 'think_search',
        level_label: 'Cấp độ 2: Tổng hợp & Xâu chuỗi (Think & Search)',
        question:
          'Hãy phân tích sự tương phản sâu sắc ở Chặng 5 giữa hai góc nhìn về cùng một mảnh “sân - thiên - đường” (tuổi thơ của con ↔ nỗi nhọc nhằn của ba má) và giải thích vì sao nhân vật “tôi” khẳng định: nhà nghèo nhưng “con lúc ấy giàu có, đầy đủ lắm, má à”.',
        hint: 'Kết nối Chặng 1 và Chặng 5: con được sống trong tuổi thần tiên rực rỡ và bình yên chính vì ba má đã lặng lẽ gánh hết phần tất tả, mồ hôi, lo toan. Sự “giàu có” của nhân vật “tôi” không tính bằng tiền bạc mà tính bằng tình yêu thương trọn vẹn ba má dành cho con.',
      },
      {
        type: 'author_and_me',
        level_label: 'Cấp độ 3: Suy luận & Liên hệ bản thân (Author & Me)',
        question:
          'Chi tiết “Mỗi lần giở đệm lúa lên, hơi nước ướt đầm mặt đất, không hiểu sao, tôi cứ tưởng đấy là mồ hôi của má ba mình” gợi cho con suy nghĩ gì về những vất vả thầm lặng của bố mẹ mình hôm nay? Con muốn nói một lời cảm ơn hay làm một việc cụ thể nào để chia sẻ cùng bố mẹ?',
        hint: 'Gợi ý: đôi khi bố mẹ giấu đi sự mệt mỏi để con chỉ thấy niềm vui; con có thể quan sát kỹ hơn những việc bố mẹ làm mỗi ngày (nấu cơm, dọn dẹp, đi làm sớm tối) để chủ động đỡ đần và bày tỏ lòng biết ơn.',
      },
    ],
    mindmap_matrix: [
      {
        category: '1. Tình huống mở đầu & Gia tài tuổi thơ (Chặng 1)',
        prompt: 'Nỗi buồn của má đối lập với câu trả lời của con ra sao?',
        sample_keywords:
          'Má buồn vì nhà nghèo ↔ Con cười giòn: có khoai ấm, áo mới má thắt thẻo chắt mót, xe đạp của ba và vạt sân vàng nắng.',
      },
      {
        category: '2. “Sân - thiên - đường” qua 2 mùa nắng – mưa (Chặng 2–4)',
        prompt: 'Vẻ đẹp mảnh sân và những kỷ niệm tuổi thần tiên?',
        sample_keywords:
          'Nhỏ bằng 2 tàng trứng cá, hoa vạn thọ mồng gà hai chín Tết, cá rô xăng xái lóc lên sân mưa, xích đu dây chuối, nhảy dây, nghe chim bướm dưới trời lồng lộng.',
      },
      {
        category: '3. Hình ảnh ba má tảo tần trên sân (Chặng 5)',
        prompt: 'Những chi tiết nào khắc họa sự hy sinh thầm lặng của ba má?',
        sample_keywords:
          'Chưa từng thảnh thơi: sớm quét lá xao xác, chiều thoăn thoắt bó rau, trưa quây lúa mồ hôi bê bết, hơi nước dưới đệm lúa ngỡ mồ hôi ba má.',
      },
      {
        category: '4. Đặc sắc nghệ thuật & Thông điệp kết bài',
        prompt: 'Chất giọng Nguyễn Ngọc Tư và định nghĩa về sự “giàu có”?',
        sample_keywords:
          'Phương ngữ Nam Bộ mộc mạc (thiệt buồn, giồng, hàng ba, rầy, Mụ bà nắn lộn), từ láy giàu sức gợi, kết cấu đầu cuối tương ứng → Nghèo vật chất nhưng giàu tình thương.',
      },
    ],
    reflection_321: {
      three_learned: [
        'Cảm nhận được nét mộc mạc, gần gũi và giàu sức gợi của hệ thống phương ngữ Nam Bộ (thiệt buồn, giồng, hàng ba, ráo hoảnh, rầy, Mụ bà nắn lộn) trong văn phong Nguyễn Ngọc Tư.',
        'Hiểu cách tác giả dùng dấu gạch nối “sân - thiên - đường” và thủ pháp đối lập (niềm vui của con ↔ mồ hôi tất tả của ba má) để tôn vinh tình cảm gia đình.',
        'Nhận ra thước đo thật sự của sự “giàu có, đầy đủ” trong tuổi thơ không phải là vật chất dư dả mà là tình yêu thương và sự chở che vô điều kiện của cha mẹ.',
      ],
      two_surprises: [
        'Chỉ từ một mảnh sân nhỏ bằng hai tàng cây trứng cá và những loài hoa rất bình dị, tuổi thơ của cô bé vẫn rực rỡ như một bức tranh thiên đường.',
        'Hình ảnh liên tưởng xúc động bất ngờ ở đoạn cuối: hơi nước đọng dưới đệm lúa giữa trưa nắng khiến nhân vật “tôi” tưởng đó là mồ hôi của ba má mình.',
      ],
      one_traffic_light: {
        status: 'green',
        question:
          'Con đã đọc sâu trọn vẹn 5 chặng tản văn “Sân nhà” và càng trân trọng hơn những giọt mồ hôi lặng thầm của ba mẹ dành cho mình mỗi ngày!',
      },
    },
    takeaway_sentence:
      'Tuổi thơ của con trở thành “thiên đường” giàu có và đầy đủ nhất chính bởi ba má đã lặng lẽ gánh hết mọi nắng gió, tất tả về phía mình — hãy luôn biết ơn và sẻ chia với cha mẹ từ những điều nhỏ bé nhất!',
  },
});

async function main() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    console.error('❌ Thiếu NEXT_PUBLIC_SUPABASE_URL hoặc SUPABASE_SERVICE_ROLE_KEY trong .env.local');
    process.exit(1);
  }

  const supabase = createClient(supabaseUrl, supabaseKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  const contentRaw = cleanVietnameseText(RAW_PARAGRAPHS.join('\n\n'));
  const wordCount = contentRaw.split(/\s+/).filter(Boolean).length;

  console.log(
    `\n🧠 Đang UPSERT bài đọc Siêu Nhận Thức "${SLUG}" (${BUILT_CHUNKS.length} chặng, ${wordCount} từ) vào public.one_page_articles...`
  );

  // Kiểm tra cột `article_type` vật lý có tồn tại trên bảng hay chưa (tương thích schema hiện hành)
  const { error: checkColErr } = await supabase
    .from('one_page_articles')
    .select('id, article_type')
    .limit(1);

  const hasArticleTypeColumn = !checkColErr;

  const rowPayload: Record<string, unknown> = {
    title: ARTICLE.title,
    slug: SLUG,
    category: 'metacognition',
    target_grade: 7,
    estimated_minutes: 25,
    page_count: 1,
    content_raw: contentRaw,
    structured_data: {
      article_type: 'metacognition',
      metacognition_version: '3-phase-v1',
      ...ARTICLE,
    },
    is_published: true,
  };

  if (hasArticleTypeColumn) {
    rowPayload.article_type = 'metacognition';
  }

  const { data, error } = await supabase
    .from('one_page_articles')
    .upsert(rowPayload, { onConflict: 'slug' })
    .select('id, slug, title, category, target_grade, estimated_minutes, page_count, is_published')
    .single();

  if (error) {
    console.error('❌ Lỗi khi UPSERT vào public.one_page_articles:', error);
    process.exit(1);
  }

  console.log('✅ UPSERT thành công:', data);

  // Đối chiếu toàn vẹn số lượng bài trên 2 trang ngay sau khi nạp
  const { data: allRows, error: verifyErr } = await supabase
    .from('one_page_articles')
    .select('slug, category, is_published, structured_data');

  if (verifyErr || !allRows) {
    console.warn('⚠️ Không thể truy vấn đối chiếu toàn vẹn:', verifyErr?.message);
    return;
  }

  let readPagesCount = 0;
  let metacogCount = 0;
  for (const r of allRows) {
    if (!r.is_published) continue;
    const sd = (r.structured_data || {}) as Record<string, unknown>;
    const isMeta =
      r.category === 'metacognition' ||
      sd.article_type === 'metacognition' ||
      sd.metacognition_version === '3-phase-v1';
    if (isMeta) metacogCount++;
    else readPagesCount++;
  }

  console.log(
    `📊 Đối chiếu Supabase (public.one_page_articles): Tổng=${allRows.length} | /read-pages=${readPagesCount} | /metacognition-read=${metacogCount}`
  );
}

main().catch((err) => {
  console.error('💥 Lỗi không mong đợi:', err);
  process.exit(1);
});
