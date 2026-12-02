import Image from "next/image";

// BrandMark khớp artifact: logo bo tròn = max(8, size x 0.24)px
// (46px → 11px, 42px → 10px, 34px → 8px, 30px → 8px).
// Wordmark "PolskiMon." (giữ dấu chấm đỏ): landing 28px, sidebar 23px,
// mobile 20px. Dòng phụ "Học tiếng Ba Lan · A0 → A1" 12px KHÔNG nằm trong
// component này — sidebar render riêng dưới logo, footer không có wordmark.
export function BrandMark({
  size = 42,
  wordmarkSize = 23,
  onHome,
  withText = true,
}: {
  size?: number;
  wordmarkSize?: number;
  onHome: () => void;
  withText?: boolean;
}) {
  const radius = Math.max(8, Math.round(size * 0.24));
  return (
    <button
      onClick={onHome}
      className="flex items-center gap-3 text-left transition-opacity hover:opacity-80"
      aria-label="PolskiMon — về trang giới thiệu"
    >
      <Image
        src="/polskimon-logo.webp"
        alt="Logo PolskiMon — bé quái trắng đội mũ đỏ cầm cờ Ba Lan"
        width={size}
        height={size}
        className="shrink-0"
        style={{ width: size, height: size, borderRadius: radius }}
      />
      {withText && (
        <span className="leading-tight">
          <span
            className="block font-extrabold tracking-tight text-ink"
            style={{ fontSize: wordmarkSize }}
          >
            PolskiMon<span className="text-polred">.</span>
          </span>
        </span>
      )}
    </button>
  );
}
