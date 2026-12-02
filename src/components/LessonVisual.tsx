// PolskiMon — hình minh hoạ "Nhìn & nhớ" cho Bài 4–8 (inline SVG/HTML,
// đúng mô tả trong artifact: đồng hồ, thực đơn mẫu, sơ đồ chỉ đường,
// sơ đồ căn hộ, sơ đồ cơ thể). Bài 1–3 không có visual.
import type { VisualKind } from "@/lib/data";

const MENU_ROWS: { pl: string; vi: string; price: string }[] = [
  { pl: "Chleb", vi: "bánh mì", price: "5 zł" },
  { pl: "Mleko", vi: "sữa", price: "4 zł" },
  { pl: "Ser", vi: "phô mai", price: "15 zł" },
  { pl: "Kawa", vi: "cà phê", price: "12 zł" },
  { pl: "Herbata", vi: "trà", price: "10 zł" },
  { pl: "Jabłka (1 kg)", vi: "táo, 1 ký", price: "8 zł" },
];

const CLOCK_CHIPS: { pl: string; vi: string }[] = [
  { pl: "rano", vi: "sáng" },
  { pl: "południe", vi: "trưa" },
  { pl: "popołudnie", vi: "chiều" },
  { pl: "wieczór", vi: "tối" },
  { pl: "noc", vi: "đêm" },
];

export default function LessonVisual({ kind }: { kind: VisualKind }) {
  return (
    <section
      className="rounded-[10px] border border-line bg-card p-6"
      aria-label="Nhìn & nhớ"
    >
      <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-polred">
        Nhìn & nhớ
      </p>

      {kind === "clock" && (
        <div>
          <h3 className="mt-2 text-xl">Jest siódma</h3>
          <p className="mt-1 text-[14px] text-charcoal">
            Đồng hồ chỉ 7 giờ — kim giờ ở số 7, kim phút ở số 12.
          </p>
          <svg
            viewBox="0 0 120 120"
            className="mx-auto mt-4 h-32 w-32"
            role="img"
            aria-label="Đồng hồ chỉ 7 giờ — Jest siódma"
          >
            <circle cx="60" cy="60" r="52" className="fill-paper stroke-line" strokeWidth="2" />
            <line x1="60" y1="14" x2="60" y2="22" className="stroke-ink" strokeWidth="2" />
            <line x1="98" y1="60" x2="106" y2="60" className="stroke-ink" strokeWidth="2" />
            <line x1="60" y1="98" x2="60" y2="106" className="stroke-ink" strokeWidth="2" />
            <line x1="14" y1="60" x2="22" y2="60" className="stroke-ink" strokeWidth="2" />
            <line x1="60" y1="60" x2="45" y2="86" className="stroke-ink" strokeWidth="5" strokeLinecap="round" />
            <line x1="60" y1="60" x2="60" y2="18" className="stroke-polred" strokeWidth="3" strokeLinecap="round" />
            <circle cx="60" cy="60" r="4" className="fill-ink" />
          </svg>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {CLOCK_CHIPS.map((c) => (
              <span
                key={c.pl}
                className="rounded-full border border-line bg-paper px-3 py-1.5 text-[13px]"
              >
                <span className="font-polish font-bold">{c.pl}</span> · {c.vi}
              </span>
            ))}
          </div>
        </div>
      )}

      {kind === "menu" && (
        <div>
          <h3 className="mt-2 text-xl">
            Thực đơn mẫu — luyện hỏi giá bằng Ile to kosztuje?
          </h3>
          <dl className="mt-4 divide-y divide-line border-y border-line">
            {MENU_ROWS.map((r) => (
              <div key={r.pl} className="flex items-baseline justify-between gap-4 py-2.5">
                <dt>
                  <span className="font-polish text-[17px]">{r.pl}</span>{" "}
                  <span className="text-[14px] text-charcoal">· {r.vi}</span>
                </dt>
                <dd className="font-mono text-[15px] font-bold">{r.price}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-[14px] text-charcoal">
            Bảng giá này chỉ để luyện tập trong bài — thử gọi to: “Poproszę chleb. Ile
            to kosztuje?”
          </p>
        </div>
      )}

      {kind === "directions" && (
        <div>
          <h3 className="mt-2 text-xl">Chỉ đường: prosto · w lewo · w prawo</h3>
          <svg
            viewBox="0 0 300 170"
            className="mt-4 w-full"
            role="img"
            aria-label="Sơ đồ chỉ đường: đi thẳng là prosto, rẽ trái là w lewo, rẽ phải là w prawo"
          >
            <defs>
              <marker id="arr-red" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                <path d="M0,0 L7,3 L0,6 Z" className="fill-polred" />
              </marker>
              <marker id="arr-green" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                <path d="M0,0 L7,3 L0,6 Z" className="fill-forest" />
              </marker>
            </defs>
            <rect x="132" y="0" width="36" height="170" className="fill-paper" />
            <rect x="0" y="67" width="300" height="36" className="fill-paper" />
            <line x1="150" y1="160" x2="150" y2="18" className="stroke-polred" strokeWidth="3" markerEnd="url(#arr-red)" />
            <text x="162" y="26" className="fill-ink text-[13px] font-bold">
              prosto · đi thẳng
            </text>
            <line x1="140" y1="85" x2="52" y2="85" className="stroke-forest" strokeWidth="3" markerEnd="url(#arr-green)" />
            <text x="8" y="60" className="fill-ink text-[13px] font-bold">
              w lewo · trái
            </text>
            <line x1="160" y1="85" x2="248" y2="85" className="stroke-forest" strokeWidth="3" markerEnd="url(#arr-green)" />
            <text x="196" y="60" className="fill-ink text-[13px] font-bold">
              w prawo · phải
            </text>
            <rect x="196" y="118" width="88" height="34" rx="10" className="fill-[var(--card)] stroke-line" />
            <text x="240" y="140" textAnchor="middle" className="fill-ink text-[13px] font-bold">
              dworzec · ga
            </text>
            <rect x="16" y="118" width="96" height="34" rx="10" className="fill-[var(--card)] stroke-line" />
            <text x="64" y="140" textAnchor="middle" className="fill-ink text-[13px] font-bold">
              przystanek · trạm
            </text>
          </svg>
          <p className="mt-3 text-[14px] text-charcoal">
            Nghe chỉ đường, cứ bắt ba từ khoá: prosto (thẳng), w lewo (trái), w prawo
            (phải) — phần còn lại tính sau.
          </p>
        </div>
      )}

      {kind === "floorplan" && (
        <div>
          <h3 className="mt-2 text-xl">Sơ đồ căn hộ</h3>
          <svg
            viewBox="0 0 300 190"
            className="mt-4 w-full"
            role="img"
            aria-label="Sơ đồ căn hộ: kuchnia là bếp, sypialnia là phòng ngủ, pokój là phòng khách, łazienka là phòng tắm"
          >
            <rect x="8" y="8" width="284" height="174" className="fill-paper stroke-line" strokeWidth="2" />
            <rect x="8" y="8" width="132" height="82" className="fill-[var(--card)] stroke-line" />
            <text x="74" y="42" textAnchor="middle" className="fill-ink text-[15px] font-bold">
              Kuchnia
            </text>
            <text x="74" y="62" textAnchor="middle" className="fill-charcoal text-[12px]">
              bếp · có stół
            </text>
            <rect x="140" y="8" width="152" height="82" className="fill-[var(--card)] stroke-line" />
            <text x="216" y="42" textAnchor="middle" className="fill-ink text-[15px] font-bold">
              Sypialnia
            </text>
            <text x="216" y="62" textAnchor="middle" className="fill-charcoal text-[12px]">
              phòng ngủ · có łóżko
            </text>
            <rect x="8" y="90" width="184" height="92" className="fill-[var(--card)] stroke-line" />
            <text x="100" y="128" textAnchor="middle" className="fill-ink text-[15px] font-bold">
              Pokój
            </text>
            <text x="100" y="148" textAnchor="middle" className="fill-charcoal text-[12px]">
              phòng khách / phòng chung
            </text>
            <rect x="192" y="90" width="100" height="92" className="fill-[var(--card)] stroke-line" />
            <text x="242" y="128" textAnchor="middle" className="fill-ink text-[15px] font-bold">
              Łazienka
            </text>
            <text x="242" y="148" textAnchor="middle" className="fill-charcoal text-[12px]">
              phòng tắm
            </text>
          </svg>
          <p className="mt-3 text-[14px] text-charcoal">
            Đọc sơ đồ bằng tiếng Ba Lan: “W kuchni jest stół, w sypialni jest łóżko.”
          </p>
        </div>
      )}

      {kind === "body" && (
        <div className="grid gap-6 sm:grid-cols-[200px_1fr] sm:items-center">
          <svg
            viewBox="0 0 200 230"
            className="mx-auto h-56 w-auto"
            role="img"
            aria-label="Sơ đồ cơ thể: głowa là đầu, ręka là tay, brzuch là bụng, noga là chân"
          >
            <circle cx="100" cy="28" r="17" className="fill-[var(--card)] stroke-ink" strokeWidth="2.5" />
            <line x1="100" y1="45" x2="100" y2="107" className="stroke-ink" strokeWidth="2.5" />
            <line x1="100" y1="62" x2="58" y2="92" className="stroke-ink" strokeWidth="2.5" />
            <line x1="100" y1="62" x2="142" y2="92" className="stroke-ink" strokeWidth="2.5" />
            <line x1="100" y1="107" x2="78" y2="196" className="stroke-ink" strokeWidth="2.5" />
            <line x1="100" y1="107" x2="122" y2="196" className="stroke-ink" strokeWidth="2.5" />
            <line x1="116" y1="28" x2="148" y2="28" className="stroke-charcoal" strokeWidth="1" />
            <text x="152" y="32" className="fill-ink text-[14px] font-bold">
              głowa
            </text>
            <line x1="140" y1="90" x2="158" y2="84" className="stroke-charcoal" strokeWidth="1" />
            <text x="162" y="88" className="fill-ink text-[14px] font-bold">
              ręka
            </text>
            <line x1="102" y1="92" x2="146" y2="116" className="stroke-charcoal" strokeWidth="1" />
            <text x="150" y="120" className="fill-ink text-[14px] font-bold">
              brzuch
            </text>
            <line x1="120" y1="168" x2="150" y2="172" className="stroke-charcoal" strokeWidth="1" />
            <text x="154" y="176" className="fill-ink text-[14px] font-bold">
              noga
            </text>
          </svg>
          <div>
            <p className="font-polish text-xl">Boli mnie głowa.</p>
            <p className="mt-1 text-[14px] leading-relaxed text-charcoal">
              Chỉ vào từng bộ phận trên hình và tự nói: Boli mnie głowa / ręka / brzuch /
              noga.
            </p>
            <p className="font-polish mt-4 text-xl">Bolą mnie zęby.</p>
            <p className="mt-1 text-[14px] leading-relaxed text-charcoal">
              Số nhiều thì đổi Boli thành Bolą: Bolą mnie zęby, Bolą mnie nogi.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
