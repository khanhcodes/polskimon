import { Volume2 } from "lucide-react";
import { SOUNDS } from "@/lib/data";
import { speak } from "@/lib/speech";

// Tab Phát âm — nguyên văn artifact: eyebrow "Bảng chữ cái & phát âm",
// H1 "Những âm người Việt hay sai nhất", intro + 16 âm + mẹo chung ở cuối.
export default function Pronunciation() {
  return (
    <div className="fade-up">
      <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-polred">
        Bảng chữ cái &amp; phát âm
      </p>
      <h1 className="mt-2 text-3xl sm:text-4xl">Những âm người Việt hay sai nhất</h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-charcoal">
        Tiếng Ba Lan dùng bảng chữ cái Latinh cộng các ký tự đặc biệt. 16 âm dưới
        đây là những âm cần luyện kỹ — bấm nghe từng ví dụ và đọc theo.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SOUNDS.map((s) => (
          <article
            key={s.char}
            className="rounded-[10px] border border-line bg-card p-5"
          >
            <div className="flex items-start justify-between">
              <span className="font-polish text-4xl text-polred">{s.char}</span>
              <span className="font-mono text-[15px] font-bold text-polred">{s.ipa}</span>
              <button
                onClick={() => speak(s.example)}
                className="rounded-full border border-line p-2.5 transition hover:border-polred hover:text-polred"
                aria-label={`Nghe ví dụ ${s.example}`}
              >
                <Volume2 size={17} />
              </button>
            </div>
            <p className="mt-2 text-[14px] leading-relaxed text-charcoal">{s.tip}</p>
            <p className="mt-3 border-t border-line pt-3 text-[14px]">
              <span className="font-polish font-bold">{s.example}</span>{" "}
              <span className="font-mono text-[13px] text-charcoal">{s.exampleIpa}</span>
              <span className="text-charcoal"> — {s.exampleVi}</span>
            </p>
          </article>
        ))}
      </div>
      <p className="mt-6 max-w-2xl text-[14px] leading-relaxed text-charcoal">
        Mẹo chung: trọng âm tiếng Ba Lan hầu như luôn rơi vào âm tiết áp chót. Phần
        “IPA” trong bài học là phiên âm chuẩn quốc tế (bảng chữ cái ngữ âm quốc tế)
        — hãy nghe audio để bắt chước âm chuẩn.
      </p>
    </div>
  );
}
