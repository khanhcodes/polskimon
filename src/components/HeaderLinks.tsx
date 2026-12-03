// PolskiMon — link tác giả "Made by K" + Donate me + Group Facebook, khớp artifact 1-1.
// Artifact: "Made by K" (M hoa, K hoa) là link text trơn — KHÔNG border,
// KHÔNG background, KHÔNG icon; font Be Vietnam Pro 14px, màu dim #525650,
// hover đỏ accent #c8463b.
// - Landing header: text-sm font-medium, px-2 py-2 (sm:px-3).
// - Sidebar: hàng full-width ở CUỐI sidebar, px-3 py-2.5, hover nền paper.
// - Mobile top bar: text-sm font-semibold (kế thừa), p-1.
// Donate: https://www.paypal.com/donate/?business=kaitngkhanh@gmail.com
// (không dùng cgi-bin/webscr). Landing: tim + chữ accent, ẩn chữ dưới sm.
// Sidebar: hàng full-width. Mobile: chỉ icon tim.
// Group Facebook: https://www.facebook.com/groups/4532967066966690
// (nhóm cộng đồng học tiếng Ba Lan). Landing header: nút chữ "Group Facebook"
// + icon Users. Mobile top bar: chỉ icon Users. Sidebar: KHÔNG có link group
// (theo yêu cầu của Khanh — bỏ khỏi thanh bar dọc lúc học).

import { Heart, Users } from "lucide-react";

export const AUTHOR_URL = "https://khanhcodes.github.io/";
export const DONATE_URL =
  "https://www.paypal.com/donate/?business=kaitngkhanh@gmail.com";
export const GROUP_URL = "https://www.facebook.com/groups/4532967066966690";

const GROUP_ARIA = "Group Facebook — cộng đồng học tiếng Ba Lan";

const MADE_BY_K = "Made by K";
const MADE_BY_K_ARIA = "Made by K — trang portfolio của Kaitlyn Nguyen";

export function MadeByKLanding() {
  return (
    <a
      href={AUTHOR_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={MADE_BY_K_ARIA}
      className="inline-flex shrink-0 items-center whitespace-nowrap rounded-[10px] px-2 py-2 text-sm font-medium text-charcoal transition hover:text-polred sm:px-3"
    >
      {MADE_BY_K}
    </a>
  );
}

export function MadeByKSidebar() {
  return (
    <a
      href={AUTHOR_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={MADE_BY_K_ARIA}
      className="mb-1 flex w-full items-center gap-3 rounded-[10px] px-3 py-2.5 text-sm font-medium text-charcoal transition hover:bg-paper hover:text-ink"
    >
      {MADE_BY_K}
    </a>
  );
}

export function MadeByKMobile() {
  return (
    <a
      href={AUTHOR_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={MADE_BY_K_ARIA}
      className="inline-flex items-center rounded-[10px] p-1 text-charcoal transition hover:text-polred"
    >
      {MADE_BY_K}
    </a>
  );
}

export function DonateLinkLanding() {
  return (
    <a
      href={DONATE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Donate me — ủng hộ qua PayPal"
      className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[10px] px-2 py-2 text-sm font-medium text-polred transition hover:text-[#b03d32] sm:px-3"
    >
      <Heart size={16} aria-hidden="true" />
      <span className="hidden sm:inline">Donate me</span>
    </a>
  );
}

export function DonateLinkSidebar() {
  return (
    <a
      href={DONATE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Donate me — ủng hộ qua PayPal"
      className="mb-1 flex w-full items-center gap-3 rounded-[10px] px-3 py-2.5 text-sm font-medium text-polred transition hover:bg-paper"
    >
      <Heart size={16} aria-hidden="true" />
      Donate me
    </a>
  );
}

export function DonateLinkMobile() {
  return (
    <a
      href={DONATE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Donate me — ủng hộ qua PayPal"
      className="inline-flex items-center rounded-[10px] p-1 text-polred transition hover:text-[#b03d32]"
    >
      <Heart size={16} aria-hidden="true" />
    </a>
  );
}

export function GroupLinkLanding() {
  return (
    <a
      href={GROUP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={GROUP_ARIA}
      className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[10px] px-2 py-2 text-sm font-medium text-charcoal transition hover:text-polred sm:px-3"
    >
      <Users size={16} aria-hidden="true" />
      Group Facebook
    </a>
  );
}

export function GroupLinkMobile() {
  return (
    <a
      href={GROUP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={GROUP_ARIA}
      className="inline-flex items-center rounded-[10px] p-1 text-charcoal transition hover:text-polred"
    >
      <Users size={16} aria-hidden="true" />
    </a>
  );
}

// Tên cũ giữ lại để không vỡ import — trỏ về bản landing.
export const AuthorIconLink = MadeByKLanding;
export const DonateLink = DonateLinkLanding;
