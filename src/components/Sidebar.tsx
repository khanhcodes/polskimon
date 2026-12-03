import {
  BookOpen,
  Layers,
  Volume2,
  Flame,
  Map,
  Heart,
  Star,
} from "lucide-react";
import type { Progress } from "@/lib/progress";
import { levelFor, xpIntoLevel } from "@/lib/progress";
import { BrandMark } from "./BrandMark";
import { TOTAL_WORDS } from "@/lib/data";
import { MadeByKSidebar, DonateLinkSidebar, GroupLinkMobile } from "./HeaderLinks";

// Sidebar khớp artifact: w-60 (240px), hiện từ breakpoint lg.
// Nav 4 tab: Tổng quan / Lộ trình học / Ôn thẻ / Phát âm.
// Made by K + Donate me ở CUỐI sidebar (trên footer Cấp/XP).
// Footer chỉ có Cấp/XP + chuỗi ngày — không có "x/128 từ đã thuộc".
// Không có danh sách lộ trình trong sidebar (đã bỏ — bản cũ hiện ổ khóa
// cả với bài đã mở).

export type Section = "dashboard" | "path" | "pronunciation" | "review";

const NAV_ITEMS: { id: Section; label: string; icon: React.ReactNode }[] = [
  { id: "dashboard", label: "Tổng quan", icon: <BookOpen size={18} /> },
  { id: "path", label: "Lộ trình học", icon: <Map size={18} /> },
  { id: "review", label: "Ôn thẻ", icon: <Layers size={18} /> },
  { id: "pronunciation", label: "Phát âm", icon: <Volume2 size={18} /> },
];

export function Sidebar({
  section,
  onSection,
  onHome,
  progress,
}: {
  section: Section;
  onSection: (s: Section) => void;
  onHome: () => void;
  progress: Progress;
}) {
  const level = levelFor(progress.xp);
  const dueCount = TOTAL_WORDS - Object.keys(progress.learned).length;
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col border-r border-line bg-card lg:flex">
      <div className="px-5 pb-2 pt-6">
        <BrandMark size={42} wordmarkSize={23} onHome={onHome} />
        <p className="mt-2 text-[12px] font-medium text-charcoal">
          Học tiếng Ba Lan · A0 → A1
        </p>
      </div>
      <nav className="flex-1 space-y-1 px-3 pt-4" aria-label="Điều hướng chính">
        {NAV_ITEMS.map((it) => (
          <button
            key={it.id}
            onClick={() => onSection(it.id)}
            className={`flex w-full items-center gap-3 rounded-[10px] px-3 py-2.5 text-sm font-medium transition-colors ${
              section === it.id
                ? "bg-paper text-ink shadow-[inset_3px_0_0_#C8463B]"
                : "text-charcoal hover:bg-paper hover:text-ink"
            }`}
            aria-current={section === it.id ? "page" : undefined}
          >
            <span className={section === it.id ? "text-polred" : ""}>{it.icon}</span>
            {it.label}
            {it.id === "review" && dueCount > 0 && (
              <span className="ml-auto rounded-full bg-butter px-2 py-0.5 font-mono text-[11px] font-bold text-ink">
                {dueCount}
              </span>
            )}
          </button>
        ))}
      </nav>
      <div className="px-3 pb-2">
        <MadeByKSidebar />
        <DonateLinkSidebar />
      </div>
      <div className="border-t border-line p-4">
        <div className="flex items-center justify-between text-[13px]">
          <span className="font-bold">Cấp độ {level}</span>
          <span className="font-mono font-bold text-polred">{progress.xp} XP</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-paper">
          <div
            className="h-full rounded-[10px] bg-polred transition-all duration-300"
            style={{ width: `${xpIntoLevel(progress.xp) / 2}%` }}
          />
        </div>
        <p className="mt-2 flex items-center gap-1 text-[12px] text-charcoal">
          <Flame size={13} className="text-polred" />
          Chuỗi {progress.streak} ngày
        </p>
      </div>
    </aside>
  );
}

export function MobileTopBar({
  onHome,
  progress,
}: {
  onHome: () => void;
  progress: Progress;
}) {
  const level = levelFor(progress.xp);
  return (
    <div className="sticky top-0 z-30 flex items-center justify-between border-b border-line bg-card/95 px-3 py-3 backdrop-blur lg:hidden">
      <BrandMark size={34} wordmarkSize={20} onHome={onHome} />
      <div className="flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold">
        <a
          href="https://khanhcodes.github.io/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Made by K — trang portfolio của Kaitlyn Nguyen"
          className="inline-flex items-center rounded-[10px] p-1 text-charcoal transition hover:text-polred"
        >
          Made by K
        </a>
        <a
          href="https://www.paypal.com/donate/?business=kaitngkhanh@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Donate me — ủng hộ qua PayPal"
          className="inline-flex items-center rounded-[10px] p-1 text-polred transition hover:text-[#b03d32] max-[399px]:hidden"
        >
          <Heart size={16} aria-hidden="true" />
        </a>
        <GroupLinkMobile />
        <span className="flex items-center gap-1 text-[13px] font-bold">
          <Star size={14} className="text-polred" />
          {progress.xp} XP
        </span>
        <span className="flex items-center gap-1 text-[13px] font-bold max-[399px]:hidden">
          <Flame size={14} className="text-polred" />
          {progress.streak}
        </span>
      </div>
    </div>
  );
}

export function MobileBottomNav({
  section,
  onSection,
  onHome,
}: {
  section: Section;
  onSection: (s: Section) => void;
  onHome: () => void;
}) {
  const items: { id: Section | "home"; label: string; icon: React.ReactNode }[] = [
    { id: "dashboard", label: "Tổng quan", icon: <BookOpen size={18} /> },
    { id: "path", label: "Lộ trình học", icon: <Map size={18} /> },
    { id: "review", label: "Ôn thẻ", icon: <Layers size={18} /> },
    { id: "pronunciation", label: "Phát âm", icon: <Volume2 size={18} /> },
  ];
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-30 flex items-stretch justify-around border-t border-line bg-card px-2 py-2 lg:hidden"
      aria-label="Điều hướng di động"
    >
      {items.map((it) => {
        const active = it.id === section;
        return (
          <button
            key={it.id}
            onClick={() => (it.id === "home" ? onHome() : onSection(it.id))}
            className={`flex flex-1 flex-col items-center gap-0.5 rounded-[10px] py-1 text-[11px] font-medium ${
              active ? "text-polred" : "text-charcoal"
            }`}
          >
            {it.icon}
            {it.label}
          </button>
        );
      })}
    </nav>
  );
}
