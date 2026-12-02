import Image from "next/image";

export function BrandMark({
  size = 42,
  onHome,
  withText = true,
}: {
  size?: number;
  onHome: () => void;
  withText?: boolean;
}) {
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
        className="shrink-0 rounded-[10px]"
        style={{ width: size, height: size }}
      />
      {withText && (
        <span className="leading-tight">
          <span className="block text-[22px] font-extrabold tracking-tight text-ink">
            PolskiMon<span className="text-polred">.</span>
          </span>
          <span className="block text-[12px] font-medium text-charcoal">
            Học tiếng Ba Lan · A0 → A1
          </span>
        </span>
      )}
    </button>
  );
}
