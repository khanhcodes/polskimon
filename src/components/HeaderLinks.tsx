// PolskiMon — link tác giả + Donate me trong header.
// Tác giả: chữ "made by K" (không dùng icon người nữa — user nói icon người
// dễ bị hiểu nhầm là nút tài khoản). Link tới portfolio khanhcodes.github.io.
// Donate: PayPal donations URL với business email kaitngkhanh@gmail.com (không dùng paypal.me).
import { Heart } from "lucide-react";

export const AUTHOR_URL = "https://khanhcodes.github.io/";
export const DONATE_URL =
  "https://www.paypal.com/cgi-bin/webscr?cmd=_donations&business=kaitngkhanh@gmail.com&currency_code=USD";

export function AuthorIconLink() {
  return (
    <a
      href={AUTHOR_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Made by K — trang portfolio của Kaitlyn Nguyen"
      title="Made by K — trang portfolio của Kaitlyn Nguyen"
      className="flex h-11 shrink-0 items-center justify-center rounded-[10px] border-2 border-forest px-3 text-[13px] font-bold text-forest transition hover:bg-forest hover:text-white"
    >
      made by K
    </a>
  );
}

export function DonateLink({ className = "" }: { className?: string }) {
  return (
    <a
      href={DONATE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Donate me — ủng hộ qua PayPal"
      title="Donate me — ủng hộ qua PayPal"
      className={`flex items-center justify-center gap-2 rounded-[10px] border border-line bg-white px-4 py-2.5 text-[14px] font-bold text-ink transition hover:border-polred hover:text-polred ${className}`}
    >
      <Heart size={16} className="shrink-0 text-polred" /> Donate me
    </a>
  );
}
