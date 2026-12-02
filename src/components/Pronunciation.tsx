import { Volume2 } from "lucide-react";
import { SOUNDS } from "@/lib/data";
import { speak } from "@/lib/speech";

export default function Pronunciation() {
  return (
    <div className="fade-up">
      <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-polred">
        Phát âm · 16 âm đặc biệt
      </p>
      <h1 className="mt-2 text-3xl sm:text-4xl">Bảng chữ cái &amp; phát âm</h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-charcoal">
        Tiếng Ba Lan có những âm tiếng Việt không có. Học từng âm một, nghe ví dụ và
        đối chiếu với mẹo cho người Việt. Nhớ cặp dễ nhầm:{" "}
        <span className="font-polish text-ink">sz vs ś, cz vs ć, ż vs ź, rz vs ż</span> —{" "}
        <span className="font-bold text-ink">âm cứng và âm mềm là hai thế giới khác nhau.</span>
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SOUNDS.map((s) => (
          <article
            key={s.char}
            className="rounded-[10px] border border-line bg-white p-5"
          >
            <div className="flex items-start justify-between">
              <span className="font-polish text-4xl text-polred">{s.char}</span>
              <button
                onClick={() => speak(s.example)}
                className="rounded-full border border-line p-2.5 transition hover:border-polred hover:text-polred"
                aria-label={`Nghe ví dụ ${s.example}`}
              >
                <Volume2 size={17} />
              </button>
            </div>
            <p className="mt-2 text-[15px] font-bold">{s.name}</p>
            <p className="mt-1 text-[14px] leading-relaxed text-charcoal">{s.tip}</p>
            <p className="mt-3 border-t border-line pt-3 text-[14px]">
              <span className="font-polish font-bold">{s.example}</span>
              <span className="text-charcoal"> — {s.exampleVi}</span>
            </p>
          </article>
        ))}
      </div>
      <div className="mt-6 rounded-[10px] bg-butter/60 p-5">
        <h2 className="text-lg">Mẹo nhanh cho người Việt</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-[15px] leading-relaxed text-charcoal">
          <li>
            <strong>ą / ę</strong> là âm mũi — hơi thở đi qua mũi, giống “om / en” nhưng
            mũi hơn.
          </li>
          <li>
            <strong>ł</strong> đọc như “u”, không phải “l” — “mały” nghe như “mau-i”.
          </li>
          <li>
            <strong>ó</strong> đọc y hệt “u”; <strong>rz</strong> đọc y hệt “ż”;{" "}
            <strong>ch</strong> đọc y hệt “h”.
          </li>
          <li>
            <strong>si / ci</strong> trước nguyên âm sẽ mềm thành ś / ć: siostra → “śô-xtra”.
          </li>
        </ul>
      </div>
    </div>
  );
}
