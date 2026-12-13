import type { MetacognitionArticle } from '@/types/metacognition';
import { deepNormalizeVietnamese } from '@/lib/utils/vietnamese-text';

/**
 * KHO BÀI ĐỌC SIÊU NHẬN THỨC 3 PHA (PLANNING - MONITORING - EVALUATING)
 * Gồm bài đọc nền tảng Growth Mindset (Sức mạnh của Tư duy) và các bài mẫu chuẩn SGK Lớp 7:
 * Lịch sử 7 (Bài 6), Địa lí 7 (Bài 5)
 * Toàn bộ chuỗi văn bản đều được chuẩn hóa về Unicode dựng sẵn (NFC).
 */
const RAW_METACOGNITION_ARTICLES_SEED: MetacognitionArticle[] = [
  // ===========================================================================
  // BÀI NỀN TẢNG: GROWTH MINDSET - SỨC MẠNH CỦA TƯ DUY
  // ===========================================================================
  {
    id: 'growth-mindset-suc-manh-tu-duy',
    slug: 'growth-mindset-suc-manh-tu-duy',
    article_type: 'metacognition',
    subject: 'Kỹ năng sống',
    grade: 7,
    title: 'Mindset - Bài 1 - Sức mạnh của Tư duy - Growth Mindset',
    subtitle:
      'Bài đọc nền tảng giúp rèn luyện Tư duy phát triển (Growth Mindset): biến thất bại thành thông tin học hỏi và mở khóa sức mạnh kỳ diệu của chữ "CHƯA".',
    target_time_minutes: 25,
    planning: {
      active_recall_question:
        "Khi gặp một bài toán khó hoặc một màn chơi game liên tục bị 'Game Over', phản ứng đầu tiên trong đầu em thường là gì: muốn bỏ cuộc hay muốn thử lại?",
      prediction_prompt:
        "Theo em, một người sinh ra thông minh là do gen bẩm sinh hay do bộ não được 'tập tạ' mỗi ngày?",
    },
    chunks: [
      {
        chunk_id: 'gm-chunk-1',
        order: 1,
        title: 'Chặng 1: Khả năng của bạn không hề bị đóng khung',
        original_text:
          "Có bao giờ bạn nghĩ rằng ai sinh ra thông minh thì sẽ luôn giỏi, còn ai kém hơn thì đành chịu? Sự thật không phải vậy! Trí óc của bạn giống như một **khối cơ bắp**. Khi gặp bài toán khó hay thử thách mới, đó không phải là lúc bạn bị **phán xét** 'xem mình kém đến đâu', mà là lúc não bộ đang được rèn luyện để ngày càng mạnh mẽ và thông minh hơn.",
        han_viet_Popup: [
          {
            term: 'phán xét',
            formula: 'Phán [Đoán, quyết định] + Xét [Soi xét, tìm hiểu]',
            meaning: 'Đưa ra lời chê bai hay đánh giá người khác.',
            english_anchor: 'Judge / Criticize',
          },
        ],
        feynman_explanation: {
          dialogue_question: '🤔 Hỏi xoáy: Ủa não bộ mà cũng giống bắp tay được sao ba?',
          dialogue_answer:
            "💡 Giải thích giản đơn: Tưởng tượng não mình y hệt bắp tay vậy con! Nếu không nâng tạ thì tay mềm xèo. Mỗi lần con 'vò đầu bứt tai' giải một bài khó, chính là lúc các sợi dây thần kinh trong não đang gồng lên nâng tạ để to khỏe hơn đấy!",
          metacognition_modeling:
            "🧠 Ba làm mẫu (Think-Aloud): Khi đọc từ 'khối cơ bắp', ba dùng ký hiệu [C] để liên kết: à, vậy thông minh không phải số trời định sẵn, mà giống như tập gym vậy!",
        },
        student_reflection: {
          selected_symbols: ['C', '*'],
          thought_note: '',
        },
      },
      {
        chunk_id: 'gm-chunk-2',
        order: 2,
        title: 'Chặng 2: Hai kiểu tư duy: Cố định và Phát triển',
        original_text:
          'Con người có 2 hệ tư duy: **Tư duy cố định (Fixed Mindset)** tin rằng tài năng là sẵn có, làm bạn luôn sợ sai và sợ bị đánh giá. Ngược lại, **Tư duy phát triển (Growth Mindset)** giúp bạn hiểu rằng mọi kỹ năng đều có thể rèn luyện. Người có tư duy phát triển không xem **thất bại** là **bản án**, mà là thông tin quý giá để học hỏi.',
        han_viet_Popup: [
          {
            term: 'thất bại',
            formula: 'Thất [Mất, trượt] + Bại [Thua, hỏng việc]',
            meaning: 'Chưa đạt được mục tiêu trong lần thử này, nhưng là dữ liệu để làm tốt hơn lần sau.',
            english_anchor: 'Failure / Setback',
          },
          {
            term: 'bản án',
            formula: 'Bản [Văn bản] + Án [Phán quyết cố định]',
            meaning: 'Lời kết tội đóng đinh không thể thay đổi.',
            english_anchor: 'Verdict / Sentence',
          },
        ],
        feynman_explanation: {
          dialogue_question: '🤔 Hỏi xoáy: Khác biệt lớn nhất giữa hai kiểu người này là gì?',
          dialogue_answer:
            "💡 Giải thích giản đơn: Giống hệt lúc chơi game! Người tư duy cố định vừa thấy màn hình hiện 'Game Over' là đập máy bảo: 'Game rác, mình dở tệ'. Còn người có tư duy phát triển sẽ cười: 'Ồ, hố sâu chỗ này! Lần sau mình nhảy sớm 1 giây là qua!'.",
          metacognition_modeling:
            '🧠 Ba làm mẫu (Think-Aloud): Ba dùng ký hiệu [*] ở câu cuối: Thất bại không phải là dấu chấm hết, nó chỉ là một bản tin hướng dẫn cách đi đúng!',
        },
        student_reflection: {
          selected_symbols: ['*'],
          thought_note: '',
        },
      },
      {
        chunk_id: 'gm-chunk-3',
        order: 3,
        title: "Chặng 3: Sức mạnh kỳ diệu của 'Chữ CHƯA'",
        original_text:
          "Thay vì tự dán nhãn 'Mình không làm được việc này', hãy thêm một từ kỳ diệu: **'Mình CHƯA làm được'**. Chữ **'CHƯA'** mở ra cánh cửa hy vọng và sự **tiến bộ**. Nó nhắc bạn rằng bạn chỉ đang ở trên hành trình học hỏi, và với thời gian cùng phương pháp đúng, bạn hoàn toàn có thể **chinh phục** được.",
        han_viet_Popup: [
          {
            term: 'tiến bộ',
            formula: 'Tiến [Đi lên phía trước] + Bộ [Bước chân]',
            meaning: 'Bước lên phía trước, ngày càng giỏi và hoàn thiện hơn.',
            english_anchor: 'Progress / Improvement',
          },
          {
            term: 'chinh phục',
            formula: 'Chinh [Đi xa vượt thử thách] + Phục [Làm cho khuất phục]',
            meaning: 'Vượt qua thử thách khó khăn để làm chủ mục tiêu.',
            english_anchor: 'Conquer / Master',
          },
        ],
        feynman_explanation: {
          dialogue_question: "🤔 Hỏi xoáy: Chỉ thêm một chữ 'chưa' thôi mà khác nhiều vậy sao?",
          dialogue_answer:
            "💡 Giải thích giản đơn: Nói 'Không làm được' giống như con tự tay khóa trái cửa phòng rồi vứt chìa khóa đi. Nhưng khi thêm chữ 'CHƯA', con đã cắm sẵn chiếc chìa khóa vào ổ, chỉ cần xoay nhẹ là cánh cửa cơ hội mở toang!",
          metacognition_modeling:
            '🧠 Ba làm mẫu (Think-Aloud): Ba đánh dấu [!] ở chữ CHƯA. Đây là thần chú tâm lý: đổi từ bế tắc sang hy vọng chỉ trong 1 giây!',
        },
        student_reflection: {
          selected_symbols: ['!'],
          thought_note: '',
        },
      },
      {
        chunk_id: 'gm-chunk-4',
        order: 4,
        title: 'Chặng 4: Nỗ lực là chiếc cầu nối duy nhất',
        original_text:
          "Cố gắng nhiều không có nghĩa là bạn kém cỏi. Ngược lại, **nỗ lực chính là con đường duy nhất** giúp bạn đi từ 'chưa biết' đến **'thành thạo'**. Mọi vận động viên nhà vô địch hay thiên tài đều không tự nhiên giỏi sẵn, họ vượt lên nhờ **kiên trì** luyện tập qua hàng nghìn lần thử và sai.",
        han_viet_Popup: [
          {
            term: 'thành thạo',
            formula: 'Thành [Hoàn thành, chín muồi] + Thạo [Quen tay, tinh thông]',
            meaning: 'Làm việc gì đó cực kỳ khéo léo, nhuần nhuyễn nhờ rèn luyện nhiều lần.',
            english_anchor: 'Proficient / Mastery',
          },
          {
            term: 'kiên trì',
            formula: 'Kiên [Vững chắc, bền bỉ] + Trì [Giữ vững không buông]',
            meaning: 'Giữ vững quyết tâm theo đuổi đến cùng dù gặp khó khăn.',
            english_anchor: 'Persevere / Persistent',
          },
        ],
        feynman_explanation: {
          dialogue_question: '🤔 Hỏi xoáy: Người ta nói thiên tài thì cần gì luyện tập nhiều?',
          dialogue_answer:
            '💡 Giải thích giản đơn: Không ai vừa cầm cây đàn guitar lên là gảy ngay được bài hát hay. Tất cả các cao thủ đều bấm trật ngón và chai cả đầu ngón tay hàng nghìn lần trước khi lên sân khấu!',
          metacognition_modeling:
            '🧠 Ba làm mẫu (Think-Aloud): Ký hiệu [KL]: Nỗ lực là bằng chứng của việc con đang tiến lên, chứ không phải bằng chứng con dở!',
        },
        student_reflection: {
          selected_symbols: ['KL'],
          thought_note: '',
        },
      },
    ],
    evaluating: {
      qar_questions: [
        {
          type: 'right_there',
          level_label: 'Cấp độ 1: Tìm ngay trong bài (Right There)',
          question: 'Theo bài đọc, não bộ của chúng ta giống với bộ phận nào trên cơ thể?',
          hint: 'Con nhìn ngay Chặng 1, cụm từ được in đậm ở câu thứ ba nhé!',
        },
        {
          type: 'think_search',
          level_label: 'Cấp độ 2: Tổng hợp & Xâu chuỗi (Think & Search)',
          question:
            'Người có Tư duy cố định và Tư duy phát triển phản ứng khác nhau thế nào khi gặp thất bại?',
          hint: 'Xem lại Chặng 2: một bên coi thất bại là bản án/đánh giá, một bên coi thất bại là thông tin quý giá để học hỏi.',
        },
        {
          type: 'author_and_me',
          level_label: 'Cấp độ 3: Suy luận & Liên hệ (Author & Me)',
          question:
            'Tuần này có việc gì con từng nghĩ "mình không làm được", giờ con sẽ thử gắn thêm chữ "CHƯA" vào không?',
          hint: 'Liên hệ một môn học, bài toán khó, kỹ năng thể thao hoặc ngoại ngữ mà con đang rèn luyện.',
        },
      ],
      mindmap_matrix: [
        {
          category: '1. Não bộ giống như',
          prompt: 'Hình ảnh so sánh với bộ phận nào trên cơ thể?',
          sample_keywords: 'Khối cơ bắp cần được nâng tạ rèn luyện',
        },
        {
          category: '2. Tư duy cố định',
          prompt: 'Thái độ trước cái sai và định kiến về tài năng?',
          sample_keywords: 'Sợ sai, sợ bị phán xét, tin tài năng là cố định',
        },
        {
          category: '3. Tư duy phát triển',
          prompt: 'Cách nhìn nhận thất bại và kỹ năng?',
          sample_keywords: 'Xem thất bại là thông tin quý giá để học hỏi',
        },
        {
          category: '4. Từ ma thuật',
          prompt: 'Từ nào biến sự bế tắc thành hy vọng?',
          sample_keywords: 'Chữ "CHƯA" — mở ra chìa khóa hy vọng',
        },
      ],
      reflection_321: {
        three_learned: [
          'Não bộ giống như khối cơ bắp, càng giải bài khó càng phát triển mạnh mẽ hơn.',
          'Thất bại không phải là bản án mà là thông tin quý giá để học hỏi.',
          'Nỗ lực kiên trì là chiếc cầu nối duy nhất đưa ta từ chưa biết đến thành thạo.',
        ],
        two_surprises: [
          'Chỉ thêm một chữ "CHƯA" vào cuối câu đã mở toang cánh cửa hy vọng.',
          'Ngay cả các nhà vô địch và thiên tài cũng phải trải qua hàng nghìn lần thử và sai.',
        ],
        one_traffic_light: {
          status: 'green',
          question: '',
        },
      },
      takeaway_sentence:
        'Giá trị của em không nằm ở chỗ luôn đúng, mà nằm ở chỗ em luôn sẵn sàng học hỏi!',
    },
  },

  // ===========================================================================
  // BÀI NỀN TẢNG 2: SỨC MẠNH CỦA TƯ DUY — NÃO BỘ GIỐNG NHƯ CƠ BẮP
  // ===========================================================================
  {
    id: 'mindset-nao-bo-la-co-bap',
    slug: 'mindset-nao-bo-la-co-bap',
    article_type: 'metacognition',
    category: 'metacognition',
    subject: 'Kỹ năng sống',
    grade: 7,
    title: 'Mindset - Bài 2: Não bộ cần phải được tập "Gym" để không bị đóng khung',
    subtitle:
      'Khám phá cơ chế thần kinh học đằng sau Tư duy phát triển (Growth Mindset): vì sao mỗi bài tập khó chính là một lần não bộ "nâng tạ" để mọc thêm nhánh liên kết neuron mới.',
    target_time_minutes: 25,
    planning: {
      active_recall_question:
        'Khi gặp một bài toán khó hoặc bài tập vượt ngoài khả năng hiện tại, suy nghĩ đầu tiên xuất hiện trong đầu em là gì?',
      prediction_prompt:
        "Theo em, một người sinh ra thông minh là do gen bẩm sinh quy định 100%, hay do bộ não được 'tập tạ' rèn luyện mỗi ngày?",
    },
    chunks: [
      {
        chunk_id: 'chunk-1',
        order: 1,
        title: 'Chặng 1: Trí óc con người không hề bị đóng khung sẵn',
        original_text:
          'Có bao giờ em nghĩ rằng ai sinh ra thông minh thì sẽ luôn giỏi, còn ai kém hơn thì đành chịu? Sự thật khoa học không phải vậy! Trí óc của bạn giống như một **khối cơ bắp**. Khi gặp bài toán khó hay thử thách mới, đó không phải là lúc bạn bị **phán xét** xem mình kém đến đâu, mà là lúc não bộ đang được rèn luyện để ngày càng mạnh mẽ và thông minh hơn.',
        han_viet_Popup: [
          {
            term: 'Phán xét',
            formula: 'Phán (đoán định) + Xét (soi xét, đánh giá)',
            meaning: 'Đưa ra lời chê bai hay đánh giá năng lực của người khác.',
            english_anchor: 'Judge / Judgment',
          },
          {
            term: 'Đóng khung',
            formula: 'Đóng + Khung (giới hạn cứng nhắc)',
            meaning:
              'Tin rằng năng lực là cố định, sinh ra thế nào thì mãi mãi như vậy không đổi được.',
            english_anchor: 'Fixed / Boxed-in',
          },
        ],
        feynman_explanation: {
          dialogue_question: '🤔 Hỏi xoáy: Ủa não bộ mà cũng giống bắp tay được sao Ba?',
          dialogue_answer:
            "💡 Giải thích giản đơn: Y hệt con ạ! Tưởng tượng trí não em y hệt bắp tay vậy. Nếu không tập tạ, bắp tay không thể tự to lên. Mỗi lần con 'vò đầu bứt tai' giải bài khó là các kết nối thần kinh trong não đang gồng lên nâng tạ để to khỏe hơn đấy!",
          metacognition_modeling:
            "🧠 Ba làm mẫu (Think-Aloud): Khi đọc thấy cụm từ 'khối cơ bắp', ba gắn ngay ký hiệu [C] (Kết nối): Ba liên tưởng ngay đến việc tập gym. Não cũng cần tạ nặng (bài khó) thì mới nở nang được!",
        },
        student_reflection: {
          selected_symbols: ['C', '*'],
          thought_note: '',
        },
      },
      {
        chunk_id: 'chunk-2',
        order: 2,
        title: 'Chặng 2: Mạng lưới thần kinh tự tạo liên kết mới',
        original_text:
          'Các nhà khoa học thần kinh đã chứng minh: Mỗi lần bạn học một kỹ năng mới, nỗ lực suy nghĩ và sửa sai, các tế bào thần kinh (**neuron**) trong não sẽ mọc thêm các nhánh **liên kết** mới. Càng luyện tập nhiều, con đường truyền tín hiệu trong não càng rộng lớn và chạy nhanh hơn.',
        han_viet_Popup: [
          {
            term: 'Neuron',
            formula: 'Thuật ngữ sinh học thần kinh',
            meaning: 'Tế bào thần kinh chuyên tiếp nhận và dẫn truyền tín hiệu trong não bộ.',
            english_anchor: 'Neuron',
          },
          {
            term: 'Liên kết',
            formula: 'Liên (nối liền) + Kết (buộc lại)',
            meaning: 'Sự kết nối, truyền dẫn thông tin giữa các tế bào não với nhau.',
            english_anchor: 'Synapse / Connection',
          },
        ],
        feynman_explanation: {
          dialogue_question:
            '🤔 Hỏi xoáy: Vậy nghĩa là mình học kém môn nào là do mình chưa mở đường thôi đúng không Ba?',
          dialogue_answer:
            '💡 Giải thích giản đơn: Chính xác! Giống như việc mở một con đường trong rừng rậm vậy. Lần đầu đi qua em phải vạch từng bụi cây rất khó khăn. Nhưng đi lại 100 lần, con đường mòn đó sẽ trở thành đường nhựa phẳng lì! Không ai dở bẩm sinh, chỉ là con đường trong não con đối với môn đó chưa được đi lại nhiều lần thôi.',
          metacognition_modeling:
            '🧠 Ba làm mẫu (Think-Aloud): Ba dùng ký hiệu [*] (Cốt lõi) ở câu này: Bản chất việc học giỏi lên là do tế bào não mọc thêm nhánh nối, chứ không phải do phép thuật!',
        },
        student_reflection: {
          selected_symbols: ['*'],
          thought_note: '',
        },
      },
      {
        chunk_id: 'chunk-3',
        order: 3,
        title: 'Chặng 3: Thử thách là cơ hội để não bộ lớn lên',
        original_text:
          'Bài tập dễ dàng chỉ giúp bạn ôn lại những gì đã biết, nhưng bài tập khó mới là thứ làm não bạn thực sự phát triển. Nhận ra khó khăn không phải là bằng chứng của sự kém cỏi, mà là dấu hiệu cho thấy bạn đang tiến vào **vùng phát triển** mới.',
        han_viet_Popup: [
          {
            term: 'Vùng phát triển',
            formula: 'Vùng + Phát (mở rộng) + Triển (vươn xa)',
            meaning:
              'Khoảng kiến thức hoặc kỹ năng mới vượt ra ngoài vùng an toàn quen thuộc, nơi ta cần nỗ lực mới chinh phục được.',
            english_anchor: 'Growth Zone',
          },
        ],
        feynman_explanation: {
          dialogue_question:
            '🤔 Hỏi xoáy: Vậy từ nay thấy bài khó là con nên mừng hay nên sợ?',
          dialogue_answer:
            "💡 Giải thích giản đơn: Nên mừng chứ! Đi tập gym về bị mỏi cơ không phải vì bị bệnh, mà vì cơ bắp đang vỡ ra để mọc lại to hơn. Cảm giác nhức đầu khi giải bài khó cũng đúng là cảm giác não đang 'nâng tạ' đấy!",
          metacognition_modeling:
            '🧠 Ba làm mẫu (Think-Aloud): Ba đánh dấu [!] (Bất ngờ / Thú vị) và [KL] (Kết luận): Đổi góc nhìn hoàn toàn — thấy bài khó nghĩa là cơ hội nâng cấp não đã tới!',
        },
        student_reflection: {
          selected_symbols: ['!', 'KL'],
          thought_note: '',
        },
      },
    ],
    evaluating: {
      qar_questions: [
        {
          type: 'right_there',
          level_label: 'Trực tiếp',
          question:
            'Theo bài đọc, trí óc của con người được so sánh với bộ phận nào trên cơ thể?',
          hint: 'Đọc lại Chặng 1, câu so sánh trực tiếp ngay đoạn đầu.',
        },
        {
          type: 'think_search',
          level_label: 'Suy ngẫm & Ghép nối',
          question:
            'Khi gặp một bài toán khó và nỗ lực sửa sai, điều gì thực sự đang xảy ra bên trong các tế bào thần kinh của não bộ?',
          hint: 'Nhìn vào Chặng 2: các tế bào neuron mọc thêm cái gì và con đường tín hiệu thay đổi ra sao?',
        },
        {
          type: 'author_and_me',
          level_label: 'Liên hệ bản thân',
          question:
            'Tuần này có môn học hay bài tập nào em cảm thấy khó? Em sẽ thay đổi góc nhìn về độ khó đó như thế nào dựa vào bài học này?',
          hint: "Em có xem đó là lúc não đang được 'nâng tạ' không?",
        },
      ],
      mindmap_matrix: [
        {
          category: 'Trí óc con người',
          prompt: 'Giống như khối cơ bắp — cần nâng tạ để thông minh hơn',
          sample_keywords: 'Giống như khối cơ bắp — cần nâng tạ để thông minh hơn',
        },
        {
          category: 'Mỗi khi nỗ lực suy nghĩ',
          prompt: 'Các tế bào thần kinh (neuron) mọc thêm nhánh liên kết mới',
          sample_keywords: 'Các tế bào thần kinh (neuron) mọc thêm nhánh liên kết mới',
        },
        {
          category: 'Khi gặp bài tập khó',
          prompt: 'Không phải kém cỏi, mà là dấu hiệu não tiến vào vùng phát triển mới',
          sample_keywords: 'Không phải kém cỏi, mà là dấu hiệu não tiến vào vùng phát triển mới',
        },
      ],
      reflection_321: {
        three_learned: [
          'Trí óc giống như cơ bắp, không bị đóng khung bẩm sinh.',
          'Não mọc thêm liên kết mới và mở đường rộng hơn khi ta nỗ lực.',
          'Bài toán khó chính là phòng tập gym cho não bộ.',
        ],
        two_surprises: [
          'Khó khăn không phải là phán xét sự kém cỏi, mà là dấu hiệu não đang lớn lên.',
          'Càng luyện tập nhiều, con đường truyền tín hiệu trong não càng biến thành đường nhựa phẳng lì.',
        ],
        one_traffic_light: {
          status: 'green',
          question:
            'Mỗi khi thấy nhức đầu khi giải bài khó, em sẽ mỉm cười vì biết não mình đang mạnh lên.',
        },
      },
      takeaway_sentence:
        'Trí óc con người giống như khối cơ bắp — càng thử thách, càng rèn luyện, em sẽ càng thông minh!',
    },
  },

  // ===========================================================================
  // BÀI NỀN TẢNG 3: NHẬN DIỆN HAI KIỂU TƯ DUY — CỐ ĐỊNH VÀ PHÁT TRIỂN
  // ===========================================================================
  {
    id: 'mindset-hai-kieu-tu-duy',
    slug: 'mindset-hai-kieu-tu-duy',
    article_type: 'metacognition',
    category: 'metacognition',
    subject: 'Kỹ năng sống',
    grade: 7,
    title: 'Mindset - Bài 3: Nhận Diện Hai Kiểu Tư Duy — Tư duy Cố Định và Tư duy Phát Triển',
    subtitle:
      'Nhận diện sự khác biệt giữa Tư duy cố định (Fixed Mindset) và Tư duy phát triển (Growth Mindset), học cách thay đổi lời tự trò chuyện nội tâm (Self-Talk) khi đối mặt với khó khăn và thất bại.',
    target_time_minutes: 25,
    planning: {
      active_recall_question:
        "Khi chơi game mà bị 'Game Over' hoặc khi nhận một bài kiểm tra bị điểm thấp, phản ứng đầu tiên của em là giận dỗi muốn bỏ cuộc hay tò mò tìm cách thử lại?",
      prediction_prompt:
        'Theo em, người có Tư duy cố định và người có Tư duy phát triển sẽ phản ứng khác nhau thế nào khi bị người khác góp ý hoặc khi chính mình mắc lỗi?',
    },
    chunks: [
      {
        chunk_id: 'chunk-1',
        order: 1,
        title: 'Chặng 1: Tư duy cố định (Fixed Mindset) — Chiếc áo giáp chật chội',
        original_text:
          '**Tư duy cố định (Fixed Mindset)** tin rằng tài năng và trí thông minh là sẵn có từ khi sinh ra và không thể thay đổi. Người có tư duy cố định luôn **sợ sai**, sợ bị đánh giá là dở, nên họ thường **né tránh** thử thách và chỉ thích làm những việc dễ dàng để tỏ ra mình thông minh.',
        han_viet_Popup: [
          {
            term: 'Tư duy cố định',
            formula: 'Cố (chắc chắn, giữ chặt) + Định (không lay chuyển)',
            meaning:
              'Cách nghĩ rằng năng lực của mình sinh ra đã đóng khung, không thể rèn luyện để giỏi hơn.',
            english_anchor: 'Fixed Mindset',
          },
          {
            term: 'Né tránh',
            formula: 'Né (lạng sang bên) + Tránh (không giáp mặt)',
            meaning:
              'Tìm cách trốn chạy hoặc lảng đi, không dám đối đầu trực diện với khó khăn.',
            english_anchor: 'Avoidance / Evade',
          },
        ],
        feynman_explanation: {
          dialogue_question:
            '🤔 Hỏi xoáy: Tại sao người có tư duy cố định lại sợ làm sai vậy Ba?',
          dialogue_answer:
            "💡 Giải thích giản đơn: Tư duy cố định giống như việc con tự khoác lên mình một chiếc áo giáp sắt chật chội và nặng nề. Lúc nào cũng nơm nớp sợ áo bị trầy xước nên con chẳng dám chạy nhảy hay đá bóng cùng bạn bè! Họ sợ sai vì nghĩ rằng nếu lỡ làm trật một bài toán, mọi người sẽ dán nhãn coi họ là 'kẻ kém cỏi' mãi mãi.",
          metacognition_modeling:
            '🧠 Ba làm mẫu (Think-Aloud): Khi đọc đoạn này, ba gắn ký hiệu [!] (Bất ngờ) và [C] (Kết nối): Chiếc áo giáp tưởng để bảo vệ mình, hóa ra lại trói chặt mình khiến mình không lớn lên được!',
        },
        student_reflection: {
          selected_symbols: ['!', 'C'],
          thought_note: '',
        },
      },
      {
        chunk_id: 'chunk-2',
        order: 2,
        title: 'Chặng 2: Tư duy phát triển (Growth Mindset) — Bộ đồ thể thao thoải mái',
        original_text:
          'Ngược lại, **Tư duy phát triển (Growth Mindset)** giúp bạn hiểu rằng mọi kỹ năng đều có thể rèn luyện qua thời gian và phương pháp đúng. Người có tư duy phát triển không xem thất bại là **bản án** phủ nhận giá trị bản thân, mà xem đó là **thông tin quý giá** để học hỏi và điều chỉnh.',
        han_viet_Popup: [
          {
            term: 'Tư duy phát triển',
            formula: 'Phát (mở rộng) + Triển (vươn xa, tiến tới)',
            meaning:
              'Cách suy nghĩ tin rằng trí thông minh và tài năng luôn có thể phát triển nhờ rèn luyện và nỗ lực bền bỉ.',
            english_anchor: 'Growth Mindset',
          },
          {
            term: 'Bản án',
            formula: 'Bản (văn bản) + Án (vụ án, quyết định kết tội)',
            meaning:
              'Lời phán quyết chấm dứt hy vọng, khẳng định ai đó có lỗi hoặc kém cỏi hoàn toàn.',
            english_anchor: 'Verdict / Condemnation',
          },
          {
            term: 'Thông tin phản hồi',
            formula: 'Phản (quay ngược lại) + Hồi (trở về)',
            meaning:
              'Dữ liệu cho biết kết quả thực tế để ta biết đường sửa chữa và làm tốt hơn ở lần sau.',
            english_anchor: 'Feedback',
          },
        ],
        feynman_explanation: {
          dialogue_question:
            '🤔 Hỏi xoáy: Vậy người có tư duy phát triển có sợ thất bại không Ba?',
          dialogue_answer:
            "💡 Giải thích giản đơn: Họ cũng chẳng thích thất bại đâu con! Nhưng họ giống như đang mặc bộ đồ thể thao thun co giãn: thoải mái vận động, nếu lỡ té ngã thì tự đứng dậy phủi bụi rồi chạy tiếp. Họ hiểu thất bại không phải dấu chấm hết, nó chỉ là một chiếc 'la bàn' báo rằng: Cách làm cũ chưa đúng, cần đổi chiến lược mới!",
          metacognition_modeling:
            '🧠 Ba làm mẫu (Think-Aloud): Ba đánh dấu [*] (Cốt lõi) ở câu cuối: Thất bại chỉ là dữ liệu phản hồi (feedback), không phải là bản án kết tội con người mình!',
        },
        student_reflection: {
          selected_symbols: ['*'],
          thought_note: '',
        },
      },
      {
        chunk_id: 'chunk-3',
        order: 3,
        title: 'Chặng 3: Chuyển đổi lời tự trò chuyện trong đầu (Self-Talk)',
        original_text:
          "Sự khác biệt lớn nhất giữa hai kiểu tư duy nằm ở câu nói em tự nói với chính mình (**Self-Talk**). Thay vì than thở: 'Mình không có **năng khiếu** môn này', người tư duy phát triển sẽ tự nhủ: 'Mình **chưa giỏi** môn này, mình cần luyện tập thêm bằng cách khác'.",
        han_viet_Popup: [
          {
            term: 'Self-Talk',
            formula: 'Thuật ngữ tâm lý học nhận thức',
            meaning:
              'Lời tự trò chuyện nội tâm — những suy nghĩ, câu nói thầm kín ta tự đối thoại với bộ não của mình mỗi ngày.',
            english_anchor: 'Inner Dialogue / Self-Talk',
          },
          {
            term: 'Năng khiếu',
            formula: 'Năng (khả năng) + Khiếu (lỗ hổng bộc lộ thiên bẩm)',
            meaning:
              'Khả năng tự nhiên sẵn có ở một lĩnh vực nào đó, nhưng nếu không mài giũa rèn luyện thì cũng sẽ bị thui chột.',
            english_anchor: 'Innate Talent / Gift',
          },
        ],
        feynman_explanation: {
          dialogue_question:
            '🤔 Hỏi xoáy: Con có thể tự chuyển từ Tư duy cố định sang Tư duy phát triển được không Ba?',
          dialogue_answer:
            "💡 Giải thích giản đơn: Hoàn toàn được chứ con! Hãy tưởng tượng trong đầu con có một chiếc đĩa hát. Mỗi khi thấy đĩa phát bài 'Game rác quá, mình dở tệ', con hãy bấm dừng lại và đổi sang đĩa mới: 'Ồ, hố sâu chỗ này! Lần sau mình căn giờ nhảy sớm 1 giây là vượt qua ngay!'. Đổi câu thoại là đổi cả tương lai!",
          metacognition_modeling:
            '🧠 Ba làm mẫu (Think-Aloud): Ký hiệu [KL] (Kết luận): Đừng tin mọi suy nghĩ tiêu cực thoảng qua trong đầu. Mình hoàn toàn có thể tự đổi kịch bản suy nghĩ của chính mình!',
        },
        student_reflection: {
          selected_symbols: ['KL'],
          thought_note: '',
        },
      },
    ],
    evaluating: {
      qar_questions: [
        {
          type: 'right_there',
          level_label: 'Trực tiếp',
          question:
            'Theo bài đọc, người có Tư duy cố định tin rằng tài năng và trí thông minh đến từ đâu?',
          hint: 'Đọc lại Chặng 1, câu đầu tiên: họ nghĩ tài năng có sẵn hay do rèn luyện?',
        },
        {
          type: 'think_search',
          level_label: 'Suy ngẫm & Ghép nối',
          question:
            "Sự khác biệt căn bản trong cách nhìn nhận về 'thất bại' giữa người có Tư duy cố định và người có Tư duy phát triển là gì?",
          hint: "So sánh hình ảnh 'bản án kết tội' ở Chặng 1 và 'thông tin quý giá/la bàn' ở Chặng 2.",
        },
        {
          type: 'author_and_me',
          level_label: 'Liên hệ bản thân',
          question:
            'Trong tình huống nào gần đây (học tập, thể thao, chơi game) em nhận thấy mình đã có suy nghĩ của Tư duy cố định? Em sẽ đổi lời tự trò chuyện (Self-Talk) đó ra sao?',
          hint: "Thử đổi từ câu 'Mình dở môn này quá' sang câu 'Mình CHƯA... và mình cần...'.",
        },
      ],
      mindmap_matrix: [
        {
          category: 'Tư duy cố định (Fixed Mindset)',
          prompt:
            'Chiếc áo giáp sắt chật chội: Sợ sai, né tránh thử thách, xem thất bại là bản án phủ nhận bản thân.',
          sample_keywords:
            'Chiếc áo giáp sắt chật chội: Sợ sai, né tránh thử thách, xem thất bại là bản án phủ nhận bản thân.',
        },
        {
          category: 'Tư duy phát triển (Growth Mindset)',
          prompt:
            'Bộ đồ thể thao thoải mái: Xem thất bại là dữ liệu quý giá để học hỏi, mọi kỹ năng đều rèn luyện được.',
          sample_keywords:
            'Bộ đồ thể thao thoải mái: Xem thất bại là dữ liệu quý giá để học hỏi, mọi kỹ năng đều rèn luyện được.',
        },
        {
          category: 'Lời tự thoại (Self-Talk)',
          prompt:
            "Đổi từ 'Mình không có năng khiếu' thành 'Mình CHƯA làm được, cần tìm thêm chiến lược khác'.",
          sample_keywords:
            "Đổi từ 'Mình không có năng khiếu' thành 'Mình CHƯA làm được, cần tìm thêm chiến lược khác'.",
        },
      ],
      reflection_321: {
        three_learned: [
          'Tư duy cố định sợ bị đánh giá và chỉ thích làm việc dễ.',
          'Tư duy phát triển tập trung vào tiến bộ và rèn luyện kỹ năng qua thời gian.',
          'Thất bại là bài học chỉ đường, không phải bản án.',
        ],
        two_surprises: [
          'Tư duy cố định lo chứng minh bản thân; Tư duy phát triển tập trung vào việc học hỏi.',
          'Chỉ cần thay đổi một câu nói trong đầu (Self-Talk), ta có thể đổi từ bỏ cuộc sang kiên trì tiếp tục.',
        ],
        one_traffic_light: {
          status: 'green',
          question:
            'Lắng nghe lời nói nội tâm của mình mỗi ngày và chủ động thay thế câu nói cố định bằng câu nói phát triển.',
        },
      },
      takeaway_sentence:
        'Tư duy cố định đóng khung tiềm năng — Tư duy phát triển mở ra vô hạn cơ hội học hỏi!',
    },
  },

  // ===========================================================================
  // BÀI NỀN TẢNG 4: THẤT BẠI LÀ 'DẤU CHẤM HẾT' HAY 'TÍN HIỆU ĐỂ NHÌN LẠI MÌNH'?
  // ===========================================================================
  {
    id: 'mindset-giai-ma-that-bai',
    slug: 'mindset-giai-ma-that-bai',
    article_type: 'metacognition',
    category: 'metacognition',
    subject: 'Kỹ năng sống',
    grade: 7,
    title: "Mindset - Bài 4: Thất Bại Là 'Dấu Chấm Hết' Hay 'Tín Hiệu Để Nhìn Lại Mình'?",
    subtitle:
      'Giải mã cảm xúc khi gặp thất bại hay làm bài sai: không coi thất bại là "Game-Over" dán nhãn bản thân, mà xem đó là "tín hiệu dữ liệu" của bản đồ GPS để điều chỉnh chiến lược và tiến bộ.',
    target_time_minutes: 25,
    planning: {
      active_recall_question:
        'Khi con bị điểm kém hoặc làm sai một bài tập khó, cảm xúc đầu tiên xuất hiện trong đầu con là gì?',
      prediction_prompt:
        "Con thường nghĩ việc làm sai đó là do bản thân mình 'dở tệ' bẩm sinh, hay do 'chiến lược làm bài' của mình chưa đúng?",
    },
    chunks: [
      {
        chunk_id: 'chunk-1',
        order: 1,
        title: "Chặng 1: Thất bại không phải là dấu chấm hết, không phải là 'Game-Over'",
        original_text:
          "Khi gặp một kết quả không như ý — như điểm số kém hay bị thua trong một trận thi đấu — người mang tư duy cố định thường coi đó là **'dấu chấm hết'**, một kết luận rằng bản thân kém cỏi. Tuy nhiên, người có tư duy phát triển hiểu rằng thất bại không **dán nhãn** giá trị con người em. Nó chỉ đơn giản báo hiệu rằng cách làm hiện tại chưa mang lại hiệu quả và em cần điều chỉnh.",
        han_viet_Popup: [
          {
            term: 'Dấu chấm hết',
            formula: 'Dấu + Chấm + Hết',
            meaning:
              'Suy nghĩ tuyệt vọng cho rằng mọi chuyện đã kết thúc hoàn toàn, không còn cơ hội để sửa chữa hay làm lại.',
            english_anchor: 'Dead End / Game Over',
          },
          {
            term: 'Dán nhãn',
            formula: 'Dán (gắn chặt) + Nhãn (mác đánh dấu)',
            meaning:
              "Vội vàng đưa ra kết luận đóng khung, gán cho bản thân hoặc người khác một tính chất cố định (ví dụ: 'mình là kẻ dở tệ').",
            english_anchor: 'Labeling / Stereotyping',
          },
        ],
        feynman_explanation: {
          dialogue_question:
            "🤔 Hỏi xoáy: Khi làm sai bài, con có thấy mình như bị dán nhãn 'dở tệ' không?",
          dialogue_answer:
            "💡 Giải thích giản đơn: Tưởng tượng con đang đi xe theo bản đồ GPS trên điện thoại. Khi con lỡ quẹo nhầm đường, ứng dụng GPS đâu có mắng con 'Sao ngốc thế!' rồi tự tắt máy đâu! Nó chỉ bình tĩnh phát tín hiệu: 'Đang tính toán lại tuyến đường!'. Thất bại cũng y hệt vậy con à, đó chỉ là chiếc bản đồ GPS đang nhắc con rẽ sang một hướng đi mới thôi!",
          metacognition_modeling:
            "🧠 Ba làm mẫu (Think-Aloud): Khi đọc đoạn này, ba gắn ký hiệu [!] (Bất ngờ) và [C] (Kết nối): Thất bại không phải là bảng thông báo 'Game Over' đóng cửa trò chơi, mà chỉ là tín hiệu nhắc mình đổi hướng lái xe!",
        },
        student_reflection: {
          selected_symbols: ['!', 'C'],
          thought_note: '',
        },
      },
      {
        chunk_id: 'chunk-2',
        order: 2,
        title: 'Chặng 2: Làm sai là tín hiệu dữ liệu giúp điều chỉnh chiến lược',
        original_text:
          "Một điểm số chưa tốt không phải là đòn trừng phạt, mà là một **'tín hiệu dữ liệu'** vô cùng quý giá. Nó chỉ ra chính xác lỗ hổng kiến thức hoặc phương pháp ôn tập chưa đúng. Thay vì trốn tránh hay tức giận, người có tư duy phát triển phân tích lỗi sai để tìm ra **chiến lược** làm bài tốt hơn cho lần sau.",
        han_viet_Popup: [
          {
            term: 'Tín hiệu dữ liệu',
            formula: 'Tín hiệu (dấu hiệu báo trước) + Dữ liệu (thông tin thu thập)',
            meaning:
              'Thông tin thực tế khách quan thu được qua kết quả làm bài để phân tích và rút ra manh mối cải thiện.',
            english_anchor: 'Data Signal / Feedback',
          },
          {
            term: 'Chiến lược',
            formula: 'Chiến (đấu tranh, hành động) + Lược (kế sách, phương lược)',
            meaning:
              'Kế hoạch hành động và phương pháp thông minh được chuẩn bị có chủ đích để đạt được mục tiêu.',
            english_anchor: 'Strategy',
          },
        ],
        feynman_explanation: {
          dialogue_question:
            '🤔 Hỏi xoáy: Làm bài tập bị sai thì có gì quý giá mà bảo là dữ liệu hả Ba?',
          dialogue_answer:
            "💡 Giải thích giản đơn: Giống hệt như khi con chơi game nhập vai vậy! Khi nhân vật của con bị sập bẫy và thua trận, trò chơi không bảo con hãy bỏ cuộc đi. Trò chơi đang tặng con một 'mẹo qua màn' (hint) cực kỳ rõ ràng: Lần sau đến đúng chỗ này thì né ra hoặc nhảy lên! Nhận bài kiểm tra sai, chúng mình cùng làm nhà điều tra để giải mã xem 'tín hiệu dữ liệu' đang chỉ cho con lỗ hổng nào nhé!",
          metacognition_modeling:
            "🧠 Ba làm mẫu (Think-Aloud): Ba đánh dấu [*] (Cốt lõi) ở cụm 'tín hiệu dữ liệu': Điểm kém là thông tin dẫn đường (data), không phải chiếc roi trừng phạt giá trị của con!",
        },
        student_reflection: {
          selected_symbols: ['*'],
          thought_note: '',
        },
      },
      {
        chunk_id: 'chunk-3',
        order: 3,
        title: 'Chặng 3: Biến cảm giác dằn vặt thành hành động tiến bộ',
        original_text:
          "Sự **dằn vặt** và tự trách chỉ làm tiêu tốn năng lượng của trí não mà không giúp giải quyết vấn đề. Khi nhận diện được thất bại chỉ là tín hiệu nhìn lại, em hãy chủ động đặt câu hỏi **phản tư**: 'Lần sau mình sẽ thay đổi bước nào? Mình cần sự hỗ trợ từ ai?'. Chính hành động chủ động này sẽ biến mọi sai lầm thành bệ phóng cho sự trưởng thành.",
        han_viet_Popup: [
          {
            term: 'Dằn vặt',
            formula: 'Từ láy miêu tả tâm lý',
            meaning:
              'Tự dằn xé, giày vò và trách móc bản thân liên tục trong tâm trí mà không tạo ra bất kỳ hành động sửa chữa nào.',
            english_anchor: 'Self-blame / Guilt',
          },
          {
            term: 'Phản tư',
            formula: 'Phản (quay ngược lại) + Tư (suy nghĩ, tư duy)',
            meaning:
              'Tự soi rọi, nhìn nhận lại suy nghĩ và hành động của bản thân một cách tỉnh táo để đúc kết bài học.',
            english_anchor: 'Self-Reflection',
          },
        ],
        feynman_explanation: {
          dialogue_question:
            '🤔 Hỏi xoáy: Lỡ làm sai mà buồn bã, ân hận thì có sao đâu Ba?',
          dialogue_answer:
            '💡 Giải thích giản đơn: Nếu con vô tình làm đổ một cốc nước lênh láng ra bàn, con có ngồi khóc hay quát mắng chiếc cốc thì nước cũng chẳng tự khô được! Cách thông minh nhất là gì? Lấy ngay chiếc khăn lau sạch nước và đặt lại cốc cẩn thận hơn. Sửa sai trong học tập cũng nhẹ nhàng và thực tế y như việc cầm khăn lau bàn vậy!',
          metacognition_modeling:
            "🧠 Ba làm mẫu (Think-Aloud): Ký hiệu [KL] (Kết luận): Đừng lãng phí 1 giây nào để tự trách móc. Hãy chuyển toàn bộ năng lượng đó thành danh sách 'chìa khóa hành động sửa sai'!",
        },
        student_reflection: {
          selected_symbols: ['KL'],
          thought_note: '',
        },
      },
    ],
    evaluating: {
      qar_questions: [
        {
          type: 'right_there',
          level_label: 'Trực tiếp',
          question:
            "Theo bài đọc, người có tư duy phát triển coi thất bại là điều gì thay vì coi đó là 'dấu chấm hết'?",
          hint: 'Nhìn vào Chặng 1 và Chặng 2: Thất bại là tín hiệu dữ liệu của cái gì?',
        },
        {
          type: 'think_search',
          level_label: 'Suy ngẫm & Ghép nối',
          question:
            'Tại sao việc tự dằn vặt và trách móc bản thân khi làm sai lại không giúp ích cho việc tiến bộ?',
          hint: 'Đọc lại Chặng 3 và liên tưởng đến ví dụ chiếc cốc nước bị đổ của Feynman.',
        },
        {
          type: 'author_and_me',
          level_label: 'Liên hệ bản thân',
          question:
            'Lần tới khi làm sai một bài toán khó hoặc bị điểm chưa như ý, con sẽ tự nói với bản thân câu gì đầu tiên?',
          hint: "Em có nhớ đến câu nói 'Đang tính toán lại tuyến đường' của bản đồ GPS không?",
        },
      ],
      mindmap_matrix: [
        {
          category: 'Khi gặp thất bại / điểm kém',
          prompt: "Không phải 'Game Over' hay dấu chấm hết dán nhãn bản thân kém cỏi.",
          sample_keywords:
            "Không phải 'Game Over' hay dấu chấm hết dán nhãn bản thân kém cỏi.",
        },
        {
          category: 'Bản chất của lỗi sai',
          prompt:
            "Là 'tín hiệu dữ liệu' giống như GPS báo: 'Đang tính toán lại tuyến đường!'",
          sample_keywords:
            "Là 'tín hiệu dữ liệu' giống như GPS báo: 'Đang tính toán lại tuyến đường!'",
        },
        {
          category: 'Hành động thông minh',
          prompt:
            "Dừng dằn vặt vô ích — lập tức cầm 'khăn lau bàn' để điều chỉnh chiến lược mới.",
          sample_keywords:
            "Dừng dằn vặt vô ích — lập tức cầm 'khăn lau bàn' để điều chỉnh chiến lược mới.",
        },
      ],
      reflection_321: {
        three_learned: [
          'Thất bại không định nghĩa giá trị con người em.',
          'Điểm số chưa tốt là tín hiệu dữ liệu chỉ ra lỗ hổng phương pháp để sửa chữa.',
          'Sửa sai nhẹ nhàng và thực tế như việc lấy khăn lau cốc nước bị đổ.',
        ],
        two_surprises: [
          'Ứng dụng GPS không bao giờ chê con người ngốc, nó chỉ tính lại lộ trình mới.',
          'Tự trách bản thân chỉ làm hao tổn pin năng lượng của bộ não mà không làm bài toán đúng lên được.',
        ],
        one_traffic_light: {
          status: 'green',
          question:
            "Mỗi khi làm bài sai, em sẽ mỉm cười như chiếc máy GPS: 'Đang tính lại chiến lược mới!' rồi bắt tay vào sửa ngay.",
        },
      },
      takeaway_sentence:
        'Thất bại không định nghĩa con người em. Nó không phải là dấu chấm hết, mà là tín hiệu dữ liệu báo hiệu chiếc bản đồ GPS đang giúp em điều chỉnh chiến lược để chạm tới thành công!',
    },
  },

  // ===========================================================================
  // BÀI NỀN TẢNG 6: SỨC MẠNH KỲ DIỆU CỦA CHỮ 'CHƯA'
  // ===========================================================================
  {
    id: 'mindset-suc-manh-chu-chua',
    slug: 'mindset-suc-manh-chu-chua',
    article_type: 'metacognition',
    category: 'metacognition',
    subject: 'Kỹ năng sống',
    grade: 7,
    title: "Mindset – Bài 6: Sức Mạnh Kỳ Diệu Của Chữ 'CHƯA'",
    subtitle:
      'Khám phá chiếc chìa khóa ngôn ngữ chuyển đổi trạng thái não bộ từ "đóng sập / bế tắc" sang "đang trên hành trình tiến bộ", trao lại quyền kiểm soát tương lai cho chính em.',
    target_time_minutes: 25,
    planning: {
      active_recall_question:
        "Khi đối mặt với một kỹ năng khó (như bơi lội, chơi một nhạc cụ, hoặc giải một bài toán hóc búa), phản xạ đầu tiên của em có phải là buột miệng nói: 'Em không làm được' không?",
      prediction_prompt:
        "Em thử đoán xem điều gì kỳ diệu sẽ xảy ra bên trong bộ não nếu em gắn thêm đúng một từ 'CHƯA' vào ngay sau câu 'Em không làm được'?",
    },
    chunks: [
      {
        chunk_id: 'chunk-1',
        order: 1,
        title: "Chặng 1: Từ 'Không làm được' — Cánh cửa bị khóa chặt",
        original_text:
          "Khi em thốt lên câu: 'Em không làm được bài này' hay 'Em không có năng khiếu vẽ', bộ não của em sẽ lập tức **đóng sập** lại. Nó phát đi **tín hiệu** rằng mọi chuyện đã kết thúc, không còn hy vọng gì nữa và em nên bỏ cuộc ngay lập tức.",
        han_viet_Popup: [
          {
            term: 'Đóng sập',
            formula: 'Động từ hình ảnh',
            meaning:
              'Hành động khép lại đột ngột và dứt khoát, ngắt hoàn toàn cơ hội suy nghĩ hay tìm tòi cách giải quyết.',
            english_anchor: 'Shut Down / Slam Shut',
          },
          {
            term: 'Tín hiệu',
            formula: 'Tín (tin tức, dấu hiệu) + Hiệu (nhận biết)',
            meaning:
              'Thông điệp hay mệnh lệnh truyền đi trong mạng lưới thần kinh điều khiển hành vi của não bộ.',
            english_anchor: 'Signal / Command',
          },
        ],
        feynman_explanation: {
          dialogue_question:
            "🤔 Hỏi xoáy: Nói một câu 'không làm được' thôi mà nghe nguy hiểm vậy sao Ba?",
          dialogue_answer:
            "💡 Giải thích giản đơn: Nói câu 'Tôi không làm được' giống hệt như việc con tự tay khóa chặt then cửa phòng lại rồi tiện tay vứt luôn chiếc chìa khóa qua cửa sổ vậy! Bộ não con cực kỳ nghe lời con; khi con phát lệnh bảo 'bó tay rồi', bộ não sẽ lập tức tắt nguồn và đình công, không chịu suy nghĩ thêm một giây nào nữa!",
          metacognition_modeling:
            '🧠 Ba làm mẫu (Think-Aloud): Khi đọc đoạn này, ba gắn ký hiệu [!] (Bất ngờ) và [?] (Cảnh báo): Lời nói ra có sức mạnh điều khiển não bộ. Câu nói tiêu cực là chiếc khóa tự giam hãm chính mình!',
        },
        student_reflection: {
          selected_symbols: ['!', '?'],
          thought_note: '',
        },
      },
      {
        chunk_id: 'chunk-2',
        order: 2,
        title: "Chặng 2: Thần chú tâm lý: Thêm một chữ 'CHƯA'",
        original_text:
          "Thay vì tự dán nhãn bế tắc, hãy thêm một từ **kỳ diệu**: 'Mình **CHƯA** làm được'. Chữ **'CHƯA'** ngay lập tức mở ra cánh cửa của hy vọng và sự tiến bộ. Nó nhắc nhở em rằng em chỉ đang ở trên **hành trình** học hỏi, và với thời gian cùng nỗ lực đúng, em hoàn toàn sẽ làm được.",
        han_viet_Popup: [
          {
            term: 'Kỳ diệu',
            formula: 'Kỳ (lạ lùng, đặc biệt) + Diệu (khéo léo, sâu xa)',
            meaning:
              'Tạo ra sự biến chuyển phi thường, mang lại kết quả bất ngờ vượt ngoài sức tưởng tượng.',
            english_anchor: 'Magical / Miraculous',
          },
          {
            term: 'Hành trình',
            formula: 'Hành (đi lại, bước đi) + Trình (quãng đường, lộ trình)',
            meaning:
              'Quá trình tiến bước qua từng chặng để đạt tới mục tiêu, đòi hỏi thời gian và sự kiên trì.',
            english_anchor: 'Journey / Process',
          },
        ],
        feynman_explanation: {
          dialogue_question:
            "🤔 Hỏi xoáy: Chỉ đổi thêm đúng một chữ 'chưa' thôi mà có sức mạnh lớn vậy sao Ba?",
          dialogue_answer:
            "💡 Giải thích giản đơn: Sức mạnh cực kỳ lớn con à! Khi thêm chữ 'CHƯA' vào câu nói ('Em chưa làm được bài này'), con đang cắm chiếc chìa khóa vào ổ khóa. Chỉ cần vặn nhẹ là cánh cửa cơ hội lại mở toang ra! Chữ 'CHƯA' thay đổi hoàn toàn trạng thái tâm trí của con: từ chỗ 'dừng cuộc chơi' chuyển sang 'mình đang trên đường đi tới đích'!",
          metacognition_modeling:
            "🧠 Ba làm mẫu (Think-Aloud): Ba đánh dấu [*] (Cốt lõi) và [C] (Kết nối): Chữ 'CHƯA' chính là câu thần chú tâm lý chuyển từ bế tắc (Dead End) sang tiến trình (In Progress) trong tích tắc!",
        },
        student_reflection: {
          selected_symbols: ['*', 'C'],
          thought_note: '',
        },
      },
      {
        chunk_id: 'chunk-3',
        order: 3,
        title: "Chặng 3: Biến chữ 'CHƯA' thành thói quen hàng ngày",
        original_text:
          "Bất cứ khi nào em gặp **rào cản** trong học tập hay cuộc sống, hãy tập thói quen nhắc nhở bản thân: 'Bây giờ mình chưa giỏi, nhưng nếu luyện tập mỗi ngày, mình sẽ ngày càng tốt hơn'. Chữ 'CHƯA' trao cho em **quyền kiểm soát** tương lai của chính mình.",
        han_viet_Popup: [
          {
            term: 'Rào cản',
            formula: 'Rào (ngăn chặn) + Cản (chặn lại)',
            meaning:
              'Chướng ngại vật hoặc khó khăn tạm thời xuất hiện cản bước tiến của mình.',
            english_anchor: 'Barrier / Obstacle',
          },
          {
            term: 'Quyền kiểm soát',
            formula: 'Quyền (thẩm quyền) + Kiểm (xem xét) + Soát (nắm bắt, trông coi)',
            meaning:
              'Khả năng tự mình làm chủ suy nghĩ, hành động và quyết định kết quả tương lai của chính bản thân.',
            english_anchor: 'Locus of Control / Autonomy',
          },
        ],
        feynman_explanation: {
          dialogue_question:
            '🤔 Hỏi xoáy: Làm sao để con nhớ dùng chữ này mỗi khi gặp chuyện khó?',
          dialogue_answer:
            "💡 Giải thích giản đơn: Giống như con đang leo núi vậy! Khi ngước lên thấy đỉnh núi còn ở xa, chưa lên tới đỉnh đâu có nghĩa là con bị ngã hay thất bại; điều đó chỉ đơn giản có nghĩa là con cần bước tiếp thêm vài trăm bước nữa thôi! Từ hôm nay, mỗi lần nghe con dùng chữ 'CHƯA' khi gặp bài khó, Ba sẽ mỉm cười và cực kỳ tự hào về tinh thần chiến binh của con!",
          metacognition_modeling:
            '🧠 Ba làm mẫu (Think-Aloud): Ký hiệu [KL] (Kết luận): Đừng vội phán xét kết quả ở thời điểm hiện tại. Tương lai nằm trong tay con nếu con kiên trì tiến thêm từng bước nhỏ!',
        },
        student_reflection: {
          selected_symbols: ['KL'],
          thought_note: '',
        },
      },
    ],
    evaluating: {
      qar_questions: [
        {
          type: 'right_there',
          level_label: 'Trực tiếp',
          question:
            "Theo bài đọc, việc thốt lên câu 'Em không làm được' được ví với hành động nào đối với cánh cửa?",
          hint: 'Đọc lại Chặng 1 và hình ảnh Feynman giải thích về chiếc chìa khóa phòng.',
        },
        {
          type: 'think_search',
          level_label: 'Suy ngẫm & Ghép nối',
          question:
            "Tại sao việc gắn thêm từ 'CHƯA' lại có thể chuyển hóa trạng thái của não bộ từ bế tắc sang hy vọng?",
          hint: "So sánh hai trạng thái ở Chặng 2: trạng thái 'dừng lại / khóa cửa' khác gì với trạng thái 'đang trên đường đi / cắm chìa khóa'?",
        },
        {
          type: 'author_and_me',
          level_label: 'Liên hệ bản thân',
          question:
            "Hôm nay hoặc tuần này có bài tập, môn học hay kỹ năng nào em từng nghĩ 'mình không làm được'? Em hãy viết lại câu đó thật trọn vẹn với chữ 'CHƯA'?",
          hint: "Mẫu câu gợi ý: 'Hiện tại mình CHƯA làm được việc..., nhưng nếu mình thử... thì mình sẽ tiến bộ'.",
        },
      ],
      mindmap_matrix: [
        {
          category: "Khi nói 'Không làm được'",
          prompt:
            'Não bộ đóng sập cửa, khóa chặt then và ném chìa khóa đi — rơi vào bế tắc.',
          sample_keywords:
            'Não bộ đóng sập cửa, khóa chặt then và ném chìa khóa đi — rơi vào bế tắc.',
        },
        {
          category: "Sức mạnh của chữ 'CHƯA'",
          prompt:
            'Cắm chìa khóa vào ổ, mở ra cánh cửa hy vọng và khẳng định mình đang trên hành trình tiến bộ.',
          sample_keywords:
            'Cắm chìa khóa vào ổ, mở ra cánh cửa hy vọng và khẳng định mình đang trên hành trình tiến bộ.',
        },
        {
          category: 'Hành động rèn luyện mỗi ngày',
          prompt:
            "Biến chữ 'CHƯA' thành câu cửa miệng khi leo núi: Chưa đến đỉnh nghĩa là chỉ cần bước tiếp!",
          sample_keywords:
            "Biến chữ 'CHƯA' thành câu cửa miệng khi leo núi: Chưa đến đỉnh nghĩa là chỉ cần bước tiếp!",
        },
      ],
      reflection_321: {
        three_learned: [
          "Nói 'Không làm được' là tự tay khóa sập cánh cửa hoạt động của não bộ.",
          "Chữ 'CHƯA' là chiếc chìa khóa thần kỳ mở toang cơ hội học hỏi.",
          "Chữ 'CHƯA' nhắc nhở em đang ở trên hành trình, chưa xong không có nghĩa là thất bại.",
        ],
        two_surprises: [
          'Bộ não rất biết nghe lời: nếu ta bảo không được thì nó sẽ tắt nguồn nghỉ ngơi luôn.',
          "Chữ 'CHƯA' biến rào cản tuyệt vọng thành hành trình hy vọng và trao lại quyền kiểm soát tương lai.",
        ],
        one_traffic_light: {
          status: 'green',
          question:
            "Gắn chữ 'CHƯA' vào mọi câu nói bế tắc của mình từ hôm nay để luôn sẵn sàng bước tiếp.",
        },
      },
      takeaway_sentence:
        "Chữ 'CHƯA' là chìa khóa thần kỳ giúp em chuyển mọi bế tắc thành hành trình tiến bộ!",
    },
  },

  // ===========================================================================
  // BÀI NỀN TẢNG 7: CỞI BỎ NHÃN DÁN VÀ TẬP TRUNG VÀO QUÁ TRÌNH
  // ===========================================================================
  {
    id: 'mindset-coi-bo-nhan-dan',
    slug: 'mindset-coi-bo-nhan-dan',
    article_type: 'metacognition',
    category: 'metacognition',
    subject: 'Kỹ năng sống',
    grade: 7,
    title: 'Mindset – Bài 7: Cởi Bỏ Nhãn Dán Và Tập Trung Vào Quá Trình',
    subtitle:
      'Nhận diện chiếc bẫy tâm lý của các "nhãn dán" (dù khen hay chê), rèn luyện sự tự tin bền vững qua Quá trình (Process Praise) và nhìn nhận bản thân như một cái cây đang lớn mỗi ngày.',
    target_time_minutes: 25,
    planning: {
      active_recall_question:
        "Em có thích được người khác khen 'Con thông minh quá' không? Em có từng sợ rằng nếu lần sau mình làm bài sai thì sẽ bị mọi người coi là hết thông minh không?",
      prediction_prompt:
        "Em thử nghĩ xem tại sao việc tập trung vào 'sự nỗ lực và quá trình học hỏi' lại giúp ta tự tin, vững vàng hơn rất nhiều so với việc chỉ bám víu vào lời khen tài năng bẩm sinh?",
    },
    chunks: [
      {
        chunk_id: 'chunk-1',
        order: 1,
        title: 'Chặng 1: Bẫy tâm lý của các nhãn dán',
        original_text:
          "Khi em bị **dán nhãn** — dù là nhãn xấu ('dở toán', 'vụng về') hay nhãn tốt ('thông minh', 'thiên tài') — em đều rất dễ bị **mắc kẹt**. Nhãn xấu làm em tự ti không dám thử sức. Nhãn tốt lại tạo ra áp lực vô hình, khiến em sợ làm sai sẽ đánh mất đi danh hiệu 'thông minh' trong mắt người khác.",
        han_viet_Popup: [
          {
            term: 'Dán nhãn',
            formula: 'Dán (gắn chặt) + Nhãn (mác đánh dấu)',
            meaning:
              'Hành động vội vàng gán ghép cho bản thân hoặc người khác một tên gọi cố định, biến đặc điểm tạm thời thành tính chất vĩnh viễn.',
            english_anchor: 'Labeling',
          },
          {
            term: 'Mắc kẹt',
            formula: 'Từ ghép tượng hình/tâm lý',
            meaning:
              'Rơi vào tình thế bị giam hãm tâm lý, không dám hành động hoặc không tìm thấy lối thoát để phát triển bản thân.',
            english_anchor: 'Trapped / Stuck',
          },
        ],
        feynman_explanation: {
          dialogue_question:
            '🤔 Hỏi xoáy: Được khen thông minh mà cũng có nguy cơ bị mắc kẹt sao Ba?',
          dialogue_answer:
            "💡 Giải thích giản đơn: Nhãn dán 'Thông minh' giống hệt như một chiếc mũ bảo hiểm làm bằng pha lê quý giá vậy con! Lúc nào con cũng nơm nớp sợ mũ bị vỡ, nên con chẳng dám chạy nhảy, đá bóng hay leo núi khám phá thế giới xung quanh. Khen thông minh dễ làm con nghĩ mình không cần cố gắng nữa, hoặc làm con sợ bài khó vì sợ lộ ra mình không hoàn hảo!",
          metacognition_modeling:
            "🧠 Ba làm mẫu (Think-Aloud): Khi đọc đoạn này, ba gắn ký hiệu [!] (Bất ngờ) và [?] (Cảnh báo): Chiếc nhãn 'thông minh' tưởng là phần thưởng, hóa ra lại có thể biến thành chiếc lồng giam hãm sự dũng cảm bước vào thử thách!",
        },
        student_reflection: {
          selected_symbols: ['!', '?'],
          thought_note: '',
        },
      },
      {
        chunk_id: 'chunk-2',
        order: 2,
        title: 'Chặng 2: Tập trung vào Quá trình (Process Praise)',
        original_text:
          'Giá trị thực sự và niềm tự hào **bền vững** không đến từ nhãn dán, mà đến từ **Quá trình**: sự kiên trì, các chiến lược thông minh em đã thử và sự tiến bộ từng ngày của em. Khen ngợi quá trình (**Process Praise**) giúp em luôn chủ động và không sợ thử thách.',
        han_viet_Popup: [
          {
            term: 'Quá trình',
            formula: 'Quá (đi qua) + Trình (chặng đường, thứ tự)',
            meaning:
              'Toàn bộ chuỗi hành động nỗ lực, phương pháp và các bước đi thực tế để đạt tới kết quả.',
            english_anchor: 'Process',
          },
          {
            term: 'Bền vững',
            formula: 'Bền (lâu dài, dẻo dai) + Vững (chắc chắn, không lung lay)',
            meaning:
              'Giá trị có nội lực thực sự bên trong, tồn tại lâu dài và không dễ bị sụp đổ trước biến động bên ngoài.',
            english_anchor: 'Sustainable / Resilient',
          },
        ],
        feynman_explanation: {
          dialogue_question:
            '🤔 Hỏi xoáy: Vậy từ nay Ba nên khen con như thế nào mới đúng?',
          dialogue_answer:
            "💡 Giải thích giản đơn: Hãy tự hào về chiếc xe đạp do chính chân con đạp và những vết xước dũng cảm khi tập xe, chứ đừng chỉ tự hào vì chiếc cúp nhựa mua ngoài tiệm! Ba sẽ không khen 'Con thông minh quá' nữa, mà Ba sẽ tự hào bảo: 'Ba rất khâm phục vì con đã kiên trì ngồi thử tới 3 cách giải khác nhau cho bài toán hóc búa này!'.",
          metacognition_modeling:
            "🧠 Ba làm mẫu (Think-Aloud): Ba đánh dấu [*] (Cốt lõi) và [C] (Kết nối): Đổi mục tiêu từ 'chứng minh mình giỏi' sang 'tận hưởng quá trình học hỏi và sửa sai'!",
        },
        student_reflection: {
          selected_symbols: ['*', 'C'],
          thought_note: '',
        },
      },
      {
        chunk_id: 'chunk-3',
        order: 3,
        title: 'Chặng 3: Em là cái cây đang lớn, không phải chiếc hộp đóng tem',
        original_text:
          'Đừng bao giờ để bất kỳ ai hay bất kỳ điểm số nào dán nhãn **định nghĩa** con người em. Em không phải là một đồ vật cố định mang tem nhãn. Em là một **sinh thể sống**, một cái cây đang không ngừng vươn lên ra lá và lớn lên mỗi ngày nhờ nước ngọt của sự học hỏi.',
        han_viet_Popup: [
          {
            term: 'Sinh thể sống',
            formula: 'Sinh (sống, sinh sôi) + Thể (bản thể, cơ thể)',
            meaning:
              'Một cơ thể sống tự nhiên có khả năng thích nghi, tự tái tạo, học hỏi và không ngừng phát triển.',
            english_anchor: 'Living Organism',
          },
          {
            term: 'Định nghĩa',
            formula: 'Định (chốt lại, xác định) + Nghĩa (ý nghĩa, giá trị)',
            meaning:
              'Áp đặt một giới hạn hoặc phán quyết cố định về giá trị bản chất của một con người.',
            english_anchor: 'Define / Limit',
          },
        ],
        feynman_explanation: {
          dialogue_question:
            '🤔 Hỏi xoáy: Nghĩa là con sẽ tự do lớn lên theo cách của con đúng không Ba?',
          dialogue_answer:
            "💡 Giải thích giản đơn: Đúng vậy con yêu! Chiếc hộp carton nhựa cứng mới cần người ta dán chiếc tem 'Hàng dễ vỡ'. Còn con là một cây cổ thụ non; hôm nay có thể thân còn mảnh mai, nhưng cứ được bón phân tưới nước (nỗ lực học tập và rút kinh nghiệm) thì chắc chắn sẽ vươn tán rợp bóng mát! Hãy cởi bỏ mọi nhãn dán và tự tin lớn lên!",
          metacognition_modeling:
            '🧠 Ba làm mẫu (Think-Aloud): Ký hiệu [KL] (Kết luận): Con người là một quá trình liên tục tiến hóa (Growing organism). Không có điểm số hay lời phán xét nào có thể đóng khung tiềm năng của con!',
        },
        student_reflection: {
          selected_symbols: ['KL'],
          thought_note: '',
        },
      },
    ],
    evaluating: {
      qar_questions: [
        {
          type: 'right_there',
          level_label: 'Trực tiếp',
          question:
            "Theo lời giải thích Feynman trong bài đọc, nhãn dán 'Thông minh' được so sánh với đồ vật bằng thủy tinh/pha lê nào?",
          hint: 'Đọc lại Chặng 1, câu Ba ví von về chiếc mũ bảo hiểm.',
        },
        {
          type: 'think_search',
          level_label: 'Suy ngẫm & Ghép nối',
          question:
            'Tại sao việc khen ngợi quá trình và sự nỗ lực (Process Praise) lại giúp học sinh tự tin và vững vàng hơn là chỉ khen ngợi tài năng bẩm sinh?',
          hint: "Kết nối Chặng 1 và Chặng 2: Sự khác biệt giữa 'chiếc mũ pha lê sợ vỡ' và 'chiếc xe tự đạp có vết xước dũng cảm'.",
        },
        {
          type: 'author_and_me',
          level_label: 'Liên hệ bản thân',
          question:
            "Nếu trong lớp hoặc ở nhà có ai đó vô tình dán nhãn em là 'không có năng khiếu môn X', em sẽ tự nhủ với bản thân điều gì và chứng minh ngược lại bằng cách nào?",
          hint: "Em có nhớ hình ảnh 'cái cây đang lớn' cần được tưới nước học hỏi mỗi ngày ở Chặng 3 không?",
        },
      ],
      mindmap_matrix: [
        {
          category: 'Bẫy của nhãn dán',
          prompt:
            'Chiếc mũ pha lê sợ vỡ: Nhãn xấu gây tự ti, nhãn tốt tạo áp lực sợ làm sai mất danh hiệu.',
          sample_keywords:
            'Chiếc mũ pha lê sợ vỡ: Nhãn xấu gây tự ti, nhãn tốt tạo áp lực sợ làm sai mất danh hiệu.',
        },
        {
          category: 'Tập trung vào Quá trình',
          prompt:
            'Tự hào về sự kiên trì, các chiến lược đã thử và những bước tiến bộ thực tế mỗi ngày.',
          sample_keywords:
            'Tự hào về sự kiên trì, các chiến lược đã thử và những bước tiến bộ thực tế mỗi ngày.',
        },
        {
          category: 'Hình ảnh bản thân',
          prompt:
            'Là cái cây đang lớn không ngừng vươn tán — không phải chiếc hộp nhựa đóng tem cứng nhắc.',
          sample_keywords:
            'Là cái cây đang lớn không ngừng vươn tán — không phải chiếc hộp nhựa đóng tem cứng nhắc.',
        },
      ],
      reflection_321: {
        three_learned: [
          'Nhãn dán (dù khen hay chê) đều có thể biến thành chiếc bẫy làm ta mắc kẹt.',
          'Khen ngợi quá trình và chiến lược giúp xây dựng sự tự tin bền vững.',
          'Em là một sinh thể sống đang lớn lên, không ai có quyền dán nhãn định nghĩa em.',
        ],
        two_surprises: [
          "Được khen 'thông minh' đôi khi lại làm mình sợ thử sức với bài toán khó.",
          'Chiếc xe tự đạp và vết xẹo dũng cảm đáng tự hào hơn nhiều so với chiếc cúp nhựa mua ngoài tiệm.',
        ],
        one_traffic_light: {
          status: 'green',
          question:
            'Chủ động cởi bỏ mọi nhãn dán, tập trung tự hào về từng bước nỗ lực và kiên trì học hỏi mỗi ngày.',
        },
      },
      takeaway_sentence:
        'Đừng để nhãn dán định nghĩa em — Hãy để sự kiên trì và học hỏi vẽ nên tương lai của em!',
    },
  },

  // ===========================================================================
  // BÀI NỀN TẢNG 8: CÁI TÔI CỦA BẠN — BỨC TƯỢNG THẠCH CAO HAY NGƯỜI ĐI THÁM HIỂM?
  // ===========================================================================
  {
    id: 'mindset-cai-toi-buc-tuong-hay-tham-hiem',
    slug: 'mindset-cai-toi-buc-tuong-hay-tham-hiem',
    subject: 'Kỹ năng sống',
    grade: 7,
    title:
      'Mindset – Bài 8: Cái Tôi Của Bạn — Bức Tượng Thạch Cao Hay Người Đi Thám Hiểm?',
    subtitle:
      'Bài học cầu nối: Nhận diện cái tôi lành mạnh (Growth Ego), biết tách rời "Ý kiến của con" (mô hình Lego trên bàn) khỏi "Giá trị con người con" để sẵn sàng bước vào Tư duy phản biện (Critical Thinking).',
    target_time_minutes: 25,
    article_type: 'metacognition',
    category: 'metacognition',

    // PHA 1: PLANNING
    planning: {
      active_recall_question:
        'Khi một người bạn hay thầy cô chỉ ra điểm chưa đúng trong bài làm của con, cảm xúc đầu tiên thoáng qua trong đầu con là gì: hơi tự ái, muốn biện minh giải thích ngay lập tức, hay cảm thấy tò mò muốn biết mình sai ở đâu?',
      prediction_prompt:
        "Giữa một người lúc nào cũng cố tỏ ra mình 'luôn đúng' và một người sẵn sàng thốt lên 'Ồ, chỗ này mình chưa biết, cảm ơn bạn đã chỉ ra!', con cảm thấy nể phục ai hơn và vì sao?",
    },

    // PHA 2: MONITORING (3 Chặng đọc)
    chunks: [
      {
        chunk_id: 'chunk-1',
        order: 1,
        title: 'Chặng 1: Bức tượng thạch cao và nỗi sợ nứt vỡ',
        original_text:
          "Hãy tưởng tượng một bức tượng làm bằng thạch cao trắng muốt được đặt trên bục cao. Ai đi qua cũng trầm trồ khen ngợi: 'Bức tượng này đẹp quá, hoàn hảo quá!'. Thế nhưng, sâu bên trong, bức tượng luôn sống trong một nỗi kinh hoàng thầm kín: nó sợ mọi va chạm. Bởi vì nó làm bằng thạch cao giòn xốp, chỉ cần một cú va quệt nhẹ, một cơn gió mạnh làm lung lay hay một hòn sỏi vô tình ném trúng, lớp vỏ bóng bẩy ấy sẽ nứt toác và vỡ vụn. Trong tâm lý học, đây chính là hình ảnh ẩn dụ cho **'Cái tôi cố định' (Fixed Ego)**. Khi một người bị ám ảnh bởi danh nhãn 'mình là người thông minh, mình là học sinh giỏi', họ sẽ coi giá trị con người mình giống như bức tượng thạch cao ấy. Họ không dám thử sức với những bài toán lạ, không dám giơ tay phát biểu khi chưa chắc chắn 100%, và cực kỳ sợ bị người khác chê. Họ luôn phải gồng mình **phòng thủ tâm lý** và diễn vai 'người hoàn hảo', bởi vì đối với họ, mỗi lỗi sai không phải là bài học, mà là một vết nứt làm sụp đổ danh dự của bản thân.",
        feynman_explanation: {
          dialogue_question:
            'Bức tượng thạch cao sợ nhất điều gì xảy ra với mình vậy Ba?',
          dialogue_answer:
            'Giống hệt như một chiếc ly pha lê đắt tiền nhưng mỏng tang vậy con! Trông sang chảnh thật đấy, nhưng ai lỡ chạm nhẹ một cái là sợ vỡ toang. Suốt ngày phải nơm nớp lo che giấu chỗ mẻ thì làm sao mà vui vẻ chơi đùa được!',
          metacognition_modeling:
            "Mỏ neo đối thoại Ba - Con: 'Hồi bằng tuổi con, có lần ba làm sai một bài văn bị điểm thấp, ba xấu hổ giấu nhẹm đi vì sợ các bạn chê mình dở. Lúc đó ba chính là bức tượng thạch cao đấy! Giờ nghĩ lại, giấu dốt chỉ làm mình đứng yên một chỗ thôi con ạ.'",
        },
        han_viet_popups: [
          {
            term: 'Cái tôi',
            formula: 'Danh từ chỉ nhận thức bản thân (Ego)',
            meaning:
              'Nhận thức của con về bản thân, phẩm giá và vị trí của mình trong mắt người khác.',
            english_anchor: 'Ego / Self-concept',
          },
          {
            term: 'Phòng thủ tâm lý',
            formula: 'Phòng (giữ gìn, đề phòng) + Thủ (giữ vững) + Tâm lý',
            meaning:
              'Phản ứng tự vệ (tức giận, cãi cùn, đổ lỗi) khi cảm thấy bản thân bị chê bai hoặc đe dọa.',
            english_anchor: 'Psychological Defensiveness',
          },
        ],
        han_viet_Popup: [
          {
            term: 'Cái tôi',
            formula: 'Danh từ chỉ nhận thức bản thân (Ego)',
            meaning:
              'Nhận thức của con về bản thân, phẩm giá và vị trí của mình trong mắt người khác.',
            english_anchor: 'Ego / Self-concept',
          },
          {
            term: 'Phòng thủ tâm lý',
            formula: 'Phòng (giữ gìn, đề phòng) + Thủ (giữ vững) + Tâm lý',
            meaning:
              'Phản ứng tự vệ (tức giận, cãi cùn, đổ lỗi) khi cảm thấy bản thân bị chê bai hoặc đe dọa.',
            english_anchor: 'Psychological Defensiveness',
          },
        ],
      },
      {
        chunk_id: 'chunk-2',
        order: 2,
        title: 'Chặng 2: Người đi thám hiểm và đôi giày lấm bùn',
        original_text:
          "Ngược lại hoàn toàn với bức tượng thạch cao thụ động, hãy nhìn một **'Người đi thám hiểm'**. Họ không đứng yên trên bục để người khác chiêm ngưỡng. Họ khoác ba lô, xỏ đôi giày leo núi bền bỉ và bước vào khu rừng rậm của tri thức. Đôi giày của họ có thể dính đầy bùn đất, đầu gối họ có thể trầy xước vì vấp phải rễ cây, nhưng trên khuôn mặt họ luôn rạng rỡ sự tò mò và phấn khích. Người thám hiểm đại diện cho **'Cái tôi phát triển' (Growth Ego)**. Họ không cần chứng minh mình biết hết mọi thứ. Họ tự hào về đôi giày lấm bùn, vì đó là minh chứng cho thấy họ đang **dấn thân** hành động. Khi gặp một con đường cụt hay một cái bẫy sình lầy (tương tự như một bài kiểm tra điểm kém hay một lần thất bại), họ không ngồi sụp xuống khóc lóc rằng 'mình là kẻ vô dụng'. Họ rút sổ tay ra, đánh dấu vào bản đồ: 'Đường này không đi được, cần đổi hướng!'. Đối với người thám hiểm, sự thật và tri thức mới quan trọng hơn nhiều so với việc giữ cho bộ quần áo trắng tinh tươm.",
        feynman_explanation: {
          dialogue_question:
            'Người đi thám hiểm tự hào về điều gì trên đôi giày leo núi của họ?',
          dialogue_answer:
            'Một đôi giày chạy bộ càng cũ và lấm bùn thì chứng tỏ chủ nhân của nó là một tay chạy cự phách! Chẳng có ai đi chấm điểm vận động viên leo núi bằng việc đôi giày của họ có trắng tinh như lúc mới mua hay không cả.',
          metacognition_modeling:
            "Mỏ neo đối thoại Ba - Con: 'Mỗi lần con gặp bài toán khó mà dám nháp thử 3 cách khác nhau, dù chưa ra kết quả, con chính là người thám hiểm mang đôi giày dính bùn đấy. Ba tự hào vì sự dũng cảm bước đi của con hơn là điểm số tròn trĩnh mà không cần suy nghĩ!'",
        },
        han_viet_popups: [
          {
            term: 'Dấn thân',
            formula: 'Dấn (tiến tới, bước tới) + Thân (thân thể, bản thân)',
            meaning:
              'Sẵn sàng bước vào thử thách khó khăn để trải nghiệm, không sợ vất vả hay lấm lem.',
            english_anchor: 'Step Up / Venture In',
          },
          {
            term: 'Dẻo dai',
            formula: 'Tính từ chỉ sức bền bỉ',
            meaning:
              'Năng lực đứng dậy, hồi phục và tìm hướng đi mới sau khi gặp thất bại (Resilience).',
            english_anchor: 'Resilience',
          },
        ],
        han_viet_Popup: [
          {
            term: 'Dấn thân',
            formula: 'Dấn (tiến tới, bước tới) + Thân (thân thể, bản thân)',
            meaning:
              'Sẵn sàng bước vào thử thách khó khăn để trải nghiệm, không sợ vất vả hay lấm lem.',
            english_anchor: 'Step Up / Venture In',
          },
          {
            term: 'Dẻo dai',
            formula: 'Tính từ chỉ sức bền bỉ',
            meaning:
              'Năng lực đứng dậy, hồi phục và tìm hướng đi mới sau khi gặp thất bại (Resilience).',
            english_anchor: 'Resilience',
          },
        ],
      },
      {
        chunk_id: 'chunk-3',
        order: 3,
        title: "Chặng 3: Tách rời 'Ý kiến' khỏi 'Bản thân con'",
        original_text:
          "Đây chính là bí mật quan trọng nhất để con chuẩn bị bước sang rèn luyện **Tư duy phản biện**: Hãy học cách tách rời 'Ý kiến của con' ra khỏi 'Giá trị con người con'. Khi con phát biểu trong lớp, viết một đoạn văn, hay giải thích một hiện tượng, hãy tưởng tượng con vừa đặt một **'mô hình Lego'** lên bàn. Khối Lego đó là sản phẩm suy nghĩ của con ở thời điểm hiện tại. Nếu một người bạn hay thầy cô bước tới và nói: 'Chỗ này lắp ngược rồi, bánh xe này chưa khớp với trục', họ đang nói về khối Lego trên bàn, chứ họ hoàn toàn KHÔNG xúc phạm hay chê bai con người con! Người mang cái tôi bức tượng sẽ ôm chặt khối Lego, tự ái và hét lên: 'Bạn ghét mình đúng không?'. Nhưng người thám hiểm thông thái sẽ vui vẻ nói: 'Ồ, góc nhìn của bạn thú vị đấy! Để mình thử tháo mảnh ghép này ra lắp lại xem sao'. Đừng bao giờ làm người lính canh gác ngớ ngẩn dùng cả đời để bảo vệ một ý kiến sai chỉ vì sợ mất mặt. Biết lắng nghe, biết buông bỏ ý kiến chưa đúng để đón nhận sự thật mới chính là phong thái **khách quan** của một người có tư duy phản biện đỉnh cao.",
        feynman_explanation: {
          dialogue_question:
            "Vì sao nên xem 'Ý kiến của mình' giống như 'mô hình Lego đặt trên bàn'?",
          dialogue_answer:
            'Ý kiến của con giống như chiếc áo khoác con đang mặc. Nếu chiếc áo bị lấm một vết mực, con chỉ cần đem giặt hoặc đổi chiếc áo sạch hơn. Vết mực trên áo không bao giờ có thể biến con người con thành xấu xí hay vô dụng được!',
          metacognition_modeling:
            "Mỏ neo đối thoại Ba - Con: 'Từ hôm nay, khi ba và con tranh luận về một vấn đề, chúng mình hãy nhớ đến khối Lego trên bàn nhé. Ba con mình cùng nhau mổ xẻ khối Lego để tìm ra sự thật, chứ không ai phán xét ai cả!'",
        },
        han_viet_popups: [
          {
            term: 'Tư duy phản biện',
            formula:
              'Tư duy + Phản (quay lại, đối chiếu) + Biện (phân biệt, lập luận)',
            meaning:
              'Khả năng đặt câu hỏi, xem xét đa chiều và đối chiếu bằng chứng trước khi tin hoặc khẳng định.',
            english_anchor: 'Critical Thinking',
          },
          {
            term: 'Khách quan',
            formula:
              'Khách (bên ngoài, không thiên vị) + Quan (nhìn ngắm, xem xét)',
            meaning:
              'Khả năng nhìn nhận sự việc đúng như bản chất của nó, không để cảm xúc hay sự tự ái làm méo mó sự thật.',
            english_anchor: 'Objective',
          },
        ],
        han_viet_Popup: [
          {
            term: 'Tư duy phản biện',
            formula:
              'Tư duy + Phản (quay lại, đối chiếu) + Biện (phân biệt, lập luận)',
            meaning:
              'Khả năng đặt câu hỏi, xem xét đa chiều và đối chiếu bằng chứng trước khi tin hoặc khẳng định.',
            english_anchor: 'Critical Thinking',
          },
          {
            term: 'Khách quan',
            formula:
              'Khách (bên ngoài, không thiên vị) + Quan (nhìn ngắm, xem xét)',
            meaning:
              'Khả năng nhìn nhận sự việc đúng như bản chất của nó, không để cảm xúc hay sự tự ái làm méo mó sự thật.',
            english_anchor: 'Objective',
          },
        ],
      },
    ],

    // PHA 3: EVALUATING
    evaluating: {
      qar_questions: [
        {
          type: 'right_there',
          level_label: 'Trực tiếp trong bài (Right There)',
          question:
            'Bức tượng thạch cao sợ nhất điều gì xảy ra với mình? Ngược lại, người đi thám hiểm tự hào về điều gì trên đôi giày leo núi của họ?',
          hint: 'Xem lại Chặng 1 (lớp vỏ giòn xốp dễ nứt vỡ) và Chặng 2 (đôi giày lấm bùn minh chứng dấn thân).',
        },
        {
          type: 'think_search',
          level_label: 'Suy ngẫm & Liên kết (Think & Search)',
          question:
            "Vì sao bài đọc khuyên chúng ta nên xem 'Ý kiến của mình' giống như 'mô hình Lego đặt trên bàn'? Việc tách rời này giúp con cảm thấy thế nào khi người khác chỉ ra chỗ chưa đúng?",
          hint: 'Sửa khối Lego không phải là chê bai bản thân, giúp ta bớt tự ái và sẵn sàng lắp lại cho đúng hơn.',
        },
        {
          type: 'author_and_me',
          level_label: 'Liên hệ bản thân (On My Own)',
          question:
            "Trong tuần vừa qua, có khoảnh khắc nào con cảm thấy mình giống như 'bức tượng thạch cao' chưa? Nếu ngày mai có một bạn trong lớp không đồng ý với quan điểm của con, con sẽ nhắc nhở bản thân câu thần chú gì?",
          hint: 'Gắn với trải nghiệm thật của con và cách giữ thái độ cởi mở khi trao đổi ý kiến.',
        },
      ],
      mindmap_matrix: [
        {
          category: 'Cái tôi cố định (Bức tượng thạch cao)',
          prompt:
            'Giòn xốp, sợ nứt vỡ/chê bai, phòng thủ tâm lý, không dám dấn thân.',
          sample_keywords:
            'Giòn xốp, sợ nứt vỡ/chê bai, phòng thủ tâm lý, không dám dấn thân.',
        },
        {
          category: 'Cái tôi phát triển (Người đi thám hiểm)',
          prompt:
            'Dám dấn thân, tự hào đôi giày lấm bùn, dẻo dai đổi hướng khi gặp thử thách.',
          sample_keywords:
            'Dám dấn thân, tự hào đôi giày lấm bùn, dẻo dai đổi hướng khi gặp thử thách.',
        },
        {
          category: 'Tách rời Ý kiến & Bản thân',
          prompt:
            'Ý kiến là mô hình Lego trên bàn — sửa mảnh ghép không làm giảm giá trị con người.',
          sample_keywords:
            'Ý kiến là mô hình Lego trên bàn — sửa mảnh ghép không làm giảm giá trị con người.',
        },
      ],
      reflection_321: {
        three_learned: [
          'Cái tôi cố định (bức tượng thạch cao) sợ va chạm và phòng thủ; cái tôi phát triển (người đi thám hiểm) dám dấn thân học hỏi.',
          'Đôi giày lấm bùn và sự dẻo dai tìm hướng mới giá trị hơn việc giữ vẻ ngoài hoàn hảo thụ động.',
          'Tách rời ý kiến (mô hình Lego) khỏi giá trị bản thân giúp đón nhận góp ý khách quan và chuẩn bị cho tư duy phản biện.',
        ],
        two_surprises: [
          'Giữ hình ảnh hoàn hảo quá mức có thể khiến ta sợ sai và đứng yên một chỗ.',
          'Góp ý sửa một ý kiến chưa đúng chỉ là đang cùng chỉnh lại khối Lego, không phải chê bai con người mình.',
        ],
        one_traffic_light: {
          status: 'green',
          question:
            'Khi có người phản biện ý kiến, em sẽ coi đó là cơ hội cùng lắp lại mô hình Lego để tìm ra sự thật.',
        },
      },
      takeaway_sentence:
        'Con không cần phải là một bức tượng thạch cao bất động để người khác chiêm ngưỡng. Hãy là một người thám hiểm dũng cảm với đôi giày lấm bùn! Khi ý kiến của con bị người khác phản biện, họ đang cùng con sửa lại khối Lego trên bàn để tìm ra chân lý, chứ không ai có thể làm giảm đi giá trị tuyệt vời bên trong con người con.',
    },
  },

  // ===========================================================================
  // CRITICAL THINKING - 1: TƯ DUY 'BỌT BIỂN' HAY TƯ DUY 'ĐÃI VÀNG'?
  // ===========================================================================
  {
    id: 'critical-thinking-1-bot-bien-hay-dai-vang',
    slug: 'critical-thinking-1-bot-bien-hay-dai-vang',
    subject: 'Tư duy phản biện',
    grade: 7,
    title: "Critical Thinking - 1: Tư Duy 'Bọt Biển' Hay Tư Duy 'Đãi Vàng'?",
    subtitle:
      'Bài học 1: Rèn luyện thói quen sàng lọc tri thức, chủ động đối thoại cùng thông tin và thực hành phản biện mạnh mẽ (Strong-Sense Critical Thinking).',
    target_time_minutes: 25,
    article_type: 'metacognition',
    category: 'metacognition',

    // PHA 1: PLANNING
    planning: {
      active_recall_question:
        "Khi lướt mạng xã hội hay nghe ai đó kể một câu chuyện ly kỳ, con thường tin ngay hay dừng lại tự hỏi: 'Điều này có thật không, tại sao họ lại nói thế?'",
      prediction_prompt:
        'Theo con, giữa một người nhớ được mọi điều trong sách và một người biết chọn ra điều đúng đắn, có ích nhất để tin, ai mới là người thực sự thông thái?',
    },

    // PHA 2: MONITORING (3 Chặng đọc)
    chunks: [
      {
        chunk_id: 'chunk-1',
        order: 1,
        title: 'Chặng 1: Miếng bọt biển hút nước và cái bẫy của sự thụ động',
        original_text:
          'Hãy tưởng tượng con thả một miếng bọt biển khô vào chậu nước. Nó sẽ hút lấy nước cực kỳ nhanh mà chẳng tốn chút sức lực nào. Nhưng miếng bọt biển không biết chọn lựa: nước trong hay nước bẩn, nước thơm hay nước bùn nó đều hút trọn vẹn. Nhiều người đọc sách hay lướt mạng cũng giống như miếng bọt biển: ai nói gì cũng gật đầu tin ngay, cố học thuộc lòng từng câu từng chữ mà không hề tự hỏi xem điều đó đúng hay sai. Sự **thụ động** này rất nguy hiểm: nếu chỉ làm miếng bọt biển, con sẽ luôn tin vào người nói sau cùng và để người khác suy nghĩ thay cho chính mình.',
        feynman_explanation: {
          dialogue_question:
            'Vì sao làm miếng bọt biển hút nước lại nguy hiểm khi đọc và nghe thông tin?',
          dialogue_answer:
            'Giống hệt như khi con ăn một con cá rán thơm phức! Nếu con nuốt chửng cả con cá như một cái máy hút bụi, con sẽ bị hóc xương ngay. Người khôn ngoan luôn biết nhằn xương cá ra đĩa và chỉ ăn phần thịt ngon lành. Đọc thông tin trên mạng cũng vậy: phải nhằn bỏ tin đồn, tin rác!',
          metacognition_modeling:
            "Ba: 'Hồi bằng tuổi con, thấy quảng cáo nào trên tivi ba cũng tin là thật. Mãi sau này ba mới hiểu người ta nói để bán được hàng.' — Con: 'Dạ, giờ trên TikTok với YouTube có nhiều video cắt ghép để câu view lắm ba, lơ đễnh một chút là bị lừa ngay ạ!'",
        },
        han_viet_popups: [
          {
            term: 'Thụ động',
            formula: 'Thụ (nhận lấy, chịu đựng) + Động (chuyển động, hành động)',
            meaning:
              'Để sự việc diễn ra mà không chủ động suy nghĩ, phản ứng hay chọn lựa.',
            english_anchor: 'Passive',
          },
          {
            term: 'Hấp thụ mù quáng',
            formula:
              'Hấp thụ (hút vào, tiếp nhận) + Mù quáng (không phân biệt đúng sai)',
            meaning:
              'Đưa mọi thông tin vào đầu mà không kiểm tra độ đúng sai hay bằng chứng.',
            english_anchor: 'Unquestioning Absorption',
          },
        ],
        han_viet_Popup: [
          {
            term: 'Thụ động',
            formula: 'Thụ (nhận lấy, chịu đựng) + Động (chuyển động, hành động)',
            meaning:
              'Để sự việc diễn ra mà không chủ động suy nghĩ, phản ứng hay chọn lựa.',
            english_anchor: 'Passive',
          },
          {
            term: 'Hấp thụ mù quáng',
            formula:
              'Hấp thụ (hút vào, tiếp nhận) + Mù quáng (không phân biệt đúng sai)',
            meaning:
              'Đưa mọi thông tin vào đầu mà không kiểm tra độ đúng sai hay bằng chứng.',
            english_anchor: 'Unquestioning Absorption',
          },
        ],
      },
      {
        chunk_id: 'chunk-2',
        order: 2,
        title: 'Chặng 2: Người đãi vàng bên bờ suối — Đặt câu hỏi để tìm chân lý',
        original_text:
          "Ngược lại với miếng bọt biển, người **đãi vàng** bước xuống dòng suối với một chiếc rây trên tay. Họ xúc cát sỏi dưới lòng suối lên và lắc mạnh liên tục dưới dòng nước chảy xiết. Cát mịn, sỏi vụn và bùn đất nhẹ sẽ bị nước cuốn trôi đi, chỉ còn lại những hạt vàng lấp lánh, nặng và quý giá đọng lại dưới đáy rây. Người có tư duy phản biện đọc sách và nghe tin tức giống hệt như người đãi vàng: họ liên tục đặt câu hỏi: 'Tại sao tác giả lại khẳng định như vậy?', 'Lý lẽ của họ có vững chắc không?', 'Họ có đưa ra bằng chứng thực tế nào không?'. Nhờ chiếc rây câu hỏi này, họ lọc sạch những điều xàm xí, thiên vị và giữ lại tri thức đích thực.",
        feynman_explanation: {
          dialogue_question: 'Người đãi vàng sàng lọc thông tin bằng cách nào?',
          dialogue_answer:
            "Con hãy tưởng tượng mình là một thám tử cầm chiếc kính lúp đi phá án! Thám tử không bao giờ nghe nghi phạm bảo 'tôi vô tội' là tin ngay. Thám tử sẽ soi từng dấu chân, vết vân tay để xem lời nói đó có bằng chứng hay không.",
          metacognition_modeling:
            "Ba: 'Đọc một bài viết không phải là ngồi im nghe tác giả ra lệnh, mà là con đang ngồi uống trà và đối thoại sòng phẳng cùng họ.' — Con: 'Nghĩa là nếu tác giả nói chỗ nào con thấy vô lý, con hoàn toàn có quyền nghi ngờ và đặt câu hỏi lại đúng không ba?'",
        },
        han_viet_popups: [
          {
            term: 'Đãi vàng',
            formula: 'Đãi (lọc bằng nước và rây) + Vàng (giá trị quý báu)',
            meaning:
              'Phương pháp chủ động sàng lọc, chất vấn thông tin để tìm ra sự thật có giá trị.',
            english_anchor: 'Panning for Gold',
          },
          {
            term: 'Tương tác',
            formula: 'Tương (qua lại, lẫn nhau) + Tác (tác động, làm)',
            meaning:
              'Cuộc đối thoại hai chiều giữa người đọc và trang sách / nguồn thông tin.',
            english_anchor: 'Interactive',
          },
        ],
        han_viet_Popup: [
          {
            term: 'Đãi vàng',
            formula: 'Đãi (lọc bằng nước và rây) + Vàng (giá trị quý báu)',
            meaning:
              'Phương pháp chủ động sàng lọc, chất vấn thông tin để tìm ra sự thật có giá trị.',
            english_anchor: 'Panning for Gold',
          },
          {
            term: 'Tương tác',
            formula: 'Tương (qua lại, lẫn nhau) + Tác (tác động, làm)',
            meaning:
              'Cuộc đối thoại hai chiều giữa người đọc và trang sách / nguồn thông tin.',
            english_anchor: 'Interactive',
          },
        ],
      },
      {
        chunk_id: 'chunk-3',
        order: 3,
        title: 'Chặng 3: Phản biện mạnh mẽ — Đãi vàng với chính suy nghĩ của mình',
        original_text:
          "Trong cuốn sách Asking the Right Questions, các tác giả chỉ ra rằng có hai cấp độ phản biện: Phản biện yếu (Weak-Sense) và **Phản biện mạnh mẽ** (Strong-Sense). Phản biện yếu là khi con chỉ dùng câu hỏi để soi mói lỗi của người khác, cãi thắng bạn bè hoặc bảo vệ cứng đầu ý kiến ban đầu của mình. Đó chỉ là cái tôi đang ghen tị hoặc tự ái. Phản biện mạnh mẽ đòi hỏi sự dũng cảm cao hơn nhiều: con dùng câu hỏi để soi chiếu lại chính niềm tin của mình: 'Liệu điều mình đang tin có chỗ nào chưa đúng?', 'Mình có đang bị thiên vị hay không?'. Sẵn sàng thay đổi suy nghĩ khi thấy bằng chứng mới mẻ chính là đỉnh cao của sự trưởng thành và tinh thần **tự do tư tưởng**.",
        feynman_explanation: {
          dialogue_question:
            'Phản biện mạnh mẽ khác gì so với việc cố cãi thắng người khác?',
          dialogue_answer:
            'Giống như một bác sĩ giỏi: không chỉ khám bệnh và kê đơn cho bệnh nhân, bác sĩ còn tự kiểm tra sức khỏe và đo nhịp tim của chính mình mỗi ngày để đảm bảo bản thân luôn tỉnh táo và khỏe mạnh!',
          metacognition_modeling:
            "Ba: 'Người thông minh nhất không phải là người không bao giờ sai, mà là người vui vẻ nói: Chỗ này tớ đã nhầm, cảm ơn bạn đã chỉ cho tớ bằng chứng mới!' — Con: 'Dạ, con sẽ không cố cãi bướng để bảo vệ cái tôi nữa, con muốn làm một người đãi vàng dũng cảm ạ!'",
        },
        han_viet_popups: [
          {
            term: 'Phản biện mạnh mẽ',
            formula:
              'Phản biện (chất vấn, lập luận) + Mạnh mẽ (vững vàng, tự soi chiếu)',
            meaning:
              'Dám chất vấn và kiểm tra lại chính niềm tin, sự thiên vị của bản thân trước bằng chứng mới.',
            english_anchor: 'Strong-Sense Critical Thinking',
          },
          {
            term: 'Tự do tư tưởng',
            formula:
              'Tự do (không bị ràng buộc) + Tư tưởng (suy nghĩ, nhận thức)',
            meaning:
              'Không bị trói buộc bởi định kiến, tin đồn hay nỗi sợ sai khi tìm kiếm sự thật.',
            english_anchor: 'Intellectual Autonomy',
          },
        ],
        han_viet_Popup: [
          {
            term: 'Phản biện mạnh mẽ',
            formula:
              'Phản biện (chất vấn, lập luận) + Mạnh mẽ (vững vàng, tự soi chiếu)',
            meaning:
              'Dám chất vấn và kiểm tra lại chính niềm tin, sự thiên vị của bản thân trước bằng chứng mới.',
            english_anchor: 'Strong-Sense Critical Thinking',
          },
          {
            term: 'Tự do tư tưởng',
            formula:
              'Tự do (không bị ràng buộc) + Tư tưởng (suy nghĩ, nhận thức)',
            meaning:
              'Không bị trói buộc bởi định kiến, tin đồn hay nỗi sợ sai khi tìm kiếm sự thật.',
            english_anchor: 'Intellectual Autonomy',
          },
        ],
      },
    ],

    // PHA 3: EVALUATING
    evaluating: {
      qar_questions: [
        {
          type: 'right_there',
          level_label: 'Nấc 1 — Trực tiếp trong bài',
          question:
            'Người có tư duy bọt biển và người có tư duy đãi vàng khác nhau ở điểm cốt lõi nào khi tiếp nhận một thông tin mới?',
          hint: 'Xem lại Chặng 1 (hút trọn không chọn lọc) và Chặng 2 (dùng rây câu hỏi lọc cát sỏi, giữ hạt vàng bằng chứng).',
        },
        {
          type: 'think_search',
          level_label: 'Nấc 2 — Suy ngẫm & Liên kết',
          question:
            'Tại sao các tác giả lại cho rằng nếu con chỉ đọc và nghe như một miếng bọt biển thì con sẽ luôn tin vào người nói sau cùng?',
          hint: 'Vì thiếu bộ lọc đặt câu hỏi kiểm tra lý lẽ và bằng chứng nên dễ bị cuốn theo lời khẳng định mới nhất.',
        },
        {
          type: 'author_and_me',
          level_label: 'Nấc 3 — Liên hệ thực tế & Hành động',
          question:
            "Lần tới khi xem một video ngắn trên mạng khẳng định một 'mẹo học siêu tốc', con sẽ đặt ra câu hỏi đãi vàng nào trước khi làm theo?",
          hint: 'Ví dụ: Có bằng chứng nào chứng minh hiệu quả không? Hay chỉ là câu view?',
        },
      ],
      mindmap_matrix: [
        {
          category: 'Tư duy bọt biển (Thụ động)',
          prompt:
            'Hút trọn cả nước sạch lẫn nước bùn, nhằn cá không nhả xương — dễ tin người nói sau cùng.',
          sample_keywords:
            'Hút trọn cả nước sạch lẫn nước bùn, nhằn cá không nhả xương — dễ tin người nói sau cùng.',
        },
        {
          category: 'Người đãi vàng (Chủ động)',
          prompt:
            'Dùng rây câu hỏi tìm lý lẽ và bằng chứng — giữ lại hạt vàng chân lý, loại cát sỏi tin đồn.',
          sample_keywords:
            'Dùng rây câu hỏi tìm lý lẽ và bằng chứng — giữ lại hạt vàng chân lý, loại cát sỏi tin đồn.',
        },
        {
          category: 'Phản biện mạnh mẽ (Strong-Sense)',
          prompt:
            'Biết tự soi lại niềm tin và sự thiên vị của chính mình — sẵn sàng sửa khi có bằng chứng mới.',
          sample_keywords:
            'Biết tự soi lại niềm tin và sự thiên vị của chính mình — sẵn sàng sửa khi có bằng chứng mới.',
        },
      ],
      reflection_321: {
        three_learned: [
          'Tư duy bọt biển hút thụ động dễ bị cuốn theo tin rác; tư duy đãi vàng sàng lọc bằng câu hỏi và bằng chứng.',
          'Phản biện yếu chỉ lo cãi thắng hoặc soi lỗi người khác; phản biện mạnh mẽ dám tự kiểm tra chính niềm tin của mình.',
          'Sẵn sàng đổi suy nghĩ khi có bằng chứng mới là dấu hiệu của sự trưởng thành và tự do tư tưởng.',
        ],
        two_surprises: [
          'Đọc sách hay lướt mạng mà không đặt câu hỏi dễ khiến ta luôn tin vào người nói sau cùng.',
          "Người thông minh dám nói 'Chỗ này tớ đã nhầm' khi thấy bằng chứng mới có sức mạnh hơn người chỉ cố bảo vệ cái tôi.",
        ],
        one_traffic_light: {
          status: 'green',
          question:
            "Mỗi khi gặp thông tin mới hoặc mẹo học trên mạng, em sẽ bật chế độ 'đãi vàng' đặt câu hỏi trước khi tin.",
        },
      },
      takeaway_sentence:
        'Tâm trí con là một khu vườn quý giá, không phải bãi rác để ai muốn vứt gì vào cũng được. Hãy luôn cầm chiếc rây đãi vàng trên tay, nhặt lấy sự thật và tự tin làm chủ suy nghĩ của chính mình.',
    },
  },

  // ===========================================================================
  // CRITICAL THINKING - 2: PHÂN BIỆT SỰ THẬT (FACT) VÀ Ý KIẾN (OPINION)
  // ===========================================================================
  {
    id: 'critical-thinking-2-su-that-va-y-kien',
    slug: 'critical-thinking-2-su-that-va-y-kien',
    subject: 'Tư duy phản biện',
    grade: 7,
    title: 'Critical Thinking - 2: Phân Biệt Sự Thật (Fact) Và Ý Kiến (Opinion)',
    subtitle:
      'Bài học 2: Nhận diện ranh giới giữa dữ liệu đo lường khách quan (Fact) và cảm nhận chủ quan (Opinion), cảnh giác trước "Ý kiến đội lốt sự thật" trên mạng xã hội.',
    target_time_minutes: 25,
    article_type: 'metacognition',
    category: 'metacognition',

    // PHA 1: PLANNING
    planning: {
      active_recall_question:
        "Theo con, câu nói 'Hôm nay trời nóng 38 độ C' và câu 'Hôm nay thời tiết thật khó chịu' có gì khác nhau?",
      prediction_prompt:
        "Đã bao giờ con nghe một người bạn chê một bộ phim hay trò chơi là 'dở tệ' và con tin ngay, nhưng khi tự mình trải nghiệm thì thấy rất thú vị chưa? Vì sao lại như vậy?",
    },

    // PHA 2: MONITORING (3 Chặng đọc)
    chunks: [
      {
        chunk_id: 'chunk-1',
        order: 1,
        title:
          'Chặng 1: Sự thật (Fact) — Những viên gạch đo lường và chứng minh được',
        original_text:
          "**Sự thật (Fact)** là những thông tin miêu tả hiện thực **khách quan** về thế giới xung quanh. Điều kỳ diệu của sự thật là nó không hề phụ thuộc vào cảm xúc, tâm trạng hay ý muốn của bất kỳ ai. Ví dụ: 'Nước sôi ở 100 độ C ở áp suất tiêu chuẩn', 'Trái Đất quay quanh Mặt Trời', 'Bạn An cao 1 mét 52'. Bất kể con đang vui hay buồn, người nói là ai, chỉ cần dùng dụng cụ đo lường đúng chuẩn hoặc đối chiếu tài liệu khoa học chuẩn mực, mọi người trên thế giới đều thu được cùng một kết quả như nhau. Sự thật là nền móng vững chắc của mọi tri thức khi được **kiểm chứng**.",
        feynman_explanation: {
          dialogue_question:
            'Vì sao Sự thật không thay đổi dù tâm trạng người nói thế nào?',
          dialogue_answer:
            'Sự thật giống như chiếc thước kẻ bằng gỗ để trong ba lô của con! Dù con thích hay ghét môn toán, vạch 15 centimet trên cây thước vẫn mãi mãi là 15 centimet, không bao giờ tự ngắn lại hay dài ra.',
          metacognition_modeling:
            "Ba: 'Khi đọc bất kỳ bài báo nào, việc đầu tiên là tìm xem đâu là con số và dữ liệu thực tế đã được kiểm chứng.' — Con: 'Dạ, dữ liệu đo được bằng đồng hồ hay thước đo thì không cãi nhau được, đó chính là Sự Thật ba nhỉ!'",
        },
        han_viet_popups: [
          {
            term: 'Khách quan',
            formula:
              'Khách (bên ngoài, không thiên vị) + Quan (nhìn ngắm, xem xét)',
            meaning:
              'Tồn tại độc lập bên ngoài, không bị ảnh hưởng bởi ý kiến, sở thích hay cảm xúc cá nhân.',
            english_anchor: 'Objective',
          },
          {
            term: 'Kiểm chứng',
            formula: 'Kiểm (xem xét, đối chiếu) + Chứng (chứng cứ, xác thực)',
            meaning:
              'Dùng bằng chứng, số liệu và đo lường thực tế để chứng minh tính đúng sai của một thông tin.',
            english_anchor: 'Verify',
          },
        ],
        han_viet_Popup: [
          {
            term: 'Khách quan',
            formula:
              'Khách (bên ngoài, không thiên vị) + Quan (nhìn ngắm, xem xét)',
            meaning:
              'Tồn tại độc lập bên ngoài, không bị ảnh hưởng bởi ý kiến, sở thích hay cảm xúc cá nhân.',
            english_anchor: 'Objective',
          },
          {
            term: 'Kiểm chứng',
            formula: 'Kiểm (xem xét, đối chiếu) + Chứng (chứng cứ, xác thực)',
            meaning:
              'Dùng bằng chứng, số liệu và đo lường thực tế để chứng minh tính đúng sai của một thông tin.',
            english_anchor: 'Verify',
          },
        ],
      },
      {
        chunk_id: 'chunk-2',
        order: 2,
        title: 'Chặng 2: Ý kiến (Opinion) — Chiếc kính màu của cảm nhận cá nhân',
        original_text:
          "Trái ngược với sự thật, **Ý kiến (Opinion)** là **phán đoán**, niềm tin, sở thích hoặc cảm xúc **chủ quan** của một cá nhân về một sự việc. Ví dụ: 'Món phở gà ngon hơn phở bò', 'Môn Lịch sử nhàm chán hơn môn Toán', 'Chiếc áo này trông thật lỗi thời'. Không có chiếc máy nào đo được món phở nào 'ngon nhất', bởi vì ngon hay dở phụ thuộc hoàn toàn vào khẩu vị của từng người. Một người có thể nói ý kiến của mình rất to, rất tự tin và hùng hồn, nhưng điều đó vẫn không thể biến cảm nhận của họ thành sự thật cho tất cả mọi người.",
        feynman_explanation: {
          dialogue_question:
            'Tại sao nói to và tự tin vẫn chưa biến Ý kiến thành Sự thật?',
          dialogue_answer:
            'Ý kiến giống như chiếc kính râm con đeo! Con đeo kính màu tím thì nhìn vườn hoa thấy tím ngắt; bạn con đeo kính màu vàng thì thấy rực rỡ màu vàng. Cả hai bạn chỉ đang kể về màu của chiếc kính mình đeo, chứ không phải màu thật của bông hoa.',
          metacognition_modeling:
            "Ba: 'Nếu bạn con bảo: Trò chơi này dở tệ nhất quả đất, con sẽ nghĩ gì?' — Con: 'Con sẽ hiểu đó chỉ là chiếc kính màu của bạn ấy thôi! Bạn ấy chơi không hợp, chứ không có nghĩa trò chơi đó dở đối với con!'",
        },
        han_viet_popups: [
          {
            term: 'Chủ quan',
            formula: 'Chủ (bản thân, chính mình) + Quan (góc nhìn, quan sát)',
            meaning:
              'Bắt nguồn từ cảm xúc, suy nghĩ, sở thích và góc nhìn riêng của từng cá nhân.',
            english_anchor: 'Subjective',
          },
          {
            term: 'Phán đoán',
            formula: 'Phán (quyết định, đánh giá) + Đoán (suy xét, nhận định)',
            meaning:
              'Kết luận đưa ra dựa trên cảm nhận cá nhân chứ không phải thước đo chuẩn mực.',
            english_anchor: 'Judgment',
          },
        ],
        han_viet_Popup: [
          {
            term: 'Chủ quan',
            formula: 'Chủ (bản thân, chính mình) + Quan (góc nhìn, quan sát)',
            meaning:
              'Bắt nguồn từ cảm xúc, suy nghĩ, sở thích và góc nhìn riêng của từng cá nhân.',
            english_anchor: 'Subjective',
          },
          {
            term: 'Phán đoán',
            formula: 'Phán (quyết định, đánh giá) + Đoán (suy xét, nhận định)',
            meaning:
              'Kết luận đưa ra dựa trên cảm nhận cá nhân chứ không phải thước đo chuẩn mực.',
            english_anchor: 'Judgment',
          },
        ],
      },
      {
        chunk_id: 'chunk-3',
        order: 3,
        title:
          "Chặng 3: Cảnh giác với 'Ý kiến đội lốt sự thật' trên mạng xã hội",
        original_text:
          "Nguy hiểm nhất trong thời đại số là khi người ta khéo léo bọc một 'Ý kiến cá nhân' trong chiếc vỏ 'Sự thật hiển nhiên' để thao túng người đọc. Họ thường dùng những từ ngữ **tuyệt đối hóa** như: 'Chắc chắn 100%', 'Ai cũng biết rằng', 'Sự thật chấn động được phơi bày'. Ví dụ: 'Học sinh lứa tuổi này lười biếng hơn ngày xưa rất nhiều' — câu này nghe như một sự thật, nhưng thực chất chỉ là một ý kiến chủ quan đầy định kiến vì người nói không hề có số liệu thống kê khoa học nào. Người có tư duy phản biện luôn biết cầm bút **bóc tách dữ liệu**: phần nào là dữ liệu thật (Fact), và phần nào chỉ là lời suy diễn thêm thắt (Opinion).",
        feynman_explanation: {
          dialogue_question:
            'Làm sao nhận ra một câu tưởng là sự thật nhưng hóa ra chỉ là ý kiến?',
          dialogue_answer:
            'Giống như quả dừa xiêm: lớp vỏ xơ bên ngoài rất dày nhưng nước ngọt thực sự ở tận sâu bên trong! Đừng chỉ nhìn lớp vỏ chữ nghĩa hào nhoáng bên ngoài mà tưởng đó là nước dừa nguyên chất.',
          metacognition_modeling:
            "Ba: 'Khi lướt mạng, con thử lấy chiếc rây lọc xem tác giả có đưa ra nguồn tin uy tín và số liệu rõ ràng không nhé.' — Con: 'Dạ, nếu chỉ toàn lời khẳng định suông mà không có số liệu, con sẽ xếp ngay vào ngăn Ý Kiến cá nhân ạ!'",
        },
        han_viet_popups: [
          {
            term: 'Tuyệt đối hóa',
            formula: 'Tuyệt đối (trọn vẹn, không ngoại lệ) + Hóa (biến thành)',
            meaning:
              "Dùng các từ 'luôn luôn', 'chắc chắn', 'tất cả' để biến ý kiến hẹp thành chân lý tuyệt đối.",
            english_anchor: 'Overgeneralization / Absolutizing',
          },
          {
            term: 'Bóc tách dữ liệu',
            formula:
              'Bóc tách (tách rời từng lớp) + Dữ liệu (thông tin, số liệu)',
            meaning:
              'Tách riêng số liệu đo lường, bằng chứng kiểm chứng được ra khỏi lời bình luận hay suy diễn.',
            english_anchor: 'Data Extraction / Separation',
          },
        ],
        han_viet_Popup: [
          {
            term: 'Tuyệt đối hóa',
            formula: 'Tuyệt đối (trọn vẹn, không ngoại lệ) + Hóa (biến thành)',
            meaning:
              "Dùng các từ 'luôn luôn', 'chắc chắn', 'tất cả' để biến ý kiến hẹp thành chân lý tuyệt đối.",
            english_anchor: 'Overgeneralization / Absolutizing',
          },
          {
            term: 'Bóc tách dữ liệu',
            formula:
              'Bóc tách (tách rời từng lớp) + Dữ liệu (thông tin, số liệu)',
            meaning:
              'Tách riêng số liệu đo lường, bằng chứng kiểm chứng được ra khỏi lời bình luận hay suy diễn.',
            english_anchor: 'Data Extraction / Separation',
          },
        ],
      },
    ],

    // PHA 3: EVALUATING
    evaluating: {
      qar_questions: [
        {
          type: 'right_there',
          level_label: 'Nấc 1 — Trực tiếp trong bài',
          question:
            'Nêu 2 đặc điểm nhận biết của Sự thật (Fact) và 2 đặc điểm nhận biết của Ý kiến (Opinion).',
          hint: 'Xem lại Chặng 1 (khách quan, đo lường/kiểm chứng được) và Chặng 2 (chủ quan, phán đoán/sở thích cá nhân).',
        },
        {
          type: 'think_search',
          level_label: 'Nấc 2 — Suy ngẫm & Liên kết',
          question:
            "Tại sao những người làm video câu view lại rất thích dùng các từ ngữ tuyệt đối ('chắc chắn 100%', 'sự thật chấn động')?",
          hint: 'Để bọc ý kiến hoặc suy diễn trong vỏ bọc chắc nịch nhằm thu hút sự chú ý và khiến người đọc dễ tin mà không kiểm chứng.',
        },
        {
          type: 'author_and_me',
          level_label: 'Nấc 3 — Liên hệ thực tế & Hành động',
          question:
            'Hãy viết ra một câu Sự thật về ngày hôm nay của con và một câu Ý kiến cá nhân của con về cùng một sự việc đó.',
          hint: 'Ví dụ: Sự thật là hôm nay con làm xong 2 bài đọc; Ý kiến là con thấy bài về sự thật và ý kiến rất dễ nhớ.',
        },
      ],
      mindmap_matrix: [
        {
          category: 'Sự thật (Fact)',
          prompt:
            'Khách quan, đo lường và kiểm chứng được — giống chiếc thước kẻ cố định 15cm.',
          sample_keywords:
            'Khách quan, đo lường và kiểm chứng được — giống chiếc thước kẻ cố định 15cm.',
        },
        {
          category: 'Ý kiến (Opinion)',
          prompt:
            'Chủ quan, cảm nhận và phán đoán cá nhân — giống chiếc kính màu tùy người đeo.',
          sample_keywords:
            'Chủ quan, cảm nhận và phán đoán cá nhân — giống chiếc kính màu tùy người đeo.',
        },
        {
          category: 'Ý kiến đội lốt sự thật',
          prompt:
            "Dùng từ tuyệt đối hóa ('100%', 'chấn động') thiếu số liệu — cần bóc tách lớp vỏ để tìm dữ liệu thật.",
          sample_keywords:
            "Dùng từ tuyệt đối hóa ('100%', 'chấn động') thiếu số liệu — cần bóc tách lớp vỏ để tìm dữ liệu thật.",
        },
      ],
      reflection_321: {
        three_learned: [
          'Sự thật (Fact) là thông tin khách quan, kiểm chứng được; Ý kiến (Opinion) là cảm nhận, phán đoán chủ quan.',
          'Nói to hay tự tin không làm một ý kiến chủ quan trở thành sự thật khách quan.',
          'Cần bóc tách dữ liệu thật khỏi các từ ngữ tuyệt đối hóa và suy diễn trên mạng xã hội.',
        ],
        two_surprises: [
          'Một câu nghe rất chắc nịch trên mạng xã hội vẫn có thể chỉ là ý kiến chủ quan thiếu số liệu thống kê.',
          'Hai người nhìn cùng một sự việc qua hai chiếc kính màu khác nhau sẽ thấy hai màu khác nhau.',
        ],
        one_traffic_light: {
          status: 'green',
          question:
            'Khi đọc tin tức hoặc nghe nhận xét, em sẽ tách riêng phần dữ liệu kiểm chứng được và phần cảm nhận cá nhân.',
        },
      },
      takeaway_sentence:
        'Tôn trọng sự thật khách quan và lắng nghe đa dạng ý kiến, nhưng không bao giờ để những ý kiến ồn ào đánh lừa đôi mắt tìm kiếm sự thật của con.',
    },
  },

  // ===========================================================================
  // CRITICAL THINKING - 3: BA CÂU HỎI 'BẢO VỆ' TRƯỚC MỌI THÔNG TIN
  // ===========================================================================
  {
    id: 'critical-thinking-3-ba-cau-hoi-bao-ve',
    slug: 'critical-thinking-3-ba-cau-hoi-bao-ve',
    subject: 'Tư duy phản biện',
    grade: 7,
    title: "Critical Thinking - 3: Ba Câu Hỏi 'Bảo Vệ' Trước Mọi Thông Tin",
    subtitle:
      'Bài học 3: Thiết lập cổng kiểm soát an ninh cho tâm trí trước biển thông tin mạng xã hội (Ai nói? Bằng chứng ở đâu? Mục đích là gì?).',
    target_time_minutes: 25,
    article_type: 'metacognition',
    category: 'metacognition',

    // PHA 1: PLANNING
    planning: {
      active_recall_question:
        'Trước khi mở cửa cho một người lạ bước vào nhà, con và gia đình thường làm những bước nào để đảm bảo an toàn?',
      prediction_prompt:
        'Có khi nào con tin sái cổ vào một lời khuyên trên mạng chỉ vì video đó có hàng trăm nghìn lượt bấm thích (like) chưa? Theo con, số lượt thích có đảm bảo thông tin đó đúng không?',
    },

    // PHA 2: MONITORING (3 Chặng đọc)
    chunks: [
      {
        chunk_id: 'chunk-1',
        order: 1,
        title:
          "Chặng 1: Câu hỏi 1 — 'Ai là người nói điều này?' (Kiểm tra chuyên môn)",
        original_text:
          "Trên mạng xã hội, một ca sĩ nổi tiếng, một game thủ hay một TikToker triệu view có thể có lượng người theo dõi khổng lồ. Nhưng điều đó không có nghĩa họ biết tất cả mọi thứ trên đời. Khi một người nổi tiếng khuyên con uống một loại thực phẩm chức năng hay áp dụng một cách học kỳ lạ, con phải dừng lại hỏi: 'Họ có **chuyên môn** trong lĩnh vực này không?'. Sách Asking the Right Questions gọi lỗi tư duy này là **'Viện dẫn uy tín đáng ngờ'** (Appeal to Questionable Authority). Uy tín trong việc chơi game không thể biến một người thành chuyên gia y tế hay nhà khoa học.",
        feynman_explanation: {
          dialogue_question:
            'Vì sao người nổi tiếng hoặc nhiều người theo dõi vẫn có thể đưa lời khuyên sai lệch?',
          dialogue_answer:
            'Giống như khi xích xe đạp của con bị tuột và bánh bị cong! Con sẽ mang xe đến gặp bác thợ sửa xe đạp chứ không bao giờ nhờ một đầu bếp làm bánh pizza sửa giúp, dù bác đầu bếp đó có nổi tiếng nhất thế giới.',
          metacognition_modeling:
            "Ba: 'Nhiều công ty thuê người nổi tiếng mặc áo blouse trắng để quay video quảng cáo thuốc đấy con.' — Con: 'Dạ, giờ con biết nhìn kỹ xem họ là bác sĩ thật ở bệnh viện nào hay chỉ là diễn viên đóng kịch rồi ba!'",
        },
        han_viet_popups: [
          {
            term: 'Chuyên môn',
            formula:
              'Chuyên (tập trung sâu vào một ngành) + Môn (môn học, lĩnh vực)',
            meaning:
              'Kiến thức sâu sắc được đào tạo và kiểm chứng qua thực tế nghiên cứu trong một lĩnh vực cụ thể.',
            english_anchor: 'Expertise / Domain Authority',
          },
          {
            term: 'Viện dẫn uy tín đáng ngờ',
            formula: 'Viện dẫn (dẫn ra, làm căn cứ) + Uy tín đáng ngờ',
            meaning:
              'Tin vào lời khuyên của người nổi tiếng trong một lĩnh vực mà họ không hề có chuyên môn thực sự.',
            english_anchor: 'Appeal to Questionable Authority',
          },
        ],
        han_viet_Popup: [
          {
            term: 'Chuyên môn',
            formula:
              'Chuyên (tập trung sâu vào một ngành) + Môn (môn học, lĩnh vực)',
            meaning:
              'Kiến thức sâu sắc được đào tạo và kiểm chứng qua thực tế nghiên cứu trong một lĩnh vực cụ thể.',
            english_anchor: 'Expertise / Domain Authority',
          },
          {
            term: 'Viện dẫn uy tín đáng ngờ',
            formula: 'Viện dẫn (dẫn ra, làm căn cứ) + Uy tín đáng ngờ',
            meaning:
              'Tin vào lời khuyên của người nổi tiếng trong một lĩnh vực mà họ không hề có chuyên môn thực sự.',
            english_anchor: 'Appeal to Questionable Authority',
          },
        ],
      },
      {
        chunk_id: 'chunk-2',
        order: 2,
        title:
          "Chặng 2: Câu hỏi 2 — 'Bằng chứng xác thực ở đâu?' (Đòi hỏi dữ liệu thay vì nói suông)",
        original_text:
          "Một lời khẳng định dù nghe xuôi tai đến đâu cũng chỉ là một 'tuyên bố rỗng' nếu không có bằng chứng đi kèm. Nếu một người nói: 'Phương pháp này giúp tăng trí nhớ gấp 10 lần', câu hỏi phản xạ đầu tiên của con phải là: '**Bằng chứng xác thực** ở đâu?'. Một bằng chứng đáng tin cậy không phải là lời kể mơ hồ của một vài người (**'lời chứng cá nhân'** kiểu 'tôi dùng và thấy tốt'), mà phải là số liệu nghiên cứu khoa học rõ ràng, được thực hiện trên số đông và được các cơ quan uy tín thẩm định. Lời khẳng định càng phi thường thì càng đòi hỏi bằng chứng vững chắc phi thường tương ứng.",
        feynman_explanation: {
          dialogue_question:
            "Vì sao chỉ nghe một vài người kể 'tôi dùng thấy tốt' thì chưa đủ tin?",
          dialogue_answer:
            "Giống như chú cảnh sát điều tra phá án! Nghi phạm nói 'tôi ở nhà xem tivi' thì chú cảnh sát không tin ngay. Chú phải kiểm tra camera giám sát, vé xe buýt hoặc lịch sử điện thoại để xem có chứng cứ thật không.",
          metacognition_modeling:
            "Ba: 'Nếu ai đó khoe một thành tích kỳ diệu mà chỉ đưa ra mấy bức ảnh chụp màn hình mờ ảo, con thấy sao?' — Con: 'Ảnh chụp màn hình có thể làm giả trong 30 giây bằng phần mềm ba nhỉ, con phải tìm bài báo khoa học chính thống!'",
        },
        han_viet_popups: [
          {
            term: 'Bằng chứng xác thực',
            formula:
              'Bằng chứng (chứng cứ) + Xác thực (đúng sự thật, kiểm chứng được)',
            meaning:
              'Dữ liệu, số liệu và thí nghiệm thực tế rõ ràng, khách quan có thể đối chiếu kiểm tra.',
            english_anchor: 'Dependable Evidence',
          },
          {
            term: 'Lời chứng cá nhân',
            formula: 'Lời chứng (sự làm chứng, kể lại) + Cá nhân',
            meaning:
              'Lời kể trải nghiệm của một vài người riêng lẻ, rất dễ bị thổi phồng hoặc trả tiền quảng cáo.',
            english_anchor: 'Testimonial',
          },
        ],
        han_viet_Popup: [
          {
            term: 'Bằng chứng xác thực',
            formula:
              'Bằng chứng (chứng cứ) + Xác thực (đúng sự thật, kiểm chứng được)',
            meaning:
              'Dữ liệu, số liệu và thí nghiệm thực tế rõ ràng, khách quan có thể đối chiếu kiểm tra.',
            english_anchor: 'Dependable Evidence',
          },
          {
            term: 'Lời chứng cá nhân',
            formula: 'Lời chứng (sự làm chứng, kể lại) + Cá nhân',
            meaning:
              'Lời kể trải nghiệm của một vài người riêng lẻ, rất dễ bị thổi phồng hoặc trả tiền quảng cáo.',
            english_anchor: 'Testimonial',
          },
        ],
      },
      {
        chunk_id: 'chunk-3',
        order: 3,
        title:
          "Chặng 3: Câu hỏi 3 — 'Họ nói điều này nhằm mục đích gì?' (Nhìn thấu động cơ)",
        original_text:
          'Trong thế giới truyền thông số, hầu như không có thông tin nào được đưa lên mà không có một mục đích cụ thể đằng sau. Người làm nội dung có thể muốn chia sẻ kiến thức hữu ích, nhưng rất nhiều khi mục đích thực sự là: bán hàng để kiếm lời, giật tít để tăng lượt xem (view) kiếm tiền quảng cáo, hoặc gieo rắc nỗi sợ hãi để lôi kéo đám đông. Khi con hiểu được mục đích thực sự của người nói, con sẽ không bao giờ bị cuốn theo những cảm xúc sợ hãi hay háo hức mù quáng. Con giữ được sự bình tĩnh và quyền tự chủ đối với quyết định của mình.',
        feynman_explanation: {
          dialogue_question:
            'Nhận ra mục đích đằng sau thông tin giúp tâm trí con an toàn thế nào?',
          dialogue_answer:
            'Giống như người phát kẹo miễn phí trước cửa một khu vui chơi đắt đỏ! Họ cho con chiếc kẹo nhỏ là để kéo con bước vào bên trong mua những món đồ chơi rất đắt tiền, chứ không chỉ vì lòng tốt vô tư.',
          metacognition_modeling:
            "Ba: 'Mỗi khi thấy một video làm con hoảng sợ tột độ hoặc hứa hẹn giàu nhanh, con hãy dừng lại 3 giây nhé.' — Con: 'Dạ, con sẽ tự hỏi: Video này đang kích hoạt nỗi sợ để ép mình mua đồ hay để bấm nút theo dõi họ vậy?'",
        },
        han_viet_popups: [
          {
            term: 'Động cơ ẩn',
            formula: 'Động cơ (mục đích thúc đẩy) + Ẩn (giấu kín bên trong)',
            meaning:
              'Mục đích thực sự giấu kín phía sau lời nói bề ngoài hay nội dung đăng tải.',
            english_anchor: 'Hidden Agenda',
          },
          {
            term: 'Thao túng cảm xúc',
            formula: 'Thao túng (điều khiển, chi phối) + Cảm xúc',
            meaning:
              'Dùng sự sợ hãi, lo lắng hoặc lòng tham để chi phối suy nghĩ và ép người khác làm theo.',
            english_anchor: 'Emotional Manipulation',
          },
        ],
        han_viet_Popup: [
          {
            term: 'Động cơ ẩn',
            formula: 'Động cơ (mục đích thúc đẩy) + Ẩn (giấu kín bên trong)',
            meaning:
              'Mục đích thực sự giấu kín phía sau lời nói bề ngoài hay nội dung đăng tải.',
            english_anchor: 'Hidden Agenda',
          },
          {
            term: 'Thao túng cảm xúc',
            formula: 'Thao túng (điều khiển, chi phối) + Cảm xúc',
            meaning:
              'Dùng sự sợ hãi, lo lắng hoặc lòng tham để chi phối suy nghĩ và ép người khác làm theo.',
            english_anchor: 'Emotional Manipulation',
          },
        ],
      },
    ],

    // PHA 3: EVALUATING
    evaluating: {
      qar_questions: [
        {
          type: 'right_there',
          level_label: 'Nấc 1 — Trực tiếp trong bài',
          question:
            'Kể tên 3 câu hỏi cốt lõi để kiểm tra độ tin cậy của một thông tin trước khi tin theo.',
          hint: '1) Ai là người nói điều này? 2) Bằng chứng xác thực ở đâu? 3) Họ nói điều này nhằm mục đích gì?',
        },
        {
          type: 'think_search',
          level_label: 'Nấc 2 — Suy ngẫm & Liên kết',
          question:
            "Tại sao một lời chứng cá nhân kiểu 'Tôi đã dùng và thấy rất tốt' lại không được coi là bằng chứng khoa học vững chắc?",
          hint: 'Vì lời kể riêng lẻ của một vài người dễ bị thổi phồng, trả tiền quảng cáo hoặc thiếu nghiên cứu trên số đông có kiểm chứng.',
        },
        {
          type: 'author_and_me',
          level_label: 'Nấc 3 — Liên hệ thực tế & Hành động',
          question:
            'Hãy thử áp dụng 3 câu hỏi này vào một đoạn video quảng cáo khóa học hoặc đồ chơi con từng thấy trên YouTube.',
          hint: 'Kiểm tra ai nói (có chuyên môn không?), bằng chứng ở đâu (số liệu thật hay ảnh ghép?), mục đích gì (bán hàng/câu view?).',
        },
      ],
      mindmap_matrix: [
        {
          category: '1. Ai là người nói?',
          prompt:
            "Kiểm tra chuyên môn thật sự — tránh lỗi 'Viện dẫn uy tín đáng ngờ' (nhờ thợ sửa xe, không nhờ đầu bếp sửa xích xe).",
          sample_keywords:
            "Kiểm tra chuyên môn thật sự — tránh lỗi 'Viện dẫn uy tín đáng ngờ' (nhờ thợ sửa xe, không nhờ đầu bếp sửa xích xe).",
        },
        {
          category: '2. Bằng chứng xác thực ở đâu?',
          prompt:
            'Đòi hỏi số liệu/nghiên cứu đáng tin cậy — không tin mù quáng lời chứng cá nhân hay ảnh chụp màn hình thiếu kiểm chứng.',
          sample_keywords:
            'Đòi hỏi số liệu/nghiên cứu đáng tin cậy — không tin mù quáng lời chứng cá nhân hay ảnh chụp màn hình thiếu kiểm chứng.',
        },
        {
          category: '3. Mục đích đằng sau là gì?',
          prompt:
            'Nhìn thấu động cơ ẩn (bán hàng, câu view, thao túng cảm xúc) như chiếc kẹo miễn phí trước cửa khu vui chơi đắt đỏ.',
          sample_keywords:
            'Nhìn thấu động cơ ẩn (bán hàng, câu view, thao túng cảm xúc) như chiếc kẹo miễn phí trước cửa khu vui chơi đắt đỏ.',
        },
      ],
      reflection_321: {
        three_learned: [
          '3 câu hỏi bảo vệ: Ai là người nói? Bằng chứng xác thực ở đâu? Họ nói nhằm mục đích gì?',
          'Người nổi tiếng hay nhiều like không đồng nghĩa với chuyên môn đúng lĩnh vực hoặc bằng chứng khoa học vững chắc.',
          'Nhận diện động cơ ẩn và sự thao túng cảm xúc giúp giữ tâm trí bình tĩnh và làm chủ quyết định.',
        ],
        two_surprises: [
          'Một lời chứng cá nhân nghe rất thuyết phục vẫn có thể bị thổi phồng hoặc trả tiền quảng cáo.',
          'Chiếc kẹo miễn phí ngoài cửa đôi khi là cách dẫn dụ vào khu trò chơi đắt tiền, tương tự chiêu trò câu view/bán hàng trên mạng.',
        ],
        one_traffic_light: {
          status: 'green',
          question:
            'Trước khi tin hoặc làm theo thông tin trên mạng, em sẽ quét qua 3 câu hỏi bảo vệ như đi qua cổng an ninh.',
        },
      },
      takeaway_sentence:
        'Ba câu hỏi bảo vệ giống như cánh cổng an ninh quét hành lý trước khi lên máy bay. Hãy kiểm tra thật kỹ trước khi cho bất kỳ thông tin nào bước vào tâm trí con.',
    },
  },

  // ===========================================================================
  // CRITICAL THINKING - 4: ỨNG XỬ VỚI AI — 'TRỢ LÝ GỢI Ý' CHỨ KHÔNG PHẢI 'BÁCH KHOA TOÀN THƯ LUÔN ĐÚNG'
  // ===========================================================================
  {
    id: 'critical-thinking-4-ung-xu-voi-ai',
    slug: 'critical-thinking-4-ung-xu-voi-ai',
    subject: 'Tư duy phản biện',
    grade: 7,
    title:
      "Critical Thinking - 4: Ứng Xử Với AI — 'Trợ Lý Gợi Ý' Chứ Không Phải 'Bách Khoa Toàn Thư Luôn Đúng'",
    subtitle:
      'Bài học 4: Làm chủ công nghệ trí tuệ nhân tạo bằng tư duy độc lập, nhận diện "Ảo giác AI" (AI Hallucination) và bảo vệ tiếng nói độc bản của chính mình.',
    target_time_minutes: 25,
    article_type: 'metacognition',
    category: 'metacognition',

    // PHA 1: PLANNING
    planning: {
      active_recall_question:
        'Con đã từng nhờ các công cụ AI hỗ trợ tìm kiếm ý tưởng hay giải thích bài tập bao giờ chưa? Con cảm thấy nó tiện lợi ở điểm nào?',
      prediction_prompt:
        'Nếu có một người bạn ngày nào cũng làm hộ bài tập về nhà cho con, theo con sau một năm năng lực học tập thực sự của con sẽ tiến bộ hay thụt lùi?',
    },

    // PHA 2: MONITORING (3 Chặng đọc)
    chunks: [
      {
        chunk_id: 'chunk-1',
        order: 1,
        title:
          "Chặng 1: Bản chất của AI — 'Máy dự đoán từ ngữ' chứ không có ý thức",
        original_text:
          "**Trí tuệ nhân tạo (AI)** học từ hàng triệu trang sách báo trên Internet và dùng các thuật toán toán học cực mạnh để **dự đoán từ ngữ**: từ ngữ nào nên xuất hiện tiếp theo để câu trả lời nghe trôi chảy và hợp lý nhất. Tuy nhiên, AI không có trái tim, không có ý thức và không thực sự 'hiểu' thế giới như một con người. AI giống như một chiếc gương phản chiếu lại kho dữ liệu khổng lồ của nhân loại: trong kho dữ liệu đó có tri thức khoa học rực rỡ, nhưng cũng chứa đầy những thông tin sai lệch, định kiến và cả những điều vô căn cứ. AI chỉ nhặt và ghép từ lại, chứ không thể chịu trách nhiệm cho sự thật.",
        feynman_explanation: {
          dialogue_question:
            'Tại sao AI trả lời câu nào cũng mượt mà nhưng không thể chịu trách nhiệm cho sự thật?',
          dialogue_answer:
            'AI giống hệt như một chú vẹt thông minh nhất hành tinh! Chú vẹt có thể học thuộc lòng hàng nghìn câu nói của các giáo sư và hót lại vanh vách bằng giọng điệu rất trịnh trọng, nhưng chú vẹt không hiểu gì về bản chất của bài toán.',
          metacognition_modeling:
            "Ba: 'Nhiều bạn học sinh thấy AI trả lời câu nào cũng dài và mượt nên tưởng AI là ông Bụt biết tuốt mọi sự thật con nhỉ.' — Con: 'Dạ, giờ con biết AI chỉ là cỗ máy ghép chữ siêu nhanh thôi, con không bao giờ tin mù quáng vào nó nữa ạ!'",
        },
        han_viet_popups: [
          {
            term: 'Trí tuệ nhân tạo',
            formula:
              'Trí tuệ (khả năng nhận thức, hiểu biết) + Nhân tạo (do con người tạo ra)',
            meaning:
              'Hệ thống máy tính mô phỏng các quá trình xử lý ngôn ngữ, nhận diện mẫu và tính toán của con người.',
            english_anchor: 'Artificial Intelligence (AI)',
          },
          {
            term: 'Dự đoán từ ngữ',
            formula: 'Dự đoán (đoán trước) + Từ ngữ',
            meaning:
              'Cơ chế xâu chuỗi các từ có xác suất xuất hiện nối tiếp nhau cao nhất dựa trên dữ liệu đã học.',
            english_anchor: 'Next-Token Prediction',
          },
        ],
        han_viet_Popup: [
          {
            term: 'Trí tuệ nhân tạo',
            formula:
              'Trí tuệ (khả năng nhận thức, hiểu biết) + Nhân tạo (do con người tạo ra)',
            meaning:
              'Hệ thống máy tính mô phỏng các quá trình xử lý ngôn ngữ, nhận diện mẫu và tính toán của con người.',
            english_anchor: 'Artificial Intelligence (AI)',
          },
          {
            term: 'Dự đoán từ ngữ',
            formula: 'Dự đoán (đoán trước) + Từ ngữ',
            meaning:
              'Cơ chế xâu chuỗi các từ có xác suất xuất hiện nối tiếp nhau cao nhất dựa trên dữ liệu đã học.',
            english_anchor: 'Next-Token Prediction',
          },
        ],
      },
      {
        chunk_id: 'chunk-2',
        order: 2,
        title:
          "Chặng 2: Căn bệnh 'ảo giác' của AI — Bịa chuyện với gương mặt tỉnh bơ",
        original_text:
          "Các nhà khoa học phát hiện ra một hiện tượng rất đặc biệt ở AI gọi là **'Ảo giác AI' (AI Hallucination)**. Đó là khi AI không tìm thấy câu trả lời chính xác, thay vì nói 'tôi không biết', nó sẽ tự động bịa ra một câu trả lời hoàn toàn hư cấu nhưng trình bày với giọng điệu cực kỳ tự tin, đĩnh đạc như thật! AI có thể bịa ra một cuốn sách chưa từng tồn tại, một danh nhân lịch sử không có thật, hoặc giải sai hoàn toàn một bài toán nhưng vẫn khẳng định mình đúng 100%. Nếu con lười biếng bê nguyên văn câu trả lời của AI vào bài nộp cho thầy cô, con không chỉ bị điểm kém mà còn đánh mất **uy tín cá nhân** của mình.",
        feynman_explanation: {
          dialogue_question:
            "Hiện tượng 'Ảo giác AI' khiến câu trả lời của AI dễ đánh lừa người đọc ở chỗ nào?",
          dialogue_answer:
            "AI giống như một người phụ tá siêu chăm chỉ, việc gì giao cũng nhận lời làm ngay tắp lự. Nhưng thỉnh thoảng anh chàng này lại đãng trí và thích 'chém gió' bịa chuyện để không bị chê là kém cỏi!",
          metacognition_modeling:
            "Ba: 'Nếu phụ tá hay chém gió như vậy thì người làm sếp phải xử lý thế nào con?' — Con: 'Người sếp phải cầm bút đỏ kiểm tra lại từng số liệu, đối chiếu lại với sách giáo khoa trước khi ký duyệt ba ạ!'",
        },
        han_viet_popups: [
          {
            term: 'Ảo giác AI',
            formula: 'Ảo giác (nhận thức sai lệch, không có thật) + AI',
            meaning:
              'Hiện tượng AI tự bịa đặt số liệu, nguồn dẫn hoặc sự kiện sai sự thật nhưng viết bằng giọng điệu rất thuyết phục.',
            english_anchor: 'AI Hallucination',
          },
          {
            term: 'Uy tín cá nhân',
            formula: 'Uy tín (lòng tin và sự tín nhiệm) + Cá nhân',
            meaning:
              'Lòng tin của thầy cô, gia đình và bạn bè đối với sự trung thực, trách nhiệm và năng lực thật của con.',
            english_anchor: 'Personal Credibility',
          },
        ],
        han_viet_Popup: [
          {
            term: 'Ảo giác AI',
            formula: 'Ảo giác (nhận thức sai lệch, không có thật) + AI',
            meaning:
              'Hiện tượng AI tự bịa đặt số liệu, nguồn dẫn hoặc sự kiện sai sự thật nhưng viết bằng giọng điệu rất thuyết phục.',
            english_anchor: 'AI Hallucination',
          },
          {
            term: 'Uy tín cá nhân',
            formula: 'Uy tín (lòng tin và sự tín nhiệm) + Cá nhân',
            meaning:
              'Lòng tin của thầy cô, gia đình và bạn bè đối với sự trung thực, trách nhiệm và năng lực thật của con.',
            english_anchor: 'Personal Credibility',
          },
        ],
      },
      {
        chunk_id: 'chunk-3',
        order: 3,
        title:
          'Chặng 3: Con là người sếp, AI là thư ký — Bảo vệ tiếng nói độc bản',
        original_text:
          'Trong thời đại AI, điều quý giá nhất của con người không phải là tốc độ gõ phím hay khả năng tra cứu, mà là: Năng lực tư duy độc lập, Lòng trắc ẩn và **Tiếng nói độc bản** của chính con. Hãy dùng AI như một người thư ký mẫn cán: nhờ AI gợi ý 3 ý tưởng mở bài, tóm tắt một bài đọc dài, hoặc giải thích một khái niệm khó hiểu bằng cách nói đơn giản hơn. Sau đó, chính con phải tự suy ngẫm, chọn lọc ý hay, kiểm tra lại dữ liệu và tự tay viết lại bằng phong cách riêng của mình. Nhờ người khác nâng tạ hộ thì cơ bắp mình không bao giờ khỏe lên được nhờ **nỗ lực tự thân**!',
        feynman_explanation: {
          dialogue_question:
            'Vì sao không nên để AI viết hộ bài văn hoặc làm hộ bài tập?',
          dialogue_answer:
            'Con là vị Đạo diễn tài ba của bộ phim cuộc đời mình, còn AI chỉ là người phụ trách đạo cụ sân khấu. Đạo cụ có lộng lẫy đến mấy thì kịch bản và linh hồn của bộ phim vẫn phải do chính đạo diễn sáng tạo ra!',
          metacognition_modeling:
            "Ba: 'Nếu con để AI viết hộ bài văn thì bài văn đó là của máy tính, tâm hồn con chẳng thu nhận được gì.' — Con: 'Dạ, con sẽ dùng AI để tìm gợi ý thôi, còn từng câu chữ con sẽ tự suy nghĩ và viết bằng chính cảm xúc của con!'",
        },
        han_viet_popups: [
          {
            term: 'Tiếng nói độc bản',
            formula:
              'Tiếng nói (cách diễn đạt, tiếng lòng) + Độc bản (duy nhất, không sao chép)',
            meaning:
              'Văn phong, cảm xúc và cách tư duy chân thật, mang dấu ấn riêng của chính con.',
            english_anchor: 'Authentic Voice',
          },
          {
            term: 'Nỗ lực tự thân',
            formula: 'Nỗ lực (cố gắng) + Tự thân (chính bản thân mình tự làm)',
            meaning:
              'Quá trình não bộ tự suy nghĩ, thử nghiệm và vượt qua thử thách để thực sự trưởng thành.',
            english_anchor: 'Self-Reliant Effort',
          },
        ],
        han_viet_Popup: [
          {
            term: 'Tiếng nói độc bản',
            formula:
              'Tiếng nói (cách diễn đạt, tiếng lòng) + Độc bản (duy nhất, không sao chép)',
            meaning:
              'Văn phong, cảm xúc và cách tư duy chân thật, mang dấu ấn riêng của chính con.',
            english_anchor: 'Authentic Voice',
          },
          {
            term: 'Nỗ lực tự thân',
            formula: 'Nỗ lực (cố gắng) + Tự thân (chính bản thân mình tự làm)',
            meaning:
              'Quá trình não bộ tự suy nghĩ, thử nghiệm và vượt qua thử thách để thực sự trưởng thành.',
            english_anchor: 'Self-Reliant Effort',
          },
        ],
      },
    ],

    // PHA 3: EVALUATING
    evaluating: {
      qar_questions: [
        {
          type: 'right_there',
          level_label: 'Nấc 1 — Trực tiếp trong bài',
          question:
            "Hiện tượng 'Ảo giác của AI' (AI Hallucination) là gì và tại sao nó lại nguy hiểm?",
          hint: 'Xem lại Chặng 2: AI tự bịa ra thông tin hư cấu với giọng điệu tự tin như thật, dễ làm người đọc tin sai hoặc mất uy tín nếu bê nguyên văn.',
        },
        {
          type: 'think_search',
          level_label: 'Nấc 2 — Suy ngẫm & Liên kết',
          question:
            "Tại sao tác giả lại so sánh việc nhờ AI làm hộ bài tập với việc 'nhờ người khác tập gym hộ mình'?",
          hint: 'Kết nối Chặng 3 với tư duy cơ bắp não bộ: người khác nâng tạ hộ thì cơ bắp và trí tuệ của chính mình không được rèn luyện.',
        },
        {
          type: 'author_and_me',
          level_label: 'Nấc 3 — Liên hệ thực tế & Hành động',
          question:
            'Hãy nêu 2 cách con có thể sử dụng AI để giúp mình học giỏi hơn mà không biến bản thân thành kẻ phụ thuộc vào máy móc.',
          hint: 'Ví dụ: nhờ gợi ý ý tưởng hoặc giải thích dễ hiểu hơn, rồi tự kiểm chứng dữ liệu và tự tay viết bằng ngôn ngữ của mình.',
        },
      ],
      mindmap_matrix: [
        {
          category: 'Bản chất của AI',
          prompt:
            'Máy dự đoán từ ngữ dựa trên dữ liệu, không có ý thức hay chịu trách nhiệm cho sự thật — giống chú vẹt ghép chữ.',
          sample_keywords:
            'Máy dự đoán từ ngữ dựa trên dữ liệu, không có ý thức hay chịu trách nhiệm cho sự thật — giống chú vẹt ghép chữ.',
        },
        {
          category: 'Ảo giác AI (Hallucination)',
          prompt:
            'Tự tin bịa chuyện hư cấu khi thiếu dữ liệu — người sếp phải kiểm tra chéo lại trước khi tin/dùng.',
          sample_keywords:
            'Tự tin bịa chuyện hư cấu khi thiếu dữ liệu — người sếp phải kiểm tra chéo lại trước khi tin/dùng.',
        },
        {
          category: 'Làm chủ tư duy độc lập',
          prompt:
            'Con là đạo diễn / người sếp, AI là thư ký gợi ý — giữ tiếng nói độc bản và nỗ lực tự thân.',
          sample_keywords:
            'Con là đạo diễn / người sếp, AI là thư ký gợi ý — giữ tiếng nói độc bản và nỗ lực tự thân.',
        },
      ],
      reflection_321: {
        three_learned: [
          'AI dự đoán từ ngữ từ dữ liệu có sẵn, không có ý thức và không thay thế được việc kiểm chứng sự thật.',
          'Ảo giác AI (AI Hallucination) khiến máy có thể bịa thông tin sai nhưng nói rất tự tin.',
          'Con giữ vai trò người chỉ huy/đạo diễn, dùng AI làm trợ lý gợi ý và bảo vệ tiếng nói độc bản của mình.',
        ],
        two_surprises: [
          'AI không có ý thức hay sự thấu hiểu như con người mà chỉ xâu chuỗi từ ngữ theo xác suất và dữ liệu.',
          'Bê nguyên văn câu trả lời chưa kiểm chứng của AI có thể khiến ta mắc lỗi sai hoặc mất uy tín cá nhân.',
        ],
        one_traffic_light: {
          status: 'green',
          question:
            'Khi dùng AI hỗ trợ học tập, em sẽ luôn kiểm tra chéo lại thông tin và tự tay suy nghĩ, viết bài bằng chính mình.',
        },
      },
      takeaway_sentence:
        'AI là một người trợ lý đắc lực, nhưng con mới là thuyền trưởng nắm giữ bánh lái tư duy. Đừng bao giờ giao chìa khóa trí tuệ của con cho máy móc suy nghĩ hộ.',
    },
  },

  // ===========================================================================
  // CRITICAL THINKING - 5: 'CÒN GÓC NHÌN NÀO KHÁC KHÔNG?' — THOÁT KHỎI BẪY THIÊN VỊ
  // ===========================================================================
  {
    id: 'critical-thinking-5-con-goc-nhin-nao-khac',
    slug: 'critical-thinking-5-con-goc-nhin-nao-khac',
    subject: 'Tư duy phản biện',
    grade: 7,
    title:
      "Critical Thinking - 5: 'Còn Góc Nhìn Nào Khác Không?' — Thoát Khỏi Bẫy Thiên Vị",
    subtitle:
      'Bài học 5: Mở rộng tầm nhìn đa chiều, phá vỡ bẫy tư duy nhị nguyên trắng - đen (Dichotomous Thinking), vượt qua bẫy thiên vị xác nhận và thực hành mệnh đề "NẾU... THÌ...".',
    target_time_minutes: 25,
    article_type: 'metacognition',
    category: 'metacognition',

    // PHA 1: PLANNING
    planning: {
      active_recall_question:
        "Con đã từng nghe câu chuyện ngụ ngôn 'Thầy bói xem voi' chưa? Tại sao mỗi ông thầy bói lại miêu tả con voi một cách hoàn toàn trái ngược nhau?",
      prediction_prompt:
        'Khi con và một người bạn tranh cãi về một vấn đề ở trường, liệu có khi nào cả hai bạn đều có phần đúng ở góc nhìn của riêng mình không?',
    },

    // PHA 2: MONITORING (3 Chặng đọc)
    chunks: [
      {
        chunk_id: 'chunk-1',
        order: 1,
        title: 'Chặng 1: Chiếc bẫy tư duy trắng - đen (Tư duy nhị nguyên)',
        original_text:
          'Trong cuộc sống hàng ngày, tâm trí chúng ta rất thích lối suy nghĩ **nhị nguyên** (Dichotomous Thinking): chỉ có Đúng hoặc Sai, Tốt hoặc Xấu, Tuyệt vời hoặc Tệ hại. Lối nghĩ trắng - đen này giống như một công tắc đèn: chỉ có Bật hoặc Tắt. Nhưng thế giới thực tế hiếm khi đơn giản như vậy. Cuộc sống chứa đầy những dải màu sắc phong phú ở giữa hai cực trắng đen. Nếu chỉ nhìn đời qua hai màu đối lập, con sẽ rất dễ vội vàng phán xét người khác, bỏ lỡ những giải pháp sáng tạo và tự giam mình trong sự hẹp hòi của tư duy cố định, thiếu góc nhìn **đa chiều**.',
        feynman_explanation: {
          dialogue_question:
            'Lối suy nghĩ trắng - đen giống vật gì quen thuộc và vì sao ta không nên áp dụng cứng nhắc cho mọi việc?',
          dialogue_answer:
            'Công tắc đèn phòng học chỉ có Bật hoặc Tắt. Nhưng chiếc nút vặn âm lượng trên tai nghe của con thì có thể chỉnh từ mức 1 đến mức 100! Đừng bắt cuộc sống phải là công tắc Bật/Tắt, hãy học cách điều chỉnh như nút vặn âm lượng.',
          metacognition_modeling:
            "Ba: 'Khi có ai đó ép con phải chọn: Một là nghe theo tớ, hai là cậu không phải bạn tớ, con thấy sao?' — Con: 'Dạ, đó là cái bẫy ép buộc trắng đen! Con sẽ bảo: Tớ vẫn là bạn tốt của cậu, nhưng việc này tớ có góc nhìn khác!'",
        },
        han_viet_popups: [
          {
            term: 'Tư duy nhị nguyên',
            formula: 'Nhị (hai) + Nguyên (gốc, bản chất) + Tư duy',
            meaning:
              'Lối suy nghĩ cực đoan coi mọi vấn đề chỉ có hai thái cực đối đầu nhau (đúng/sai, tốt/xấu) mà bỏ qua sắc thái trung gian.',
            english_anchor: 'Dichotomous Thinking / Black-and-White Thinking',
          },
          {
            term: 'Đa chiều',
            formula: 'Đa (nhiều) + Chiều (khía cạnh, góc độ)',
            meaning:
              'Khả năng nhìn một sự việc dưới nhiều góc độ, sắc thái và hoàn cảnh khác nhau.',
            english_anchor: 'Multidimensional / Multi-perspective',
          },
        ],
        han_viet_Popup: [
          {
            term: 'Tư duy nhị nguyên',
            formula: 'Nhị (hai) + Nguyên (gốc, bản chất) + Tư duy',
            meaning:
              'Lối suy nghĩ cực đoan coi mọi vấn đề chỉ có hai thái cực đối đầu nhau (đúng/sai, tốt/xấu) mà bỏ qua sắc thái trung gian.',
            english_anchor: 'Dichotomous Thinking / Black-and-White Thinking',
          },
          {
            term: 'Đa chiều',
            formula: 'Đa (nhiều) + Chiều (khía cạnh, góc độ)',
            meaning:
              'Khả năng nhìn một sự việc dưới nhiều góc độ, sắc thái và hoàn cảnh khác nhau.',
            english_anchor: 'Multidimensional / Multi-perspective',
          },
        ],
      },
      {
        chunk_id: 'chunk-2',
        order: 2,
        title: "Chặng 2: Bài học 'Thầy bói xem voi' và bẫy thiên vị xác nhận",
        original_text:
          'Trong câu chuyện ngụ ngôn nổi tiếng, ông thầy bói sờ vòi voi thì khẳng định voi giống con đỉa; ông sờ tai voi thì cãi voi giống chiếc quạt nan; ông sờ chân voi lại quả quyết voi giống chiếc cột đình. Mỗi ông thầy bói đều đúng với phần trải nghiệm nhỏ bé của mình, nhưng họ đều sai lầm nghiêm trọng khi tưởng rằng phần nhỏ đó là **toàn diện** cả con voi! Các nhà tâm lý học gọi đây là **Bẫy thiên vị xác nhận** (Confirmation Bias): chúng ta chỉ chăm chăm tìm kiếm những gì củng cố cho niềm tin có sẵn của mình và phớt lờ phần còn lại. Muốn nhìn thấy toàn bộ con voi, con phải dũng cảm bước sang phía người khác để lắng nghe.',
        feynman_explanation: {
          dialogue_question:
            'Làm sao để nhìn thấy bức tranh rộng lớn hơn thay vì chỉ thấy một mảnh nhỏ?',
          dialogue_answer:
            'Nếu con đứng ở cửa sổ phòng ngủ, con chỉ nhìn thấy khoảnh sân sau nhà. Muốn nhìn thấy con đường lớn và dòng xe cộ phía trước, con phải mở cửa và chạy ra ban công phòng khách!',
          metacognition_modeling:
            "Ba: 'Khi gặp người không đồng ý với mình, con cảm thấy thế nào?' — Con: 'Trước đây con hay bực mình, nhưng giờ con thấy tò mò muốn biết: Ồ, họ đang đứng ở góc nào mà lại nhìn thấy điều đó nhỉ!'",
        },
        han_viet_popups: [
          {
            term: 'Thiên vị xác nhận',
            formula:
              'Thiên vị (nghiêng về một phía) + Xác nhận (khẳng định thêm)',
            meaning:
              'Thói quen chỉ chú ý và tin vào những thông tin hợp với ý mình, đồng thời bỏ qua bằng chứng ngược lại.',
            english_anchor: 'Confirmation Bias',
          },
          {
            term: 'Toàn diện',
            formula: 'Toàn (đầy đủ, trọn vẹn) + Diện (mặt, khía cạnh)',
            meaning:
              'Nhìn thấy bức tranh lớn bao gồm đầy đủ các mặt, các yếu tố liên quan chứ không chỉ một phần nhỏ.',
            english_anchor: 'Comprehensive / Holistic',
          },
        ],
        han_viet_Popup: [
          {
            term: 'Thiên vị xác nhận',
            formula:
              'Thiên vị (nghiêng về một phía) + Xác nhận (khẳng định thêm)',
            meaning:
              'Thói quen chỉ chú ý và tin vào những thông tin hợp với ý mình, đồng thời bỏ qua bằng chứng ngược lại.',
            english_anchor: 'Confirmation Bias',
          },
          {
            term: 'Toàn diện',
            formula: 'Toàn (đầy đủ, trọn vẹn) + Diện (mặt, khía cạnh)',
            meaning:
              'Nhìn thấy bức tranh lớn bao gồm đầy đủ các mặt, các yếu tố liên quan chứ không chỉ một phần nhỏ.',
            english_anchor: 'Comprehensive / Holistic',
          },
        ],
      },
      {
        chunk_id: 'chunk-3',
        order: 3,
        title:
          "Chặng 3: Mệnh đề 'Nếu... Thì...' và chiếc chìa khóa mở rộng góc nhìn",
        original_text:
          "Trong Chương 13 cuốn sách Asking the Right Questions, các tác giả khuyên chúng ta nên sử dụng **mệnh đề điều kiện** 'NẾU... THÌ...' để giải phóng tư duy. Thay vì tranh cãi gay gắt xem một việc là 'Tốt' hay 'Xấu', hãy hỏi: 'Điều này tốt trong trường hợp nào, và chưa tốt trong hoàn cảnh nào?'. Ví dụ: 'Nếu xét về mặt tiện lợi thì đi xe máy nhanh hơn, nhưng nếu xét về an toàn và bảo vệ môi trường thì xe buýt lại tốt hơn rất nhiều'. Biết tự hỏi: 'Còn góc nhìn nào khác không?' sẽ biến con thành một người vừa có tư duy phản biện sắc bén, vừa có trái tim **thấu cảm**, biết lắng nghe và đồng cảm với mọi người.",
        feynman_explanation: {
          dialogue_question:
            "Mệnh đề 'NẾU... THÌ...' giúp gì khi hai người có ý kiến trái ngược nhau?",
          dialogue_answer:
            'Đó là chiếc chìa khóa vạn năng: Thay vì nhảy vào cuộc cãi cọ xem ai thắng ai thua, con chỉ cần thử xỏ chân vào đôi giày của bạn mình và bước đi vài bước!',
          metacognition_modeling:
            "Ba: 'Khi con biết dùng từ NẾU... THÌ..., con sẽ thấy mọi cuộc tranh luận đều trở nên nhẹ nhàng và văn minh hơn.' — Con: 'Dạ, con không cần phải thắng thua nữa, con và bạn cùng nhau tìm ra giải pháp tốt nhất cho cả hai!'",
        },
        han_viet_popups: [
          {
            term: 'Mệnh đề điều kiện',
            formula:
              "Mệnh đề (cụm ý có chủ-vị trong câu) + Điều kiện ('Nếu... thì...')",
            meaning:
              'Cách lập luận linh hoạt gắn liền với từng hoàn cảnh và bối cảnh cụ thể thay vì phán xét tuyệt đối.',
            english_anchor: 'Conditional Clause (If... Then...)',
          },
          {
            term: 'Thấu cảm',
            formula: 'Thấu (hiểu sâu, xuyên qua) + Cảm (cảm nhận, đồng cảm)',
            meaning:
              'Khả năng đặt mình vào vị trí, hoàn cảnh của người khác để cảm nhận và thấu hiểu.',
            english_anchor: 'Empathy',
          },
        ],
        han_viet_Popup: [
          {
            term: 'Mệnh đề điều kiện',
            formula:
              "Mệnh đề (cụm ý có chủ-vị trong câu) + Điều kiện ('Nếu... thì...')",
            meaning:
              'Cách lập luận linh hoạt gắn liền với từng hoàn cảnh và bối cảnh cụ thể thay vì phán xét tuyệt đối.',
            english_anchor: 'Conditional Clause (If... Then...)',
          },
          {
            term: 'Thấu cảm',
            formula: 'Thấu (hiểu sâu, xuyên qua) + Cảm (cảm nhận, đồng cảm)',
            meaning:
              'Khả năng đặt mình vào vị trí, hoàn cảnh của người khác để cảm nhận và thấu hiểu.',
            english_anchor: 'Empathy',
          },
        ],
      },
    ],

    // PHA 3: EVALUATING
    evaluating: {
      qar_questions: [
        {
          type: 'right_there',
          level_label: 'Nấc 1 — Trực tiếp trong bài',
          question:
            'Tư duy nhị nguyên trắng - đen là gì và tại sao nó lại hạn chế khả năng giải quyết vấn đề?',
          hint: 'Xem lại Chặng 1: chỉ nhìn hai thái cực đối lập như công tắc Bật/Tắt nên dễ phán xét vội vàng và bỏ lỡ giải pháp sáng tạo.',
        },
        {
          type: 'think_search',
          level_label: 'Nấc 2 — Suy ngẫm & Liên kết',
          question:
            "Tại sao việc đặt câu hỏi 'Trong trường hợp nào thì điều này đúng?' lại giúp ta tránh được tranh cãi vô bổ?",
          hint: 'Kết nối Chặng 2 và Chặng 3: giúp nhận ra mỗi người có thể đang đúng trong một hoàn cảnh riêng, chuyển từ thắng/thua sang tìm giải pháp phù hợp.',
        },
        {
          type: 'author_and_me',
          level_label: 'Nấc 3 — Liên hệ thực tế & Hành động',
          question:
            'Hãy nghĩ về một vấn đề trong lớp học (như việc xếp chỗ ngồi hay chọn trò chơi giờ ra chơi) và nêu ra 2 góc nhìn khác nhau của các bạn.',
          hint: "Thử dùng cấu trúc 'Nếu xét về... thì..., còn nếu xét về... thì...' để mô tả hai góc nhìn một cách công bằng.",
        },
      ],
      mindmap_matrix: [
        {
          category: 'Tư duy nhị nguyên trắng - đen',
          prompt:
            'Chỉ có Đúng/Sai hoặc Bật/Tắt như công tắc đèn — dễ phán xét cực đoan và bỏ lỡ giải pháp ở khoảng giữa.',
          sample_keywords:
            'Chỉ có Đúng/Sai hoặc Bật/Tắt như công tắc đèn — dễ phán xét cực đoan và bỏ lỡ giải pháp ở khoảng giữa.',
        },
        {
          category: 'Bẫy thiên vị xác nhận',
          prompt:
            "Giống 'Thầy bói xem voi' — chỉ thấy một phần nhỏ rồi tưởng là toàn bộ; cần sang ban công nhìn góc rộng hơn.",
          sample_keywords:
            "Giống 'Thầy bói xem voi' — chỉ thấy một phần nhỏ rồi tưởng là toàn bộ; cần sang ban công nhìn góc rộng hơn.",
        },
        {
          category: "Mệnh đề 'NẾU... THÌ...' & Thấu cảm",
          prompt:
            "Gắn nhận định với hoàn cảnh cụ thể, hỏi 'Còn góc nhìn nào khác không?' để lắng nghe và tìm giải pháp chung.",
          sample_keywords:
            "Gắn nhận định với hoàn cảnh cụ thể, hỏi 'Còn góc nhìn nào khác không?' để lắng nghe và tìm giải pháp chung.",
        },
      ],
      reflection_321: {
        three_learned: [
          'Tư duy nhị nguyên trắng - đen làm hẹp tầm nhìn; cuộc sống có nhiều sắc độ và góc nhìn đa chiều.',
          "Bẫy thiên vị xác nhận khiến ta chỉ nhìn một phần như 'Thầy bói xem voi' nếu không chủ động lắng nghe góc khác.",
          "Dùng mệnh đề 'NẾU... THÌ...' và hỏi 'Còn góc nhìn nào khác không?' giúp lập luận linh hoạt và thấu cảm hơn.",
        ],
        two_surprises: [
          'Mỗi ông thầy bói đều có phần đúng theo trải nghiệm riêng của mình nhưng lại sai khi coi đó là toàn bộ con voi.',
          "Thay vì tranh cãi thắng thua, dùng 'NẾU... THÌ...' giúp xác định rõ điều gì đúng trong hoàn cảnh nào.",
        ],
        one_traffic_light: {
          status: 'green',
          question:
            "Khi gặp ý kiến khác mình hoặc tranh luận, em sẽ tự hỏi 'Còn góc nhìn nào khác không?' và thử đặt mình vào góc nhìn của bạn.",
        },
      },
      takeaway_sentence:
        'Thế giới không chỉ có hai màu đen trắng, mà rực rỡ muôn vàn sắc màu. Hãy luôn tò mò hỏi Còn góc nhìn nào khác không? để tâm trí con luôn rộng mở và trái tim luôn biết thấu cảm.',
    },
  },

  // ===========================================================================
  // BÀI 1: LỊCH SỬ 7 - BÀI 6 (CÁC VƯƠNG QUỐC PHONG KIẾN ĐÔNG NAM Á)
  // ===========================================================================
  {
    id: 'lich-su-7-bai-6-dong-nam-a',
    slug: 'lich-su-7-bai-6-dong-nam-a',
    article_type: 'metacognition',
    subject: 'Lịch sử',
    grade: 7,
    title:
      'Lịch sử 7 - Bài 6: Sự hình thành và phát triển của các vương quốc phong kiến ở Đông Nam Á (Thế kỉ VII – X)',
    subtitle:
      'Giải mã vì sao vị trí "ngã tư đường biển" và gió mùa đã biến các tiểu quốc cổ thành những đế chế thương mại cường thịnh.',
    target_time_minutes: 15,
    planning: {
      active_recall_question:
        'Nhìn lên bản đồ khu vực Đông Nam Á, con thấy vùng biển của chúng ta nằm kẹp giữa hai đại dương và hai nền văn minh khổng lồ nào của châu Á?',
      prediction_prompt:
        'Đọc tiêu đề "Sự hình thành các vương quốc phong kiến Đông Nam Á (Thế kỉ VII - X)", con thử đoán xem các quốc gia này làm giàu từ nghề nông trồng lúa trong đất liền hay từ buôn bán đường biển?',
    },
    chunks: [
      {
        chunk_id: 'ls7-b6-chunk-1',
        order: 1,
        title: 'Chặng 1: "Ngã tư đường biển" và cú chuyển mình thế kỉ VII',
        original_text:
          'Từ thế kỉ VII đến thế kỉ X, lịch sử Đông Nam Á chứng kiến một bước ngoặt lớn. Trước đó, vương quốc Phù Nam từng làm chủ vùng biển phía Nam, nhưng đến đầu thế kỉ VII đã **suy vong**. Ngay lập tức, con đường **giao thương** hàng hải nối liền Ấn Độ Dương và Thái Bình Dương dịch chuyển xuống vùng **eo biển** Ma-lắc-ca. Nhờ luồng gió mùa thổi đều đặn theo mùa, hàng loạt quốc gia **phong kiến** mới đã trỗi dậy ở cả vùng lục địa lẫn vùng hải đảo.',
        han_viet_Popup: [
          {
            term: 'suy vong',
            formula: 'Suy [Yếu dần đi] + Vong [Mất đi, sụp đổ]',
            meaning: 'Yếu dần rồi đi đến chỗ sụp đổ, tan rã hoàn toàn.',
            english_anchor: 'Decline and Fall',
          },
          {
            term: 'giao thương',
            formula: 'Giao [Qua lại, trao đổi] + Thương [Buôn bán]',
            meaning: 'Hoạt động trao đổi, mua bán hàng hóa giữa các vùng hoặc các nước.',
            english_anchor: 'Trade / Commerce',
          },
          {
            term: 'phong kiến',
            formula: 'Phong [Ban cấp đất đai] + Kiến [Xây dựng, thiết lập]',
            meaning: 'Chế độ xã hội mà vua đứng đầu, ban đất cho quý tộc cai quản nông dân.',
            english_anchor: 'Feudal / Feudalism',
          },
        ],
        feynman_explanation: {
          dialogue_question:
            '🤔 Hỏi xoáy: Tại sao chỉ vì một cái "eo biển Ma-lắc-ca" mà cả bản đồ Đông Nam Á thay đổi?',
          dialogue_answer:
            '💡 Giải thích giản đơn: Con hãy tưởng tượng tàu buôn thời xưa giống như xe tải đường dài chạy từ Ấn Độ sang Trung Quốc. Khi "trạm dừng chân" cũ (Phù Nam) đóng cửa, tất cả xe tải buộc phải đi tắt qua con hẻm độc đạo mang tên Eo biển Ma-lắc-ca. Ai mở "trạm xăng và siêu thị" ngay con hẻm này thì chắc chắn hốt bạc!',
          metacognition_modeling:
            '🧠 Ba làm mẫu (Think-Aloud): Khi đọc đoạn này, ba gạch chân ngay cụm "Phù Nam suy vong" [P] và "eo biển Ma-lắc-ca" [*]. Ba tự hỏi: Khi một trung tâm cũ sụp đổ thì dòng tiền thương mại chảy đi đâu? À, nó chảy xuống eo biển phía Nam!',
        },
        student_reflection: {
          selected_symbols: ['*', 'P'],
          thought_note: '',
        },
      },
      {
        chunk_id: 'ls7-b6-chunk-2',
        order: 2,
        title: 'Chặng 2: Hai mô hình vương quốc — Nông nghiệp sông lớn & Thương cảng hải đảo',
        original_text:
          'Từ thế kỉ VII đến thế kỉ X, các vương quốc Đông Nam Á phát triển theo hai nhánh rõ rệt. Ở vùng **lục địa**, các quốc gia như Pa-gan (My-an-ma), Đva-ra-va-ti (Thái Lan), Chân Lạp (Cam-pu-chia) và Đại Cồ Việt hình thành trên những **lưu vực** sông lớn màu mỡ, lấy nông nghiệp trồng lúa nước làm gốc. Ngược lại, ở vùng **hải đảo**, vương quốc Sri Vi-giay-a (trên đảo Su-ma-tra, In-đô-nê-xi-a) lại vươn lên **cường thịnh** nhờ kiểm soát toàn bộ tàu thuyền qua lại eo biển Ma-lắc-ca.',
        han_viet_Popup: [
          {
            term: 'lục địa',
            formula: 'Lục [Đất liền] + Địa [Vùng đất]',
            meaning: 'Phần đất liền rộng lớn nối liền nhau trên bề mặt Trái Đất.',
            english_anchor: 'Mainland / Continent',
          },
          {
            term: 'lưu vực',
            formula: 'Lưu [Dòng nước chảy] + Vực [Vùng, khu vực]',
            meaning: 'Vùng đất rộng lớn quanh con sông, nơi nước mưa và phù sa đổ dồn về.',
            english_anchor: 'River Basin',
          },
          {
            term: 'cường thịnh',
            formula: 'Cường [Mạnh mẽ] + Thịnh [Phát triển rực rỡ, giàu có]',
            meaning: 'Giàu mạnh và phát triển rực rỡ ở mức cao nhất.',
            english_anchor: 'Prosperous & Powerful',
          },
        ],
        feynman_explanation: {
          dialogue_question:
            '🤔 Hỏi xoáy: Cùng ở Đông Nam Á mà sao người làm ruộng, người lại đi thu phí tàu biển?',
          dialogue_answer:
            '💡 Giải thích giản đơn: Giống như hai người bạn khởi nghiệp dựa vào "vốn tự có" của nhà mình! Nhà bạn ở vùng đồng bằng có sông lớn nhiều phù sa (như Chân Lạp, Đại Cồ Việt) thì mở nông trại trồng lúa nuôi quân. Còn nhà bạn Sri Vi-giay-a ở ngoài đảo nhiều núi đá nhưng nằm ngay mặt tiền đường biển quốc tế thì mở cảng thu thuế và bán gia vị!',
          metacognition_modeling:
            '🧠 Ba làm mẫu (Think-Aloud): Ba thấy từ "Ngược lại" — đây là dấu hiệu so sánh đối lập! Ba đánh dấu [*] cho cặp đối lập: Lục địa (Lưu vực sông ➔ Trồng lúa) vs. Hải đảo (Eo biển ➔ Thương cảng Sri Vi-giay-a).',
        },
        student_reflection: {
          selected_symbols: ['*', 'C'],
          thought_note: '',
        },
      },
      {
        chunk_id: 'ls7-b6-chunk-3',
        order: 3,
        title: 'Chặng 3: Mạng lưới gia vị và giao lưu văn hóa rực rỡ',
        original_text:
          'Không chỉ thu thuế tàu buôn, các thương cảng Đông Nam Á còn cung cấp những **đặc sản** quý hiếm mà thế giới săn lùng như trầm hương, đinh hương, nhục đậu khấu và hồ tiêu. Thông qua các chuyến tàu buôn, những luồng tư tưởng tôn giáo lớn như Phật giáo và Ấn Độ giáo (Hin-đu giáo) cùng chữ Phạn được **du nhập** hòa quyện với tín ngưỡng **bản địa**, tạo nên những công trình kiến trúc kỳ vĩ như đền Bô-rô-bu-đua (In-đô-nê-xi-a).',
        han_viet_Popup: [
          {
            term: 'đặc sản',
            formula: 'Đặc [Riêng biệt, nổi bật] + Sản [Sản vật làm ra]',
            meaning: 'Sản vật quý, nổi tiếng chỉ riêng một vùng đất mới có.',
            english_anchor: 'Specialty / Local Delicacy',
          },
          {
            term: 'du nhập',
            formula: 'Du [Đưa từ xa tới] + Nhập [Đi vào bên trong]',
            meaning: 'Đưa văn hóa, kiến thức hoặc giống mới từ nước ngoài vào trong nước.',
            english_anchor: 'Introduce / Import (Culture)',
          },
          {
            term: 'bản địa',
            formula: 'Bản [Gốc rễ vốn có] + Địa [Vùng đất]',
            meaning: 'Có nguồn gốc lâu đời ngay tại vùng đất đó từ xưa.',
            english_anchor: 'Indigenous / Native',
          },
        ],
        feynman_explanation: {
          dialogue_question:
            '🤔 Hỏi xoáy: Tại sao đi buôn hạt tiêu, trầm hương mà lại xây được cả đại bảo tháp Phật giáo Bô-rô-bu-đua?',
          dialogue_answer:
            '💡 Giải thích giản đơn: Vì thời xưa tàu buôn phải nằm chờ gió mùa đổi chiều mất mấy tháng trời ở cảng! Trên tàu không chỉ có thương nhân mà còn có các nhà sư, học giả Ấn Độ. Trong lúc chờ gió, họ trò chuyện, truyền dạy chữ viết, kiến trúc và tôn giáo. Người Đông Nam Á cực kỳ thông minh: học cái hay của Ấn Độ nhưng biến tấu theo gu riêng (bản địa) của mình!',
          metacognition_modeling:
            '🧠 Ba làm mẫu (Think-Aloud): Ba đánh dấu [!] vì bất ngờ khi biết hạt tiêu, đinh hương thời xưa quý ngang vàng ròng, và đánh dấu [KL] cho bài học: Giao thương kinh tế luôn kéo theo giao lưu văn hóa!',
        },
        student_reflection: {
          selected_symbols: ['!', 'KL'],
          thought_note: '',
        },
      },
    ],
    evaluating: {
      qar_questions: [
        {
          type: 'right_there',
          level_label: 'Cấp độ 1: Tìm ngay trong bài (Right There)',
          question:
            'Sau khi vương quốc Phù Nam suy vong vào đầu thế kỉ VII, con đường giao thương hàng hải quốc tế đã dịch chuyển xuống khu vực eo biển nào?',
          hint: 'Con nhìn lại Chặng 1, câu thứ 3 có in đậm chữ "eo biển" nhé!',
        },
        {
          type: 'think_search',
          level_label: 'Cấp độ 2: Tổng hợp & Xâu chuỗi (Think & Search)',
          question:
            'Hãy so sánh điểm khác biệt cốt lõi về cơ sở kinh tế giữa các vương quốc ở vùng lục địa (như Chân Lạp, Pa-gan) và vương quốc ở vùng hải đảo (như Sri Vi-giay-a).',
          hint: 'Kết hợp hai nửa của Chặng 2: Một bên dựa vào lưu vực sông lớn, một bên dựa vào eo biển và thương cảng.',
        },
        {
          type: 'author_and_me',
          level_label: 'Cấp độ 3: Suy luận & Liên hệ (Author & Me)',
          question:
            'Ngày nay, eo biển Ma-lắc-ca và Biển Đông vẫn là tuyến đường vận tải biển nhộn nhịp bậc nhất thế giới. Theo con, Việt Nam có thể học được bài học gì từ sự cường thịnh của các vương quốc thương cảng xưa?',
          hint: 'Hãy nghĩ về việc phát triển cảng biển nước sâu, dịch vụ hậu cần hàng hải và mở cửa giao lưu quốc tế.',
        },
      ],
      mindmap_matrix: [
        {
          category: '1. Bối cảnh lịch sử (Thế kỉ VII - X)',
          prompt: 'Chuyện gì xảy ra với Phù Nam và tuyến đường biển dịch chuyển đi đâu?',
          sample_keywords: 'Phù Nam suy vong ➔ Tuyến thương mại dồn xuống eo biển Ma-lắc-ca',
        },
        {
          category: '2. Nhóm vương quốc Lục địa',
          prompt: 'Gồm những nước nào và làm giàu bằng nghề gì?',
          sample_keywords: 'Pa-gan, Chân Lạp, Đại Cồ Việt ➔ Lưu vực sông lớn ➔ Nông nghiệp lúa nước',
        },
        {
          category: '3. Nhóm vương quốc Hải đảo',
          prompt: 'Đại diện tiêu biểu là ai và nguồn thu chính từ đâu?',
          sample_keywords: 'Sri Vi-giay-a ➔ Kiểm soát eo biển Ma-lắc-ca, xuất khẩu gia vị, trầm hương',
        },
        {
          category: '4. Thành tựu Văn hóa - Tôn giáo',
          prompt: 'Tiếp thu tôn giáo nào và để lại công trình tiêu biểu gì?',
          sample_keywords: 'Phật giáo & Hin-đu giáo hòa quyện văn hóa bản địa (Đền Bô-rô-bu-đua)',
        },
      ],
      reflection_321: {
        three_learned: [
          'Các vương quốc phong kiến Đông Nam Á hình thành mạnh mẽ từ thế kỉ VII đến thế kỉ X.',
          'Có 2 mô hình kinh tế chính: Nông nghiệp lúa nước (lục địa) và Thương mại hàng hải (hải đảo).',
          'Con đường buôn bán gia vị trên biển đồng thời là con đường truyền bá Phật giáo và Ấn Độ giáo.',
        ],
        two_surprises: [
          'Hạt tiêu, đinh hương, trầm hương của Đông Nam Á từng được cả thế giới săn lùng như kho báu.',
          'Nhờ các thương nhân chờ gió mùa đổi chiều mà văn hóa và chữ viết lan tỏa hòa bình.',
        ],
        one_traffic_light: {
          status: 'green',
          question: '',
        },
      },
      takeaway_sentence:
        'Vị trí địa lí kết hợp với khả năng tận dụng lợi thế tự nhiên (dòng sông màu mỡ hoặc tuyến đường biển quốc tế) chính là chìa khóa tạo nên sự cường thịnh của các quốc gia Đông Nam Á.',
    },
  },

  // ===========================================================================
  // BÀI 2: ĐỊA LÍ 7 - BÀI 5 (THIÊN NHIÊN CHÂU Á)
  // ===========================================================================
  {
    id: 'dia-li-7-bai-5-thien-nhien-chau-a',
    slug: 'dia-li-7-bai-5-thien-nhien-chau-a',
    article_type: 'metacognition',
    subject: 'Địa lí',
    grade: 7,
    title:
      'Địa lí 7 - Bài 5: Vị trí địa lí, đặc điểm tự nhiên châu Á — Bức tranh thiên nhiên kỳ vĩ và phân hóa đa dạng',
    subtitle:
      'Khám phá nguyên lý địa lí giải thích vì sao châu Á vừa có đỉnh Everest cao nhất hành tinh, vừa có đủ mọi đới khí hậu trên Trái Đất.',
    target_time_minutes: 15,
    planning: {
      active_recall_question:
        'Khi nhắc đến châu Á — châu lục rộng lớn nhất thế giới nơi chúng ta đang sống, con nhớ ngay đến kỷ lục tự nhiên nào (ngọn núi cao nhất, hồ sâu nhất hay hoang mạc nào)?',
      prediction_prompt:
        'Theo con, vì sao cùng nằm ở châu Á nhưng người dân Việt Nam mặc áo ngắn đón gió mùa ẩm, trong khi người dân vùng Xi-bia (Nga) chịu lạnh -40°C và người Ả Rập sống giữa sa mạc cát nóng?',
    },
    chunks: [
      {
        chunk_id: 'dl7-b5-chunk-1',
        order: 1,
        title: 'Chặng 1: Kích thước khổng lồ và địa hình "Nóc nhà thế giới"',
        original_text:
          'Châu Á là châu lục rộng lớn nhất thế giới với diện tích phần đất liền khoảng 41,5 triệu km², trải dài từ vùng cực Bắc băng giá đến tận vùng xích đạo nóng ẩm. Địa hình châu Á vô cùng **hiểm trở** và bị **chia cắt** phức tạp: ở chính giữa là vùng núi và **sơn nguyên** đồ sộ cao bậc nhất hành tinh như dãy Hi-ma-lay-a (với đỉnh Ê-vơ-rét cao 8.848m) và sơn nguyên Tây Tạng, bao quanh là các đồng bằng châu thổ rộng lớn.',
        han_viet_Popup: [
          {
            term: 'hiểm trở',
            formula: 'Hiểm [Nguy hiểm, cheo leo] + Trở [Ngăn trở, khó vượt qua]',
            meaning: 'Địa hình có nhiều núi cao vực sâu, rất khó đi lại.',
            english_anchor: 'Rugged & Precarious',
          },
          {
            term: 'sơn nguyên',
            formula: 'Sơn [Núi] + Nguyên [Vùng đất rộng và tương đối bằng ở trên cao]',
            meaning: 'Khu vực đất rộng lớn gồm cả núi và các cao nguyên đồ sộ hợp thành.',
            english_anchor: 'Highland / Plateau Massif',
          },
          {
            term: 'chia cắt',
            formula: 'Chia [Tách ra] + Cắt [Ngăn thành nhiều mảnh]',
            meaning: 'Địa hình đan xen giữa núi cao, thung lũng sâu và đồng bằng, không bằng phẳng đồng nhất.',
            english_anchor: 'Fragmented Terrain',
          },
        ],
        feynman_explanation: {
          dialogue_question:
            '🤔 Hỏi xoáy: Tại sao vùng núi cao nhất châu Á lại tập trung dồn cục ở ngay vùng trung tâm?',
          dialogue_answer:
            '💡 Giải thích giản đơn: Con hãy hình dung ở giữa châu Á có một "chiếc mái nhà khổng lồ" (Sơn nguyên Tây Tạng và dãy Hi-ma-lay-a). Từ chiếc mái nhà cao chót vót ở trung tâm đó, các dãy núi và dòng sông lớn tỏa ra bốn phía giống như những máng nước chảy xuống các vùng đồng bằng thấp xung quanh!',
          metacognition_modeling:
            '🧠 Ba làm mẫu (Think-Aloud): Khi đọc số liệu "trải dài từ cực Bắc đến xích đạo", ba đánh dấu ngay [P] (Dự đoán): Trải dài nhiều vĩ độ như vậy thì chắc chắn đoạn tiếp theo sẽ nói về khí hậu phân hóa thành nhiều đới!',
        },
        student_reflection: {
          selected_symbols: ['*', 'P'],
          thought_note: '',
        },
      },
      {
        chunk_id: 'dl7-b5-chunk-2',
        order: 2,
        title: 'Chặng 2: Quy luật phân hóa khí hậu 2 chiều (Bắc - Nam & Đông - Tây)',
        original_text:
          'Khí hậu châu Á **phân hóa** cực kỳ đa dạng theo hai quy luật. Thứ nhất, từ Bắc xuống Nam có đủ các đới khí hậu: đới cực và cận cực, đới ôn đới, đới cận nhiệt và đới nhiệt đới. Thứ hai, trong mỗi đới lại chia thành nhiều kiểu khí hậu khác nhau từ vùng duyên hải vào sâu trong **nội địa**: ven biển có khí hậu **gió mùa** mưa nhiều, ẩm ướt; còn vùng trung tâm và Tây Nam Á lại mang khí hậu **lục địa** khô hạn khắc nghiệt.',
        han_viet_Popup: [
          {
            term: 'phân hóa',
            formula: 'Phân [Chia tách ra] + Hóa [Biến đổi thành khác nhau]',
            meaning: 'Tách ra và biến đổi thành nhiều vùng có đặc điểm tự nhiên khác hẳn nhau.',
            english_anchor: 'Differentiation / Zonation',
          },
          {
            term: 'nội địa',
            formula: 'Nội [Bên trong] + Địa [Đất liền]',
            meaning: 'Vùng đất nằm sâu bên trong lục địa, cách rất xa biển.',
            english_anchor: 'Inland / Interior',
          },
          {
            term: 'lục địa',
            formula: 'Lục [Đất liền] + Địa [Vùng đất]',
            meaning: 'Kiểu khí hậu đặc trưng của vùng xa biển: mùa hè rất nóng, mùa đông rất lạnh và ít mưa.',
            english_anchor: 'Continental Climate',
          },
        ],
        feynman_explanation: {
          dialogue_question:
            '🤔 Hỏi xoáy: Tại sao vùng ở sâu bên trong châu Á lại khô hạn đến mức thành hoang mạc?',
          dialogue_answer:
            '💡 Giải thích giản đơn: Mây mưa sinh ra từ hơi nước biển. Nhưng châu Á quá "bụng bự" (diện tích quá rộng) lại thêm "bức tường đá" Hi-ma-lay-a cao gần 9km chắn ngang! Khi gió biển mang mây mưa thổi vào, đi hết quãng đường hàng ngàn cây số và vướng núi cao thì rớt hết nước ở ven biển rồi, vào tới trung tâm chỉ còn gió khô khốc!',
          metacognition_modeling:
            '🧠 Ba làm mẫu (Think-Aloud): Ba vẽ ngay trong đầu trục tọa độ 2 chiều [*]: Chiều dọc (Bắc ➔ Nam) đổi theo ánh nắng mặt trời; Chiều ngang (Ven biển ➔ Nội địa) đổi theo lượng mưa từ ẩm sang khô!',
        },
        student_reflection: {
          selected_symbols: ['*', 'C'],
          thought_note: '',
        },
      },
      {
        chunk_id: 'dl7-b5-chunk-3',
        order: 3,
        title: 'Chặng 3: Mạng lưới sông ngòi và kho tàng khoáng sản bậc nhất',
        original_text:
          'Từ vùng núi cao trung tâm, nhiều hệ thống sông lớn **bắt nguồn** và đổ ra các đại dương xung quanh như sông Ô-bi, sông Hoàng Hà, sông Trường Giang, sông Mê Công và sông Ấn - Hằng. Chế độ nước sông phụ thuộc chặt chẽ vào chế độ mưa và băng tuyết tan. Bên cạnh đó, châu Á còn sở hữu nguồn tài nguyên **khoáng sản** hết sức **phong phú**, nổi bật nhất là dầu mỏ, khí đốt (tập trung ở Tây Nam Á), than đá và sắt.',
        han_viet_Popup: [
          {
            term: 'khoáng sản',
            formula: 'Khoáng [Quặng mỏ dưới lòng đất] + Sản [Sản vật tự nhiên]',
            meaning: 'Các tài nguyên quý trong lòng đất như dầu mỏ, than đá, quặng sắt, vàng...',
            english_anchor: 'Mineral Resources',
          },
          {
            term: 'phong phú',
            formula: 'Phong [Dồi dào, đầy đặn] + Phú [Giàu có, nhiều]',
            meaning: 'Có số lượng nhiều và đa dạng về chủng loại.',
            english_anchor: 'Abundant & Diverse',
          },
        ],
        feynman_explanation: {
          dialogue_question:
            '🤔 Hỏi xoáy: Sông Mê Công chảy qua Việt Nam bắt nguồn từ đâu mà mùa khô vẫn không cạn trơ đáy?',
          dialogue_answer:
            '💡 Giải thích giản đơn: Bắt nguồn từ "tháp nước" Tây Tạng đó con! Mùa xuân - hạ, băng tuyết trên đỉnh núi cao tan ra cộng với mưa gió mùa tạo thành nguồn nước khổng lồ chảy qua 6 quốc gia rồi bồi đắp nên vựa lúa Đồng bằng sông Cửu Long của Việt Nam mình!',
          metacognition_modeling:
            '🧠 Ba làm mẫu (Think-Aloud): Ba gắn ký hiệu [C] (Kết nối đời sống) ngay tại chữ "sông Mê Công" vì con sông này gắn trực tiếp với hạt gạo chúng ta ăn mỗi ngày, và [KL] cho mối liên hệ: Địa hình trung tâm cao ➔ Sông chảy tỏa ra 4 phía.',
        },
        student_reflection: {
          selected_symbols: ['C', 'KL'],
          thought_note: '',
        },
      },
    ],
    evaluating: {
      qar_questions: [
        {
          type: 'right_there',
          level_label: 'Cấp độ 1: Tìm ngay trong bài (Right There)',
          question:
            'Diện tích phần đất liền của châu Á là bao nhiêu và dãy núi nào sở hữu đỉnh núi cao nhất thế giới?',
          hint: 'Xem lại câu đầu và câu thứ hai của Chặng 1 (con số triệu km² và tên dãy núi).',
        },
        {
          type: 'think_search',
          level_label: 'Cấp độ 2: Tổng hợp & Xâu chuỗi (Think & Search)',
          question:
            'Giải thích vì sao khí hậu châu Á vừa phân hóa thành nhiều đới (từ Bắc xuống Nam), lại vừa phân hóa thành kiểu khí hậu gió mùa ẩm và kiểu khí hậu lục địa khô hạn (từ Đông sang Tây)?',
          hint: 'Kết hợp kích thước trải dài vĩ độ ở Chặng 1 với độ rộng lớn + núi cao chắn gió ở Chặng 2.',
        },
        {
          type: 'author_and_me',
          level_label: 'Cấp độ 3: Suy luận & Liên hệ (Author & Me)',
          question:
            'Việt Nam nằm ở khu vực Đông Nam Á thuộc kiểu khí hậu nhiệt đới gió mùa. Điều kiện tự nhiên này mang lại thuận lợi và thử thách gì cho cuộc sống của người dân nước ta?',
          hint: 'Nghĩ về thuận lợi cho cây lúa, cây ăn quả xanh tốt quanh năm nhưng cũng thường gặp bão lũ, hạn hán theo mùa.',
        },
      ],
      mindmap_matrix: [
        {
          category: '1. Vị trí & Địa hình châu Á',
          prompt: 'Kích thước ra sao? Vùng trung tâm và vùng rìa có địa hình gì?',
          sample_keywords: 'Rộng 41,5 triệu km²; Trung tâm là núi & sơn nguyên cao (Hi-ma-lay-a), rìa là đồng bằng',
        },
        {
          category: '2. Khí hậu theo chiều Bắc - Nam',
          prompt: 'Vì sao chia thành nhiều đới khí hậu từ cực đến xích đạo?',
          sample_keywords: 'Do lãnh thổ trải dài từ vùng cực Bắc đến vùng xích đạo (Đủ 4-5 đới khí hậu)',
        },
        {
          category: '3. Khí hậu theo chiều Ven biển - Nội địa',
          prompt: 'Sự khác nhau giữa vùng ven biển (Đông, Nam Á) và vùng nội địa (Trung, Tây Nam Á)?',
          sample_keywords: 'Ven biển: Gió mùa ẩm, mưa nhiều vs. Nội địa: Lục địa khô hạn, khắc nghiệt',
        },
        {
          category: '4. Sông ngòi & Khoáng sản',
          prompt: 'Các sông lớn bắt nguồn từ đâu và khoáng sản nào nổi bật nhất?',
          sample_keywords: 'Sông tỏa ra từ núi cao trung tâm (Mê Công, Trường Giang...); Giàu dầu mỏ, khí đốt, than',
        },
      ],
      reflection_321: {
        three_learned: [
          'Châu Á là châu lục rộng nhất thế giới (41,5 triệu km²), có đỉnh Everest cao 8.848m.',
          'Khí hậu châu Á phân hóa theo 2 chiều: Bắc - Nam (theo vĩ độ) và Ven biển - Nội địa (theo độ ẩm).',
          'Các sông lớn ở châu Á chảy tỏa từ vùng núi cao trung tâm ra các đại dương xung quanh.',
        ],
        two_surprises: [
          'Dãy Hi-ma-lay-a đóng vai trò như bức tường khổng lồ chặn hơi ẩm từ biển vào nội địa.',
          'Dòng sông Cửu Long ở miền Tây nước ta có nguồn nước bắt nguồn từ tận sơn nguyên Tây Tạng.',
        ],
        one_traffic_light: {
          status: 'green',
          question: '',
        },
      },
      takeaway_sentence:
        'Chính lãnh thổ rộng lớn trải dài từ cực Bắc đến xích đạo cùng địa hình núi cao đồ sộ ở trung tâm đã tạo nên sự phân hóa khí hậu và sông ngòi đa dạng bậc nhất của châu Á.',
    },
  },

  // ===========================================================================
  // ÔN THI HK1 — BÀI 4: GIỮ CHỮ TÍN (GDCD LỚP 7 — ĐẦY ĐỦ 7 CHẶNG TỪ ĐỀ CƯƠNG)
  // ===========================================================================
  {
    id: 'on-thi-hk1-bai-4-giu-chu-tin',
    slug: 'on-thi-hk1-bai-4-giu-chu-tin',
    subject: 'Giáo dục công dân',
    grade: 7,
    title: 'Ôn thi HK1 — Bài 4: Giữ chữ tín',
    subtitle:
      'Ôn tập đầy đủ 6 câu hỏi cơ bản, ví dụ thực tế và bảng tóm tắt 30 giây môn GDCD lớp 7 — Bài 4: Giữ chữ tín (7 chặng đọc sâu).',
    target_time_minutes: 30,
    article_type: 'metacognition',
    category: 'metacognition',

    planning: {
      active_recall_question:
        'Khi con hứa với bố mẹ hoặc bạn bè sẽ làm một việc gì đó (như tự giác học bài hay đến đúng giờ), con thường thực hiện ngay hay dễ quên?',
      prediction_prompt:
        'Theo con, giữa người "nói được, làm được" và người hay thất hứa, làm ẩu cho xong chuyện, ai sẽ nhận được niềm tin và nhiều cơ hội tốt hơn về lâu dài?',
    },

    chunks: [
      {
        chunk_id: 'chunk-1',
        order: 1,
        title: 'Chặng 1: Khái niệm Chữ tín & Giữ chữ tín (Câu 1) + Mẹo học nhanh',
        original_text:
          'Cách học nhanh: Em chỉ cần nhớ các từ khóa in đậm ở mỗi câu và gắn với 1 ví dụ thực tế quen thuộc là có thể trả lời tốt cả bài kiểm tra miệng lẫn bài viết.\n\n1. Theo em, thế nào là chữ tín?\n• **Chữ tín** là niềm tin của con người đối với nhau.\n• **Giữ chữ tín** là coi trọng và giữ gìn niềm tin của mọi người dành cho mình (**nói được, làm được**).\n→ Ví dụ thực tế: Em hứa với bố mẹ học kì này sẽ cố gắng đạt kết quả tốt và ngày nào cũng tự giác ngồi vào bàn học để thực hiện lời hứa đó.',
        feynman_explanation: {
          dialogue_question:
            '🤔 Tự kiểm tra Chặng 1: Chữ tín là gì và làm sao để nhớ nhanh cả 6 câu hỏi trong bài này?',
          dialogue_answer:
            '💡 Giải thích giản đơn: Chữ tín giống như "tài khoản niềm tin" của con trong lòng mọi người — giữ chữ tín là giữ cho tài khoản đó luôn đầy bằng cách nói được, làm được! Khi ôn thi, con chỉ cần bám các từ khóa in đậm rồi gắn thêm 1 ví dụ thật gần gũi như việc tự giác ngồi vào bàn học mỗi ngày là nhớ ngay.',
          metacognition_modeling:
            "🧠 Ba làm mẫu (Think-Aloud): Ba gạch dấu [*] vào 2 định nghĩa cốt lõi: Chữ tín = niềm tin giữa người với người; Giữ chữ tín = nói được, làm được. Khi trả lời miệng, con nói gọn định nghĩa rồi nêu luôn ví dụ hứa với bố mẹ và tự giác học bài nhé!",
        },
        han_viet_popups: [
          {
            term: 'Chữ tín',
            formula: 'Chữ + Tín (lòng tin, đáng tin cậy)',
            meaning:
              'Niềm tin của con người đối với nhau được tạo nên từ sự trung thực và đáng tin cậy.',
            english_anchor: 'Trust / Credibility',
          },
          {
            term: 'Giữ chữ tín',
            formula: 'Giữ (gìn giữ) + Chữ tín (niềm tin)',
            meaning:
              'Coi trọng và giữ gìn niềm tin của mọi người dành cho mình (nói được, làm được).',
            english_anchor: 'Keeping One’s Word / Trustworthiness',
          },
        ],
        han_viet_Popup: [
          {
            term: 'Chữ tín',
            formula: 'Chữ + Tín (lòng tin, đáng tin cậy)',
            meaning:
              'Niềm tin của con người đối với nhau được tạo nên từ sự trung thực và đáng tin cậy.',
            english_anchor: 'Trust / Credibility',
          },
          {
            term: 'Giữ chữ tín',
            formula: 'Giữ (gìn giữ) + Chữ tín (niềm tin)',
            meaning:
              'Coi trọng và giữ gìn niềm tin của mọi người dành cho mình (nói được, làm được).',
            english_anchor: 'Keeping One’s Word / Trustworthiness',
          },
        ],
      },
      {
        chunk_id: 'chunk-2',
        order: 2,
        title: 'Chặng 2: Biểu hiện của người giữ chữ tín (Câu 2)',
        original_text:
          '2. Hãy nêu một số biểu hiện của người giữ chữ tín:\n• **Biết trọng lời hứa**: Đã hứa là cố gắng làm cho bằng được.\n• **Đúng hẹn, đúng giờ**: Hẹn giờ nào là có mặt đúng giờ đó, không để người khác chờ.\n• **Làm tốt nhiệm vụ được giao**: Nhận việc gì thì làm cho trọn vẹn, cẩn thận.\n• **Trung thực, nói đi đôi với làm**: Không nói một đằng làm một nẻo.\n→ Ví dụ thực tế: Hẹn 8 giờ sáng sang nhà bạn ôn bài, dù trời mưa vẫn mặc áo mưa đi đúng giờ; mượn vở hoặc bút của bạn thì giữ cẩn thận và trả đúng ngày đã hẹn; làm lớp trưởng thì hoàn thành tốt nhiệm vụ thầy cô giao.',
        feynman_explanation: {
          dialogue_question:
            '🤔 Tự kiểm tra Chặng 2: Con hãy nhẩm lại 4 biểu hiện của người giữ chữ tín và thử nêu 1 ví dụ đời thường của chính mình!',
          dialogue_answer:
            '💡 Giải thích giản đơn: Con hãy nhớ 4 "chìa khóa vàng" của người giữ chữ tín: Trọng lời hứa – Đúng hẹn, đúng giờ – Làm tốt nhiệm vụ – Trung thực (nói đi đôi với làm). Dù trời mưa 8 giờ sáng vẫn mặc áo mưa sang nhà bạn ôn bài hay trả vở đúng ngày hẹn đều là bằng chứng sống động của chữ tín!',
          metacognition_modeling:
            "🧠 Ba làm mẫu (Think-Aloud): Ba gắn dấu [C] (Kết nối đời sống) vào ví dụ mượn bút/vở trả đúng ngày và làm tốt nhiệm vụ lớp trưởng. Mỗi khi con làm tròn một việc nhỏ được giao, uy tín của con lại tăng thêm một bậc!",
        },
        han_viet_popups: [
          {
            term: 'Trung thực',
            formula: 'Trung (ngay thẳng, hết lòng) + Thực (chân thật, đúng sự thật)',
            meaning:
              'Tôn trọng sự thật, sống ngay thẳng, nói đi đôi với làm, không dối trá.',
            english_anchor: 'Honesty / Integrity',
          },
          {
            term: 'Nhiệm vụ',
            formula: 'Nhiệm (gánh vác) + Vụ (công việc)',
            meaning:
              'Công việc, bổn phận được giao phó cần hoàn thành trọn vẹn và cẩn thận.',
            english_anchor: 'Duty / Assigned Task',
          },
        ],
        han_viet_Popup: [
          {
            term: 'Trung thực',
            formula: 'Trung (ngay thẳng, hết lòng) + Thực (chân thật, đúng sự thật)',
            meaning:
              'Tôn trọng sự thật, sống ngay thẳng, nói đi đôi với làm, không dối trá.',
            english_anchor: 'Honesty / Integrity',
          },
          {
            term: 'Nhiệm vụ',
            formula: 'Nhiệm (gánh vác) + Vụ (công việc)',
            meaning:
              'Công việc, bổn phận được giao phó cần hoàn thành trọn vẹn và cẩn thận.',
            english_anchor: 'Duty / Assigned Task',
          },
        ],
      },
      {
        chunk_id: 'chunk-3',
        order: 3,
        title: 'Chặng 3: Biểu hiện của người không giữ chữ tín (Câu 3)',
        original_text:
          '3. Hãy nêu một số biểu hiện của người không giữ chữ tín:\n• **Hay thất hứa**: Hứa cho vui miệng rồi quên, không chịu làm.\n• **Trễ giờ, sai hẹn**: Thường xuyên đến muộn hoặc tự ý bỏ hẹn không báo trước.\n• **Mượn đồ không trả**: Vay tiền, mượn sách, truyện, đồ dùng học tập của bạn rồi "quên" trả hoặc trả trễ.\n• **Gian dối, làm ẩu**: Làm việc qua loa cho xong chuyện vì nghĩ không ai biết.\n→ Ví dụ thực tế: Hẹn đi đá bóng hoặc làm bài nhóm nhưng giờ chót bỏ đi chơi game; bán đồ ăn không rõ nguồn gốc nhưng lại quảng cáo là đồ sạch; trồng cây cho trường nhưng lười tháo bọc ni lông vì nghĩ lấp đất rồi không ai thấy.',
        feynman_explanation: {
          dialogue_question:
            '🤔 Tự kiểm tra Chặng 3: Vì sao hành động "trồng cây nhưng lười tháo bọc ni lông vì nghĩ lấp đất không ai thấy" lại là biểu hiện không giữ chữ tín?',
          dialogue_answer:
            '💡 Giải thích giản đơn: Vì đó là làm ẩu và gian dối! Dù lúc lấp đất chẳng ai thấy ngay, nhưng vài tuần sau cây không bén rễ được sẽ héo chết — sự thật sẽ lộ ra. Tương tự, bỏ hẹn làm bài nhóm để đi chơi game hay quảng cáo đồ ăn không rõ nguồn gốc là đồ sạch đều phá hỏng chữ tín.',
          metacognition_modeling:
            "🧠 Ba làm mẫu (Think-Aloud): Ba gắn ký hiệu [!] (Cảnh báo) vào 4 biểu hiện trái ngược với Chặng 2: Hay thất hứa – Trễ giờ, sai hẹn – Mượn đồ không trả – Gian dối, làm ẩu. Nhớ theo cặp đối lập với Chặng 2 sẽ giúp con thuộc cực nhanh!",
        },
        han_viet_popups: [
          {
            term: 'Thất hứa',
            formula: 'Thất (mất đi, bỏ lỡ) + Hứa (lời cam kết)',
            meaning:
              'Không thực hiện điều mình đã hứa, hứa cho vui miệng rồi quên.',
            english_anchor: 'Break a Promise',
          },
          {
            term: 'Gian dối',
            formula: 'Gian (dối trá, không ngay thẳng) + Dối (lừa gạt)',
            meaning:
              'Lừa lọc, làm việc qua loa, nói sai sự thật để che giấu lỗi hoặc trục lợi.',
            english_anchor: 'Dishonesty / Deceit',
          },
        ],
        han_viet_Popup: [
          {
            term: 'Thất hứa',
            formula: 'Thất (mất đi, bỏ lỡ) + Hứa (lời cam kết)',
            meaning:
              'Không thực hiện điều mình đã hứa, hứa cho vui miệng rồi quên.',
            english_anchor: 'Break a Promise',
          },
          {
            term: 'Gian dối',
            formula: 'Gian (dối trá, không ngay thẳng) + Dối (lừa gạt)',
            meaning:
              'Lừa lọc, làm việc qua loa, nói sai sự thật để che giấu lỗi hoặc trục lợi.',
            english_anchor: 'Dishonesty / Deceit',
          },
        ],
      },
      {
        chunk_id: 'chunk-4',
        order: 4,
        title: 'Chặng 4: Vì sao chúng ta cần giữ chữ tín? (Câu 4)',
        original_text:
          '4. Vì sao chúng ta cần giữ chữ tín?\n• **Vì chữ tín là phẩm chất quý giá**, giống như sợi dây gắn kết mọi người lại với nhau.\n• **Để không bị mất niềm tin**: Nếu hay thất hứa, thầy cô, bạn bè và người thân sẽ không còn tin tưởng mình nữa.\n• **Để học tập và làm việc tốt hơn**: Có chữ tín thì mọi người mới yên tâm giao việc và giúp đỡ mình.\n→ Ví dụ thực tế: Trong nhóm học tập, bạn nào luôn nộp phần việc đúng hạn sẽ được cả nhóm tin tưởng bầu làm nhóm trưởng hoặc rủ làm chung ở các dự án sau.',
        feynman_explanation: {
          dialogue_question:
            '🤔 Tự kiểm tra Chặng 4: Kể đủ 3 lí do vì sao chúng ta cần giữ chữ tín và liên hệ ví dụ trong nhóm học tập!',
          dialogue_answer:
            '💡 Giải thích giản đơn: Hãy tưởng tượng chữ tín giống như sợi dây thừng nối các nhà leo núi lại với nhau! Có sợi dây tin cậy ấy, mọi người mới yên tâm giao việc cho nhau, hỗ trợ nhau vượt dốc — giống bạn nộp bài nhóm đúng hạn luôn được tin tưởng bầu làm nhóm trưởng.',
          metacognition_modeling:
            "🧠 Ba làm mẫu (Think-Aloud): Ba đánh dấu [*] vào 3 ý trả lời cho câu hỏi 'Vì sao?': (1) Phẩm chất quý giá gắn kết mọi người; (2) Để không mất niềm tin; (3) Để học tập và làm việc tốt hơn.",
        },
        han_viet_popups: [
          {
            term: 'Phẩm chất',
            formula: 'Phẩm (giá trị đạo đức) + Chất (bản chất tốt đẹp bên trong)',
            meaning:
              'Những nét đạo đức, tính cách tốt đẹp tạo nên giá trị của một con người.',
            english_anchor: 'Moral Quality / Character',
          },
          {
            term: 'Quý giá',
            formula: 'Quý (đáng trân trọng) + Giá (giá trị)',
            meaning:
              'Có giá trị rất lớn, cần được nâng niu và gìn giữ cẩn thận.',
            english_anchor: 'Precious / Valuable',
          },
        ],
        han_viet_Popup: [
          {
            term: 'Phẩm chất',
            formula: 'Phẩm (giá trị đạo đức) + Chất (bản chất tốt đẹp bên trong)',
            meaning:
              'Những nét đạo đức, tính cách tốt đẹp tạo nên giá trị của một con người.',
            english_anchor: 'Moral Quality / Character',
          },
          {
            term: 'Quý giá',
            formula: 'Quý (đáng trân trọng) + Giá (giá trị)',
            meaning:
              'Có giá trị rất lớn, cần được nâng niu và gìn giữ cẩn thận.',
            english_anchor: 'Precious / Valuable',
          },
        ],
      },
      {
        chunk_id: 'chunk-5',
        order: 5,
        title: 'Chặng 5: Hậu quả của việc không giữ chữ tín (Câu 5)',
        original_text:
          '5. Hậu quả của việc không giữ chữ tín là gì?\n• **Mất niềm tin**: Bố mẹ, thầy cô và bạn bè không còn tin lời em nói nữa.\n• **Ảnh hưởng xấu đến các mối quan hệ**: Bạn bè dần xa lánh, khi cần nhờ vả hay mượn đồ sẽ không ai dám giúp.\n• **Khó thành công**: Có thể được lợi nhỏ trước mắt (như làm ẩu cho nhanh, nói dối để trốn việc) nhưng về lâu dài sẽ chịu thiệt thòi, khó thành công trong học tập và cuộc sống.\n→ Ví dụ thực tế: Một bạn từng vay tiền bạn bè để chơi điện tử và không trả đúng hẹn thì lần sau khi quên mang tiền ăn sáng, hỏi mượn cũng không ai dám cho vay.',
        feynman_explanation: {
          dialogue_question:
            '🤔 Tự kiểm tra Chặng 5: Không giữ chữ tín có thể mang lại "lợi nhỏ trước mắt" nào, nhưng hậu quả lâu dài ra sao?',
          dialogue_answer:
            '💡 Giải thích giản đơn: Làm ẩu cho nhanh hay nói dối để trốn việc chỉ giúp con "khỏe" được vài phút trước mắt, nhưng lại làm vỡ mất bình gốm niềm tin! Giống bạn vay tiền chơi điện tử rồi không trả đúng hẹn: đến lúc thật sự quên tiền ăn sáng, chẳng ai còn dám cho mượn nữa.',
          metacognition_modeling:
            "🧠 Ba làm mẫu (Think-Aloud): Ba gắn dấu [!] vào 3 hậu quả nối tiếp nhau như hiệu ứng domino: Mất niềm tin ➔ Bạn bè xa lánh, quan hệ xấu đi ➔ Thiệt thòi lâu dài, khó thành công.",
        },
        han_viet_popups: [
          {
            term: 'Hậu quả',
            formula: 'Hậu (phía sau, về sau) + Quả (kết quả sinh ra)',
            meaning:
              'Kết quả xấu, thiệt hại xảy ra sau một hành động sai trái hoặc thiếu trách nhiệm.',
            english_anchor: 'Consequence',
          },
          {
            term: 'Ảnh hưởng',
            formula: 'Ảnh (cái bóng) + Hưởng (tiếng vang)',
            meaning:
              'Sự tác động lan tỏa từ một việc làm tới những người và mối quan hệ xung quanh.',
            english_anchor: 'Impact / Influence',
          },
        ],
        han_viet_Popup: [
          {
            term: 'Hậu quả',
            formula: 'Hậu (phía sau, về sau) + Quả (kết quả sinh ra)',
            meaning:
              'Kết quả xấu, thiệt hại xảy ra sau một hành động sai trái hoặc thiếu trách nhiệm.',
            english_anchor: 'Consequence',
          },
          {
            term: 'Ảnh hưởng',
            formula: 'Ảnh (cái bóng) + Hưởng (tiếng vang)',
            meaning:
              'Sự tác động lan tỏa từ một việc làm tới những người và mối quan hệ xung quanh.',
            english_anchor: 'Impact / Influence',
          },
        ],
      },
      {
        chunk_id: 'chunk-6',
        order: 6,
        title: 'Chặng 6: Lợi ích của việc giữ chữ tín (Câu 6)',
        original_text:
          '6. Việc giữ chữ tín đem lại những lợi ích gì?\n• **Được mọi người tin tưởng và tôn trọng**: Ai cũng quý mến, yên tâm khi chơi và làm việc cùng mình.\n• **Dễ được hợp tác và giúp đỡ**: Khi mình gặp khó khăn, mọi người sẵn sàng hỗ trợ.\n• **Dễ thành công hơn**: Giúp bản thân tiến bộ trong học tập, công việc và cuộc sống.\n• **Xã hội tốt đẹp hơn**: Các mối quan hệ gia đình, bạn bè ngày càng gắn bó, bền vững.\n→ Ví dụ thực tế: Cửa hàng bán đồ ăn sạch giữ đúng cam kết chất lượng tuy lãi ít hơn hàng trôi nổi nhưng khách hàng tin tưởng quay lại mua lâu dài; học sinh giữ lời hứa với bố mẹ, thầy cô luôn được yêu quý và giao nhiều cơ hội tốt.',
        feynman_explanation: {
          dialogue_question:
            '🤔 Tự kiểm tra Chặng 6: Giữ chữ tín đem lại 4 lợi ích lớn nào cho cá nhân và cho xã hội?',
          dialogue_answer:
            '💡 Giải thích giản đơn: Giữ chữ tín giống như mở một cửa hàng đồ ăn sạch đúng cam kết: dù ban đầu lãi ít hơn hàng trôi nổi, nhưng khách tin tưởng quay lại mãi mãi! Với học sinh cũng vậy: con được tin tưởng – tôn trọng, dễ được hợp tác – giúp đỡ, dễ thành công hơn và giúp mối quan hệ gia đình, bạn bè gắn bó bền vững.',
          metacognition_modeling:
            "🧠 Ba làm mẫu (Think-Aloud): Ba đánh dấu [*] vào 4 lợi ích đi từ bản thân mở rộng ra cộng đồng: (1) Tin tưởng & tôn trọng ➔ (2) Hợp tác & giúp đỡ ➔ (3) Dễ thành công ➔ (4) Xã hội tốt đẹp, gắn bó bền vững.",
        },
        han_viet_popups: [
          {
            term: 'Hợp tác',
            formula: 'Hợp (chung sức, gộp lại) + Tác (cùng làm việc)',
            meaning:
              'Cùng nhau phối hợp, hỗ trợ để hoàn thành mục tiêu chung hiệu quả hơn.',
            english_anchor: 'Cooperation / Collaboration',
          },
          {
            term: 'Bền vững',
            formula: 'Bền (lâu dài, chắc chắn) + Vững (ổn định, không lung lay)',
            meaning:
              'Gắn kết chắc chắn, duy trì tốt đẹp lâu dài theo thời gian.',
            english_anchor: 'Sustainable / Lasting',
          },
        ],
        han_viet_Popup: [
          {
            term: 'Hợp tác',
            formula: 'Hợp (chung sức, gộp lại) + Tác (cùng làm việc)',
            meaning:
              'Cùng nhau phối hợp, hỗ trợ để hoàn thành mục tiêu chung hiệu quả hơn.',
            english_anchor: 'Cooperation / Collaboration',
          },
          {
            term: 'Bền vững',
            formula: 'Bền (lâu dài, chắc chắn) + Vững (ổn định, không lung lay)',
            meaning:
              'Gắn kết chắc chắn, duy trì tốt đẹp lâu dài theo thời gian.',
            english_anchor: 'Sustainable / Lasting',
          },
        ],
      },
      {
        chunk_id: 'chunk-7',
        order: 7,
        title: 'Chặng 7: Tóm tắt nhanh để nhớ trong 30 giây',
        original_text:
          'BẢNG TÓM TẮT NHANH ĐỂ NHỚ TRONG 30 GIÂY:\n• **Chữ tín là gì?** → Là niềm tin. Giữ chữ tín là giữ niềm tin của mọi người với mình.\n• **Biểu hiện của giữ chữ tín:** → **Đúng hẹn – Trọng lời hứa – Làm tốt nhiệm vụ – Trung thực (nói đi đôi với làm)**.\n• **Ý nghĩa (Lợi ích / Hậu quả):**\n  + Giữ chữ tín: được tin tưởng, tôn trọng, hợp tác, dễ thành công.\n  + Không giữ chữ tín: mất niềm tin, bị xa lánh, khó thành công.',
        feynman_explanation: {
          dialogue_question:
            '🤔 Thử thách 30 giây (Self-Check): Không nhìn màn hình, con có thể đọc trôi chảy đủ 3 gạch đầu dòng cốt lõi của Bài 4 không?',
          dialogue_answer:
            '💡 Giải thích giản đơn: Trước giờ vào phòng thi, con chỉ cần nhẩm 3 dòng bảng tóm tắt này trong 30 giây: (1) Định nghĩa = Niềm tin; (2) 4 biểu hiện = Đúng hẹn – Trọng lời hứa – Làm tốt nhiệm vụ – Trung thực; (3) Hai mặt ý nghĩa = Giữ (tin tưởng, tôn trọng, hợp tác, thành công) vs Không giữ (mất niềm tin, xa lánh, khó thành công).',
          metacognition_modeling:
            "🧠 Ba làm mẫu (Think-Aloud): Ký hiệu [KL] (Kết luận): Ba con mình cùng kiểm tra chéo 30 giây nhé — ba đọc tên mục 'Nội dung cần nhớ', con bật nhanh 'Từ khóa cốt lõi' kèm 1 ví dụ thực tế!",
        },
        han_viet_popups: [
          {
            term: 'Cốt lõi',
            formula: 'Cốt (phần xương, nền tảng) + Lõi (phần trung tâm bên trong)',
            meaning:
              'Những ý chính quan trọng nhất, cô đọng nhất cần ghi nhớ của bài học.',
            english_anchor: 'Core / Key Takeaways',
          },
          {
            term: 'Uy tín',
            formula: 'Uy (sự nể phục) + Tín (lòng tin)',
            meaning:
              'Sự tin tưởng và tôn trọng mà mọi người dành cho người biết giữ chữ tín.',
            english_anchor: 'Credibility / Prestige',
          },
        ],
        han_viet_Popup: [
          {
            term: 'Cốt lõi',
            formula: 'Cốt (phần xương, nền tảng) + Lõi (phần trung tâm bên trong)',
            meaning:
              'Những ý chính quan trọng nhất, cô đọng nhất cần ghi nhớ của bài học.',
            english_anchor: 'Core / Key Takeaways',
          },
          {
            term: 'Uy tín',
            formula: 'Uy (sự nể phục) + Tín (lòng tin)',
            meaning:
              'Sự tin tưởng và tôn trọng mà mọi người dành cho người biết giữ chữ tín.',
            english_anchor: 'Credibility / Prestige',
          },
        ],
      },
    ],

    evaluating: {
      qar_questions: [
        {
          type: 'right_there',
          level_label: 'Nấc 1 — Trực tiếp trong bài (Câu 1, 2, 3)',
          question:
            'Chữ tín là gì? Hãy nêu đủ 4 biểu hiện của người giữ chữ tín và 4 biểu hiện trái ngược của người không giữ chữ tín.',
          hint: 'Xem Chặng 1–3: Giữ chữ tín (trọng lời hứa; đúng hẹn, đúng giờ; làm tốt nhiệm vụ; trung thực, nói đi đôi với làm) vs Không giữ chữ tín (hay thất hứa; trễ giờ, sai hẹn; mượn đồ không trả; gian dối, làm ẩu).',
        },
        {
          type: 'think_search',
          level_label: 'Nấc 2 — Suy ngẫm & Liên kết (Câu 4, 5, 6)',
          question:
            'So sánh hậu quả của việc không giữ chữ tín với lợi ích của việc giữ chữ tín. Vì sao cửa hàng bán đồ ăn sạch dù lãi trước mắt ít hơn hàng trôi nổi nhưng vẫn thành công lâu dài?',
          hint: 'Kết nối Chặng 4–6: Không giữ chữ tín chỉ được lợi nhỏ trước mắt nhưng mất niềm tin, bị xa lánh, khó thành công; giữ chữ tín được tin tưởng, tôn trọng, hợp tác, giúp đỡ và khách hàng/mọi người gắn bó lâu dài.',
        },
        {
          type: 'author_and_me',
          level_label: 'Nấc 3 — Liên hệ thực tế & Tự đánh giá',
          question:
            'Hãy kể 1 tình huống thực tế ở lớp hoặc ở nhà (mượn đồ, làm bài nhóm, giờ giấc học bài...) và cho biết con sẽ làm gì để giữ trọn chữ tín trong tình huống đó?',
          hint: 'Áp dụng công thức Mẹo học nhanh: Nêu rõ 1 từ khóa biểu hiện + 1 hành động cụ thể con cam kết thực hiện.',
        },
      ],
      mindmap_matrix: [
        {
          category: 'Chữ tín là gì?',
          prompt:
            'Là niềm tin của con người đối với nhau. Giữ chữ tín là coi trọng, giữ gìn niềm tin của mọi người với mình (nói được, làm được).',
          sample_keywords:
            'Là niềm tin. Giữ chữ tín là giữ niềm tin của mọi người với mình (nói được, làm được).',
        },
        {
          category: 'Biểu hiện (Giữ vs Không giữ)',
          prompt:
            'Giữ: Đúng hẹn – Trọng lời hứa – Làm tốt nhiệm vụ – Trung thực. Không giữ: Thất hứa – Trễ giờ – Mượn không trả – Gian dối, làm ẩu.',
          sample_keywords:
            'Đúng hẹn – Trọng lời hứa – Làm tốt nhiệm vụ – Trung thực (nói đi đôi với làm).',
        },
        {
          category: 'Ý nghĩa (Lợi ích / Hậu quả)',
          prompt:
            'Giữ: được tin tưởng, tôn trọng, hợp tác, dễ thành công, xã hội tốt đẹp. Không giữ: mất niềm tin, bị xa lánh, khó thành công.',
          sample_keywords:
            'Giữ chữ tín: được tin tưởng, tôn trọng, hợp tác, dễ thành công. Không giữ chữ tín: mất niềm tin, bị xa lánh, khó thành công.',
        },
      ],
      reflection_321: {
        three_learned: [
          'Chữ tín là niềm tin giữa con người với nhau; giữ chữ tín là coi trọng, giữ gìn niềm tin đó (nói được, làm được).',
          '4 biểu hiện giữ chữ tín (trọng lời hứa, đúng hẹn, làm tốt nhiệm vụ, trung thực) và 4 biểu hiện trái ngược (thất hứa, trễ giờ, mượn đồ không trả, gian dối làm ẩu).',
          'Giữ chữ tín giúp được tin tưởng, tôn trọng, hợp tác, dễ thành công và xã hội tốt đẹp; không giữ chữ tín dẫn tới mất niềm tin, bị xa lánh và thiệt thòi lâu dài.',
        ],
        two_surprises: [
          'Làm ẩu cho nhanh (như trồng cây không tháo bọc ni lông) chỉ được lợi nhỏ trước mắt nhưng gây hậu quả lâu dài và đánh mất niềm tin.',
          'Chỉ cần nắm vững bảng tóm tắt 30 giây và gắn mỗi ý với 1 ví dụ thực tế quen thuộc là có thể trả lời trọn vẹn cả bài kiểm tra miệng lẫn bài viết.',
        ],
        one_traffic_light: {
          status: 'green',
          question:
            'Con sẽ rèn giữ trọn 4 biểu hiện: Đúng hẹn – Trọng lời hứa – Làm tốt nhiệm vụ – Trung thực trong mọi việc hằng ngày.',
        },
      },
      takeaway_sentence:
        'Chữ tín là niềm tin quý giá gắn kết con người: hãy sống đúng hẹn, trọng lời hứa, làm tốt nhiệm vụ và trung thực để được tin tưởng, hợp tác và thành công bền vững!',
    },
  },

  // ===========================================================================
  // ÔN THI HK1 — BÀI 5: BẢO TỒN DI SẢN VĂN HÓA (GDCD LỚP 7 — FULL 7 CHẶNG)
  // ===========================================================================
  {
    id: 'on-thi-hk1-bai-5-bao-ton-di-san-van-hoa',
    slug: 'on-thi-hk1-bai-5-bao-ton-di-san-van-hoa',
    subject: 'Giáo dục công dân',
    grade: 7,
    title: 'Ôn thi HK1 — Bài 5: Bảo tồn di sản văn hóa',
    subtitle:
      'Ôn tập trọng tâm cuối học kì I môn GDCD 7 (7 chặng đọc sâu): Khái niệm & 2 loại di sản văn hóa, ý nghĩa, quy định Điều 14 Luật Di sản văn hóa, trách nhiệm học sinh, bảng phân biệt & 2 bẫy đề thi, công thức 2 bước xử lí tình huống và tóm tắt nhanh 30 giây.',
    target_time_minutes: 30,
    article_type: 'metacognition',
    category: 'metacognition',

    planning: {
      active_recall_question:
        'Con hãy kể tên 2 di sản văn hóa của Việt Nam mà con từng nghe hoặc đến thăm (1 công trình/cảnh đẹp nhìn thấy được và 1 làn điệu dân ca hoặc lễ hội truyền thống)?',
      prediction_prompt:
        'Theo con, công trình hiện đại mới xây như Cầu Cần Thơ có phải là di sản văn hóa không? Và nếu thấy ai đó vẽ bậy lên tường di tích hoặc lấy trộm cổ vật, học sinh nên xử lí theo các bước nào?',
    },

    chunks: [
      {
        chunk_id: 'chunk-1',
        order: 1,
        title:
          'Chặng 1: Khái niệm & Phân loại Di sản văn hóa (Phần A — Câu 1)',
        original_text:
          '• **Khái niệm**: **Di sản** văn hóa là những sản phẩm vật chất và tinh thần có giá trị lịch sử, văn hóa, khoa học, được truyền từ thế hệ này sang thế hệ khác.\n• **Cách nhớ nhanh**: Là những thứ quý giá của ông cha để lại (cả cái nhìn thấy được và cái không cầm nắm được).\n• **Các di sản văn hóa tiêu biểu ở Việt Nam (2 loại)**:\n  + **Di sản vật thể** (nhìn thấy, chạm vào được): Thành nhà Hồ (Thanh Hóa), Thánh địa Mỹ Sơn và Phố cổ Hội An (Quảng Nam), Hồ Gươm (Hà Nội), Tháp Chăm (Ninh Thuận), Vịnh Hạ Long (Quảng Ninh).\n  + **Di sản phi vật thể** (tinh thần, truyền miệng/biểu diễn): Tín ngưỡng thờ cúng Hùng Vương, Mộc bản Triều Nguyễn, Đờn ca tài tử Nam Bộ, Nhã nhạc cung đình Huế, Cồng chiêng Tây Nguyên, Dân ca quan họ, Dân ca Ví, Giặm Nghệ Tĩnh.',
        feynman_explanation: {
          dialogue_question:
            '🤔 Câu hỏi tự kiểm tra (Self-Check): Không nhìn lại bài, con hãy nêu khái niệm Di sản văn hóa (đủ 3 giá trị cốt lõi) và kể ít nhất 3 di sản vật thể + 3 di sản phi vật thể của Việt Nam nhé!',
          dialogue_answer:
            '💡 Giải thích giản đơn: Hãy hình dung di sản văn hóa giống như "chiếc rương báu vật" ông cha truyền lại qua nhiều đời, chứa đủ 3 giá trị (lịch sử – văn hóa – khoa học). Rương báu này có 2 ngăn: ngăn Vật thể (sờ chạm, ngắm tận mắt như Hồ Gươm, Vịnh Hạ Long, Thành nhà Hồ, Thánh địa Mỹ Sơn, Phố cổ Hội An, Tháp Chăm) và ngăn Phi vật thể (nghe, cảm nhận bằng tâm hồn như Đờn ca tài tử, Nhã nhạc cung đình Huế, Cồng chiêng Tây Nguyên, Dân ca quan họ, Dân ca Ví, Giặm Nghệ Tĩnh, Tín ngưỡng thờ cúng Hùng Vương, Mộc bản Triều Nguyễn).',
          metacognition_modeling:
            "🧠 Ba làm mẫu (Think-Aloud): Ký hiệu [*] (Cốt lõi): Để khỏi lẫn giữa 2 loại di sản khi làm bài kiểm tra, ba luôn tự hỏi 1 câu: 'Cái này có chạm tay vào công trình/cảnh quan được không?' — chạm được là Vật thể, còn là lời hát, điệu múa, tín ngưỡng thì là Phi vật thể!",
        },
        han_viet_popups: [
          {
            term: 'Di sản',
            formula: 'Di (để lại cho đời sau) + Sản (tài sản, của cải quý giá)',
            meaning:
              'Những tài sản vật chất và tinh thần quý giá mà thế hệ trước lưu truyền lại cho thế hệ sau.',
            english_anchor: 'Heritage / Legacy',
          },
          {
            term: 'Phi vật thể',
            formula: 'Phi (không) + Vật thể (vật có hình khối cụ thể)',
            meaning:
              'Những giá trị văn hóa thuộc về tinh thần, truyền miệng, lễ hội, tín ngưỡng và nghệ thuật trình diễn.',
            english_anchor: 'Intangible',
          },
        ],
        han_viet_Popup: [
          {
            term: 'Di sản',
            formula: 'Di (để lại cho đời sau) + Sản (tài sản, của cải quý giá)',
            meaning:
              'Những tài sản vật chất và tinh thần quý giá mà thế hệ trước lưu truyền lại cho thế hệ sau.',
            english_anchor: 'Heritage / Legacy',
          },
          {
            term: 'Phi vật thể',
            formula: 'Phi (không) + Vật thể (vật có hình khối cụ thể)',
            meaning:
              'Những giá trị văn hóa thuộc về tinh thần, truyền miệng, lễ hội, tín ngưỡng và nghệ thuật trình diễn.',
            english_anchor: 'Intangible',
          },
        ],
      },
      {
        chunk_id: 'chunk-2',
        order: 2,
        title:
          'Chặng 2: Ý nghĩa của Di sản văn hóa đối với con người và xã hội (Phần A — Câu 2)',
        original_text:
          'Di sản văn hóa có 3 ý nghĩa to lớn đối với con người và xã hội:\n• **Giúp hiểu về cội nguồn**: Lưu giữ giá trị lịch sử, văn hóa để thế hệ sau biết truyền thống, **bản sắc** dân tộc và biết ơn tổ tiên.\n• **Phát triển kinh tế - du lịch**: Thu hút khách tham quan, tạo việc làm và thu nhập cho người dân (ví dụ: Phố cổ Hội An, Vịnh Hạ Long).\n• **Làm giàu nền văn hóa**: Xây dựng nền văn hóa Việt Nam tiên tiến, đậm đà bản sắc dân tộc và làm phong phú kho tàng văn hóa thế giới.',
        feynman_explanation: {
          dialogue_question:
            '🤔 Câu hỏi tự kiểm tra (Self-Check): Nếu đề thi hỏi "Di sản văn hóa mang lại những lợi ích gì cho con người và xã hội?", con cần nêu đủ 3 ý lớn nào và gắn ví dụ gì cho ý kinh tế - du lịch?',
          dialogue_answer:
            '💡 Giải thích giản đơn: Con chỉ cần nhớ bộ 3 chữ "Gốc – Tiền – Đẹp": (1) Gốc = Hiểu cội nguồn, truyền thống, bản sắc, biết ơn tổ tiên; (2) Tiền = Phát triển kinh tế - du lịch, tạo việc làm và thu nhập (ví dụ: Phố cổ Hội An, Vịnh Hạ Long đón hàng triệu du khách); (3) Đẹp = Làm giàu nền văn hóa Việt Nam tiên tiến, đậm đà bản sắc và làm phong phú kho tàng văn hóa thế giới.',
          metacognition_modeling:
            "🧠 Ba làm mẫu (Think-Aloud): Ký hiệu [C] (Kết nối đời sống): Mỗi khi cả nhà đi du lịch Hội An hay Vịnh Hạ Long, con thấy người dân địa phương bán hàng, làm hướng dẫn viên, lái thuyền... Đó chính là minh chứng sống động nhất cho ý 'Phát triển kinh tế - du lịch' đấy!",
        },
        han_viet_popups: [
          {
            term: 'Cội nguồn',
            formula: 'Cội (gốc rễ cây) + Nguồn (nơi khởi phát dòng nước)',
            meaning:
              'Gốc tích, lịch sử truyền thống và tổ tiên nơi một dân tộc hay gia đình sinh ra và lớn lên.',
            english_anchor: 'Roots / Origin',
          },
          {
            term: 'Bản sắc',
            formula: 'Bản (vốn có, gốc rễ) + Sắc (vẻ riêng, nét đặc trưng)',
            meaning:
              'Những nét văn hóa đặc trưng riêng biệt, bền vững tạo nên dấu ấn không thể trộn lẫn của một dân tộc.',
            english_anchor: 'Cultural Identity',
          },
        ],
        han_viet_Popup: [
          {
            term: 'Cội nguồn',
            formula: 'Cội (gốc rễ cây) + Nguồn (nơi khởi phát dòng nước)',
            meaning:
              'Gốc tích, lịch sử truyền thống và tổ tiên nơi một dân tộc hay gia đình sinh ra và lớn lên.',
            english_anchor: 'Roots / Origin',
          },
          {
            term: 'Bản sắc',
            formula: 'Bản (vốn có, gốc rễ) + Sắc (vẻ riêng, nét đặc trưng)',
            meaning:
              'Những nét văn hóa đặc trưng riêng biệt, bền vững tạo nên dấu ấn không thể trộn lẫn của một dân tộc.',
            english_anchor: 'Cultural Identity',
          },
        ],
      },
      {
        chunk_id: 'chunk-3',
        order: 3,
        title:
          'Chặng 3: Quy định cơ bản của pháp luật về bảo vệ di sản văn hóa (Phần A — Câu 3)',
        original_text:
          'Theo **Điều 14 Luật Di sản văn hóa năm 2001 (sửa đổi, bổ sung năm 2009)**, mọi tổ chức và cá nhân có 4 quyền và nghĩa vụ chính sau:\n• **Được phép**: Sở hữu hợp pháp, tham quan và nghiên cứu di sản văn hóa.\n• **Phải tôn trọng và bảo vệ**: Giữ gìn, không làm hư hại và phát huy giá trị di sản.\n• **Phải báo và giao nộp**: Khi nhặt hoặc đào được **di vật**, **cổ vật** phải báo ngay và giao nộp cho cơ quan nhà nước gần nhất (không được giấu hay tự ý bán).\n• **Ngăn chặn vi phạm**: Ngăn chặn hoặc báo cơ quan chức năng xử lí hành vi phá hoại, trộm cắp, sử dụng trái phép di sản.',
        feynman_explanation: {
          dialogue_question:
            '🤔 Câu hỏi tự kiểm tra (Self-Check): Nếu một người đi làm vườn vô tình đào được chiếc bình gốm cổ rất quý, theo Điều 14 Luật Di sản văn hóa họ có được giữ lại đem bán không? Họ phải làm gì?',
          dialogue_answer:
            '💡 Giải thích giản đơn: Tuyệt đối KHÔNG được giấu hay tự ý bán! Theo Điều 14 Luật Di sản văn hóa năm 2001 (sửa đổi, bổ sung năm 2009), khi nhặt hoặc đào được di vật, cổ vật phải báo ngay và giao nộp cho cơ quan nhà nước gần nhất. Để nhớ trọn 4 ý của luật, con nhớ quy tắc "1 Được + 3 Phải": (1) Được phép sở hữu hợp pháp, tham quan, nghiên cứu; (2) Phải tôn trọng, bảo vệ; (3) Phải báo và giao nộp di vật, cổ vật; (4) Phải ngăn chặn hoặc báo cơ quan chức năng khi thấy vi phạm.',
          metacognition_modeling:
            "🧠 Ba làm mẫu (Think-Aloud): Ký hiệu [!] (Bất ngờ): Nhiều bạn hay nghĩ 'mình đào được trên đất nhà mình thì là của mình', nhưng luật quy định rất rõ: di vật, cổ vật thuộc di sản văn hóa chung nên phải báo ngay và giao nộp cho cơ quan nhà nước gần nhất!",
        },
        han_viet_popups: [
          {
            term: 'Di vật',
            formula: 'Di (để lại từ quá khứ) + Vật (đồ vật, hiện vật)',
            meaning:
              'Hiện vật được lưu truyền lại từ quá khứ, mang giá trị lịch sử, văn hóa, khoa học.',
            english_anchor: 'Relic / Artifact',
          },
          {
            term: 'Cổ vật',
            formula: 'Cổ (xưa cũ, lâu đời) + Vật (đồ vật)',
            meaning:
              'Hiện vật quý hiếm có giá trị lịch sử, văn hóa, khoa học tiêu biểu và có tuổi đời từ 100 năm trở lên.',
            english_anchor: 'Antique',
          },
        ],
        han_viet_Popup: [
          {
            term: 'Di vật',
            formula: 'Di (để lại từ quá khứ) + Vật (đồ vật, hiện vật)',
            meaning:
              'Hiện vật được lưu truyền lại từ quá khứ, mang giá trị lịch sử, văn hóa, khoa học.',
            english_anchor: 'Relic / Artifact',
          },
          {
            term: 'Cổ vật',
            formula: 'Cổ (xưa cũ, lâu đời) + Vật (đồ vật)',
            meaning:
              'Hiện vật quý hiếm có giá trị lịch sử, văn hóa, khoa học tiêu biểu và có tuổi đời từ 100 năm trở lên.',
            english_anchor: 'Antique',
          },
        ],
      },
      {
        chunk_id: 'chunk-4',
        order: 4,
        title:
          'Chặng 4: Trách nhiệm của học sinh trong việc gìn giữ di sản văn hóa (Phần A — Câu 4)',
        original_text:
          'Học sinh lớp 7 cần thực hiện 3 nhóm hành động cụ thể để góp phần **bảo tồn** di sản văn hóa:\n• **Tìm hiểu và giới thiệu**: Đọc sách, tham quan **di tích**; giới thiệu cảnh đẹp, làn điệu dân ca quê hương với bạn bè, khách du lịch.\n• **Giữ gìn, bảo vệ hằng ngày**: Không vứt rác, không vẽ bậy hay khắc tên lên tường cổ/tượng đài; không chăn thả gia súc trong khu di tích; tham gia quét dọn khu di tích ở địa phương.\n• **Đấu tranh, ngăn chặn việc sai**: Nhắc nhở bạn bè không phá hoại di tích; báo ngay cho thầy cô, người lớn hoặc công an khi thấy hành vi trộm cắp cổ vật, vẽ bậy, lấn chiếm đất di tích.',
        feynman_explanation: {
          dialogue_question:
            '🤔 Câu hỏi tự kiểm tra (Self-Check): Hãy nêu 3 nhóm việc làm của học sinh để gìn giữ di sản văn hóa và lấy ít nhất 2 hành động cụ thể trong mục "Giữ gìn, bảo vệ hằng ngày".',
          dialogue_answer:
            '💡 Giải thích giản đơn: Con hãy nhớ 3 động từ hành động của học sinh: "HIỂU & KỂ – GIỮ SẠCH – NGĂN SAI". (1) Hiểu & Kể: đọc sách, tham quan, giới thiệu cảnh đẹp/dân ca quê hương; (2) Giữ sạch: không vứt rác, không vẽ bậy/khắc tên lên tường cổ hay tượng đài, không chăn thả gia súc trong khu di tích, tham gia quét dọn khu di tích ở địa phương; (3) Ngăn sai: nhắc nhở bạn bè và báo ngay cho thầy cô, người lớn hoặc công an khi thấy trộm cắp cổ vật, vẽ bậy, lấn chiếm đất di tích.',
          metacognition_modeling:
            "🧠 Ba làm mẫu (Think-Aloud): Ký hiệu [C] (Kết nối đời sống): Khi trường con tổ chức đi ngoại khóa tham quan bảo tàng hay đình chùa, chỉ cần con không vứt rác, không chạm tay vẽ bậy và kể lại câu chuyện di tích đó cho em nhỏ nghe là con đã làm trọn 2/3 trách nhiệm rồi!",
        },
        han_viet_popups: [
          {
            term: 'Di tích',
            formula: 'Di (lưu giữ lại) + Tích (dấu vết của quá khứ)',
            meaning:
              'Công trình xây dựng, địa điểm lịch sử, văn hóa còn lưu giữ dấu vết của các sự kiện hoặc thời đại xưa.',
            english_anchor: 'Historical Site / Monument',
          },
          {
            term: 'Bảo tồn',
            formula: 'Bảo (bảo vệ, giữ gìn) + Tồn (duy trì cho còn mãi)',
            meaning:
              'Giữ gìn nguyên vẹn, tránh hư hại và tiếp tục phát huy giá trị của di sản văn hóa qua nhiều thế hệ.',
            english_anchor: 'Preservation / Conservation',
          },
        ],
        han_viet_Popup: [
          {
            term: 'Di tích',
            formula: 'Di (lưu giữ lại) + Tích (dấu vết của quá khứ)',
            meaning:
              'Công trình xây dựng, địa điểm lịch sử, văn hóa còn lưu giữ dấu vết của các sự kiện hoặc thời đại xưa.',
            english_anchor: 'Historical Site / Monument',
          },
          {
            term: 'Bảo tồn',
            formula: 'Bảo (bảo vệ, giữ gìn) + Tồn (duy trì cho còn mãi)',
            meaning:
              'Giữ gìn nguyên vẹn, tránh hư hại và tiếp tục phát huy giá trị của di sản văn hóa qua nhiều thế hệ.',
            english_anchor: 'Preservation / Conservation',
          },
        ],
      },
      {
        chunk_id: 'chunk-5',
        order: 5,
        title:
          'Chặng 5: Phân biệt Di sản vật thể & Phi vật thể + 2 Bẫy đề thi cực kỳ quan trọng (Phần B — Câu 5)',
        original_text:
          'Đề thi trắc nghiệm rất hay hỏi phân loại. Chỉ cần nhớ bảng mẹo phân biệt ngắn gọn:\n• **Di sản vật thể**: Là đồ vật, công trình, cảnh đẹp có hình khối (nhìn thấy, sờ được).\n  → Ví dụ hay ra thi: Hồ Gươm, Vịnh Hạ Long, Thành nhà Hồ, Thánh địa Mỹ Sơn, Tháp Chăm.\n• **Di sản phi vật thể**: Là tinh thần, lời hát, điệu múa, lễ hội, phong tục (nghe, cảm nhận).\n  → Ví dụ hay ra thi: Đờn ca tài tử, Nhã nhạc cung đình Huế, Cồng chiêng Tây Nguyên, Giỗ Tổ Hùng Vương.\n⚠️ **LƯU Ý 2 BẪY ĐỀ THI CỰC KỲ QUAN TRỌNG**:\n• **Bẫy 1 (Công trình hiện đại)**: Các công trình **hiện đại** mới xây dựng (như Cầu Cần Thơ, tòa nhà cao tầng mới) **KHÔNG** phải là di sản văn hóa.\n• **Bẫy 2 (Phạm vi bảo vệ)**: **KHÔNG** phải chỉ di sản được UNESCO công nhận hay Nhà nước xếp hạng mới cần bảo vệ, mà **mọi di sản văn hóa** đều cần được giữ gìn.',
        feynman_explanation: {
          dialogue_question:
            '🤔 Câu hỏi tự kiểm tra (Self-Check): Nếu đề trắc nghiệm hỏi: (1) Cầu Cần Thơ có phải di sản văn hóa vật thể không? (2) Chỉ cần bảo vệ những di sản đã được UNESCO công nhận — Đúng hay Sai? Giải thích nhanh!',
          dialogue_answer:
            '💡 Giải thích giản đơn: Cả 2 câu đều là BẪY ĐỀ THI kinh điển! (1) Cầu Cần Thơ hay các tòa nhà cao tầng mới là công trình hiện đại mới xây dựng nên KHÔNG phải di sản văn hóa. (2) Phát biểu đó là SAI, vì không phải chỉ di sản được UNESCO công nhận hay Nhà nước xếp hạng mới cần bảo vệ — mọi di sản văn hóa (kể cả ngôi đình cổ hay làn điệu dân ca ở quê hương mình) đều cần được giữ gìn!',
          metacognition_modeling:
            "🧠 Ba làm mẫu (Think-Aloud): Ký hiệu [!] (Bất ngờ — Chống bẫy thi): Gặp câu trắc nghiệm có các từ tuyệt đối như 'chỉ bảo vệ di sản UNESCO' hoặc chèn tên 'Cầu Cần Thơ / tòa nhà chọc trời mới', ba bật ngay đèn đỏ cảnh báo bẫy để chọn đáp án chuẩn xác 100%!",
        },
        han_viet_popups: [
          {
            term: 'Vật thể',
            formula: 'Vật (đồ vật, vật chất) + Thể (hình khối, cấu tạo)',
            meaning:
              'Những công trình kiến trúc, hiện vật hoặc danh lam thắng cảnh có hình khối cụ thể, có thể nhìn thấy và chạm vào được.',
            english_anchor: 'Tangible / Physical Object',
          },
          {
            term: 'Hiện đại',
            formula: 'Hiện (hiện nay, bây giờ) + Đại (thời đại)',
            meaning:
              'Thuộc về thời đại ngày nay, mới được xây dựng gần đây chứ không phải công trình cổ mang giá trị lịch sử truyền qua nhiều thế hệ.',
            english_anchor: 'Modern / Contemporary',
          },
        ],
        han_viet_Popup: [
          {
            term: 'Vật thể',
            formula: 'Vật (đồ vật, vật chất) + Thể (hình khối, cấu tạo)',
            meaning:
              'Những công trình kiến trúc, hiện vật hoặc danh lam thắng cảnh có hình khối cụ thể, có thể nhìn thấy và chạm vào được.',
            english_anchor: 'Tangible / Physical Object',
          },
          {
            term: 'Hiện đại',
            formula: 'Hiện (hiện nay, bây giờ) + Đại (thời đại)',
            meaning:
              'Thuộc về thời đại ngày nay, mới được xây dựng gần đây chứ không phải công trình cổ mang giá trị lịch sử truyền qua nhiều thế hệ.',
            english_anchor: 'Modern / Contemporary',
          },
        ],
      },
      {
        chunk_id: 'chunk-6',
        order: 6,
        title:
          'Chặng 6: Hành vi vi phạm thường gặp & Công thức 2 bước xử lí tình huống ăn điểm tuyệt đối (Phần B — Câu 6)',
        original_text:
          '• Các hành vi **vi phạm**, **xâm hại** di sản hay gặp trong đề thi:\n  + Khắc tên hoặc vẽ bậy lên tường di tích.\n  + Nhặt/đào được cổ vật rồi giấu đi bán.\n  + Lấn chiếm đất khu di tích.\n  + Lấy trộm đồ thờ cúng ở đình, chùa.\n  + Sờ/xoa tay lên tượng Phật, gõ chuông bừa bãi.\n• **CÔNG THỨC 2 BƯỚC TRẢ LỜI TÌNH HUỐNG ĂN ĐIỂM TUYỆT ĐỐI**:\n  + **Bước 1 (Thái độ)**: Không đồng tình với hành vi sai trái, tuyệt đối không làm theo hoặc bao che.\n  + **Bước 2 (Hành động)**:\n    - Nếu là bạn bè vẽ bậy hoặc đùa nghịch → Nhẹ nhàng khuyên ngăn, giải thích.\n    - Nếu là kẻ xấu nguy hiểm (như lấy trộm cổ vật) → Giữ khoảng cách an toàn, nhanh chóng báo cho người lớn, thầy cô, ban quản lí di tích hoặc công an xử lí.',
        feynman_explanation: {
          dialogue_question:
            '🤔 Câu hỏi tự kiểm tra (Self-Check): Khi đi tham quan đình cổ, con thấy (a) bạn cùng lớp rút bút định khắc tên lên cột gỗ và (b) một người lạ đang lén lấy trộm đồ thờ cúng. Con sẽ xử lí 2 tình huống này khác nhau thế nào?',
          dialogue_answer:
            '💡 Giải thích giản đơn: Áp dụng đúng Công thức 2 bước! Bước 1 (Thái độ chung cho cả hai): Không đồng tình, tuyệt đối không làm theo hay bao che. Bước 2 (Hành động phân loại theo độ nguy hiểm): Với bạn cùng lớp khắc tên/vẽ bậy → nhẹ nhàng khuyên ngăn, giải thích tác hại; còn với kẻ xấu lấy trộm đồ thờ cúng → TUYỆT ĐỐI không tự lao vào giằng co mà giữ khoảng cách an toàn, báo ngay cho người lớn, thầy cô, ban quản lí di tích hoặc công an xử lí!',
          metacognition_modeling:
            "🧠 Ba làm mẫu (Think-Aloud): Ký hiệu [P] (Dự đoán câu tự luận): Đề thi GDCD lớp 7 gần như chắc chắn có 1 câu xử lí tình huống! Nhớ tách rõ 2 bước 'Thái độ → Hành động' và ưu tiên 'Giữ khoảng cách an toàn' khi gặp kẻ xấu là con sẽ ăn trọn điểm tuyệt đối!",
        },
        han_viet_popups: [
          {
            term: 'Vi phạm',
            formula: 'Vi (làm trái lại) + Phạm (mắc lỗi, vượt qua giới hạn)',
            meaning:
              'Hành động làm trái với quy định của pháp luật hoặc nội quy bảo vệ di sản văn hóa.',
            english_anchor: 'Violation / Infringement',
          },
          {
            term: 'Xâm hại',
            formula: 'Xâm (lấn chiếm, tác động trái phép) + Hại (gây tổn thương, hư hỏng)',
            meaning:
              'Làm hư hỏng, hủy hoại, lấn chiếm hoặc lấy cắp làm tổn hại đến giá trị nguyên vẹn của di sản.',
            english_anchor: 'Damage / Encroachment',
          },
        ],
        han_viet_Popup: [
          {
            term: 'Vi phạm',
            formula: 'Vi (làm trái lại) + Phạm (mắc lỗi, vượt qua giới hạn)',
            meaning:
              'Hành động làm trái với quy định của pháp luật hoặc nội quy bảo vệ di sản văn hóa.',
            english_anchor: 'Violation / Infringement',
          },
          {
            term: 'Xâm hại',
            formula: 'Xâm (lấn chiếm, tác động trái phép) + Hại (gây tổn thương, hư hỏng)',
            meaning:
              'Làm hư hỏng, hủy hoại, lấn chiếm hoặc lấy cắp làm tổn hại đến giá trị nguyên vẹn của di sản.',
            english_anchor: 'Damage / Encroachment',
          },
        ],
      },
      {
        chunk_id: 'chunk-7',
        order: 7,
        title: 'Chặng 7: Tổng kết & Ghi nhớ nhanh toàn bài trong 30 giây',
        original_text:
          'BẢNG TÓM TẮT NHANH TOÀN BÀI 5 TRONG 30 GIÂY:\n• **1. Khái niệm & 2 loại di sản**: Sản phẩm vật chất + tinh thần có giá trị lịch sử, văn hóa, khoa học truyền qua các thế hệ → **Vật thể** (nhìn, sờ được: Hồ Gươm, Vịnh Hạ Long, Thành nhà Hồ, Mỹ Sơn, Hội An, Tháp Chăm) & **Phi vật thể** (nghe, cảm nhận: Đờn ca tài tử, Nhã nhạc Huế, Cồng chiêng Tây Nguyên, Giỗ Tổ Hùng Vương, Quan họ, Ví Giặm, Mộc bản Triều Nguyễn).\n• **2. Ý nghĩa (3 ý)**: Hiểu cội nguồn & bản sắc – Phát triển kinh tế, du lịch – Làm giàu, **phát huy** văn hóa Việt Nam & thế giới.\n• **3. Pháp luật (Điều 14 Luật DSVH 2001, sửa đổi bổ sung 2009)**: Được sở hữu hợp pháp, tham quan, nghiên cứu – Phải tôn trọng, bảo vệ – Nhặt/đào được di vật, cổ vật phải báo & giao nộp – Ngăn chặn/báo cơ quan chức năng xử lí vi phạm.\n• **4. Trách nhiệm học sinh & Xử lí tình huống**: 3 việc làm (Tìm hiểu, giới thiệu – Giữ gìn hằng ngày – Đấu tranh ngăn chặn) + Công thức 2 bước (Bước 1: Không đồng tình, không bao che; Bước 2: Bạn bè → khuyên ngăn; Kẻ xấu → giữ an toàn & báo người lớn/công an).\n• **⚠️ 2 Bẫy đề thi**: Công trình hiện đại mới xây (Cầu Cần Thơ, tòa nhà mới) KHÔNG phải di sản; MỌI di sản văn hóa đều cần bảo vệ (không chỉ di sản UNESCO hay đã xếp hạng).',
        feynman_explanation: {
          dialogue_question:
            '🤔 Thử thách 30 giây (Self-Check): Không nhìn màn hình, con có thể đọc trôi chảy đủ 4 trụ cột cốt lõi và 2 bẫy đề thi của Bài 5 trong vòng 30 giây không?',
          dialogue_answer:
            '💡 Giải thích giản đơn: Trước giờ vào phòng thi, con chỉ cần nhẩm khung 4 trụ + 2 bẫy: (1) Định nghĩa & 2 loại Vật thể/Phi vật thể; (2) 3 Ý nghĩa (Gốc – Du lịch – Làm giàu văn hóa); (3) Luật Điều 14 (1 Được + 3 Phải, nhớ giao nộp cổ vật); (4) Trách nhiệm HS (3 việc làm) & 2 Bước xử lí tình huống (Thái độ → Hành động an toàn); cộng thêm 2 Bẫy (Công trình hiện đại KHÔNG phải di sản + Mọi di sản đều cần bảo vệ)!',
          metacognition_modeling:
            "🧠 Ba làm mẫu (Think-Aloud): Ký hiệu [KL] (Kết luận): Ba con mình cùng kiểm tra chéo 30 giây nhé — ba đọc tên một di sản bất kỳ hoặc một tình huống, con bật nhanh đó là 'Vật thể / Phi vật thể / Công trình hiện đại' và cách xử lí theo công thức 2 bước!",
        },
        han_viet_popups: [
          {
            term: 'Phát huy',
            formula: 'Phát (mở rộng, lan tỏa) + Huy (làm rạng rỡ, sáng đẹp thêm)',
            meaning:
              'Làm cho những giá trị tốt đẹp của di sản văn hóa ngày càng lan tỏa, tỏa sáng và hữu ích trong đời sống hôm nay.',
            english_anchor: 'Promote / Enhance',
          },
          {
            term: 'Trách nhiệm',
            formula: 'Trách (bổn phận phải làm) + Nhiệm (việc được giao phó)',
            meaning:
              'Bổn phận, nghĩa vụ mà mỗi học sinh và công dân cần tự giác thực hiện để gìn giữ di sản văn hóa.',
            english_anchor: 'Responsibility / Duty',
          },
        ],
        han_viet_Popup: [
          {
            term: 'Phát huy',
            formula: 'Phát (mở rộng, lan tỏa) + Huy (làm rạng rỡ, sáng đẹp thêm)',
            meaning:
              'Làm cho những giá trị tốt đẹp của di sản văn hóa ngày càng lan tỏa, tỏa sáng và hữu ích trong đời sống hôm nay.',
            english_anchor: 'Promote / Enhance',
          },
          {
            term: 'Trách nhiệm',
            formula: 'Trách (bổn phận phải làm) + Nhiệm (việc được giao phó)',
            meaning:
              'Bổn phận, nghĩa vụ mà mỗi học sinh và công dân cần tự giác thực hiện để gìn giữ di sản văn hóa.',
            english_anchor: 'Responsibility / Duty',
          },
        ],
      },
    ],

    evaluating: {
      qar_questions: [
        {
          type: 'right_there',
          level_label: 'Nấc 1 — Trực tiếp trong bài (Câu 1, 2, 3, 4)',
          question:
            'Di sản văn hóa là gì? Hãy phân biệt di sản vật thể và phi vật thể (kèm ví dụ tiêu biểu), nêu 3 ý nghĩa và 4 quyền/nghĩa vụ theo Điều 14 Luật Di sản văn hóa năm 2001 (sửa đổi, bổ sung năm 2009).',
          hint: 'Xem Chặng 1–3: Vật thể (nhìn, sờ được: Hồ Gươm, Vịnh Hạ Long, Thành nhà Hồ, Mỹ Sơn, Hội An, Tháp Chăm) vs Phi vật thể (tinh thần: Đờn ca tài tử, Nhã nhạc Huế, Cồng chiêng, Hùng Vương, Mộc bản, Quan họ, Ví Giặm); 3 ý nghĩa (cội nguồn, kinh tế-du lịch, làm giàu văn hóa); Điều 14 (được phép, tôn trọng bảo vệ, báo & giao nộp di vật/cổ vật, ngăn chặn vi phạm).',
        },
        {
          type: 'think_search',
          level_label: 'Nấc 2 — Suy ngẫm & Né bẫy đề thi (Câu 5)',
          question:
            'Vì sao Cầu Cần Thơ hay các tòa nhà cao tầng mới xây không phải là di sản văn hóa? Và nhận định "Chỉ cần bảo vệ các di sản đã được UNESCO công nhận" đúng hay sai? Giải thích.',
          hint: 'Kết nối Chặng 1 và Chặng 5 (2 bẫy đề thi): Di sản văn hóa phải được truyền từ thế hệ này sang thế hệ khác và có giá trị lịch sử, văn hóa, khoa học — công trình hiện đại mới xây không phải di sản; mọi di sản văn hóa (dù chưa được UNESCO công nhận hay xếp hạng) đều cần được giữ gìn.',
        },
        {
          type: 'author_and_me',
          level_label: 'Nấc 3 — Xử lí tình huống thực tế (Câu 4 & Câu 6)',
          question:
            'Trong chuyến tham quan di tích lịch sử ở địa phương, nếu con thấy một bạn đang khắc tên lên tường cổ hoặc phát hiện kẻ gian đang lấy trộm đồ thờ cúng, con sẽ áp dụng công thức 2 bước để xử lí thế nào?',
          hint: 'Xem Chặng 6: Bước 1 (Thái độ): Không đồng tình, không làm theo hay bao che. Bước 2 (Hành động): Bạn bè vẽ bậy → nhẹ nhàng khuyên ngăn, giải thích; Kẻ xấu lấy trộm → giữ khoảng cách an toàn và báo ngay cho người lớn, thầy cô, ban quản lí di tích hoặc công an xử lí.',
        },
      ],
      mindmap_matrix: [
        {
          category: 'Khái niệm & 2 loại di sản',
          prompt:
            'Sản phẩm vật chất + tinh thần có giá trị lịch sử, văn hóa, khoa học truyền qua các thế hệ. Gồm Vật thể (nhìn, sờ được) và Phi vật thể (nghe, cảm nhận).',
          sample_keywords:
            'Vật thể (Hồ Gươm, Vịnh Hạ Long, Thành nhà Hồ, Mỹ Sơn, Hội An, Tháp Chăm) & Phi vật thể (Đờn ca tài tử, Nhã nhạc Huế, Cồng chiêng, Hùng Vương, Mộc bản, Quan họ, Ví Giặm).',
        },
        {
          category: 'Ý nghĩa & Luật Điều 14',
          prompt:
            '3 ý nghĩa (cội nguồn & bản sắc, kinh tế - du lịch, làm giàu văn hóa) và 4 quyền/nghĩa vụ theo Điều 14 Luật DSVH 2001 (sửa đổi, bổ sung 2009).',
          sample_keywords:
            'Cội nguồn – Kinh tế du lịch – Làm giàu văn hóa; Điều 14: Được sở hữu/tham quan/nghiên cứu – Tôn trọng bảo vệ – Báo & giao nộp di vật, cổ vật – Ngăn chặn vi phạm.',
        },
        {
          category: 'Trách nhiệm HS & Hành vi sai',
          prompt:
            '3 nhóm việc làm của học sinh và 5 hành vi vi phạm thường gặp trong đề thi.',
          sample_keywords:
            'Tìm hiểu, giới thiệu – Giữ gìn hằng ngày (không vứt rác, vẽ bậy, chăn thả gia súc) – Đấu tranh ngăn chặn. Sai: khắc tên/vẽ bậy, giấu bán cổ vật, lấn chiếm đất, trộm đồ thờ, sờ tượng/gõ chuông bừa bãi.',
        },
        {
          category: '2 Bẫy đề thi & Công thức 2 bước',
          prompt:
            'Ghi nhớ 2 bẫy trắc nghiệm kinh điển và công thức 2 bước trả lời tình huống tự luận.',
          sample_keywords:
            'Bẫy: Công trình hiện đại KHÔNG phải di sản; MỌI di sản đều cần bảo vệ. Xử lí 2 bước: B1 Thái độ (không đồng tình, không bao che) → B2 Hành động (bạn bè khuyên ngăn; kẻ xấu giữ an toàn & báo người lớn/công an).',
        },
      ],
      reflection_321: {
        three_learned: [
          'Phân biệt rạch ròi Di sản vật thể (có hình khối, nhìn sờ được) với Di sản phi vật thể (tinh thần, lời hát, lễ hội) cùng đầy đủ ví dụ tiêu biểu ở Việt Nam.',
          'Nắm vững 3 ý nghĩa của di sản văn hóa, 4 quyền và nghĩa vụ tại Điều 14 Luật Di sản văn hóa năm 2001 (sửa đổi, bổ sung năm 2009) và 3 trách nhiệm của học sinh.',
          'Thuộc lòng 2 bẫy đề thi (công trình hiện đại mới xây không phải di sản; mọi di sản đều cần bảo vệ) và Công thức 2 bước xử lí tình huống ăn điểm tuyệt đối.',
        ],
        two_surprises: [
          'Khi nhặt hoặc đào được di vật, cổ vật, pháp luật bắt buộc phải báo ngay và giao nộp cho cơ quan nhà nước gần nhất chứ không được giữ lại hay tự ý đem bán.',
          'Khi gặp kẻ xấu nguy hiểm như trộm cổ vật, điều quan trọng nhất ở Bước 2 là giữ khoảng cách an toàn rồi báo ngay cho người lớn, thầy cô, ban quản lí di tích hoặc công an xử lí.',
        ],
        one_traffic_light: {
          status: 'green',
          question:
            'Con đã nắm vững 7 chặng Bài 5 và sẵn sàng tìm hiểu, giới thiệu, giữ gìn di sản văn hóa quê hương cũng như áp dụng đúng công thức 2 bước khi làm bài thi!',
        },
      },
      takeaway_sentence:
        'Bảo tồn di sản văn hóa là gìn giữ cội nguồn, bản sắc dân tộc và làm giàu văn hóa nhân loại: mỗi học sinh hãy chủ động tìm hiểu, giữ gìn hằng ngày, tuân thủ Điều 14 Luật Di sản văn hóa và xử lí tình huống đúng cách, an toàn!',
    },
  },

  // ===========================================================================
  // ÔN THI HK1 — BÀI 6: ỨNG PHÓ VỚI TÂM LÍ CĂNG THẲNG (GDCD LỚP 7 — FULL 7 CHẶNG)
  // ===========================================================================
  {
    id: 'on-thi-hk1-bai-6-ung-pho-voi-tam-li-cang-thang',
    slug: 'on-thi-hk1-bai-6-ung-pho-voi-tam-li-cang-thang',
    subject: 'Giáo dục công dân',
    grade: 7,
    title: 'Ôn thi HK1 — Bài 6: Ứng phó với tâm lí căng thẳng',
    subtitle:
      'Ôn tập trọng tâm cuối học kì I môn GDCD 7 (7 chặng đọc sâu): Khái niệm & 4 nhóm tình huống gây căng thẳng, biểu hiện cơ thể & cảm xúc, nguyên nhân & ảnh hưởng, 5 cách ứng phó tích cực, 4 bước thực hành bài tập thở 3–5 phút, bảng phân biệt Tích cực – Tiêu cực và công thức 3 bước làm bài Tự luận.',
    target_time_minutes: 30,
    article_type: 'metacognition',
    category: 'metacognition',

    planning: {
      active_recall_question:
        'Trước một kì thi quan trọng hoặc khi gặp chuyện buồn với bạn bè, cơ thể (tim, đầu, bụng, giấc ngủ...) và cảm xúc của con thường phát ra những tín hiệu gì?',
      prediction_prompt:
        'Theo con, khi đang quá căng thẳng, giữa việc vùi đầu chơi game thâu đêm để quên đi và việc thực hành bài tập thở 3–5 phút rồi tâm sự với người thân, cách nào thực sự giúp giải quyết tận gốc vấn đề?',
    },

    chunks: [
      {
        chunk_id: 'chunk-1',
        order: 1,
        title:
          'Chặng 1: Khái niệm Căng thẳng tâm lí & Các tình huống thường gặp (Phần A — Câu 1)',
        original_text:
          '• **Căng thẳng tâm lí là gì?**: Là tình trạng con người cảm thấy bị **áp lực** về tinh thần và thể chất. Nếu căng thẳng **tâm lí** ở mức độ cao hoặc kéo dài sẽ ảnh hưởng xấu đến sức khỏe.\n• **4 nhóm tình huống dễ gây căng thẳng cho học sinh hiện nay**:\n  + Áp lực học tập, thi cử (lịch học dày đặc, sợ bị điểm kém).\n  + Bị bạn bè tẩy chay, bắt nạt hoặc nhận tin nhắn đe dọa, nói xấu trên mạng xã hội.\n  + Thay đổi môi trường sống (chuyển nhà, chuyển trường mới) hoặc gia đình bất hòa.\n  + Thay đổi cơ thể tuổi dậy thì hoặc gặp vấn đề về sức khỏe.',
        feynman_explanation: {
          dialogue_question:
            '🤔 Câu hỏi tự kiểm tra (Self-Check): Không nhìn bài, con hãy nêu khái niệm căng thẳng tâm lí và kể đủ 4 nhóm tình huống dễ khiến học sinh lớp 7 bị căng thẳng nhé!',
          dialogue_answer:
            '💡 Giải thích giản đơn: Hãy tưởng tượng tâm trí mình như một sợi dây chun: khi chịu áp lực về cả tinh thần lẫn thể chất, dây chun bị kéo căng ra; nếu kéo quá mạnh (mức độ cao) hoặc kéo mãi không thả (kéo dài) thì dây sẽ giãn hỏng — tức là hại sức khỏe! Học sinh hay gặp 4 nhóm tình huống kéo căng sợi dây ấy: (1) Học tập, thi cử; (2) Bạn bè tẩy chay, bắt nạt, nói xấu/đe dọa trên mạng; (3) Chuyển nhà/chuyển trường, gia đình bất hòa; (4) Thay đổi tuổi dậy thì hoặc sức khỏe.',
          metacognition_modeling:
            "🧠 Ba làm mẫu (Think-Aloud): Ký hiệu [*] (Cốt lõi): Để nhớ trọn 4 nhóm tình huống không sót ý nào khi làm bài kiểm tra, ba gom thành 4 chữ quen thuộc: 'Học tập – Bạn bè/Mạng – Chỗ ở/Gia đình – Cơ thể/Sức khỏe'!",
        },
        han_viet_popups: [
          {
            term: 'Tâm lí',
            formula: 'Tâm (tinh thần, cảm xúc, suy nghĩ) + Lí (quy luật bên trong)',
            meaning:
              'Toàn bộ đời sống tinh thần, cảm xúc và suy nghĩ bên trong của con người trước các sự việc xung quanh.',
            english_anchor: 'Psychology / Mental State',
          },
          {
            term: 'Áp lực',
            formula: 'Áp (đè nén, ép xuống) + Lực (sức mạnh tác động)',
            meaning:
              'Sức ép về mặt tinh thần hoặc thể chất khiến con người cảm thấy nặng nề, lo âu và mệt mỏi.',
            english_anchor: 'Pressure / Stress',
          },
        ],
        han_viet_Popup: [
          {
            term: 'Tâm lí',
            formula: 'Tâm (tinh thần, cảm xúc, suy nghĩ) + Lí (quy luật bên trong)',
            meaning:
              'Toàn bộ đời sống tinh thần, cảm xúc và suy nghĩ bên trong của con người trước các sự việc xung quanh.',
            english_anchor: 'Psychology / Mental State',
          },
          {
            term: 'Áp lực',
            formula: 'Áp (đè nén, ép xuống) + Lực (sức mạnh tác động)',
            meaning:
              'Sức ép về mặt tinh thần hoặc thể chất khiến con người cảm thấy nặng nề, lo âu và mệt mỏi.',
            english_anchor: 'Pressure / Stress',
          },
        ],
      },
      {
        chunk_id: 'chunk-2',
        order: 2,
        title:
          'Chặng 2: Biểu hiện khi cơ thể bị căng thẳng tâm lí (Phần A — Câu 2)',
        original_text:
          'Khi bị căng thẳng tâm lí, cơ thể và tinh thần phát ra 2 nhóm **biểu hiện** rõ rệt:\n• **Về cơ thể (thể chất)**: Mệt mỏi, chán ăn, khó ngủ (hoặc ngủ hay giật mình), đau đầu, đau bụng, tim đập nhanh, đổ mồ hôi tay, hoa mắt, chóng mặt.\n• **Về cảm xúc và hành vi**: Lo âu, sợ hãi, mất tập trung, dễ cáu gắt vô cớ, hoặc buồn bã, thu mình không muốn nói chuyện với ai.\n→ Ghi nhớ nhanh: **Thể chất** báo động từ đầu đến tim, bụng, giấc ngủ; còn cảm xúc & hành vi báo động qua lo âu, cáu gắt hoặc thu mình.',
        feynman_explanation: {
          dialogue_question:
            '🤔 Câu hỏi tự kiểm tra (Self-Check): Nếu đề bài miêu tả một bạn "hay đau đầu, tim đập nhanh, đổ mồ hôi tay, mất tập trung và dễ cáu gắt vô cớ", con hãy xếp từng dấu hiệu đó vào đúng 2 nhóm biểu hiện!',
          dialogue_answer:
            '💡 Giải thích giản đơn: Cơ thể giống như bảng đồng hồ báo hiệu trên xe máy vậy! Khi căng thẳng, đèn báo sáng ở 2 cụm: Cụm 1 — Cơ thể (thể chất): đau đầu, tim đập nhanh, đổ mồ hôi tay (cộng thêm mệt mỏi, chán ăn, khó ngủ/hay giật mình, đau bụng, hoa mắt, chóng mặt). Cụm 2 — Cảm xúc & hành vi: mất tập trung, dễ cáu gắt vô cớ (cộng thêm lo âu, sợ hãi, buồn bã, thu mình không muốn nói chuyện với ai).',
          metacognition_modeling:
            "🧠 Ba làm mẫu (Think-Aloud): Ký hiệu [C] (Kết nối đời sống): Mẹo nhớ biểu hiện thể chất cực dễ là quét cơ thể từ trên xuống dưới: Đầu (đau đầu, hoa mắt, chóng mặt, khó ngủ) → Tim (đập nhanh) → Bụng (đau bụng, chán ăn) → Tay & toàn thân (đổ mồ hôi tay, mệt mỏi)!",
        },
        han_viet_popups: [
          {
            term: 'Thể chất',
            formula: 'Thể (cơ thể, thân xác) + Chất (chất lượng, tình trạng sức khỏe)',
            meaning:
              'Tình trạng sức khỏe và hoạt động sinh học của cơ thể con người (ăn, ngủ, tim mạch, thần kinh...).',
            english_anchor: 'Physical Health / Body',
          },
          {
            term: 'Biểu hiện',
            formula: 'Biểu (bày tỏ ra ngoài) + Hiện (hiện rõ để nhìn thấy)',
            meaning:
              'Những dấu hiệu cụ thể bộc lộ ra bên ngoài qua cơ thể, cảm xúc hoặc hành vi giúp ta nhận ra trạng thái bên trong.',
            english_anchor: 'Symptom / Manifestation',
          },
        ],
        han_viet_Popup: [
          {
            term: 'Thể chất',
            formula: 'Thể (cơ thể, thân xác) + Chất (chất lượng, tình trạng sức khỏe)',
            meaning:
              'Tình trạng sức khỏe và hoạt động sinh học của cơ thể con người (ăn, ngủ, tim mạch, thần kinh...).',
            english_anchor: 'Physical Health / Body',
          },
          {
            term: 'Biểu hiện',
            formula: 'Biểu (bày tỏ ra ngoài) + Hiện (hiện rõ để nhìn thấy)',
            meaning:
              'Những dấu hiệu cụ thể bộc lộ ra bên ngoài qua cơ thể, cảm xúc hoặc hành vi giúp ta nhận ra trạng thái bên trong.',
            english_anchor: 'Symptom / Manifestation',
          },
        ],
      },
      {
        chunk_id: 'chunk-3',
        order: 3,
        title:
          'Chặng 3: Nguyên nhân gây căng thẳng & Ảnh hưởng tiêu cực (Phần A — Câu 3)',
        original_text:
          '• **Nguyên nhân gây ra căng thẳng (có 2 nhóm)**:\n  + **Từ bên ngoài**: Áp lực bài vở, lịch học thêm; kì vọng quá cao từ bố mẹ; mâu thuẫn với bạn bè hoặc bị bắt nạt.\n  + **Từ chính bản thân**: Tâm lí **tự ti**, suy nghĩ tiêu cực, tự trách mình, lo lắng thái quá hoặc sức khỏe yếu.\n• **Ảnh hưởng tiêu cực của căng thẳng (2 mặt)**:\n  + **Việc học tập**: Mất tập trung, suy giảm trí nhớ, kết quả học tập giảm sút.\n  + **Sức khỏe & cuộc sống**: Đau nhức cơ thể, **suy nhược**; dễ cáu gắt, có hành vi bạo lực và làm xấu đi mối quan hệ với bố mẹ, bạn bè.',
        feynman_explanation: {
          dialogue_question:
            '🤔 Câu hỏi tự kiểm tra (Self-Check): Hãy phân biệt 2 nhóm nguyên nhân gây căng thẳng (bên ngoài vs chính bản thân) và nêu đủ 2 mặt ảnh hưởng tiêu cực của căng thẳng kéo dài!',
          dialogue_answer:
            '💡 Giải thích giản đơn: Nguyên nhân đến từ 2 hướng: "Ngoài gõ vào" (bài vở, lịch học thêm, kì vọng quá cao của bố mẹ, mâu thuẫn/bắt nạt từ bạn bè) và "Trong tự nghĩ ra" (tâm lí tự ti, suy nghĩ tiêu cực, tự trách mình, lo lắng thái quá, sức khỏe yếu). Nếu không xử lí, nó đánh gục cả 2 mặt: Học tập (mất tập trung, giảm trí nhớ, điểm tụt dốc) và Sức khỏe – Cuộc sống (đau nhức, suy nhược, dễ cáu gắt, có hành vi bạo lực và làm rạn nứt quan hệ với bố mẹ, bạn bè).',
          metacognition_modeling:
            "🧠 Ba làm mẫu (Think-Aloud): Ký hiệu [!] (Bất ngờ): Nhiều khi không ai mắng mình cả, nhưng chính suy nghĩ tiêu cực, tự ti và lo lắng thái quá bên trong lại là nguyên nhân khiến ta kiệt sức nhất. Nhận diện được cả 2 nhóm nguyên nhân sẽ giúp con ghi trọn điểm Bước 2 của câu Tự luận!",
        },
        han_viet_popups: [
          {
            term: 'Tự ti',
            formula: 'Tự (chính mình) + Ti (thấp kém, hạ thấp)',
            meaning:
              'Tâm lí tự đánh giá thấp bản thân, thiếu tự tin và luôn nghĩ mình kém cỏi hơn người khác.',
            english_anchor: 'Inferiority Complex / Low Self-Esteem',
          },
          {
            term: 'Suy nhược',
            formula: 'Suy (giảm sút, yếu đi) + Nhược (mềm yếu, kiệt sức)',
            meaning:
              'Tình trạng cơ thể hoặc tinh thần bị kiệt sức, mệt mỏi kéo dài do áp lực quá lớn.',
            english_anchor: 'Exhaustion / Debilitation',
          },
        ],
        han_viet_Popup: [
          {
            term: 'Tự ti',
            formula: 'Tự (chính mình) + Ti (thấp kém, hạ thấp)',
            meaning:
              'Tâm lí tự đánh giá thấp bản thân, thiếu tự tin và luôn nghĩ mình kém cỏi hơn người khác.',
            english_anchor: 'Inferiority Complex / Low Self-Esteem',
          },
          {
            term: 'Suy nhược',
            formula: 'Suy (giảm sút, yếu đi) + Nhược (mềm yếu, kiệt sức)',
            meaning:
              'Tình trạng cơ thể hoặc tinh thần bị kiệt sức, mệt mỏi kéo dài do áp lực quá lớn.',
            english_anchor: 'Exhaustion / Debilitation',
          },
        ],
      },
      {
        chunk_id: 'chunk-4',
        order: 4,
        title:
          'Chặng 4: 5 Cách ứng phó tích cực khi bị căng thẳng (Phần A — Câu 4)',
        original_text:
          'Ghi nhớ ngắn gọn 5 việc nên làm để **ứng phó** thật **tích cực** sau khi đã nhận ra mình đang căng thẳng và tìm hiểu nguyên nhân:\n1. **Đối mặt và suy nghĩ tích cực**: Bình tĩnh nhìn nhận vấn đề (ví dụ: điểm kém thì rút kinh nghiệm, lần sau cố gắng).\n2. **Tập trung vào hơi thở**: Hít thở sâu và chậm để tim đập đều lại, giúp đầu óc tỉnh táo.\n3. **Vận động thể chất**: Chạy bộ, đá bóng, đi dạo, tập thể dục để giải tỏa năng lượng xấu.\n4. **Yêu thương bản thân**: Ăn ngủ đúng giờ, nghe nhạc, nghỉ ngơi hợp lí.\n5. **Tìm kiếm sự giúp đỡ**: Chia sẻ ngay với bố mẹ, thầy cô, bạn bè thân hoặc phòng tư vấn tâm lí của trường khi mối lo quá lớn (như bị bắt nạt, đe dọa).',
        feynman_explanation: {
          dialogue_question:
            '🤔 Câu hỏi tự kiểm tra (Self-Check): Đếm trên 5 ngón tay, con hãy kể đủ 5 cách ứng phó tích cực khi bị căng thẳng và cho biết khi gặp mối lo quá lớn như bị bắt nạt, đe dọa thì phải làm gì ngay?',
          dialogue_answer:
            '💡 Giải thích giản đơn: Nhớ bằng "Bàn tay 5 ngón chống Stress": Ngón 1 — Nghĩ tích cực (đối mặt, rút kinh nghiệm); Ngón 2 — Hơi thở (hít sâu thở chậm cho tim đều, đầu tỉnh); Ngón 3 — Vận động (chạy bộ, đá bóng, đi dạo, tập thể dục xả năng lượng xấu); Ngón 4 — Yêu bản thân (ăn ngủ đúng giờ, nghe nhạc, nghỉ ngơi hợp lí); Ngón 5 — Tìm giúp đỡ (chia sẻ ngay với bố mẹ, thầy cô, bạn thân hoặc phòng tư vấn tâm lí của trường, đặc biệt khi bị bắt nạt hay đe dọa!).',
          metacognition_modeling:
            "🧠 Ba làm mẫu (Think-Aloud): Ký hiệu [C] (Kết nối đời sống): Đừng quên 2 bước mở đầu trước khi chọn 5 cách này nhé: luôn phải (a) Nhận ra mình đang căng thẳng và (b) Tìm hiểu nguyên nhân trước, rồi mới kích hoạt 'Bàn tay 5 ngón'!",
        },
        han_viet_popups: [
          {
            term: 'Ứng phó',
            formula: 'Ứng (đối diện, đáp lại) + Phó (xử lí tùy theo hoàn cảnh)',
            meaning:
              'Chủ động đối mặt và lựa chọn cách xử lí phù hợp, lành mạnh khi gặp áp lực hay tình huống khó khăn.',
            english_anchor: 'Coping / Responding',
          },
          {
            term: 'Tích cực',
            formula: 'Tích (tích lũy, xây dựng) + Cực (hướng lên tốt đẹp)',
            meaning:
              'Thái độ và hành động lạc quan, chủ động, lành mạnh giúp giải quyết vấn đề và bảo vệ sức khỏe.',
            english_anchor: 'Positive / Constructive',
          },
        ],
        han_viet_Popup: [
          {
            term: 'Ứng phó',
            formula: 'Ứng (đối diện, đáp lại) + Phó (xử lí tùy theo hoàn cảnh)',
            meaning:
              'Chủ động đối mặt và lựa chọn cách xử lí phù hợp, lành mạnh khi gặp áp lực hay tình huống khó khăn.',
            english_anchor: 'Coping / Responding',
          },
          {
            term: 'Tích cực',
            formula: 'Tích (tích lũy, xây dựng) + Cực (hướng lên tốt đẹp)',
            meaning:
              'Thái độ và hành động lạc quan, chủ động, lành mạnh giúp giải quyết vấn đề và bảo vệ sức khỏe.',
            english_anchor: 'Positive / Constructive',
          },
        ],
      },
      {
        chunk_id: 'chunk-5',
        order: 5,
        title:
          'Chặng 5: 4 Bước thực hành ứng phó & Bài tập thở 3–5 phút (Phần A — Câu 5)',
        original_text:
          'Quy trình 4 bước thực hành ứng phó với tâm lí căng thẳng ngay tại chỗ:\n• **Bước 1 – Nhận diện**: Tự kiểm tra xem cơ thể và cảm xúc của mình có đang mệt mỏi, hồi hộp hay lo âu không.\n• **Bước 2 – Đổi suy nghĩ tiêu cực thành tích cực**: Thay vì nghĩ "Mình học thế này thì trượt mất" hoặc "Mình làm gì cũng thất bại", hãy tự nhủ: "Mình chỉ cần ôn từng phần là sẽ làm tốt" hoặc "Ai cũng có lúc sai, lần sau mình sẽ làm tốt hơn".\n• **Bước 3 – Thực hành bài tập thở (3 – 5 phút)**: Ngồi thẳng lưng, thả lỏng vai → Hít vào bằng mũi (đếm 1, 2) → Thở ra từ từ bằng miệng như thổi sáo (đếm 1, 2, 3, 4) (thời gian thở ra dài gấp đôi hít vào).\n• **Bước 4 – Nhờ hỗ trợ kịp thời**: Nói ra khó khăn với người lớn đáng tin cậy để cùng giải quyết.',
        feynman_explanation: {
          dialogue_question:
            '🤔 Câu hỏi tự kiểm tra (Self-Check): Trong Bước 3 (Bài tập thở 3 – 5 phút), tư thế ngồi và nhịp đếm hít vào – thở ra chính xác là bao nhiêu? Vì sao thời gian thở ra lại dài gấp đôi hít vào?',
          dialogue_answer:
            '💡 Giải thích giản đơn: Nhớ công thức "Ngồi thẳng – Thả vai – Hít mũi 1-2 – Thở miệng như thổi sáo 1-2-3-4" trong 3 đến 5 phút! Nhịp thở ra dài gấp đôi hít vào giống như nhấn nút "phanh dịu" cho nhịp tim, gửi tín hiệu an toàn lên não để tim đập đều lại và đầu óc sáng suốt. Và ở Bước 2, cứ thấy câu tự trách bi quan ("trượt mất", "luôn thất bại") là lập tức đổi sang câu chủ động ("ôn từng phần sẽ làm tốt", "ai cũng có lúc sai, lần sau làm tốt hơn")!',
          metacognition_modeling:
            "🧠 Ba làm mẫu (Think-Aloud): Ký hiệu [C] (Thực hành ngay): Ba con mình thử tập ngay 2 nhịp tại bàn học nhé! Thẳng lưng, thả lỏng vai: Hít mũi 1, 2... Thở miệng chậm như thổi sáo 1, 2, 3, 4! Thấy vai nhẹ hẳn và đầu tỉnh táo hơn chưa nào?",
        },
        han_viet_popups: [
          {
            term: 'Nhận diện',
            formula: 'Nhận (nhận biết, gọi tên) + Diện (bộ mặt, hình dáng rõ ràng)',
            meaning:
              'Tự quan sát và nhận ra đúng các dấu hiệu căng thẳng đang diễn ra trên cơ thể và cảm xúc của mình.',
            english_anchor: 'Identify / Recognize',
          },
          {
            term: 'Thực hành',
            formula: 'Thực (làm thật) + Hành (hành động, áp dụng)',
            meaning:
              'Áp dụng kiến thức và kĩ năng (như đổi suy nghĩ, tập thở 1-2 / 1-2-3-4) vào thực tế đời sống.',
            english_anchor: 'Practice / Apply',
          },
        ],
        han_viet_Popup: [
          {
            term: 'Nhận diện',
            formula: 'Nhận (nhận biết, gọi tên) + Diện (bộ mặt, hình dáng rõ ràng)',
            meaning:
              'Tự quan sát và nhận ra đúng các dấu hiệu căng thẳng đang diễn ra trên cơ thể và cảm xúc của mình.',
            english_anchor: 'Identify / Recognize',
          },
          {
            term: 'Thực hành',
            formula: 'Thực (làm thật) + Hành (hành động, áp dụng)',
            meaning:
              'Áp dụng kiến thức và kĩ năng (như đổi suy nghĩ, tập thở 1-2 / 1-2-3-4) vào thực tế đời sống.',
            english_anchor: 'Practice / Apply',
          },
        ],
      },
      {
        chunk_id: 'chunk-6',
        order: 6,
        title:
          'Chặng 6: Phân biệt Cách ứng phó Tích cực & Tiêu cực + Bẫy trắc nghiệm (Phần B — Câu 6)',
        original_text:
          'Đề thi trắc nghiệm rất hay yêu cầu phân biệt **CÁCH ỨNG PHÓ TÍCH CỰC (NÊN LÀM)** với cách ứng phó **tiêu cực** (cần tránh — thường rơi vào **trốn tránh** hoặc bạo lực). Hãy nắm chắc 4 cặp đối chiếu sau:\n• **Cặp 1 (Thư giãn cơ thể)**: Hít thở sâu, tập thể dục, chạy bộ, nghe nhạc nhẹ  ↔  Vùi đầu chơi game, xem phim thâu đêm để trốn tránh.\n• **Cặp 2 (Trước áp lực học tập)**: Tự nhủ cố gắng, lập lại kế hoạch ôn tập hợp lí  ↔  Thức trắng đêm học nhồi nhét hoặc bỏ luôn không học.\n• **Cặp 3 (Chia sẻ cảm xúc)**: Tâm sự với bố mẹ, thầy cô, bạn thân hoặc chuyên gia tâm lí  ↔  Thu mình trong phòng, khóc một mình, không nói với ai.\n• **Cặp 4 (Khi bị đe dọa, bắt nạt)**: Báo ngay cho người lớn nếu bị đe dọa, bắt nạt  ↔  Sợ hãi im lặng, hoặc rủ bạn đánh trả để giải quyết.',
        feynman_explanation: {
          dialogue_question:
            '🤔 Câu hỏi tự kiểm tra (Self-Check): Nếu đề trắc nghiệm hỏi "Khi áp lực thi cử, bạn A thức trắng đêm học nhồi nhét còn bạn B vùi đầu chơi game thâu đêm để quên mệt" — hai cách này thuộc loại ứng phó nào? Nên đổi thành cách tích cực nào tương ứng?',
          dialogue_answer:
            '💡 Giải thích giản đơn: Cả hai cách của bạn A và bạn B đều là CÁCH ỨNG PHÓ TIÊU CỰC (CẦN TRÁNH)! Thức trắng đêm học nhồi nhét làm cơ thể suy nhược, suy giảm trí nhớ (nên đổi thành: tự nhủ cố gắng, lập lại kế hoạch ôn tập hợp lí); chơi game/xem phim thâu đêm chỉ là trốn tránh nhất thời (nên đổi thành: hít thở sâu, tập thể dục, chạy bộ, nghe nhạc nhẹ). Và đặc biệt cảnh giác bẫy: khi bị bắt nạt, cả "sợ hãi im lặng" lẫn "rủ bạn đánh trả" đều là tiêu cực — đúng nhất là báo ngay cho người lớn!',
          metacognition_modeling:
            "🧠 Ba làm mẫu (Think-Aloud): Ký hiệu [!] (Chống bẫy trắc nghiệm): Gặp câu trắc nghiệm hỏi cách ứng phó đúng, ba luôn quét tìm 4 từ khóa báo động đỏ của ứng phó tiêu cực: 'chơi game/xem phim thâu đêm', 'thức trắng đêm nhồi nhét/bỏ học', 'thu mình không nói ai', 'im lặng chịu đựng hoặc đánh trả' để loại bỏ ngay lập tức!",
        },
        han_viet_popups: [
          {
            term: 'Tiêu cực',
            formula: 'Tiêu (làm mất đi, hao mòn) + Cực (chiều hướng xấu)',
            meaning:
              'Cách phản ứng bi quan, trốn tránh hoặc bạo lực không những không hết căng thẳng mà còn gây hại thêm cho sức khỏe và quan hệ.',
            english_anchor: 'Negative / Counterproductive',
          },
          {
            term: 'Trốn tránh',
            formula: 'Trốn (lẩn đi, né tránh) + Tránh (không dám đối diện)',
            meaning:
              'Cố tình né tránh vấn đề bằng cách chơi game, xem phim thâu đêm hay bỏ học thay vì bình tĩnh tìm cách giải quyết.',
            english_anchor: 'Avoidance / Escapism',
          },
        ],
        han_viet_Popup: [
          {
            term: 'Tiêu cực',
            formula: 'Tiêu (làm mất đi, hao mòn) + Cực (chiều hướng xấu)',
            meaning:
              'Cách phản ứng bi quan, trốn tránh hoặc bạo lực không những không hết căng thẳng mà còn gây hại thêm cho sức khỏe và quan hệ.',
            english_anchor: 'Negative / Counterproductive',
          },
          {
            term: 'Trốn tránh',
            formula: 'Trốn (lẩn đi, né tránh) + Tránh (không dám đối diện)',
            meaning:
              'Cố tình né tránh vấn đề bằng cách chơi game, xem phim thâu đêm hay bỏ học thay vì bình tĩnh tìm cách giải quyết.',
            english_anchor: 'Avoidance / Escapism',
          },
        ],
      },
      {
        chunk_id: 'chunk-7',
        order: 7,
        title:
          'Chặng 7: Công thức 3 bước làm bài Tự luận Xử lí tình huống & Tổng kết 30 giây (Phần B — Câu 7)',
        original_text:
          '• **CÔNG THỨC 3 BƯỚC XỬ LÍ TÌNH HUỐNG ĂN TRỌN 1,5 – 2,0 ĐIỂM TỰ LUẬN**:\n  + **Bước 1 – Chỉ ra biểu hiện**: Tìm ngay trong đề bài xem bạn đó bị gì (ví dụ: đau đầu, mất ngủ, chán ăn, tim đập nhanh, đổ mồ hôi tay, cáu gắt...).\n  + **Bước 2 – Nêu nguyên nhân**: Nói rõ do bên ngoài (áp lực điểm số, kì vọng của bố mẹ, bị bạn bè bắt nạt...) hay do bên trong (tự ti, suy nghĩ tiêu cực...).\n  + **Bước 3 – Đề xuất cách ứng phó tích cực**: Hít thở sâu + Vận động nhẹ nhàng để **giải tỏa** → Suy nghĩ tích cực, sắp xếp lại lịch học/nghỉ ngơi → Chia sẻ, nhờ bố mẹ, thầy cô hoặc phòng tư vấn tâm lí giúp đỡ.\n• **TÓM TẮT NHANH TOÀN BÀI 6 TRONG 30 GIÂY**:\n  + **1. Khái niệm & 4 tình huống**: Áp lực tinh thần + thể chất; 4 **tình huống** (Học tập/thi cử – Tẩy chay/bắt nạt/mạng XH – Chuyển chỗ ở/gia đình bất hòa – Tuổi dậy thì/sức khỏe).\n  + **2. Biểu hiện (2 mặt)**: Cơ thể (mệt, chán ăn, khó ngủ, đau đầu/bụng, tim nhanh, đổ mồ hôi tay, hoa mắt, chóng mặt) & Cảm xúc/hành vi (lo âu, sợ hãi, mất tập trung, cáu gắt vô cớ, buồn bã, thu mình).\n  + **3. Nguyên nhân & Ảnh hưởng**: 2 nguyên nhân (Bên ngoài vs Bản thân) → Hại Học tập (giảm tập trung, trí nhớ, điểm) & Sức khỏe/cuộc sống (đau nhức, suy nhược, cáu gắt, bạo lực, xấu quan hệ).\n  + **4. 5 Cách ứng phó & 4 Bước thực hành**: Nghĩ tích cực – Thở (hít mũi 1-2, thở miệng 1-2-3-4 trong 3–5 phút) – Vận động – Yêu bản thân – Tìm giúp đỡ; tránh 4 bẫy tiêu cực & thuộc lòng Công thức 3 bước Tự luận!',
        feynman_explanation: {
          dialogue_question:
            '🤔 Thử thách 30 giây (Self-Check): Không nhìn màn hình, con hãy đọc trôi chảy Công thức 3 bước làm câu Tự luận xử lí tình huống và nhắc lại tỷ lệ nhịp thở đúng trong bài tập thở 3–5 phút nhé!',
          dialogue_answer:
            '💡 Giải thích giản đơn: Gặp câu Tự luận 1,5 – 2,0 điểm về căng thẳng tâm lí, con cứ viết đúng 3 gạch đầu dòng là không bao giờ sót ý: (1) Chỉ ra biểu hiện trích ngay từ đề bài; (2) Nêu nguyên nhân (phân rõ bên ngoài hay bên trong); (3) Đề xuất cách ứng phó tích cực đủ 3 lớp (Hít thở sâu + Vận động nhẹ → Suy nghĩ tích cực, sắp xếp lịch học/nghỉ ngơi → Chia sẻ, nhờ bố mẹ, thầy cô hoặc phòng tư vấn tâm lí giúp đỡ). Còn bài tập thở là: hít mũi đếm 1-2, thở miệng như thổi sáo đếm 1-2-3-4 (gấp đôi)!',
          metacognition_modeling:
            "🧠 Ba làm mẫu (Think-Aloud): Ký hiệu [KL] (Kết luận): Ba con mình cùng kiểm tra chéo 30 giây nhé — ba đọc một tình huống ngắn (ví dụ: bạn Minh sắp thi nên đau bụng, mất ngủ, tự trách mình kém), con áp ngay Công thức 3 bước để trả lời trọn vẹn 2 điểm!",
        },
        han_viet_popups: [
          {
            term: 'Tình huống',
            formula: 'Tình (tình hình, sự việc) + Huống (hoàn cảnh cụ thể)',
            meaning:
              'Hoàn cảnh, sự việc cụ thể xảy ra trong thực tế hoặc trong đề thi đòi hỏi ta phân tích và đưa ra cách xử lí phù hợp.',
            english_anchor: 'Situation / Scenario',
          },
          {
            term: 'Giải tỏa',
            formula: 'Giải (cởi bỏ, tháo gỡ) + Tỏa (sự bó buộc, dồn nén)',
            meaning:
              'Xả bỏ những áp lực, năng lượng xấu và cảm xúc căng thẳng bị dồn nén để tâm trí nhẹ nhõm, bình tĩnh trở lại.',
            english_anchor: 'Release / Relieve Stress',
          },
        ],
        han_viet_Popup: [
          {
            term: 'Tình huống',
            formula: 'Tình (tình hình, sự việc) + Huống (hoàn cảnh cụ thể)',
            meaning:
              'Hoàn cảnh, sự việc cụ thể xảy ra trong thực tế hoặc trong đề thi đòi hỏi ta phân tích và đưa ra cách xử lí phù hợp.',
            english_anchor: 'Situation / Scenario',
          },
          {
            term: 'Giải tỏa',
            formula: 'Giải (cởi bỏ, tháo gỡ) + Tỏa (sự bó buộc, dồn nén)',
            meaning:
              'Xả bỏ những áp lực, năng lượng xấu và cảm xúc căng thẳng bị dồn nén để tâm trí nhẹ nhõm, bình tĩnh trở lại.',
            english_anchor: 'Release / Relieve Stress',
          },
        ],
      },
    ],

    evaluating: {
      qar_questions: [
        {
          type: 'right_there',
          level_label: 'Nấc 1 — Trực tiếp trong bài (Câu 1, 2, 3, 4)',
          question:
            'Căng thẳng tâm lí là gì? Hãy nêu 2 nhóm biểu hiện (cơ thể & cảm xúc/hành vi), 2 nhóm nguyên nhân và 5 cách ứng phó tích cực khi bị căng thẳng.',
          hint: 'Xem Chặng 1–4: Cơ thể (mệt mỏi, chán ăn, khó ngủ, đau đầu/bụng, tim nhanh, đổ mồ hôi tay, hoa mắt, chóng mặt) & Cảm xúc/hành vi (lo âu, sợ hãi, mất tập trung, cáu gắt vô cớ, buồn bã, thu mình); 2 nguyên nhân (bên ngoài vs bản thân); 5 cách (suy nghĩ tích cực, tập trung hơi thở, vận động thể chất, yêu thương bản thân, tìm kiếm sự giúp đỡ).',
        },
        {
          type: 'think_search',
          level_label: 'Nấc 2 — Suy ngẫm & Phân biệt (Câu 5 & Câu 6)',
          question:
            'Hãy trình bày 4 bước thực hành ứng phó (nêu rõ nhịp bài tập thở 3–5 phút) và giải thích vì sao thức trắng đêm học nhồi nhét, chơi game thâu đêm hay im lặng/đánh trả khi bị bắt nạt đều là cách ứng phó tiêu cực?',
          hint: 'Xem Chặng 5–6: 4 bước (Nhận diện → Đổi suy nghĩ tiêu cực thành tích cực → Bài tập thở hít mũi 1-2, thở miệng như thổi sáo 1-2-3-4 trong 3–5 phút → Nhờ hỗ trợ kịp thời); ứng phó tiêu cực chỉ trốn tránh hoặc làm suy nhược cơ thể, gây nguy hiểm chứ không giải quyết được nguyên nhân.',
        },
        {
          type: 'author_and_me',
          level_label: 'Nấc 3 — Áp dụng Công thức 3 bước Tự luận (Câu 7)',
          question:
            'Tình huống: Trước kì thi cuối kì, Lan chịu kì vọng rất cao từ bố mẹ và thường tự trách "Mình làm gì cũng thất bại", khiến bạn đau đầu, khó ngủ, tim đập nhanh và hay cáu gắt. Hãy áp dụng Công thức 3 bước để phân tích và khuyên Lan cách ứng phó tích cực!',
          hint: 'Xem Chặng 7: Bước 1 Biểu hiện (đau đầu, khó ngủ, tim đập nhanh, cáu gắt); Bước 2 Nguyên nhân (bên ngoài: áp lực thi cử, kì vọng cao từ bố mẹ; bên trong: tự ti, suy nghĩ tiêu cực, tự trách mình); Bước 3 Ứng phó tích cực (tập thở sâu 1-2/1-2-3-4 + vận động nhẹ → đổi suy nghĩ tích cực, lập kế hoạch ôn tập hợp lí → tâm sự với bố mẹ, thầy cô hoặc phòng tư vấn tâm lí).',
        },
      ],
      mindmap_matrix: [
        {
          category: 'Khái niệm, Tình huống & Biểu hiện',
          prompt:
            'Áp lực tinh thần & thể chất; 4 nhóm tình huống hay gặp ở học sinh; 2 nhóm biểu hiện cơ thể và cảm xúc/hành vi.',
          sample_keywords:
            '4 tình huống (Học tập – Tẩy chay/bắt nạt/mạng XH – Chuyển chỗ ở/gia đình – Tuổi dậy thì/sức khỏe); Biểu hiện cơ thể (đau đầu/bụng, tim nhanh, đổ mồ hôi tay, khó ngủ...) & cảm xúc (lo âu, cáu gắt, thu mình).',
        },
        {
          category: 'Nguyên nhân & Ảnh hưởng',
          prompt:
            '2 nhóm nguyên nhân (Bên ngoài vs Bản thân) và 2 mặt ảnh hưởng tiêu cực (Học tập & Sức khỏe/cuộc sống).',
          sample_keywords:
            'Ngoài (bài vở, kì vọng bố mẹ, bắt nạt) & Trong (tự ti, tiêu cực, lo thái quá); Hại học tập (giảm tập trung, trí nhớ, kết quả) & sức khỏe/quan hệ (suy nhược, cáu gắt, bạo lực).',
        },
        {
          category: '5 Cách ứng phó & 4 Bước thực hành',
          prompt:
            '5 việc nên làm khi căng thẳng và quy trình 4 bước thực hành kèm bài tập thở 3–5 phút.',
          sample_keywords:
            '5 cách (Nghĩ tích cực – Hơi thở – Vận động – Yêu bản thân – Tìm giúp đỡ); 4 bước: Nhận diện → Đổi suy nghĩ → Thở 3–5 phút (hít mũi 1-2, thở miệng 1-2-3-4) → Nhờ người lớn hỗ trợ.',
        },
        {
          category: 'Tích cực vs Tiêu cực & Công thức 3 bước',
          prompt:
            '4 cặp đối chiếu Tích cực – Tiêu cực cho Trắc nghiệm và Công thức 3 bước làm bài Tự luận 1,5–2,0 điểm.',
          sample_keywords:
            'Tránh: game thâu đêm, học nhồi nhét/bỏ học, thu mình khóc, im lặng/đánh trả. Tự luận 3 bước: B1 Chỉ biểu hiện → B2 Nêu nguyên nhân (ngoài/trong) → B3 Đề xuất ứng phó tích cực 3 lớp.',
        },
      ],
      reflection_321: {
        three_learned: [
          'Nhận diện sớm căng thẳng tâm lí qua 2 nhóm biểu hiện (cơ thể & cảm xúc/hành vi) và phân biệt rõ nguyên nhân từ bên ngoài với từ chính bản thân.',
          'Thuộc 5 cách ứng phó tích cực, 4 bước thực hành (đặc biệt bài tập thở 3–5 phút: hít mũi đếm 1-2, thở miệng như thổi sáo đếm 1-2-3-4) và phân biệt 4 cặp Tích cực – Tiêu cực.',
          'Nắm chắc Công thức 3 bước (Biểu hiện → Nguyên nhân → Ứng phó tích cực) để ăn trọn 1,5 – 2,0 điểm câu Tự luận xử lí tình huống.',
        ],
        two_surprises: [
          'Trong bài tập thở 3–5 phút, thời gian thở ra bằng miệng như thổi sáo (đếm 1, 2, 3, 4) phải dài gấp đôi thời gian hít vào bằng mũi (đếm 1, 2).',
          'Khi bị đe dọa hoặc bắt nạt, cả việc sợ hãi im lặng lẫn rủ bạn đánh trả đều là ứng phó tiêu cực — cách đúng nhất là báo ngay cho người lớn đáng tin cậy hoặc phòng tư vấn tâm lí.',
        ],
        one_traffic_light: {
          status: 'green',
          question:
            'Con đã nắm trọn 7 chặng Bài 6 và sẽ áp dụng bài tập thở 1-2 / 1-2-3-4 cùng suy nghĩ tích cực mỗi khi gặp áp lực học tập hay thi cử!',
        },
      },
      takeaway_sentence:
        'Hiểu rõ biểu hiện và nguyên nhân căng thẳng để chủ động thực hành 5 cách ứng phó tích cực, bài tập thở 3–5 phút, nói không với cách ứng phó tiêu cực và chia sẻ kịp thời với người đáng tin cậy!',
    },
  },
];

export const METACOGNITION_ARTICLES_SEED: MetacognitionArticle[] = deepNormalizeVietnamese(
  RAW_METACOGNITION_ARTICLES_SEED
);


