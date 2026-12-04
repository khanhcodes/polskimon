import { useState } from "react";
import { Volume2, Check, X } from "lucide-react";
import { speak } from "@/lib/speech";
import type { Word } from "@/lib/data";

// Flashcard kiểu artifact:
// - Bộ đếm "Thẻ x/y — chạm vào thẻ để lật".
// - Mặt trước Lora 48px + phonetic + link "Nghe phát âm".
// - Mặt sau nền trắng, viền accent (đỏ Ba Lan).
// - Nút đánh giá CHỈ hiện sau khi lật, kèm hint:
//   "Chưa thuộc" → ôn lại sau 10 phút; "Đã thuộc" → +2 XP, lùi lịch ôn xa hơn.
// - Nút "Chưa thuộc" nền đỏ nhạt, "Đã thuộc" nền xanh nhạt (biến --soft-*,
//   đổi theo dark mode).

export function Flashcard({
  word,
  index,
  total,
  onAnswer,
}: {
  word: Word;
  index: number;
  total: number;
  onAnswer: (known: boolean) => void;
}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <>
      <p className="text-center font-mono text-[13px] font-bold text-charcoal">
        Thẻ {index + 1}/{total} — chạm vào thẻ để lật
      </p>
      <div
        className="flip-scene mt-3 cursor-pointer"
        onClick={() => setFlipped((f) => !f)}
      >
        <div className={`flip-inner relative h-64 w-full ${flipped ? "flipped" : ""}`}>
          <div className="flip-face absolute inset-0 flex flex-col items-center justify-center rounded-[10px] border border-line bg-card p-6 text-center">
            <p className="font-polish text-5xl">{word.pl}</p>
            <p className="mt-3 font-mono text-[13px] text-charcoal">
              IPA: {word.pron}
            </p>
            <button
              onClick={(e) => {
                e.stopPropagation();
                speak(word.pl);
              }}
              className="mt-4 flex items-center gap-1.5 text-[14px] font-bold text-polred hover:underline"
            >
              <Volume2 size={15} /> Nghe phát âm
            </button>
          </div>
          <div className="flip-face flip-back absolute inset-0 flex flex-col items-center justify-center rounded-[10px] border-2 border-polred bg-card p-6 text-center">
            <p className="text-2xl font-bold">{word.vi}</p>
            <p className="font-polish mt-2 text-[16px] italic text-charcoal">
              {word.ex}
            </p>
            <p className="mt-1 text-[14px] text-charcoal/80">{word.exVi}</p>
          </div>
        </div>
      </div>
      {flipped && (
        <div className="mt-4 grid grid-cols-2 gap-3">
          <button
            onClick={() => onAnswer(false)}
            className="flex flex-col items-center justify-center gap-0.5 rounded-[10px] border border-polred/40 bg-[var(--soft-red)] px-4 py-3 font-bold text-polred transition hover:bg-[var(--soft-red)]"
          >
            <span className="flex items-center gap-2">
              <X size={18} /> Chưa thuộc
            </span>
            <span className="text-[12px] font-medium">ôn lại sau 10 phút</span>
          </button>
          <button
            onClick={() => onAnswer(true)}
            className="flex flex-col items-center justify-center gap-0.5 rounded-[10px] border border-forest/40 bg-[var(--soft-green)] px-4 py-3 font-bold text-forest transition hover:bg-[var(--soft-green)]"
          >
            <span className="flex items-center gap-2">
              <Check size={18} /> Đã thuộc
            </span>
            <span className="text-[12px] font-medium">+2 XP · lùi lịch ôn xa hơn</span>
          </button>
        </div>
      )}
    </>
  );
}
