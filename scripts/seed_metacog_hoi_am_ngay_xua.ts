/**
 * SCRIPT NẠP BÀI ĐỌC SIÊU NHẬN THỨC 3 PHA (NGỮ VĂN 7 — TẢN VĂN)
 * Bài 1: "Hơi ấm ngày xưa" — Trần Hàn (7 chặng tương ứng 1:1 với 7 đoạn văn gốc)
 *
 * Chạy bằng:
 *   npx tsx scripts/seed_metacog_hoi_am_ngay_xua.ts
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

const SLUG = 'van-7-hoi-am-ngay-xua';
const TEXT_SOURCE_PATH = path.resolve(
  process.cwd(),
  'data_input',
  'van-7-hoi-am-ngay-xua-tran-han.txt'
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

if (RAW_PARAGRAPHS.length !== 7) {
  console.error(`❌ Kỳ vọng đúng 7 đoạn văn gốc nhưng đọc được ${RAW_PARAGRAPHS.length} đoạn.`);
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
    chunk_id: 'hanx-chunk-1',
    title: 'Chặng 1: Khoảng lặng cô đơn nơi phố thị & Cánh cửa ký ức',
    highlight_terms: ['“chạy đua”', 'Bon chen', 'phố thị', 'quây quần'],
    han_viet_Popup: [
      {
        term: 'chạy đua',
        formula: 'Ẩn dụ đặt trong dấu ngoặc kép (“...”)',
        meaning:
          'Không phải thi chạy thể thao, mà là nhịp sống hối hả, cạnh tranh mệt mỏi giữa những người xa lạ nơi thành phố lớn.',
        english_anchor: 'Rat race / Hustle',
      },
      {
        term: 'bon chen',
        formula: 'Từ ghép gợi trạng thái nhịp sống',
        meaning: 'Chen lấn, vất vả xoay xở để mưu sinh và tìm chỗ đứng giữa cuộc đời xô bồ.',
        english_anchor: 'Struggle / Elbow through',
      },
      {
        term: 'phố thị',
        formula: 'Phố [Đường phố đông đúc] + Thị [Chợ búa, đô thị]',
        meaning: 'Thành phố lớn đông đúc, sầm uất nhưng dễ khiến người xa quê thấy lạc lõng.',
        english_anchor: 'Metropolis / Urban city',
      },
      {
        term: 'quây quần',
        formula: 'Từ láy gợi hình ảnh tụ họp',
        meaning: 'Sum họp đầm ấm, ngồi sát bên nhau trong không khí gần gũi của gia đình.',
        english_anchor: 'Gather warmly together',
      },
    ],
    feynman_explanation: {
      dialogue_question:
        '🤔 Hỏi xoáy: Sao tác giả lại đặt hai chữ “chạy đua” trong ngoặc kép ngay câu mở đầu, và cái ghế sofa cũ có vai trò gì?',
      dialogue_answer:
        '💡 Giải thích giản đơn: Con hãy tưởng tượng người lớn đi làm ở thành phố xa giống như đang chạy trên máy chạy bộ tốc độ cao giữa toàn người lạ — vừa bước về phòng là kiệt sức, ngã sấp xuống thở hắt ra. Chính lúc phòng vắng lặng nhất, ánh nhìn qua cánh cửa nhỏ từ chiếc ghế sofa cũ trở thành “cỗ máy thời gian” kéo nhân vật “tôi” trôi ngược về vòng tay gia đình ngày xưa!',
      metacognition_modeling:
        '🧠 Ba làm mẫu (Think-Aloud & Fix-up): Gặp chữ “chạy đua” trong ngoặc kép, ba dừng lại 3 giây dùng chiến lược Fix-up: “Khoan đã, tại sao lại có ngoặc kép? À, tác giả dùng nghĩa bóng để tả áp lực mưu sinh!”. Ba gắn ngay ký hiệu [*] ở chữ “chạy đua” và [C] ở chữ “quây quần” vì thấy tương phản rõ rệt: hiện tại lạnh lẽo, trống rỗng ↔ quá khứ ấm áp.',
    },
    selected_symbols: ['*', 'C'],
  },
  {
    chunk_id: 'hanx-chunk-2',
    title: 'Chặng 2: Con đường tan học ngày mưa & Tiếng cười tuổi thơ',
    highlight_terms: ['thúc giục', 'tứ tung', 'giòn giã', 'thanh âm'],
    han_viet_Popup: [
      {
        term: 'thúc giục',
        formula: 'Thúc [Đẩy nhanh tới] + Giục [Nhắc vội vàng]',
        meaning: 'Làm cho bước chân phải đi gấp gáp hơn vì trời mưa và vì mong mau về đến nhà.',
        english_anchor: 'Urge / Hasten',
      },
      {
        term: 'tứ tung',
        formula: 'Tứ [Bốn phương] + Tung [Bắn, văng ra khắp nơi]',
        meaning: 'Nước mưa bắn tung tóe ra mọi hướng khi xe máy phóng vụt qua vũng nước.',
        english_anchor: 'Splash everywhere',
      },
      {
        term: 'giòn giã',
        formula: 'Từ láy tượng thanh giàu cảm xúc',
        meaning: 'Tiếng cười vang lên liên tiếp, trong trẻo, hồn nhiên và tràn đầy sức sống tuổi học trò.',
        english_anchor: 'Hearty / Crisp laughter',
      },
      {
        term: 'thanh âm',
        formula: 'Thanh [Tiếng vang] + Âm [Âm thanh, giai điệu]',
        meaning: 'Tiếng mưa rơi hòa vào tiếng cười nói ríu rít như một bản nhạc vui của tuổi thơ.',
        english_anchor: 'Sound / Melody',
      },
    ],
    feynman_explanation: {
      dialogue_question:
        '🤔 Hỏi xoáy: Tại sao bị xe máy phóng qua làm nước bắn ướt mà bọn trẻ không cáu gắt, lại còn thấy “những hạt mưa cũng mỉm cười”?',
      dialogue_answer:
        '💡 Giải thích giản đơn: Trong con mắt hồn nhiên của tuổi học trò, mưa không phải là phiền toái mà là một trò chơi chung của cả nhóm bạn! Khi lòng đang vui và biết phía trước có mái nhà chờ đợi, tác giả nhân hóa hạt mưa biết “mỉm cười” — thực chất là niềm vui trong lòng nhân vật “tôi” đang chiếu rọi lên cả bầu trời mưa.',
      metacognition_modeling:
        '🧠 Ba làm mẫu (Think-Aloud & Fix-up): Khi thấy ký hiệu “[...]” ở đầu đoạn, ba nhận ra đây là dấu hiệu văn bản chuyển cảnh cắt thẳng từ hiện tại về ký ức ngày mưa. Ba đánh dấu [!] ở hình ảnh nhân hóa “những hạt mưa đang bay ấy cũng mỉm cười” vì chi tiết này biến một buổi chiều mưa ẩm ướt thành bức tranh tuổi thơ trong veo!',
    },
    selected_symbols: ['!', 'C'],
  },
  {
    chunk_id: 'hanx-chunk-3',
    title: 'Chặng 3: Cánh cửa hé mở & Sự dịu dàng lặng thầm của mẹ',
    highlight_terms: ['chăm chú', 'vướng víu', 'dịu dàng'],
    han_viet_Popup: [
      {
        term: 'chăm chú',
        formula: 'Từ ghép chỉ sự tập trung toàn tâm',
        meaning: 'Ánh mắt hướng trọn về phía con đường, ngóng chờ con đi học ngày mưa về an toàn.',
        english_anchor: 'Attentive / Watchful',
      },
      {
        term: 'vướng víu',
        formula: 'Từ láy gợi cảm giác bất tiện',
        meaning: 'Cảm giác nặng nề, lùng bùng của chiếc áo mưa ướt — nhưng vừa về đến nhà là có mẹ đón tay cởi giúp.',
        english_anchor: 'Cumbersome / Clumsy',
      },
      {
        term: 'dịu dàng',
        formula: 'Từ láy gợi sắc thái yêu thương',
        meaning: 'Giọng nói êm ái, ấm áp và tràn đầy sự ân cần, che chở của người mẹ.',
        english_anchor: 'Gentle / Tender',
      },
    ],
    feynman_explanation: {
      dialogue_question:
        '🤔 Hỏi xoáy: Đoạn văn này không hề có chữ nào nói “Mẹ yêu con lắm”, nhưng vì sao đọc xong ta vẫn thấy tình mẹ sâu nặng đến thế?',
      dialogue_answer:
        '💡 Giải thích giản đơn: Đây chính là phép màu của thể loại Tản văn! Thay vì nói suông, tác giả quay cận cảnh 4 chi tiết nhỏ xíu: cửa đã hé mở sẵn, ánh nhìn chăm chú, cái vẫy tay, đón áo mưa treo lên và câu giục quen thuộc “Tắm rửa đi rồi ăn cơm con.” Tình yêu thương thật sự luôn ẩn trong những hành động lặp đi lặp lại mỗi ngày như hơi thở.',
      metacognition_modeling:
        '🧠 Ba làm mẫu (Think-Aloud): Ba gắn ký hiệu [C] (Kết nối đời sống) vào câu nói của mẹ và chi tiết “cửa đã hé mở một bên”. Ba tự liên hệ: Mỗi chiều mưa con đi học về, người lớn trong nhà cũng hay ngóng ra cửa y hệt vậy! Chi tiết nhỏ nhưng chạm tim nhất là đây.',
    },
    selected_symbols: ['C', '*'],
  },
  {
    chunk_id: 'hanx-chunk-4',
    title: 'Chặng 4: Bữa cơm mất điện dưới ánh nến & Tiếng mưa miệt mài',
    highlight_terms: ['nhá nhem', 'tắt ngấm', 'miệt mài', 'tâm trí'],
    han_viet_Popup: [
      {
        term: 'nhá nhem',
        formula: 'Từ láy chỉ thời khắc giao chiều – tối',
        meaning: 'Lúc trời chập choạng tối, ánh sáng ban ngày vừa tắt, gợi khung giờ sum họp bữa cơm chiều.',
        english_anchor: 'Dusk / Twilight',
      },
      {
        term: 'tắt ngấm',
        formula: 'Tắt [Hết sáng] + Ngấm [Lịm đi hoàn toàn]',
        meaning: 'Đèn điện vụt tắt hoàn toàn ngay sau tiếng sét — tạo tình huống bất ngờ để ánh nến xuất hiện.',
        english_anchor: 'Go completely dark',
      },
      {
        term: 'miệt mài',
        formula: 'Từ láy + Biện pháp nhân hóa',
        meaning: 'Bền bỉ, liên tục không ngừng nghỉ; làm nổi bật tương phản giữa cơn mưa lạnh bên ngoài và gian bếp ấm bên trong.',
        english_anchor: 'Relentlessly / Steadily',
      },
      {
        term: 'tâm trí',
        formula: 'Tâm [Trái tim, cõi lòng] + Trí [Trí óc, ký ức]',
        meaning: 'Nơi lưu giữ sâu đậm nhất những hình ảnh và cảm xúc không bao giờ phai mờ của con người.',
        english_anchor: 'Heart and mind',
      },
    ],
    feynman_explanation: {
      dialogue_question:
        '🤔 Hỏi xoáy: Mất điện đúng lúc vừa cầm đũa tưởng là xui xẻo, nhưng vì sao sự cố ấy lại biến bữa cơm bình thường thành ký ức không thể quên?',
      dialogue_answer:
        '💡 Giải thích giản đơn: Khi đèn trần tắt ngấm, cả nhà không còn bị phân tâm bởi bất cứ thứ gì khác — chỉ còn vòng tròn ánh nến vàng ấm áp gom mọi gương mặt lại gần nhau hơn! Lúc ấy, dù chỉ là chuyện nhỏ nhặt như đi học, đi làm hay bác hàng xóm cưới vợ cho con, giọng nói của bố mẹ cũng trở nên ấm và lôi cuốn lạ thường.',
      metacognition_modeling:
        '🧠 Ba làm mẫu (Think-Aloud): Ba gạch chân hình ảnh đối lập trong đoạn 4 và đánh dấu [*]: Bên ngoài thì “tiếng sét rạch ngang”, “mưa vẫn miệt mài tuôn rơi”, còn bên trong thì “ánh sáng ấm áp ấy đang vây quanh chúng tôi”. Chính khung cảnh đối lập này giải thích trực tiếp cho nhan đề “Hơi ấm ngày xưa”!',
    },
    selected_symbols: ['*', '!'],
  },
  {
    chunk_id: 'hanx-chunk-5',
    title: 'Chặng 5: Chiếc tivi cũ kênh VTV3 & Giá trị của từng giây phút sum họp',
    highlight_terms: ['thường lệ', 'dang dở', 'sống động', 'thước phim quay chậm'],
    han_viet_Popup: [
      {
        term: 'thường lệ',
        formula: 'Thường [Quen thuộc hằng ngày] + Lệ [Nếp sinh hoạt]',
        meaning: 'Thói quen đều đặn mỗi tối của cả gia đình, tạo cảm giác an toàn và gắn kết bền chặt.',
        english_anchor: 'Usual routine',
      },
      {
        term: 'dang dở',
        formula: 'Từ láy gợi sự còn tiếp diễn',
        meaning: 'Bộ phim nhiều tập xem nối tiếp từ hôm trước, như sợi dây nhỏ kéo cả nhà cùng háo hức quay lại ngồi bên nhau.',
        english_anchor: 'Unfinished / Ongoing',
      },
      {
        term: 'sống động',
        formula: 'Sống [Có hồn, tươi mới] + Động [Chuyển động như thật]',
        meaning: 'Rõ nét, chân thực đến mức ký ức hiện lên trước mắt như vừa mới xảy ra hôm qua.',
        english_anchor: 'Vivid / Lifelike',
      },
      {
        term: 'thước phim quay chậm',
        formula: 'Ẩn dụ nghệ thuật điện ảnh',
        meaning:
          'Cách ký ức trôi chậm rãi từng khung hình để nhân vật “tôi” nâng niu, ngắm kỹ từng nụ cười của người thân.',
        english_anchor: 'Slow-motion film',
      },
    ],
    feynman_explanation: {
      dialogue_question:
        '🤔 Hỏi xoáy: Xem tivi cùng nhau là việc quá đỗi bình thường, tại sao tác giả lại ví ký ức ấy như “những thước phim quay chậm”?',
      dialogue_answer:
        '💡 Giải thích giản đơn: Khi xem bóng đá hay phim hay, khoảnh khắc nào đẹp nhất đạo diễn mới cho phát “slow-motion” (quay chậm) để khán giả ngắm thật kỹ! Với người con đang xa nhà, cảnh cả gia đình ngồi bàn chuyện ngày mai rồi cùng cười trước chiếc tivi cũ chính là “bàn thắng đẹp nhất” của đời mình — nên trong đầu nó cứ phát chậm mãi không muốn dừng.',
      metacognition_modeling:
        '🧠 Ba làm mẫu (Think-Aloud): Ba bấm chọn ngay ký hiệu [KL] cho câu cuối đoạn: “Chỉ cần được ở bên gia đình, giây phút nào cũng thật đáng quý.” Trong tản văn, đây gọi là câu văn “nhãn tự” — gói gọn cảm xúc chủ đạo của cả đoạn chỉ trong một dòng!',
    },
    selected_symbols: ['KL', '*'],
  },
  {
    chunk_id: 'hanx-chunk-6',
    title: 'Chặng 6: Giấc ngủ chung bốn người & Giấc mơ đi về phía mặt trời',
    highlight_terms: ['chen chúc', 'nhóm lên', 'giấc mộng', 'phía mặt trời'],
    han_viet_Popup: [
      {
        term: 'chen chúc',
        formula: 'Từ láy gợi sự sát cạnh trong không gian nhỏ',
        meaning:
          'Chiếc giường nhỏ khiến bốn người nằm sát vào nhau — tuy chật về vật chất nhưng lại chật ních yêu thương và che chở.',
        english_anchor: 'Huddled closely together',
      },
      {
        term: 'nhóm lên',
        formula: 'Ẩn dụ từ hình ảnh nhóm lửa',
        meaning: 'Thắp sáng và nuôi lớn dần ngọn lửa niềm tin, hy vọng trong lòng đứa trẻ giữa đêm mưa lạnh.',
        english_anchor: 'Kindle / Spark',
      },
      {
        term: 'giấc mộng',
        formula: 'Giấc [Giấc ngủ] + Mộng [Giấc mơ đẹp, ước vọng]',
        meaning: 'Giấc mơ êm đềm, trong sáng được nuôi dưỡng từ sự bình yên của mái ấm gia đình.',
        english_anchor: 'Peaceful dream',
      },
      {
        term: 'phía mặt trời',
        formula: 'Hình ảnh ẩn dụ biểu tượng',
        meaning: 'Biểu tượng cho tương lai tươi sáng, ấm áp và hạnh phúc khi cả gia đình luôn nắm tay đồng hành.',
        english_anchor: 'Toward the sunlight / Bright future',
      },
    ],
    feynman_explanation: {
      dialogue_question:
        '🤔 Hỏi xoáy: Bốn người phải nằm “chen chúc” trên một chiếc giường nghe có vẻ chật chội, sao nhân vật “tôi” lại mơ thấy đi về phía mặt trời?',
      dialogue_answer:
        '💡 Giải thích giản đơn: Giống như cục pin điện thoại được cắm sạc đầy qua đêm vậy con! Một đứa trẻ dù nhà không giàu sang, giường có nhỏ một chút, nhưng chỉ cần nằm giữa vòng tay bố mẹ và em gái là trái tim đã được “sạc đầy 100%” cảm giác an toàn. Từ hơi ấm ấy mới nảy mầm nên niềm tin rằng ngày mai sẽ luôn tươi sáng như ánh mặt trời.',
      metacognition_modeling:
        '🧠 Ba làm mẫu (Think-Aloud): Ba đánh dấu [!] ở cụm “nhóm lên trong tôi một niềm hy vọng” và [P] (Dự đoán): Khi ký ức tuổi thơ đã lên tới đỉnh điểm ấm áp và đẹp như giấc mơ mặt trời, chắc chắn đoạn cuối tác giả sẽ quay trở lại hiện tại để rút ra suy ngẫm sâu lắng!',
    },
    selected_symbols: ['!', 'P'],
  },
  {
    chunk_id: 'hanx-chunk-7',
    title: 'Chặng 7: Nghịch lí trưởng thành & Lời nhắc nhở trước câu hỏi cuối bài',
    highlight_terms: ['trưởng thành', 'ngây ngô', 'khao khát', '“hơi ấm ngày xưa”', 'hối tiếc'],
    han_viet_Popup: [
      {
        term: 'trưởng thành',
        formula: 'Trưởng [Lớn lên] + Thành [Chín chắn, vững vàng]',
        meaning: 'Quá trình khôn lớn, tự lập và phải gánh vác nhiều trách nhiệm hơn trong cuộc sống.',
        english_anchor: 'Grow up / Maturity',
      },
      {
        term: 'ngây ngô',
        formula: 'Từ láy gợi nét hồn nhiên trẻ thơ',
        meaning: 'Vô tư, trong sáng, chưa phải lo toan bon chen hay tính toán nặng nề của thế giới người lớn.',
        english_anchor: 'Innocent / Naive',
      },
      {
        term: 'khao khát',
        formula: 'Từ ghép gợi nỗi mong mỏi mãnh liệt',
        meaning: 'Mong ước cháy bỏng, da diết một điều vô giá mà hiện tại rất khó chạm tay lại được.',
        english_anchor: 'Yearn / Long for',
      },
      {
        term: 'hơi ấm ngày xưa',
        formula: 'Ẩn dụ chủ đề & Nhan đề tản văn',
        meaning:
          'Không chỉ là độ ấm vật lý của ngọn nến hay chiếc chăn chung, mà là tình yêu thương, sự sum vầy bình yên của gia đình thời thơ ấu.',
        english_anchor: 'Warmth of yesteryear',
      },
      {
        term: 'hối tiếc',
        formula: 'Hối [Ân hận trong lòng] + Tiếc [Tiếc thương điều đã mất]',
        meaning: 'Cảm giác day dứt vì nhận ra điều quý giá nhất (thời gian bên gia đình) khi nó đã trôi qua.',
        english_anchor: 'Regret / Remorse',
      },
    ],
    feynman_explanation: {
      dialogue_question:
        '🤔 Hỏi xoáy: Tại sao hồi nhỏ ai cũng chỉ mong mau lớn cho tự do, còn lớn lên rồi lại ước được bé lại, và câu hỏi cuối bài có cần trả lời bằng con số không?',
      dialogue_answer:
        '💡 Giải thích giản đơn: Đó là “nghịch lí của chiếc đồng hồ thời gian”: lúc nhỏ ta tưởng tự do là sướng nhất nên chỉ muốn bấm nút tua nhanh; tới khi lớn và có tự do rồi, ta mới nhận ra cái giá phải trả là xa vòng tay bố mẹ và không thể bấm nút “tua ngược”. Câu hỏi cuối bài là một câu hỏi tu từ — không phải hỏi đố, mà là tiếng chuông nhẹ gõ vào tim người đọc: “Ngay hôm nay, con còn đang ở bên gia đình, đừng để sau này phải nói giá như!”',
      metacognition_modeling:
        '🧠 Ba làm mẫu (Think-Aloud & Fix-up): Khi đọc câu hỏi kết bài “Ai rồi cũng phải trưởng thành, liệu có mấy người còn nhớ về những năm tháng tuổi thơ êm đềm ấy?”, ba dùng Fix-up đọc chậm lại hai lần và tự hỏi: “Tác giả đang hỏi ai? Đang hỏi chính mình và cả người đọc!”. Ba gắn ngay [KL] và [C]: Con đang 12 tuổi — con đang sống ngay trong “hơi ấm” mà người lớn khao khát đó!',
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
  title: 'Hơi ấm ngày xưa — Tản văn của Trần Hàn (Ngữ văn 7)',
  subtitle:
    'Đọc sâu tản văn bằng Siêu nhận thức 3 Pha: bóc tách nghệ thuật tương phản hiện tại – quá khứ, giải mã từ khóa 🔑, đối thoại Feynman và lắng nghe thông điệp trân trọng mái ấm gia đình.',
  target_time_minutes: 25,
  planning: {
    active_recall_question:
      'Con hãy nhớ lại một buổi chiều mưa hoặc một tối mất điện ở nhà mình: khi đó cả gia đình con đã làm gì cùng nhau, và cảm giác của con lúc bước từ ngoài trời mưa vào trong nhà ấm áp như thế nào?',
    prediction_prompt:
      'Đọc nhan đề “Hơi ấm ngày xưa” (Tản văn của Trần Hàn), con thử đoán xem “hơi ấm” ở đây chỉ sức nóng của bếp lửa, ánh nến hay còn ẩn dụ cho điều gì sâu xa hơn? Vì sao tác giả lại gọi là “ngày xưa”?',
  },
  chunks: BUILT_CHUNKS,
  evaluating: {
    qar_questions: [
      {
        type: 'right_there',
        level_label: 'Cấp độ 1: Tìm ngay trong bài (Right There)',
        question:
          'Trong ký ức buổi tối ngày mưa (Chặng 3, 4, 5 và 6), những cử chỉ và sinh hoạt giản dị nào đã làm nên không khí sum họp ấm áp của gia đình nhân vật “tôi”?',
        hint: 'Con rà lại Chặng 3 (mẹ hé cửa, vẫy tay, đón áo mưa), Chặng 4 (ăn cơm dưới ánh nến khi mất điện, kể chuyện nhỏ nhặt), Chặng 5 (xem kênh VTV3, bàn chuyện ngày mai) và Chặng 6 (bốn người chen chúc chung một chiếc giường).',
      },
      {
        type: 'think_search',
        level_label: 'Cấp độ 2: Tổng hợp & Xâu chuỗi (Think & Search)',
        question:
          'Vì sao tác giả lại đặt bối cảnh hiện tại ở Chặng 1 (cuộc “chạy đua” bon chen, phòng vắng cô đơn) đối lập với dòng hồi tưởng ở Chặng 2–6? Cách xây dựng tương phản này và câu hỏi tu từ ở cuối Chặng 7 có tác dụng nghệ thuật gì trong tản văn?',
        hint: 'Kết nối Chặng 1 với Chặng 2–6 và Chặng 7: sự cô đơn của hiện tại làm nền để tôn bật giá trị vô giá của “hơi ấm ngày xưa”; còn câu hỏi tu từ cuối bài tạo dư âm day dứt, nhắc người đọc đừng quên cội nguồn yêu thương giữa guồng quay trưởng thành.',
      },
      {
        type: 'author_and_me',
        level_label: 'Cấp độ 3: Suy luận & Liên hệ bản thân (Author & Me)',
        question:
          'Đọc lời ước của nhân vật “tôi” ở Chặng 7 (“tôi ước gì mình có thể dành nhiều thời gian cho gia đình hơn để không phải hối tiếc như bây giờ”), ngay ở tuổi 12 hiện tại, con sẽ thay đổi hoặc duy trì 2 thói quen nhỏ nào mỗi ngày để tự tay giữ gìn “hơi ấm” cho gia đình mình?',
        hint: 'Gợi ý liên hệ thực tế: gác điện thoại/màn hình trong bữa cơm để trò chuyện với bố mẹ, kể chuyện trường lớp mỗi tối, chủ động phụ giúp việc nhà hoặc nói lời cảm ơn khi mẹ đón/nấu cơm.',
      },
    ],
    mindmap_matrix: [
      {
        category: '1. Mạch cảm xúc & Điểm tựa hồi tưởng (Chặng 1)',
        prompt: 'Hoàn cảnh hiện tại và chi tiết mở cánh cửa ký ức?',
        sample_keywords:
          'Mệt mỏi sau cuộc “chạy đua” bon chen nơi phố thị → cô đơn trên ghế sofa cũ → nhớ ngày xưa quây quần.',
      },
      {
        category: '2. Bức tranh ký ức ngày mưa (Chặng 2–6)',
        prompt: '4 khoảnh khắc đời thường gắn kết gia đình?',
        sample_keywords:
          'Tan học cười giòn giã dưới mưa → Mẹ hé cửa đón áo mưa → Mất điện ăn cơm dưới ánh nến → Xem VTV3 & 4 người chung giường mơ về phía mặt trời.',
      },
      {
        category: '3. Nghệ thuật đặc sắc của Tản văn',
        prompt: 'Các biện pháp tu từ & thủ pháp nổi bật tác giả sử dụng?',
        sample_keywords:
          'Tương phản (hiện tại cô đơn ↔ quá khứ ấm áp), nhân hóa (hạt mưa mỉm cười, mưa miệt mài), ẩn dụ (“chạy đua”, “thước phim quay chậm”, “hơi ấm ngày xưa”), câu hỏi tu từ kết bài.',
      },
      {
        category: '4. Chiêm nghiệm & Thông điệp sống (Chặng 7)',
        prompt: 'Nghịch lí trưởng thành và bài học rút ra cho người đọc?',
        sample_keywords:
          'Bé mong mau lớn ↔ Lớn lại thèm về vòng tay bố mẹ → Biết trân trọng, dành thời gian cho gia đình ngay hôm nay để không hối tiếc.',
      },
    ],
    reflection_321: {
      three_learned: [
        'Hiểu cách tản văn bộc lộ cái tôi trữ tình qua những chi tiết đời thường rất nhỏ (cánh cửa hé mở, bữa cơm ánh nến, chiếc tivi cũ kênh VTV3).',
        'Biết vận dụng chiến lược Fix-up khi đọc văn: dừng lại giải mã từ đặt trong ngoặc kép (“chạy đua”, “hơi ấm ngày xưa”), dấu chuyển cảnh “[...]” và câu hỏi tu từ cuối bài.',
        'Nhận ra nghệ thuật tương phản giữa hiện tại cô đơn nơi phố thị và quá khứ sum vầy giúp khắc sâu giá trị thiêng liêng của mái ấm gia đình.',
      ],
      two_surprises: [
        'Sự cố mất điện giữa bữa cơm không hề làm buổi tối trở nên buồn bã, mà ánh nến lại gom cả nhà xích lại gần nhau thành ký ức đẹp nhất.',
        'Nghịch lí rất thật của đời người: thuở nhỏ ai cũng muốn mau lớn để tự do, nhưng khi lớn lên lại chỉ khao khát được quay về làm đứa trẻ trong vòng tay bố mẹ.',
      ],
      one_traffic_light: {
        status: 'green',
        question:
          'Con đã nắm chắc mạch cảm xúc, nghệ thuật và thông điệp của tản văn “Hơi ấm ngày xưa” — tối nay con sẽ ngồi ăn cơm và kể chuyện trường lớp thật vui cùng gia đình!',
      },
    },
    takeaway_sentence:
      'Hạnh phúc lớn nhất không nằm ở những điều xa xôi, mà ở chính “hơi ấm” từ những bữa cơm sum vầy và cử chỉ quan tâm bình dị bên gia đình mỗi ngày — hãy biết nâng niu ngay hôm nay để không bao giờ phải hối tiếc!',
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
