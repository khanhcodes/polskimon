import {
  BookOpen,
  Layers,
  Volume2,
  Flame,
  Star,
  ChevronRight,
  Lock,
} from "lucide-react";
import type { Progress } from "@/lib/progress";
import { levelFor, xpIntoLevel } from "@/lib/progress";
import { BrandMark } from "./BrandMark";
import { TOTAL_WORDS, PATH, pathEntryId, pathTitle } from "@/lib/data";
import { AuthorIconLink, DonateLink } from "./HeaderLinks";

export type Section = "dashboard" | "pronunciation" | "review";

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
  const items: { id: Section; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: "dashboard", label: "Tổng quan", icon: <BookOpen size={18} /> },
    {
      id: "review",
      label: "Ôn thẻ",
      icon: <Layers size={18} />,
      badge: String(TOTAL_WORDS - Object.keys(progress.learned).length),
    },
    { id: "pronunciation", label: "Phát âm", icon: <Volume2 size={18} /> },
  ];
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-line bg-white md:flex">
      <div className="px-5 pb-4 pt-6">
        <BrandMark size={42} onHome={onHome} />
        <div className="mt-4 flex items-center gap-2">
          <AuthorIconLink />
          <DonateLink className="flex-1" />
        </div>
      </div>
      <nav className="flex-1 space-y-1 px-3" aria-label="Điều hướng chính">
        {items.map((it) => (
          <button
            key={it.id}
            onClick={() => onSection(it.id)}
            className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] font-medium transition-colors ${
              section === it.id
                ? "bg-paper text-ink shadow-[inset_3px_0_0_#C8463B]"
                : "text-charcoal hover:bg-paper hover:text-ink"
            }`}
            aria-current={section === it.id ? "page" : undefined}
          >
            <span className={section === it.id ? "text-polred" : ""}>{it.icon}</span>
            {it.label}
            {it.badge && (
              <span className="ml-auto rounded-full bg-butter px-2 py-0.5 font-mono text-[11px] font-bold text-ink">
                {it.badge}
              </span>
            )}
          </button>
        ))}
        <div className="px-3 pt-6">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-charcoal">
            Lộ trình · 8 bài + 3 tổng kết
          </p>
          {PATH.map((entry) => {
            const id = pathEntryId(entry);
            const done = progress.completed.includes(id);
            return (
              <div key={String(id)} className="flex items-center gap-2 py-1.5 text-[14px]">
                {done ? (
                  <Star size={15} className="shrink-0 text-polred" />
                ) : (
                  <Lock size={14} className="shrink-0 text-charcoal/60" />
                )}
                <span className={`truncate ${done ? "text-ink" : "text-charcoal"}`}>
                  {pathTitle(entry)}
                </span>
              </div>
            );
          })}
        </div>
      </nav>
      <div className="border-t border-line p-4">
        <div className="flex items-center justify-between text-[13px]">
          <span className="font-bold">Cấp độ {level}</span>
          <span className="font-mono font-bold text-polred">{progress.xp} XP</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-paper">
          <div
            className="h-full rounded-[10px] bg-polred transition-all duration-300"
            style={{ width: `${xpIntoLevel(progress.xp)}%` }}
          />
        </div>
        <p className="mt-2 flex items-center gap-1 text-[12px] text-charcoal">
          <Flame size={13} className="text-polred" />
          Chuỗi {progress.streak} ngày · {Object.keys(progress.learned).length}/
          {TOTAL_WORDS} từ đã thuộc
        </p>
      </div>
    </aside>
  );
}

export function MobileTopBar({ onHome }: { onHome: () => void }) {
  return (
    <div className="sticky top-0 z-30 flex items-center justify-between border-b border-line bg-white/95 px-4 py-3 backdrop-blur md:hidden">
      <BrandMark size={34} onHome={onHome} />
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
    { id: "home", label: "Trang chủ", icon: <ChevronRight size={18} /> },
    { id: "dashboard", label: "Học", icon: <BookOpen size={18} /> },
    { id: "review", label: "Ôn thẻ", icon: <Layers size={18} /> },
    { id: "pronunciation", label: "Phát âm", icon: <Volume2 size={18} /> },
  ];
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-30 flex items-stretch justify-around border-t border-line bg-white px-2 py-2 md:hidden"
      aria-label="Điều hướng di động"
    >
      {items.map((it) => {
        const active = it.id === section;
        return (
          <button
            key={it.id}
            onClick={() => (it.id === "home" ? onHome() : onSection(it.id))}
            className={`flex flex-1 flex-col items-center gap-0.5 rounded-lg py-1 text-[11px] font-medium ${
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
