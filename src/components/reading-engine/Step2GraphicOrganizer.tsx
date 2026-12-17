'use client';

import { useState, useCallback, useEffect } from 'react';
import {
  GitBranch,
  CheckCircle2,
  RotateCcw,
  X,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  Hand,
} from 'lucide-react';
import { Step2GraphicOrganizer as GOType, OrganizerCard } from '@/types/article';

export interface Step2TrayState {
  visible: boolean;
  expanded: boolean;
}

interface Step2GraphicOrganizerProps {
  data: GOType;
  isParentView?: boolean;
  onSlotMatched?: (slotId: string, cardId: string, isCorrect: boolean) => void;
  onTrayStateChange?: (state: Step2TrayState) => void;
  onComplete: () => void;
}

export function Step2GraphicOrganizer({
  data,
  isParentView = false,
  onSlotMatched,
  onTrayStateChange,
  onComplete,
}: Step2GraphicOrganizerProps) {
  const [slotFills, setSlotFills] = useState<Record<string, string>>({});
  const [cardPool, setCardPool] = useState<OrganizerCard[]>(data.cards);
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [shakeSlot, setShakeSlot] = useState<string | null>(null);
  const [isTrayExpanded, setIsTrayExpanded] = useState<boolean>(true);

  const allCorrect =
    data.slots.length > 0 &&
    data.slots.every((slot) => slotFills[slot.id] === slot.expected_card_id);

  const isTrayVisible = !isParentView && !allCorrect && cardPool.length > 0;

  // Đồng bộ trạng thái khay thẻ lên trang cha để đẩy nút nổi (Hỏi-Đáp, QR) tránh che nội dung
  useEffect(() => {
    onTrayStateChange?.({ visible: isTrayVisible, expanded: isTrayExpanded });
  }, [isTrayVisible, isTrayExpanded, onTrayStateChange]);

  useEffect(() => {
    return () => {
      onTrayStateChange?.({ visible: false, expanded: false });
    };
  }, [onTrayStateChange]);

  // Âm thanh phản hồi khi ghép đúng
  const playSuccess = useCallback(() => {
    try {
      const ctx = new (window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523, ctx.currentTime);
      osc.frequency.setValueAtTime(659, ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.4);
    } catch {
      /* Audio not supported */
    }
  }, []);

  // Bước 1: Bấm/Chạm vào thẻ đáp án trong kho để chọn (bấm lại để bỏ chọn)
  const handleSelectCard = useCallback((cardId: string) => {
    setSelectedCardId((prev) => (prev === cardId ? null : cardId));
  }, []);

  // Bước 2: Bấm/Chạm vào ô câu hỏi để đặt thẻ đang chọn (hoặc đổi chỗ nếu ô đã có thẻ)
  const handleSlotClick = useCallback(
    (slotId: string) => {
      if (isParentView || !selectedCardId) return;

      const slot = data.slots.find((s) => s.id === slotId);
      if (!slot) return;

      const previousCardId = slotFills[slotId];
      const nextCardId = selectedCardId;

      setSlotFills((prev) => ({ ...prev, [slotId]: nextCardId }));
      setCardPool((prev) => {
        const withoutPicked = prev.filter((c) => c.id !== nextCardId);
        if (previousCardId && previousCardId !== nextCardId) {
          const returnedCard = data.cards.find((c) => c.id === previousCardId);
          if (returnedCard && !withoutPicked.some((c) => c.id === previousCardId)) {
            return [...withoutPicked, returnedCard];
          }
        }
        return withoutPicked;
      });
      setSelectedCardId(null);

      const isCorrect = slot.expected_card_id === nextCardId;
      if (isCorrect) {
        playSuccess();
        onSlotMatched?.(slotId, nextCardId, true);
      } else {
        setShakeSlot(slotId);
        setTimeout(() => setShakeSlot(null), 500);
        onSlotMatched?.(slotId, nextCardId, false);
      }
    },
    [data.cards, data.slots, isParentView, onSlotMatched, playSuccess, selectedCardId, slotFills]
  );

  // Gỡ thẻ ra khỏi ô để trả về lại kho
  const handleRemoveFromSlot = useCallback(
    (e: React.MouseEvent, slotId: string) => {
      e.stopPropagation();
      const removedCardId = slotFills[slotId];
      if (!removedCardId) return;

      setSlotFills((prev) => {
        const next = { ...prev };
        delete next[slotId];
        return next;
      });
      setCardPool((prev) => {
        const card = data.cards.find((c) => c.id === removedCardId);
        if (!card || prev.some((c) => c.id === removedCardId)) return prev;
        return [...prev, card];
      });
    },
    [data.cards, slotFills]
  );

  const handleReset = () => {
    setSlotFills({});
    setCardPool(data.cards);
    setSelectedCardId(null);
    setShakeSlot(null);
    setIsTrayExpanded(true);
  };

  useEffect(() => {
    if (allCorrect) {
      const t = setTimeout(onComplete, 1200);
      return () => clearTimeout(t);
    }
  }, [allCorrect, onComplete]);

  return (
    <div
      className={`space-y-5 animate-fade-in-up ${
        !isParentView ? 'pb-40 sm:pb-44' : ''
      }`}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center shrink-0">
          <GitBranch className="w-5 h-5 text-amber-500" />
        </div>
        <div className="min-w-0">
          <h2 className="text-lg font-bold text-slate-900">Bước 2: Sơ Đồ Tư Duy</h2>
          <p className="text-xs text-slate-600">{data.title}</p>
        </div>
        {!isParentView && (
          <button
            type="button"
            onClick={handleReset}
            className="ml-auto inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors shrink-0"
            title="Làm lại"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Làm lại</span>
          </button>
        )}
      </div>

      {/* Thanh hướng dẫn nhanh đồng nhất mọi thiết bị */}
      {!isParentView && !allCorrect && (
        <div className="rounded-xl bg-blue-50/80 border border-blue-200 px-3.5 py-2.5 flex items-center gap-2.5 text-xs sm:text-sm text-blue-900">
          <Hand className="w-4 h-4 text-[#0066ab] shrink-0" />
          <span>
            {selectedCardId ? (
              <>
                <strong>Đã chọn 1 thẻ!</strong> Hãy bấm vào ô câu hỏi phù hợp bên dưới để đặt vào (bấm ô đã có thẻ để đổi chỗ).
              </>
            ) : (
              <>
                <strong>Cách làm:</strong> Bấm chọn 1 thẻ ở <strong>Kho đáp án</strong> bên dưới, rồi bấm vào ô câu hỏi tương ứng.
              </>
            )}
          </span>
        </div>
      )}

      {/* Danh sách ô câu hỏi */}
      <div className="grid grid-cols-1 gap-3.5">
        {data.slots.map((slot, index) => {
          const filledCardId = slotFills[slot.id];
          const filledCard = filledCardId
            ? data.cards.find((c) => c.id === filledCardId)
            : null;
          const isCorrect = filledCardId === slot.expected_card_id;
          const isWrong = Boolean(filledCardId && !isCorrect);
          const isReadyToPlace = Boolean(selectedCardId && !isParentView);

          return (
            <div
              key={slot.id}
              role={!isParentView ? 'button' : undefined}
              tabIndex={!isParentView ? 0 : undefined}
              onClick={() => handleSlotClick(slot.id)}
              onKeyDown={(e) => {
                if (!isParentView && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  handleSlotClick(slot.id);
                }
              }}
              className={`rounded-2xl p-4 flex items-start gap-3 transition-all select-none border-2 ${
                shakeSlot === slot.id ? 'shake' : ''
              } ${
                isCorrect
                  ? 'border-emerald-400 bg-emerald-50/70'
                  : isWrong
                  ? 'border-rose-300 bg-rose-50/60'
                  : isReadyToPlace
                  ? 'border-dashed border-blue-500 bg-blue-50/60 shadow-sm ring-2 ring-blue-200/70 cursor-pointer hover:bg-blue-100/60'
                  : 'border-dashed border-gray-300 bg-slate-50/70 hover:border-gray-400'
              } ${isReadyToPlace && filledCard ? 'cursor-pointer hover:ring-2 hover:ring-blue-400' : ''}`}
            >
              <div
                className={`flex-shrink-0 w-8 h-8 rounded-lg border flex items-center justify-center mt-0.5 font-bold text-xs ${
                  isCorrect
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : isWrong
                    ? 'bg-rose-500 text-white border-rose-500'
                    : isReadyToPlace
                    ? 'bg-[#0066ab] text-white border-[#0066ab]'
                    : 'bg-white text-slate-600 border-gray-200'
                }`}
              >
                {index + 1}
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm sm:text-base font-bold text-slate-900 mb-1.5 leading-snug">
                  {slot.label}
                </p>

                {filledCard ? (
                  <div className="space-y-1.5">
                    <div className="flex items-start gap-2">
                      {isCorrect ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                      ) : (
                        <AlertCircle className="w-5 h-5 text-rose-500 flex-shrink-0 mt-0.5" />
                      )}
                      <p
                        className={`text-sm sm:text-base font-medium leading-relaxed flex-1 ${
                          isCorrect ? 'text-emerald-800' : 'text-rose-800'
                        }`}
                      >
                        {filledCard.text}
                      </p>
                      {!isParentView && (
                        <button
                          type="button"
                          onClick={(e) => handleRemoveFromSlot(e, slot.id)}
                          className="shrink-0 w-7 h-7 rounded-full bg-white border border-gray-200 text-slate-500 hover:text-rose-600 hover:border-rose-300 hover:bg-rose-50 flex items-center justify-center transition-colors shadow-2xs"
                          title="Gỡ thẻ trả về kho"
                          aria-label={`Gỡ thẻ ở ô ${index + 1} trả về kho`}
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    {isWrong && !isParentView && (
                      <p className="text-xs font-semibold text-rose-600 pl-7">
                        {isReadyToPlace
                          ? 'Bấm vào ô này để đổi sang thẻ đang chọn, hoặc bấm × để trả về kho.'
                          : 'Chưa khớp ý này — bấm × để gỡ trả về kho hoặc chọn thẻ khác để đổi.'}
                      </p>
                    )}

                    {isCorrect && isReadyToPlace && (
                      <p className="text-xs font-semibold text-blue-700 pl-7">
                        Bấm vào đây nếu con muốn đổi sang thẻ đang chọn.
                      </p>
                    )}
                  </div>
                ) : (
                  <p
                    className={`text-xs sm:text-sm font-medium italic ${
                      isReadyToPlace ? 'text-[#0066ab] font-semibold not-italic' : 'text-slate-500'
                    }`}
                  >
                    {isReadyToPlace
                      ? '👉 Bấm để đặt thẻ đã chọn vào đây'
                      : 'Chọn 1 thẻ bên dưới rồi bấm vào đây...'}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* All correct celebration */}
      {allCorrect && (
        <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-5 text-center animate-fade-in">
          <p className="text-2xl mb-1">🎉</p>
          <p className="text-emerald-800 font-bold">Hoàn hảo! Sơ đồ đúng hết!</p>
          <p className="text-emerald-600 text-xs mt-1">Tự động chuyển sang Bước 3...</p>
        </div>
      )}

      {/* Khay thẻ đáp án cố định ở cạnh dưới màn hình (Laptop, iPad & Mobile) */}
      {isTrayVisible && (
        <div className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t-2 border-blue-200 shadow-[0_-8px_28px_rgba(15,23,42,0.12)]">
          <div className="max-w-3xl mx-auto px-3 sm:px-4">
            {/* Thanh tiêu đề khay có nút thu gọn / mở rộng */}
            <div className="flex items-center justify-between gap-2 py-2.5">
              <button
                type="button"
                onClick={() => setIsTrayExpanded((prev) => !prev)}
                className="flex items-center gap-2 text-left min-w-0 flex-1"
              >
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#0066ab] text-white text-xs font-extrabold shrink-0">
                  {cardPool.length}
                </span>
                <span className="text-xs sm:text-sm font-extrabold text-slate-900 truncate">
                  Kho đáp án (còn {cardPool.length} thẻ) —{' '}
                  <span className="text-[#0066ab]">
                    {selectedCardId ? 'Bấm vào ô câu hỏi để đặt' : 'Bấm chọn 1 thẻ'}
                  </span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => setIsTrayExpanded((prev) => !prev)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 transition-colors shrink-0"
                aria-expanded={isTrayExpanded}
              >
                {isTrayExpanded ? (
                  <>
                    <span>Thu gọn</span>
                    <ChevronDown className="w-3.5 h-3.5" />
                  </>
                ) : (
                  <>
                    <span>Mở rộng</span>
                    <ChevronUp className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>

            {/* Danh sách thẻ trong khay: cuộn ngang gọn trên Mobile/iPad, wrap 2 cột gọn trên Desktop */}
            {isTrayExpanded && (
              <div className="pt-0.5 pb-3 flex overflow-x-auto gap-2.5 no-scrollbar snap-x md:grid md:grid-cols-2 md:overflow-visible md:max-h-44 md:overflow-y-auto">
                {cardPool.map((card) => {
                  const isSelected = selectedCardId === card.id;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => handleSelectCard(card.id)}
                      aria-pressed={isSelected}
                      className={`snap-start shrink-0 w-[260px] sm:w-[300px] md:w-full text-left rounded-xl px-3.5 py-2.5 text-xs sm:text-sm leading-snug font-medium border transition-all cursor-pointer select-none ${
                        isSelected
                          ? 'ring-2 ring-blue-500 bg-blue-50 border-blue-500 text-blue-950 scale-[1.02] shadow-md'
                          : 'bg-white border-gray-200 text-slate-800 hover:border-blue-400 hover:bg-blue-50/40 shadow-2xs'
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        <span
                          className={`mt-1 w-2 h-2 rounded-full shrink-0 ${
                            isSelected ? 'bg-blue-600' : 'bg-slate-300'
                          }`}
                        />
                        <span>{card.text}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {isParentView && (
        <div className="rounded-xl bg-white shadow-sm border border-gray-200 p-4 space-y-2">
          <p className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
            🎯 Hướng dẫn cho Cha - Mẹ
          </p>
          {data.slots.map((slot) => (
            <div key={slot.id} className="flex gap-2 text-sm">
              <span className="text-slate-500">{slot.label}:</span>
              <span className="text-emerald-600 font-medium">
                {data.cards.find((c) => c.id === slot.expected_card_id)?.text}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
