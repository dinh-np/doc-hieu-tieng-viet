/**
 * SCRIPT NẠP BÀI ĐỌC SIÊU NHẬN THỨC 3 PHA (NGỮ VĂN 7 — TẢN VĂN)
 * Bài 2: "Về giữa khu vườn của mẹ" — Trịnh Bích Thủy (6 chặng tương ứng 1:1 với 6 đoạn văn gốc)
 *
 * Chạy bằng:
 *   npx tsx scripts/seed_metacog_ve_giua_khu_vuon_cua_me.ts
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

const SLUG = 'van-7-ve-giua-khu-vuon-cua-me';
const TEXT_SOURCE_PATH = path.resolve(
  process.cwd(),
  'data_input',
  'van-7-ve-giua-khu-vuon-cua-me-trinh-bich-thuy.txt'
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

if (RAW_PARAGRAPHS.length !== 6) {
  console.error(`❌ Kỳ vọng đúng 6 đoạn văn gốc nhưng đọc được ${RAW_PARAGRAPHS.length} đoạn.`);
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
    chunk_id: 'vgkvm-chunk-1',
    title: 'Chặng 1: Dưới giàn bầu gió chiều & Những giây phút bình yên',
    highlight_terms: ['mát rượi', 'bình yên', 'tất bật'],
    han_viet_Popup: [
      {
        term: 'mát rượi',
        formula: 'Từ ghép gợi cảm giác giác quan',
        meaning: 'Gió thổi mát lành, dịu nhẹ thấm sâu vào da thịt khiến cơ thể lập tức thư thái.',
        english_anchor: 'Refreshingly cool',
      },
      {
        term: 'bình yên',
        formula: 'Bình [Phẳng lặng, không sóng gió] + Yên [An lành, thanh thản]',
        meaning: 'Cảm giác lòng nhẹ nhõm, an toàn tuyệt đối khi được trở về bên người thân.',
        english_anchor: 'Peaceful / Serene',
      },
      {
        term: 'tất bật',
        formula: 'Từ láy gợi nhịp sống gấp gáp',
        meaning: 'Vội vã, bận rộn không ngơi nghỉ với công việc và áp lực đời thường.',
        english_anchor: 'Hectic / Bustling',
      },
    ],
    feynman_explanation: {
      dialogue_question:
        '🤔 Hỏi xoáy: Chỉ vỏn vẹn 1 câu mở đầu mà sao đọc lên ta đã thấy mát rượi cả không gian quê nhà vậy?',
      dialogue_answer:
        '💡 Giải thích giản đơn: Tác giả đã bật cùng lúc 3 “giác quan” cho người đọc! Xúc giác (gió chiều mát rượi dưới giàn bầu), vị giác (uống nước chè) và thính giác (nghe mẹ kể chuyện quê nhà). Đặt cạnh hai chữ “tất bật” cuối câu, ta cảm nhận ngay khu vườn của mẹ giống như nút “Tạm dừng” dịu dàng giữa cuộc sống hối hả.',
      metacognition_modeling:
        '🧠 Ba làm mẫu (Think-Aloud): Khi đọc dấu chấm lửng “...” cuối đoạn 1, ba dừng lại 2 giây và gắn ký hiệu [*] vào cặp tương phản “bình yên” ↔ “tất bật”. Dấu “...” như mở ra một khoảng lặng để người đọc hít một hơi thật sâu trước khi bước vào khu vườn của mẹ!',
    },
    selected_symbols: ['*', 'C'],
  },
  {
    chunk_id: 'vgkvm-chunk-2',
    title: 'Chặng 2: Tuổi già của mẹ & Khu vườn — “người bạn sớm chiều”',
    highlight_terms: ['vất vả', 'quanh quẩn', 'người bạn sớm chiều'],
    han_viet_Popup: [
      {
        term: 'vất vả',
        formula: 'Từ láy gợi sự nhọc nhằn kéo dài',
        meaning: 'Những năm tháng mẹ làm lụng cực nhọc, hy sinh cả tuổi trẻ để nuôi các con khôn lớn.',
        english_anchor: 'Hardworking / Toilsome',
      },
      {
        term: 'quanh quẩn',
        formula: 'Từ láy gợi không gian quen thuộc',
        meaning: 'Đi đi lại lại trong phạm vi nhỏ (trong nhà, ngoài vườn, đầu xóm), gợi sự lặng lẽ của tuổi già.',
        english_anchor: 'Stay close around',
      },
      {
        term: 'người bạn sớm chiều',
        formula: 'Biện pháp nhân hóa & Ẩn dụ gắn bó',
        meaning: 'Khu vườn không chỉ là cây cỏ vô tri mà là tri kỷ bầu bạn cùng mẹ từ sáng đến tối khi các con đi xa.',
        english_anchor: 'Daily companion',
      },
    ],
    feynman_explanation: {
      dialogue_question:
        '🤔 Hỏi xoáy: Vì sao khu vườn nhỏ lại trở thành “người bạn sớm chiều” của mẹ khi mẹ đã nhiều tuổi?',
      dialogue_answer:
        '💡 Giải thích giản đơn: Hơn nửa đời người mẹ bận rộn đi làm xa nuôi con; đến khi tóc bạc, con cái lớn lên bay đi khắp nơi, căn nhà bỗng rộng và vắng hơn. Tự tay gieo từng hạt giống, chăm từng gốc cây giúp mẹ không thấy cô đơn — mỗi sáng ra vườn giống như mẹ đang chào hỏi những người bạn nhỏ biết lớn lên từng ngày!',
      metacognition_modeling:
        '🧠 Ba làm mẫu (Think-Aloud): Ba đánh dấu [C] (Kết nối đời sống) ở câu “Khu vườn trở thành người bạn sớm chiều của mẹ”. Ba nhớ ngay tới ông bà ở nhà mình: người lớn tuổi chăm cây, tưới hoa không chỉ để lấy rau ăn mà để tìm niềm vui bầu bạn mỗi ngày.',
    },
    selected_symbols: ['C', '*'],
  },
  {
    chunk_id: 'vgkvm-chunk-3',
    title: 'Chặng 3: Khu vườn thắm tươi — Nơi mẹ gửi trọn thương nhớ',
    highlight_terms: ['không phụ công', 'reo cười, trò chuyện', 'lúc lỉu', 'lung linh', 'đơn sơ'],
    han_viet_Popup: [
      {
        term: 'không phụ công',
        formula: 'Nhân hóa lòng biết ơn của cây cối',
        meaning: 'Cây cối như hiểu tấm lòng chăm chút sớm hôm của mẹ nên đền đáp bằng trái ngọt, hoa tươi.',
        english_anchor: 'Reward the effort',
      },
      {
        term: 'reo cười, trò chuyện',
        formula: 'Biện pháp nhân hóa giàu sức sống',
        meaning: 'Gán hành động vui tươi của con người cho lá non, nụ hoa — khiến cả khu vườn rộn rã như có tiếng trẻ thơ.',
        english_anchor: 'Cheer and chatter',
      },
      {
        term: 'lúc lỉu',
        formula: 'Từ láy tượng hình',
        meaning: 'Quả bầu, quả mướp mọc nhiều, nặng trĩu và đung đưa sát cạnh nhau trên giàn.',
        english_anchor: 'Hanging in heavy clusters',
      },
      {
        term: 'lung linh',
        formula: 'Từ láy tượng hình ánh sáng',
        meaning: 'Rung rinh, lấp lánh nhẹ dưới ánh nắng, làm bừng sáng vẻ đẹp mộc mạc của hoa ớt, hoa cà.',
        english_anchor: 'Shimmering / Twinkling',
      },
      {
        term: 'đơn sơ',
        formula: 'Đơn [Mộc mạc, giản dị] + Sơ [Không cầu kỳ, phô trương]',
        meaning: 'Niềm hạnh phúc bình dị, chân chất từ chính thành quả lao động và tình thương gia đình.',
        english_anchor: 'Simple / Humble',
      },
    ],
    feynman_explanation: {
      dialogue_question:
        '🤔 Hỏi xoáy: Đoạn văn kể tên rất nhiều loại cây (bầu, mướp, cải, rau húng, ớt, cà, chanh, chuối, gừng, hoa), sao đọc không hề thấy bị liệt kê khô khan?',
      dialogue_answer:
        '💡 Giải thích giản đơn: Bí quyết là tác giả đã “thổi linh hồn” vào khu vườn bằng phép nhân hóa! Cây biết “không phụ công mẹ”, chiếc lá nụ hoa biết “reo cười, trò chuyện”, thậm chí chanh, chuối, gừng cuối vườn cũng “thương mẹ mà lớn nhanh”. Cả khu vườn giống như một đại gia đình nhỏ đang đáp lại tình yêu của người mẹ vậy!',
      metacognition_modeling:
        '🧠 Ba làm mẫu (Think-Aloud & Fix-up): Khi gặp đoạn dài có nhiều câu liệt kê, ba dùng chiến lược Fix-up: “Tạm dừng tìm sợi dây liên kết các câu này là gì?”. À! Đó chính là câu “Bao thương nhớ mẹ lại gửi vào khu vườn” và câu kết “lòng lại trông ngóng con cháu về chơi”. Ba gắn ngay [!] vào phép nhân hóa “reo cười, trò chuyện”!',
    },
    selected_symbols: ['!', '*'],
  },
  {
    chunk_id: 'vgkvm-chunk-4',
    title: 'Chặng 4: Gàu nước giếng mát lạnh & Hương hoa thiên lý bên mẹ',
    highlight_terms: ['tức khắc', 'thoang thoảng', 'phố thị'],
    han_viet_Popup: [
      {
        term: 'tức khắc',
        formula: 'Tức [Ngay lúc ấy] + Khắc [Khoảnh khắc ngắn ngủi]',
        meaning: 'Ngay lập tức, gần như không cần chờ đợi — nhấn mạnh sức mạnh chữa lành kỳ diệu của quê nhà.',
        english_anchor: 'Instantly / Immediately',
      },
      {
        term: 'thoang thoảng',
        formula: 'Từ láy gợi mức độ mùi hương',
        meaning: 'Mùi hương hoa thiên lý dịu nhẹ, phảng phất trong gió, tạo cảm giác thư thái, dễ chịu.',
        english_anchor: 'Faintly fragrant',
      },
      {
        term: 'phố thị',
        formula: 'Phố [Đường phố] + Thị [Đô thị, chợ búa]',
        meaning: 'Thành phố ồn ào, đông đúc — đối lập với khoảng sân vườn mát rượi, tĩnh lặng của mẹ.',
        english_anchor: 'Bustling city',
      },
    ],
    feynman_explanation: {
      dialogue_question:
        '🤔 Hỏi xoáy: Dấu “[...]” ở đầu đoạn báo hiệu điều gì, và vì sao một gàu nước giếng lại có thể “xua đi tức khắc” cái nắng nóng, bụi bặm?',
      dialogue_answer:
        '💡 Giải thích giản đơn: Gàu nước giếng không chỉ làm mát làn da bên ngoài, mà còn rửa trôi luôn lớp “bụi bặm mệt mỏi” trong tâm hồn người con đi xa mới về! Rồi ngồi dưới bóng râm giàn hoa thiên lý, tặng mẹ chiếc áo mới và kể hết vui buồn — đó là hình ảnh đẹp nhất của sự sẻ chia hai chiều giữa mẹ và con.',
      metacognition_modeling:
        '🧠 Ba làm mẫu (Think-Aloud & Fix-up): Thấy dấu “[...]” ở đầu Chặng 4, ba nhận ra ngay đoạn trích lược bớt một phần để chuyển mạch sang cảm xúc trực tiếp của nhân vật “tôi” mỗi lần về thăm nhà. Ba đánh dấu [C] vào chi tiết “tặng mẹ chiếc áo mới, kể mẹ nghe những vui buồn” — tình yêu với mẹ luôn cần được bày tỏ bằng cả hành động lẫn lời tâm sự!',
    },
    selected_symbols: ['C', '!'],
  },
  {
    chunk_id: 'vgkvm-chunk-5',
    title: 'Chặng 5: Bến đỗ bình yên trước mọi sóng gió cuộc đời',
    highlight_terms: ['sóng gió', 'êm đềm', 'lo toan', 'chan chứa', 'ân tình'],
    han_viet_Popup: [
      {
        term: 'sóng gió',
        formula: 'Ẩn dụ từ hiện tượng thiên nhiên',
        meaning: 'Những khó khăn, thử thách, va vấp bất ngờ trên đường đời bên ngoài cánh cửa gia đình.',
        english_anchor: 'Storms of life / Hardships',
      },
      {
        term: 'êm đềm',
        formula: 'Từ láy gợi sự nhẹ nhàng, bình lặng',
        meaning: 'Tuổi thơ trôi qua hiền hòa, dịu êm, không biến cố, đầy ắp sự chở che.',
        english_anchor: 'Gentle / Tranquil',
      },
      {
        term: 'lo toan',
        formula: 'Lo [Lo lắng] + Toan [Tính toán, xoay xở]',
        meaning: 'Những bận tâm, gánh nặng cơm áo và trách nhiệm khi con người bước vào tuổi trưởng thành.',
        english_anchor: 'Worries and cares',
      },
      {
        term: 'chan chứa',
        formula: 'Từ láy gợi sự đầy ắp, tràn trề',
        meaning: 'Tình cảm dồi dào, đong đầy đến mức như muốn tràn ra ngoài.',
        english_anchor: 'Brimming with',
      },
      {
        term: 'ân tình',
        formula: 'Ân [Ơn nghĩa sâu dày] + Tình [Tình thương gắn bó]',
        meaning: 'Tình nghĩa sâu nặng, ấm áp của mẹ dành cho con trong từng bữa cơm quê giản dị.',
        english_anchor: 'Deep affection & gratitude',
      },
    ],
    feynman_explanation: {
      dialogue_question:
        '🤔 Hỏi xoáy: Vì sao nhân vật “tôi” khẳng định dù ngoài kia có bao nhiêu “sóng gió”, vườn của mẹ vẫn là nơi bình yên nhất?',
      dialogue_answer:
        '💡 Giải thích giản đơn: Hãy tưởng tượng người con đi xa giống như một con thuyền ra khơi gặp nhiều sóng to gió lớn. Điều giúp con thuyền không bao giờ lạc hướng chính là biết chắc phía sau luôn có một “bến cảng” sáng đèn chờ mình: nơi lưu giữ tuổi thơ êm đềm, có mẹ ngóng đợi và có mâm cơm quê chan chứa ân tình!',
      metacognition_modeling:
        '🧠 Ba làm mẫu (Think-Aloud): Ba chọn ký hiệu [*] (Cốt lõi) cho câu đầu tiên của Chặng 5 vì đây là câu khẳng định chủ đề lớn nhất của bài. Ba cũng gắn [P] (Dự đoán): Sau khi nói về vai trò bến đỗ bình yên của khu vườn, chắc chắn đoạn kết tác giả sẽ nâng hình ảnh khu vườn lên thành biểu tượng bất diệt cho tình mẹ!',
    },
    selected_symbols: ['*', 'P'],
  },
  {
    chunk_id: 'vgkvm-chunk-6',
    title: 'Chặng 6: Khu vườn xanh mãi & Tình yêu thương đong đầy chờ con trở về',
    highlight_terms: ['quanh năm', 'thơm ngát', 'đong đầy'],
    han_viet_Popup: [
      {
        term: 'quanh năm',
        formula: 'Trạng ngữ chỉ thời gian liên tục',
        meaning: 'Hết mùa này sang mùa khác không bao giờ dứt — biểu tượng cho tình mẹ trường tồn theo năm tháng.',
        english_anchor: 'All year round',
      },
      {
        term: 'thơm ngát',
        formula: 'Từ ghép gợi mùi hương lan tỏa',
        meaning: 'Hương hoa nồng nàn, tinh khiết lan khắp không gian, giữ mãi sức sống cho khu vườn.',
        english_anchor: 'Sweetly fragrant',
      },
      {
        term: 'đong đầy',
        formula: 'Ẩn dụ chuyển đổi cảm giác',
        meaning: 'Tình yêu thương vốn vô hình nhưng hiện lên cụ thể như có thể đong đếm, lúc nào cũng đầy ắp.',
        english_anchor: 'Brimming / Filled to the brim',
      },
    ],
    feynman_explanation: {
      dialogue_question:
        '🤔 Hỏi xoáy: Tại sao ở đoạn kết tác giả lại viết những câu văn thật ngắn rồi dùng từ so sánh “Như vườn mẹ vẫn luôn đong đầy yêu thương...”?',
      dialogue_answer:
        '💡 Giải thích giản đơn: Ba câu ngắn liên tiếp (“Những vạt rau vẫn cứ xanh. Giàn bí giàn bầu quanh năm cho trái. Và những khóm hoa vẫn thơm ngát, lung linh.”) vang lên chậm rãi như nhịp tim bình yên, khẳng định sức sống bền bỉ bất chấp thời gian. Câu cuối mở khóa toàn bộ ẩn dụ của bài: **Khu vườn xanh tươi quanh năm chính là hiện thân của trái tim mẹ** — mãi mở rộng vòng tay đón đàn con cháu trở về!',
      metacognition_modeling:
        '🧠 Ba làm mẫu (Think-Aloud & Fix-up): Đọc đến câu kết có dấu “...”, ba dừng lại dùng Fix-up liên kết Chặng 1 với Chặng 6: Mở bài bằng “giàn bầu gió chiều mát rượi...” và khép lại cũng bằng “giàn bí giàn bầu quanh năm cho trái...”. Cấu trúc đầu – cuối tương ứng này làm dư âm tình mẫu tử ngân vang mãi! Ba gắn [KL] cho cả đoạn kết.',
    },
    selected_symbols: ['KL', 'C'],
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
  title: 'Về giữa khu vườn của mẹ — Tản văn của Trịnh Bích Thủy (Ngữ văn 7)',
  subtitle:
    'Đọc sâu tản văn bằng Siêu nhận thức 3 Pha: cảm nhận phép nhân hóa thổi hồn vào khu vườn quê, giải mã từ láy & từ Hán-Việt 🔑, đối thoại Feynman và khám phá biểu tượng bến đỗ bình yên của tình mẹ.',
  target_time_minutes: 20,
  planning: {
    active_recall_question:
      'Trong nhà hoặc ở quê của con, có một góc nhỏ nào (như ban công trồng cây, mảnh vườn của ông bà, hay góc bếp của mẹ) khiến con mỗi lần bước tới đều thấy mát mẻ, nhẹ lòng và bình yên nhất không?',
    prediction_prompt:
      'Đọc nhan đề “Về giữa khu vườn của mẹ” (Trịnh Bích Thủy), con thử đoán xem khu vườn ấy có những loài cây quen thuộc nào và tác giả muốn gửi gắm tình cảm gì với người mẹ thông qua hình ảnh khu vườn?',
  },
  chunks: BUILT_CHUNKS,
  evaluating: {
    qar_questions: [
      {
        type: 'right_there',
        level_label: 'Cấp độ 1: Tìm ngay trong bài (Right There)',
        question:
          'Ở Chặng 3 và Chặng 4, khu vườn của mẹ có những loài cây, hoa nào, và mỗi lần về thăm mẹ nhân vật “tôi” thích làm những việc giản dị gì?',
        hint: 'Con rà lại Chặng 3 (giàn bầu, giàn mướp, vạt cải, rau húng, hàng ớt, hàng cà, chanh, chuối, bụi gừng, khóm hoa) và Chặng 4 (múc gàu nước giếng rửa mặt, ngồi dưới giàn hoa thiên lý, tặng mẹ chiếc áo mới, kể mẹ nghe vui buồn nơi phố thị).',
      },
      {
        type: 'think_search',
        level_label: 'Cấp độ 2: Tổng hợp & Xâu chuỗi (Think & Search)',
        question:
          'Hãy chỉ ra tác dụng của biện pháp nhân hóa ở Chặng 2–3 (“người bạn sớm chiều”, “không phụ công mẹ”, “từng chiếc lá nụ hoa như cũng biết reo cười, trò chuyện”, “thương mẹ mà lớn nhanh”) và mối liên hệ với hình ảnh khu vườn ở Chặng 6.',
        hint: 'Kết nối Chặng 2, 3 và 6: phép nhân hóa biến khu vườn thành sinh thể có tâm hồn, biết bầu bạn và đáp lại công chăm sóc của mẹ; đến Chặng 6, sức sống xanh tốt quanh năm của khu vườn trở thành biểu tượng cho tình mẫu tử bền bỉ, luôn đong đầy chờ con trở về.',
      },
      {
        type: 'author_and_me',
        level_label: 'Cấp độ 3: Suy luận & Liên hệ bản thân (Author & Me)',
        question:
          'Đọc đoạn kết “Như vườn mẹ vẫn luôn đong đầy yêu thương chờ đợi đàn con cháu ở xa trở về...”, theo con, vì sao người con dù lớn lên đi xa vẫn cần một “khu vườn bình yên” trong lòng? Ở tuổi 12 hôm nay, con có thể chăm chút điều gì để mang lại “niềm hạnh phúc đơn sơ” cho bố mẹ?',
        hint: 'Liên hệ đời sống: sự bình yên từ gia đình là điểm tựa tinh thần giúp ta vững vàng trước khó khăn; con có thể phụ mẹ tưới cây, ăn cơm cùng nhà, kể chuyện đi học hằng ngày và lắng nghe bố mẹ nhiều hơn.',
      },
    ],
    mindmap_matrix: [
      {
        category: '1. Không gian mở đầu & Tuổi già của mẹ (Chặng 1–2)',
        prompt: 'Cảm giác khi về vườn và vai trò của khu vườn với mẹ?',
        sample_keywords:
          'Giàn bầu gió mát rượi, nước chè, bình yên sau tất bật; mẹ lớn tuổi quanh quẩn ở nhà → khu vườn thành “người bạn sớm chiều”.',
      },
      {
        category: '2. Bức tranh khu vườn đầy sức sống (Chặng 3)',
        prompt: 'Mẹ chăm sóc thế nào & phép nhân hóa làm vườn sống động ra sao?',
        sample_keywords:
          'Sáng làm cỏ, chiều tưới nước bón phân → lá hoa “reo cười, trò chuyện”, bầu mướp lúc lỉu, hoa ớt cà lung linh, chanh chuối gừng “thương mẹ mà lớn nhanh”.',
      },
      {
        category: '3. Ký ức trở về & Bến đỗ bình yên (Chặng 4–5)',
        prompt: 'Hành động của nhân vật “tôi” và ý nghĩa khu vườn trước sóng gió?',
        sample_keywords:
          'Gàu nước giếng xua nắng nóng tức khắc, hương hoa thiên lý, tặng áo mới, kể chuyện phố thị → Bến đỗ bình yên, bữa cơm quê chan chứa ân tình.',
      },
      {
        category: '4. Biểu tượng đoạn kết & Thông điệp (Chặng 6)',
        prompt: 'Nghệ thuật kết bài và giá trị tình mẫu tử tác giả gửi gắm?',
        sample_keywords:
          'Nhịp câu ngắn chậm rãi + kết cấu đầu cuối tương ứng → Vườn xanh quanh năm = tình yêu thương đong đầy của mẹ luôn chờ con cháu trở về.',
      },
    ],
    reflection_321: {
      three_learned: [
        'Hiểu cách dùng phép nhân hóa trong tản văn để biến thiên nhiên, cây cỏ thành người bạn biết “reo cười, trò chuyện” và “thương mẹ mà lớn nhanh”.',
        'Cảm nhận sức gợi tả của hệ thống từ láy (mát rượi, tất bật, quanh quẩn, lúc lỉu, lung linh, thoang thoảng, êm đềm, chan chứa) trong việc vẽ nên khu vườn quê giàu hình ảnh và cảm xúc.',
        'Nhận ra kết cấu đầu – cuối tương ứng (giàn bầu ở Chặng 1 ↔ giàn bí giàn bầu ở Chặng 6) giúp hình ảnh khu vườn trở thành biểu tượng bất diệt cho tình mẫu tử.',
      ],
      two_surprises: [
        'Dù chỉ kể về rau cải, bầu mướp, chanh, chuối, gừng rất đời thường, tác giả vẫn tạo nên một khu vườn rực rỡ, ấm áp nhờ góc nhìn chan chứa yêu thương.',
        'Một gàu nước giếng mát lạnh và buổi ngồi trò chuyện dưới giàn hoa thiên lý có thể “xua đi tức khắc” mọi mệt mỏi, ồn ào của phố thị.',
      ],
      one_traffic_light: {
        status: 'green',
        question:
          'Con đã hiểu trọn 6 chặng của “Về giữa khu vườn của mẹ” và nhận ra bình yên lớn nhất luôn ở ngay bên cạnh mẹ và gia đình mình!',
      },
    },
    takeaway_sentence:
      'Khu vườn xanh tươi quanh năm chính là hiện thân cho trái tim đong đầy yêu thương của mẹ — bến đỗ bình yên nhất luôn dịu dàng chờ đợi và chở che ta trước mọi sóng gió cuộc đời.',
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
    estimated_minutes: 20,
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
