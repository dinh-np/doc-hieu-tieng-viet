'use client';

import { useState } from 'react';
import {
  FlipHorizontal,
  Lightbulb,
  HelpCircle,
  Search,
  AlignLeft,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
} from 'lucide-react';
import { ReciprocalCard } from '@/types/article';

interface Step3ReciprocalCardsProps {
  cards: ReciprocalCard[];
  isParentView?: boolean;
  onComplete: () => void;
}

interface RoleTheme {
  icon: React.ReactNode;
  iconBg: string;
  accentBorder: string;
  openHeaderBg: string;
  gradient: string;
}

const ROLE_CONFIG: Record<string, RoleTheme> = {
  Predict: {
    icon: <Lightbulb className="w-5 h-5" />,
    iconBg: 'bg-amber-100 text-amber-700 border-amber-200',
    accentBorder: 'border-amber-300',
    openHeaderBg: 'bg-amber-50/70',
    gradient: 'from-amber-500 to-orange-500',
  },
  Clarify: {
    icon: <Search className="w-5 h-5" />,
    iconBg: 'bg-sky-100 text-sky-700 border-sky-200',
    accentBorder: 'border-sky-300',
    openHeaderBg: 'bg-sky-50/70',
    gradient: 'from-sky-500 to-blue-600',
  },
  Question: {
    icon: <HelpCircle className="w-5 h-5" />,
    iconBg: 'bg-purple-100 text-purple-700 border-purple-200',
    accentBorder: 'border-purple-300',
    openHeaderBg: 'bg-purple-50/70',
    gradient: 'from-purple-500 to-violet-600',
  },
  Summarize: {
    icon: <AlignLeft className="w-5 h-5" />,
    iconBg: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    accentBorder: 'border-emerald-300',
    openHeaderBg: 'bg-emerald-50/70',
    gradient: 'from-emerald-500 to-teal-600',
  },
};

const FALLBACK_THEME: RoleTheme = {
  icon: <Lightbulb className="w-5 h-5" />,
  iconBg: 'bg-blue-100 text-blue-700 border-blue-200',
  accentBorder: 'border-blue-300',
  openHeaderBg: 'bg-blue-50/70',
  gradient: 'from-blue-600 to-indigo-600',
};

const ROLE_LABELS: Record<string, string> = {
  Predict: 'Dự Đoán',
  Clarify: 'Làm Rõ',
  Question: 'Đặt Câu Hỏi',
  Summarize: 'Tóm Tắt',
};

export function Step3ReciprocalCards({
  cards,
  isParentView = false,
  onComplete,
}: Step3ReciprocalCardsProps) {
  const [openCards, setOpenCards] = useState<Record<number, boolean>>(() =>
    isParentView ? Object.fromEntries(cards.map((_, i) => [i, true])) : { 0: true }
  );
  const [responses, setResponses] = useState<Record<number, string>>({});
  const [done, setDone] = useState<Set<number>>(new Set());

  const handleToggleCard = (idx: number) => {
    setOpenCards((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleDone = (idx: number) => {
    const nextDone = new Set(done);
    nextDone.add(idx);
    setDone(nextDone);

    // Thu gọn thẻ vừa hoàn thành và tự động mở thẻ kế tiếp chưa làm (nếu có)
    const nextIncomplete = cards.findIndex((_, i) => i > idx && !nextDone.has(i));
    setOpenCards((prev) => ({
      ...prev,
      [idx]: false,
      ...(nextIncomplete !== -1 ? { [nextIncomplete]: true } : {}),
    }));

    if (nextDone.size >= cards.length) {
      setTimeout(onComplete, 600);
    }
  };

  return (
    <div className="space-y-5 animate-fade-in-up">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-purple-100 border border-purple-200 flex items-center justify-center shrink-0">
          <FlipHorizontal className="w-5 h-5 text-purple-600" />
        </div>
        <div className="min-w-0">
          <h2 className="text-lg font-bold text-slate-900">Bước 3: Dạy Ngược</h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Mở từng thẻ nhiệm vụ bên dưới và tự diễn đạt theo cách hiểu của con
          </p>
        </div>
        <div className="ml-auto shrink-0 px-3 py-1 rounded-full bg-slate-100 border border-gray-200 text-xs sm:text-sm font-bold text-slate-700">
          {done.size}/{cards.length} thẻ
        </div>
      </div>

      {!isParentView && (
        <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-blue-50 text-blue-800 border border-blue-200">
          <span className="text-xs sm:text-sm font-bold leading-snug">
            🎯 Huấn luyện viên Chiến thuật: Gợi mở tư duy, không giải bài hộ
          </span>
        </div>
      )}

      {/* Bố cục 1 cột dọc tự giãn (Accordion) — tuyệt đối không chồng chéo */}
      <div className="flex flex-col gap-4 w-full">
        {cards.map((card, idx) => {
          const config = ROLE_CONFIG[card.role] || FALLBACK_THEME;
          const isOpen = isParentView ? true : Boolean(openCards[idx]);
          const isDone = done.has(idx);
          const answerText = (responses[idx] || '').trim();
          const roleLabel = ROLE_LABELS[card.role] || card.role;

          return (
            <section
              key={idx}
              className={`w-full h-auto rounded-2xl border-2 bg-white transition-all shadow-xs ${
                isDone
                  ? 'border-emerald-300'
                  : isOpen
                  ? `${config.accentBorder} shadow-sm`
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              {/* Thanh tiêu đề Accordion */}
              <button
                type="button"
                onClick={() => !isParentView && handleToggleCard(idx)}
                aria-expanded={isOpen}
                className={`w-full text-left px-4 py-3.5 sm:px-5 sm:py-4 rounded-2xl flex items-center justify-between gap-3 transition-colors ${
                  isOpen ? `${config.openHeaderBg} rounded-b-none border-b border-gray-200/80` : 'hover:bg-slate-50/80'
                } ${isParentView ? 'cursor-default' : 'cursor-pointer'}`}
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <div
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${config.iconBg}`}
                  >
                    {config.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                      {idx + 1}. {roleLabel}
                    </h3>
                    {!isOpen && isDone && (
                      <p className="text-xs sm:text-sm text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                        {answerText
                          ? `✍️ ${answerText}`
                          : 'Đã hoàn thành nhiệm vụ (chạm để xem hoặc bổ sung câu trả lời).'}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {isDone ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>✓ Hoàn thành!</span>
                    </span>
                  ) : (
                    !isParentView && (
                      <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 border border-gray-200 text-xs font-semibold">
                        {isOpen ? 'Đang mở' : 'Chạm để mở'}
                      </span>
                    )
                  )}

                  {!isParentView &&
                    (isOpen ? (
                      <ChevronUp className="w-5 h-5 text-slate-500" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-500" />
                    ))}
                </div>
              </button>

              {/* Phần nội dung tự động giãn chiều cao theo nội dung (h-auto) */}
              {isOpen && (
                <div className="w-full h-auto px-4 py-4 sm:px-5 sm:py-5 space-y-4">
                  {/* Câu hỏi nhiệm vụ */}
                  <p className="text-base leading-relaxed text-slate-800 font-medium">
                    {card.task.replace(/\bbố\b/gi, (m) => (m === 'Bố' ? 'Cha' : 'cha'))}
                  </p>

                  {/* Hộp gợi ý 3 chiến thuật */}
                  {!isParentView && (
                    <div className="rounded-xl bg-amber-50/80 border border-amber-200 p-3.5 text-sm leading-relaxed text-amber-950 font-medium">
                      💡 Con thử vận dụng 3 chiến thuật: (1) Chiết tự từ gốc Hán-Việt, (2) Tìm manh
                      mối ngữ cảnh trong đoạn trước, (3) Tóm tắt theo nguyên nhân - kết quả.
                    </div>
                  )}

                  {/* Ô nhập câu trả lời & Nút Xong nằm gọn trong padding đáy */}
                  {!isParentView && (
                    <div className="space-y-3">
                      <textarea
                        className="w-full min-h-[100px] text-base leading-relaxed p-3.5 rounded-xl bg-white border border-gray-300 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0066ab] focus:border-[#0066ab] resize-y"
                        placeholder="Ghi câu trả lời của con vào đây..."
                        rows={3}
                        value={responses[idx] || ''}
                        onChange={(e) =>
                          setResponses((prev) => ({ ...prev, [idx]: e.target.value }))
                        }
                        onInput={(e) => {
                          e.currentTarget.style.height = 'auto';
                          e.currentTarget.style.height = `${Math.max(
                            100,
                            e.currentTarget.scrollHeight
                          )}px`;
                        }}
                      />

                      <div className="pt-4 mt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
                        {isDone ? (
                          <>
                            <span className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700">
                              <CheckCircle2 className="w-4 h-4" />✓ Đã hoàn thành thẻ này!
                            </span>
                            <button
                              type="button"
                              onClick={() => handleToggleCard(idx)}
                              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-bold transition-colors"
                            >
                              Thu gọn thẻ
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleDone(idx)}
                            className={`w-full sm:w-auto sm:ml-auto px-6 py-2.5 rounded-xl bg-gradient-to-r ${config.gradient} text-white text-sm sm:text-base font-bold hover:opacity-95 active:scale-[0.99] transition-all shadow-sm`}
                          >
                            ✓ Xong
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </section>
          );
        })}
      </div>

      {!isParentView && done.size >= cards.length && cards.length > 0 && (
        <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-5 text-center animate-fade-in">
          <p className="text-2xl mb-1">🌟</p>
          <p className="text-emerald-800 font-bold text-base">
            Xuất sắc! Hoàn thành tất cả thẻ!
          </p>
          <p className="text-emerald-600 text-xs mt-1">Tự động chuyển sang Bước 4...</p>
        </div>
      )}

      {isParentView && (
        <button
          type="button"
          onClick={onComplete}
          className="w-full py-3 rounded-xl bg-[#0066ab] text-white font-semibold hover:opacity-90 transition-all"
        >
          Chuyển sang Bước 4 →
        </button>
      )}
    </div>
  );
}
