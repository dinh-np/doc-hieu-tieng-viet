/**
 * SCRIPT NẠP BÀI ĐỌC SIÊU NHẬN THỨC 3 PHA (NGỮ VĂN 7 — VĂN MẪU BIỂU CẢM)
 * Bài: "Ngữ văn 7 — Văn mẫu biểu cảm: Người mẹ (theo mạch ca dao)"
 * 6 chặng tương ứng 1:1 với 6 đoạn Phần I trong data_input/van-7-bieu-cam-ve-me-ca-dao.txt
 *
 * Chạy bằng:
 *   npx tsx scripts/seed_metacog_bieu_cam_ve_me.ts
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

const SLUG = 'van-7-bieu-cam-ve-me-ca-dao';
const TEXT_SOURCE_PATH = path.resolve(
  process.cwd(),
  'data_input',
  'van-7-bieu-cam-ve-me-ca-dao.txt'
);

if (!fs.existsSync(TEXT_SOURCE_PATH)) {
  console.error(`❌ Không tìm thấy file văn bản gốc: ${TEXT_SOURCE_PATH}`);
  process.exit(1);
}

const ALL_BLOCKS = fs
  .readFileSync(TEXT_SOURCE_PATH, 'utf-8')
  .normalize('NFC')
  .split(/\r?\n\s*\r?\n/)
  .map((p) => cleanVietnameseText(p.trim()))
  .filter(Boolean);

const part1StartIdx = ALL_BLOCKS.findIndex((b) => b.startsWith('I. BÀI VĂN MẪU'));
const part2StartIdx = ALL_BLOCKS.findIndex((b) => b.startsWith('II. GỢI Ý NHỎ'));

if (part1StartIdx === -1 || part2StartIdx === -1 || part2StartIdx <= part1StartIdx) {
  console.error('❌ Không tìm thấy ranh giới Phần I và Phần II trong file nguồn.');
  process.exit(1);
}

const RAW_PARAGRAPHS = ALL_BLOCKS.slice(part1StartIdx + 1, part2StartIdx);

if (RAW_PARAGRAPHS.length !== 6) {
  console.error(`❌ Kỳ vọng đúng 6 đoạn văn Phần I nhưng đọc được ${RAW_PARAGRAPHS.length} đoạn.`);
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
    chunk_id: 'bcvm-chunk-1',
    title: 'Chặng 1 (Mở bài): Dẫn ca dao “Nghĩa mẹ như nước trong nguồn” & Giới thiệu mẹ',
    highlight_terms: ['núi Thái Sơn', 'tinh khiết', 'vơi cạn', 'che chở'],
    han_viet_Popup: [
      {
        term: 'núi Thái Sơn',
        formula: 'Hình ảnh ước lệ trong ca dao truyền thống',
        meaning: 'Ngọn núi cao lớn, hùng vĩ — biểu tượng cho công lao to lớn, vững chãi của người cha.',
        english_anchor: 'Mount Tai (symbol of majesty)',
      },
      {
        term: 'tinh khiết',
        formula: 'Tinh [Thuần túy, trong trẻo] + Khiết [Sạch sẽ, không vẩn đục]',
        meaning: 'Trong lành tuyệt đối, ví tình thương mẹ dành cho con luôn thanh cao, không chút vụ lợi.',
        english_anchor: 'Pure / Crystal-clear',
      },
      {
        term: 'vơi cạn',
        formula: 'Vơi [Giảm đi một phần] + Cạn [Hết sạch không còn]',
        meaning: '“Không bao giờ vơi cạn” khẳng định dòng chảy tình mẫu tử bền bỉ, bất tận theo năm tháng.',
        english_anchor: 'Run dry / Diminish',
      },
      {
        term: 'che chở',
        formula: 'Từ ghép chỉ hành động bảo bọc',
        meaning: 'Dang vòng tay bảo vệ con trước mọi khó khăn, giúp con khôn lớn trong bình yên.',
        english_anchor: 'Shelter / Protect',
      },
    ],
    feynman_explanation: {
      dialogue_question:
        '🤔 Hỏi xoáy: Tại sao mở bài văn biểu cảm bằng 2 câu ca dao quen thuộc lại giúp cả bài viết đi theo một mạch rất mượt mà?',
      dialogue_answer:
        '💡 Giải thích giản đơn: Câu ca dao giống như một “sợi chỉ đỏ” cầm sẵn trên tay! Khi đã giới thiệu hình ảnh **dòng nước đầu nguồn mát lành, tinh khiết và không bao giờ vơi cạn**, thì sang các đoạn Thân bài và Kết bài, con cứ việc bám theo dòng nước ấy (suối mát → chảy mãi → nguồn nước sưởi ấm → nước trong nguồn → dòng nước mát) là bài văn tự nhiên gắn kết cực kỳ chặt chẽ!',
      metacognition_modeling:
        '🧠 Ba làm mẫu (Think-Aloud): Khi đọc Mở bài, ba gạch chân ngay 2 câu ca dao và gắn ký hiệu [*] vào cụm “dòng nước đầu nguồn mát lành, tinh khiết và chảy mãi không bao giờ vơi cạn”. Mẹo viết văn hay: Mở bài chỉ cần 3 câu — Câu 1 dẫn ca dao, Câu 2 giải thích hình ảnh dòng nước, Câu 3 nối thẳng tới mẹ của em!',
    },
    selected_symbols: ['*', 'C'],
  },
  {
    chunk_id: 'bcvm-chunk-2',
    title: 'Chặng 2 (Thân bài — Ý 1): Dáng vẻ bình dị, nụ cười hiền & ánh mắt trìu mến',
    highlight_terms: ['bình dị', 'phúc hậu', 'trìu mến', 'tan biến'],
    han_viet_Popup: [
      {
        term: 'bình dị',
        formula: 'Bình [Đời thường, mộc mạc] + Dị [Giản đơn, gần gũi]',
        meaning: 'Vẻ đẹp tự nhiên, không cầu kỳ son phấn nhưng rất ấm áp và thân thương.',
        english_anchor: 'Simple / Unpretentious',
      },
      {
        term: 'phúc hậu',
        formula: 'Phúc [Hiền lành, đem lại điều tốt] + Hậu [Đôn hậu, nhân từ]',
        meaning: 'Gương mặt hiền hòa, nhân hậu, nhìn vào đã thấy cảm giác an tâm và dễ mến.',
        english_anchor: 'Kind-hearted / Benevolent',
      },
      {
        term: 'trìu mến',
        formula: 'Từ ghép biểu cảm sắc thái ánh nhìn',
        meaning: 'Thể hiện tình yêu thương tha thiết, dịu dàng, chăm chú dõi theo con.',
        english_anchor: 'Affectionate / Tender',
      },
      {
        term: 'tan biến',
        formula: 'Tan [Rã dần] + Biến [Mất hẳn không còn]',
        meaning: 'Mọi căng thẳng, mệt mỏi sau giờ học lập tức biến mất chỉ nhờ nụ cười hiền của mẹ.',
        english_anchor: 'Melt away / Vanish',
      },
    ],
    feynman_explanation: {
      dialogue_question:
        '🤔 Hỏi xoáy: Trong văn biểu cảm, tại sao không tả mẹ từ đầu đến chân như văn miêu tả lớp 5 mà chỉ chọn đúng gương mặt, bàn tay, nụ cười và ánh mắt?',
      dialogue_answer:
        '💡 Giải thích giản đơn: Văn biểu cảm không phải là “chụp ảnh thẻ” để tả đủ tóc, mũi, miệng! Người viết chỉ chọn vài chi tiết **chạm tới cảm xúc nhất** (bàn tay gầy gò nhưng ấm áp, nụ cười hiền, ánh mắt trìu mến chờ con tan học) rồi lập tức nói lên cảm xúc của mình (“mọi mệt mỏi dường như tan biến hết”). Đó gọi là **tả để bộc lộ tình cảm**!',
      metacognition_modeling:
        '🧠 Ba làm mẫu (Think-Aloud & Liên hệ Text-to-Text): Đọc câu “nụ cười thật hiền và ánh mắt trìu mến của mẹ”, ba bấm chọn ngay ký hiệu [C] (Kết nối)! Chi tiết này lấy cảm hứng trực tiếp từ hình ảnh người mẹ cười thật hiền và luôn trông ngóng con trong bài tản văn **“Về giữa khu vườn của mẹ”** (Trịnh Bích Thủy) con vừa đọc đó!',
    },
    selected_symbols: ['C', '*'],
  },
  {
    chunk_id: 'bcvm-chunk-3',
    title: 'Chặng 3 (Thân bài — Ý 2): Dòng chảy tảo tần & Sự hy sinh thầm lặng của mẹ',
    highlight_terms: ['tảo tần', 'tất bật', 'chắt chiu', 'thiệt thòi'],
    han_viet_Popup: [
      {
        term: 'tảo tần',
        formula: 'Tảo [Sớm hôm] + Tần [Siêng năng, vất vả lo toan]',
        meaning: 'Chịu thương chịu khó, làm lụng vất vả từ sáng sớm đến chiều muộn để chăm lo cho gia đình.',
        english_anchor: 'Hardworking / Self-sacrificing',
      },
      {
        term: 'tất bật',
        formula: 'Từ láy gợi nhịp điệu bận rộn',
        meaning: 'Vội vàng, luôn tay luôn chân không lúc nào ngơi nghỉ.',
        english_anchor: 'Bustling / Busy',
      },
      {
        term: 'chắt chiu',
        formula: 'Từ láy gợi sự gom góp tỉ mỉ',
        meaning: 'Dành dụm, tiết kiệm từng chút một với tất cả tình yêu thương để lo cho con đủ đầy.',
        english_anchor: 'Scrimp and save carefully',
      },
      {
        term: 'thiệt thòi',
        formula: 'Từ ghép gợi sự chịu phần kém hơn',
        meaning: 'Mẹ lặng lẽ nhận phần vất vả, thiếu thốn về mình để nhường trọn phần ngon, phần tốt cho con.',
        english_anchor: 'Bear the hardship / Disadvantaged',
      },
    ],
    feynman_explanation: {
      dialogue_question:
        '🤔 Hỏi xoáy: Để ý câu mở đoạn 3: “Tình thương của mẹ cứ chảy mãi không ngừng qua những ngày tháng tảo tần” — tác giả đang dùng bí kíp gì để nối ý?',
      dialogue_answer:
        '💡 Giải thích giản đơn: Tác giả lại khéo léo nhắc lại hình ảnh **“chảy mãi không ngừng”** của dòng nước trong câu ca dao! Nhờ vậy, khi kể chuyện mẹ tất bật từ sớm đến chiều, chắt chiu từng đồng và nhận phần thiệt thòi về mình, đoạn văn không bị rời rạc mà như một dòng nước liền mạch chảy từ đoạn 2 sang đoạn 3.',
      metacognition_modeling:
        '🧠 Ba làm mẫu (Think-Aloud & Liên hệ Text-to-Text): Thấy cụm “chắt chiu từng đồng”, “nhận phần thiệt thòi về mình để em có một tuổi thơ thật đầy đủ”, ba đánh dấu [C] ngay lập tức! Đây chính là cảm hứng rút từ nỗi tất tả, “thắt thẻo chắt mót” và câu kết “nhà mình nghèo, má thiệt thòi nhiều nhất, còn con giàu có, đầy đủ lắm” trong bài **“Sân nhà”** (Nguyễn Ngọc Tư)!',
    },
    selected_symbols: ['C', '!'],
  },
  {
    chunk_id: 'bcvm-chunk-4',
    title: 'Chặng 4 (Thân bài — Ý 3): Kỷ niệm buổi chiều mưa tầm tã & Hơi ấm của mẹ',
    highlight_terms: ['“Nguồn nước”', 'tầm tã', 'ân cần', 'mệt nhoài'],
    han_viet_Popup: [
      {
        term: 'Nguồn nước',
        formula: 'Ẩn dụ đặt trong dấu ngoặc kép (“...”)',
        meaning: 'Gọi tình yêu thương của mẹ bằng chính hình ảnh câu ca dao — không chỉ mát lành mà còn biết “sưởi ấm” khi con yếu lòng.',
        english_anchor: 'Wellspring of love',
      },
      {
        term: 'tầm tã',
        formula: 'Từ láy tượng hình cơn mưa',
        meaning: 'Mưa rơi rất to, nặng hạt và kéo dài không dứt, làm nổi bật sự lạnh lẽo bên ngoài đối lập với hơi ấm trong nhà.',
        english_anchor: 'Pouring heavily',
      },
      {
        term: 'ân cần',
        formula: 'Ân [Chu đáo, nồng hậu] + Cần [Tận tâm, săn sóc]',
        meaning: 'Hỏi han, chăm chút nhẹ nhàng và đầy quan tâm lo lắng cho sức khỏe của con.',
        english_anchor: 'Attentive / Caring',
      },
      {
        term: 'mệt nhoài',
        formula: 'Mệt [Mỏi mệt] + Nhoài [Rã rời, kiệt sức]',
        meaning: 'Trạng thái rã rời sau một ngày học dài gặp trời mưa lạnh, nhưng lập tức được xua tan bởi bàn tay mẹ.',
        english_anchor: 'Exhausted / Worn out',
      },
    ],
    feynman_explanation: {
      dialogue_question:
        '🤔 Hỏi xoáy: Tại sao trong một bài văn biểu cảm về mẹ nhất định nên có ít nhất 1 kỷ niệm cụ thể như buổi chiều mưa này?',
      dialogue_answer:
        '💡 Giải thích giản đơn: Nếu cả bài chỉ nói chung chung “Mẹ rất tốt, em rất yêu mẹ” thì bài viết sẽ trôi tuột đi, không đọng lại trong lòng người đọc. Chỉ cần kể 1 cảnh thật cụ thể (mưa tầm tã → người ướt sũng lạnh run → mẹ lấy khăn lau tóc → giục đi tắm rửa và ngồi vào mâm cơm nóng) là người đọc lập tức “nhìn thấy” và “cảm thấy” tình mẹ rõ mồn một!',
      metacognition_modeling:
        '🧠 Ba làm mẫu (Think-Aloud & Liên hệ Text-to-Text): Đọc đoạn kỷ niệm ngày mưa mẹ giục tắm rửa rồi ăn mâm cơm nóng, ba gắn ngay [C] và [*] — chi tiết này lấy cảm hứng trực tiếp từ buổi chiều mưa mẹ hé cửa, đón áo mưa và dịu dàng giục “Tắm rửa đi rồi ăn cơm con” trong bài **“Hơi ấm ngày xưa”** (Trần Hàn)! Khi viết bài thật, con có thể thay bằng một kỷ niệm ngày mưa hoặc một lần con bị ốm của chính gia đình mình nhé!',
    },
    selected_symbols: ['C', '*'],
  },
  {
    chunk_id: 'bcvm-chunk-5',
    title: 'Chặng 5 (Thân bài — Ý 4): Thấm thía sự cho đi vô điều kiện & Thương mái tóc bạc',
    highlight_terms: ['thấm thía', 'vô điều kiện', 'thương kính', 'vô hạn'],
    han_viet_Popup: [
      {
        term: 'thấm thía',
        formula: 'Từ láy gợi mức độ nhận thức sâu sắc',
        meaning: 'Hiểu thật sâu, cảm nhận rõ đến tận đáy lòng nhờ trải nghiệm và sự trưởng thành.',
        english_anchor: 'Deeply realize / Appreciate',
      },
      {
        term: 'vô điều kiện',
        formula: 'Vô [Không] + Điều kiện [Ràng buộc, đòi hỏi đổi chác]',
        meaning: 'Yêu thương và cho đi tất cả mà không bao giờ tính toán hay đòi hỏi con phải trả công.',
        english_anchor: 'Unconditional',
      },
      {
        term: 'thương kính',
        formula: 'Thương [Yêu thương, xót xa] + Kính [Kính trọng, biết ơn]',
        meaning: 'Tình cảm vừa gần gũi xót thương cho nỗi vất vả của mẹ, vừa tôn kính trước sự hy sinh cao cả.',
        english_anchor: 'Deep love and respect',
      },
      {
        term: 'vô hạn',
        formula: 'Vô [Không có] + Hạn [Giới hạn, điểm dừng]',
        meaning: 'Lớn lao không thể đo đếm, không bao giờ có điểm kết thúc.',
        english_anchor: 'Boundless / Infinite',
      },
    ],
    feynman_explanation: {
      dialogue_question:
        '🤔 Hỏi xoáy: Sau 3 đoạn kể về dáng vẻ, sự tảo tần và kỷ niệm ngày mưa, đoạn 5 có tác dụng gì trước khi sang Kết bài?',
      dialogue_answer:
        '💡 Giải thích giản đơn: Đoạn 5 là bước **“nâng tầm cảm xúc”**! Không chỉ dừng ở chuyện kể hằng ngày, nhân vật “em” dừng lại suy ngẫm sâu hơn: nhận ra sự cho đi vô điều kiện của mẹ và xúc động trước **mái tóc mẹ ngày một thêm nhiều sợi bạc**. Đây chính là nút cao trào tình cảm khiến bài văn biểu cảm lớp 7 trở nên chín chắn và chạm tới trái tim thầy cô!',
      metacognition_modeling:
        '🧠 Ba làm mẫu (Think-Aloud): Ba đánh dấu [!] ở hình ảnh “mái tóc mẹ ngày một thêm nhiều sợi bạc” và [*] ở cụm “cho đi vô điều kiện”. Trong văn biểu cảm, chỉ một chi tiết thời gian (tóc mẹ thêm sợi bạc) cũng đủ gợi ra cả một trời thương kính và lời chúc mẹ luôn khỏe mạnh!',
    },
    selected_symbols: ['!', '*'],
  },
  {
    chunk_id: 'bcvm-chunk-6',
    title: 'Chặng 6 (Kết bài): Khẳng định “nơi bình yên nhất”, “dòng nước mát” & Lời hứa của con',
    highlight_terms: ['điểm tựa vững chắc', 'nơi bình yên nhất', 'dòng nước mát', 'vui lòng'],
    han_viet_Popup: [
      {
        term: 'điểm tựa vững chắc',
        formula: 'Ẩn dụ khẳng định vai trò tinh thần',
        meaning: 'Chỗ dựa an toàn nhất giúp con luôn mạnh mẽ, tự tin bước đi trên đường đời.',
        english_anchor: 'Steadfast pillar of support',
      },
      {
        term: 'nơi bình yên nhất',
        formula: 'Cụm từ giàu cảm xúc (liên hệ Về giữa khu vườn của mẹ)',
        meaning: 'Dù ngoài kia có sóng gió hay đi xa đến đâu, vòng tay mẹ vẫn là bến đỗ an lành nhất.',
        english_anchor: 'The most peaceful haven',
      },
      {
        term: 'dòng nước mát',
        formula: 'Hình ảnh đầu – cuối tương ứng với câu ca dao Mở bài',
        meaning: 'Khép lại vòng tròn nghệ thuật: tình mẹ nuôi dưỡng tâm hồn con mát lành suốt cả cuộc đời.',
        english_anchor: 'Cool nourishing stream',
      },
      {
        term: 'vui lòng',
        formula: 'Vui [Vui vẻ, hạnh phúc] + Lòng [Tấm lòng]',
        meaning: 'Làm cho mẹ an tâm, mãn nguyện bằng những hành động chăm ngoan, phụ giúp thiết thực mỗi ngày.',
        english_anchor: 'Bring joy to one’s heart',
      },
    ],
    feynman_explanation: {
      dialogue_question:
        '🤔 Hỏi xoáy: Tại sao Kết bài lại nhắc lại “dòng nước mát” và “nơi bình yên nhất”, rồi kết thúc bằng lời hứa phụ giúp mẹ những việc nhỏ mỗi ngày?',
      dialogue_answer:
        '💡 Giải thích giản đơn: Một Kết bài biểu cảm điểm cao cần đủ 2 vế: **Vế 1 (Khẳng định & Đầu – cuối tương ứng)** gọi lại hình ảnh “dòng nước mát” từ câu ca dao Mở bài và “nơi bình yên nhất” để tạo dư âm trọn vẹn; **Vế 2 (Lời hứa hành động thật)** không hứa điều gì quá xa vời, mà hứa chăm ngoan, học giỏi, phụ giúp mẹ việc nhỏ mỗi ngày — nghe rất chân thành và đáng tin!',
      metacognition_modeling:
        '🧠 Ba làm mẫu (Think-Aloud): Ba gắn ký hiệu [KL] (Kết luận) cho toàn bộ Chặng 6! Con nhìn xem: toàn bài đi trọn một vòng tròn hoàn hảo: **Ca dao (nước trong nguồn) → Suối mát → Chảy mãi tảo tần → Nguồn nước sưởi ấm → Thấm thía nước trong nguồn → Dòng nước mát suốt đời**. Nhớ đúng 6 mắt xích này là con viết lại được ngay mà chẳng cần học vẹt!',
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
  title: 'Ngữ văn 7 — Văn mẫu biểu cảm: Người mẹ (theo mạch ca dao)',
  subtitle:
    'Học cách viết bài văn biểu cảm về người mẹ theo sợi chỉ đỏ “Nghĩa mẹ như nước trong nguồn chảy ra”, kết nối trực tiếp 3 bài tản văn đã đọc (Về giữa khu vườn của mẹ, Sân nhà, Hơi ấm ngày xưa) và ghi nhớ theo Mindmap không học vẹt.',
  target_time_minutes: 20,
  planning: {
    active_recall_question:
      'Con hãy đọc nhẩm câu ca dao quen thuộc về công cha nghĩa mẹ, đồng thời nhớ lại 3 bài tản văn con vừa đọc (Về giữa khu vườn của mẹ, Sân nhà, Hơi ấm ngày xưa): chi tiết nào về người mẹ trong 3 bài ấy khiến con nhớ lâu nhất?',
    prediction_prompt:
      'Nếu được chọn 2 câu ca dao “Công cha như núi Thái Sơn / Nghĩa mẹ như nước trong nguồn chảy ra” làm điểm xuất phát, con thử đoán xem người viết sẽ dẫn hình ảnh “dòng nước trong nguồn” đi qua Mở bài, Thân bài và Kết bài như thế nào?',
  },
  chunks: BUILT_CHUNKS,
  evaluating: {
    qar_questions: [
      {
        type: 'right_there',
        level_label: 'Cấp độ 1: Tìm ngay trong bài (Right There)',
        question:
          'Bài văn mẫu được triển khai theo bố cục 3 phần gồm mấy ý chính ở Thân bài (Chặng 2, 3, 4, 5)? Hãy kể tên ngắn gọn từng ý và chỉ ra kỷ niệm cụ thể được kể ở Chặng 4.',
        hint: 'Con xem lại 4 chặng Thân bài: (1) Dáng vẻ bình dị, nụ cười hiền & ánh mắt trìu mến; (2) Sự tảo tần, chắt chiu, nhận phần thiệt thòi; (3) Kỷ niệm buổi chiều mưa tầm tã mẹ lau tóc, giục tắm rửa ăn cơm nóng; (4) Cảm xúc khi lớn khôn: thấm thía sự cho đi vô điều kiện và thương mái tóc thêm sợi bạc.',
      },
      {
        type: 'think_search',
        level_label: 'Cấp độ 2: Tổng hợp & Xâu chuỗi (Think & Search)',
        question:
          'Việc người viết lặp lại và biến hóa hình ảnh “dòng nước trong nguồn” xuyên suốt cả 6 đoạn (Chặng 1 → Chặng 6) kết hợp với cảm hứng từ 3 bài tản văn đã đọc có tác dụng nghệ thuật gì?',
        hint: 'Hình ảnh dòng nước tạo thành “sợi chỉ đỏ” xuyên suốt giúp bài văn mạch lạc, giàu chất thơ và có kết cấu đầu – cuối tương ứng; đồng thời việc chắt lọc chất liệu từ 3 bài tản văn (nụ cười hiền, sự chắt chiu, chiều mưa ấm áp) giúp cảm xúc hiện lên cụ thể, sinh động thay vì nói chung chung.',
      },
      {
        type: 'author_and_me',
        level_label: 'Cấp độ 3: Suy luận & Tự luyện viết (Author & Me)',
        question:
          'Áp dụng “Mẹo luyện viết không học tủ” ở phần Mindmap: con hãy tự viết lại 1 đoạn văn ngắn (4–5 câu) thay cho Chặng 4 (Kỷ niệm đáng nhớ với mẹ) bằng một kỷ niệm có thật của chính con và mẹ ngoài đời nhé!',
        hint: 'Gợi ý: một lần con bị ốm mẹ thức chăm, một buổi chiều mẹ đón con dưới trời mưa hoặc một bữa cơm mẹ nấu món con thích nhất — nhớ tả 1–2 cử chỉ nhỏ của mẹ kèm cảm xúc thật của con.',
      },
    ],
    mindmap_matrix: [
      {
        category: '1. Mở bài (Chặng 1)',
        prompt: 'Dẫn ca dao & nối thẳng vào hình ảnh giới thiệu mẹ?',
        sample_keywords:
          'Thuộc đúng 2 câu ca dao “Công cha như núi Thái Sơn / Nghĩa mẹ như nước trong nguồn chảy ra” → nối thẳng vào “dòng nước đầu nguồn mát lành, không vơi cạn” để giới thiệu mẹ.',
      },
      {
        category: '2. Thân bài — Ý 1 & Ý 2 (Chặng 2–3)',
        prompt: 'Dáng vẻ của mẹ & Sự tảo tần (liên hệ 2 bài tản văn nào)?',
        sample_keywords:
          'Ý 1: Nụ cười hiền, ánh mắt trìu mến chờ con về (cảm hứng từ Về giữa khu vườn của mẹ). Ý 2: Tất bật từ sớm đến chiều, chắt chiu để con có tuổi thơ đầy đủ (cảm hứng từ Sân nhà).',
      },
      {
        category: '3. Thân bài — Ý 3 & Ý 4 (Chặng 4–5)',
        prompt: 'Kỷ niệm ngày mưa (liên hệ bài nào?) & Cảm xúc khi lớn khôn?',
        sample_keywords:
          'Ý 3: Mưa tầm tã, mẹ lau tóc, giục đi tắm rửa và ăn cơm nóng (cảm hứng từ Hơi ấm ngày xưa). Ý 4: Thấm thía sự cho đi vô điều kiện của mẹ và thương mái tóc thêm sợi bạc.',
      },
      {
        category: '4. Kết bài & Mẹo luyện viết (Chặng 6)',
        prompt: 'Hình ảnh chốt bài & Cách học mạch bài không học tủ?',
        sample_keywords:
          'Nhắc lại “nơi bình yên nhất” và “dòng nước mát” + lời hứa chăm ngoan. Mẹo: Đọc 2–3 lần nắm nhịp văn → chỉ nhìn Mindmap tự kể và viết lại bằng lời văn & cảm xúc thật của riêng con.',
      },
    ],
    reflection_321: {
      three_learned: [
        'Nắm chắc công thức viết văn biểu cảm theo mạch ca dao: lấy 1 hình ảnh trung tâm (“dòng nước trong nguồn”) làm sợi chỉ đỏ nối liền Mở bài – 4 ý Thân bài – Kết bài.',
        'Biết cách vận dụng liên văn bản (Text-to-Text): chắt lọc chi tiết đắt giá từ 3 bài tản văn đã học (Về giữa khu vườn của mẹ, Sân nhà, Hơi ấm ngày xưa) để làm giàu vốn diễn đạt cho bài viết của mình.',
        'Biết cách học theo Mindmap từ khóa thay vì học vẹt từng chữ: đọc 2–3 lần nắm nhịp văn rồi tự diễn đạt lại bằng trải nghiệm và cảm xúc chân thật.',
      ],
      two_surprises: [
        'Hóa ra 3 bài tản văn con vừa đọc (Về giữa khu vườn của mẹ, Sân nhà, Hơi ấm ngày xưa) đều có thể trở thành chất liệu tự nhiên cho 3 ý Thân bài của bài văn biểu cảm về mẹ!',
        'Chỉ cần giữ 1 hình ảnh “dòng nước” biến hóa linh hoạt (suối mát → chảy mãi → nguồn nước sưởi ấm → nước trong nguồn → dòng nước mát) là cả bài văn dài 6 đoạn trở nên cực kỳ dễ nhớ.',
      ],
      one_traffic_light: {
        status: 'green',
        question:
          'Con đã thuộc mạch 6 chặng theo Mindmap và tự tin có thể tự viết lại bài văn biểu cảm về mẹ bằng cảm xúc thật của mình mà không cần học tủ!',
      },
    },
    takeaway_sentence:
      'Muốn viết bài văn biểu cảm về mẹ vừa mạch lạc vừa chân thật, hãy giữ “dòng nước trong nguồn” làm sợi chỉ đỏ xuyên suốt 6 chặng theo Mindmap và thổi vào đó những kỷ niệm thật của chính mình bên mẹ!',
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
