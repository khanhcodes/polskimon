import { Star } from "lucide-react";
import { LESSONS, PATH, pathEntryId, checkpointById } from "@/lib/data";
import type { Progress } from "@/lib/progress";

// Danh sách lộ trình kiểu artifact: list chia dòng, ô số vuông 44px nền
// forest (bài tổng kết: sao trên nền accent, hàng nền accent-soft),
// tiêu đề + badge level, dòng phụ "titlePl · N từ mới" /
// "Podsumowanie N · 10 bài tập sau Bài N", dòng trạng thái
// ("Đã qua — điểm cao nhất x/10", "Đã mở khoá — bắt đầu học / tiếp tục học /
// vào làm bài tổng kết", "Hoàn thành Bài N / bài tổng kết trước để mở khoá").
// KHÔNG icon khóa, KHÔNG trạng thái "Đã qua" dạng chip.

/** Điểm cao nhất dạng "x/10" — bestCorrect mới, fallback từ bestScore (%). */
function bestOutOf10(p: Progress, id: number | string): number {
  const c = p.bestCorrect?.[id];
  if (c !== undefined) return c;
  return Math.round(((p.bestScore[id] ?? 0) * 10) / 100);
}

export function PathList({
  progress,
  onOpenLesson,
  onOpenCheckpoint,
}: {
  progress: Progress;
  onOpenLesson: (id: number) => void;
  onOpenCheckpoint: (id: string) => void;
}) {
  const unlocked = new Set<number | string>();
  PATH.forEach((entry, i) => {
    if (i === 0 || progress.completed.includes(pathEntryId(PATH[i - 1]))) {
      unlocked.add(pathEntryId(entry));
    }
  });

  return (
    <div className="divide-y divide-line border-y border-line">
      {PATH.map((entry, i) => {
        const id = pathEntryId(entry);
        const done = progress.completed.includes(id);
        const open = unlocked.has(id);
        const isLesson = entry.kind === "lesson";
        const lesson = isLesson
          ? LESSONS.find((l) => l.id === entry.id)
          : undefined;
        const checkpoint = !isLesson ? checkpointById(entry.id) : undefined;
        const prev = i > 0 ? PATH[i - 1] : undefined;
        const status = done
          ? `Đã qua — điểm cao nhất ${bestOutOf10(progress, id)}/10`
          : open
            ? isLesson
              ? progress.bestScore[id] === undefined
                ? "Đã mở khoá — bắt đầu học"
                : "Đã mở khoá — tiếp tục học"
              : "Đã mở khoá — vào làm bài tổng kết"
            : prev?.kind === "lesson"
              ? `Hoàn thành Bài ${prev.id} để mở khoá`
              : "Hoàn thành bài tổng kết trước để mở khoá";
        const title = isLesson
          ? `Bài ${lesson!.id} · ${lesson!.title}`
          : checkpoint!.title;
        return (
          <button
            key={String(id)}
            onClick={() => {
              if (!open) return;
              if (isLesson) onOpenLesson(entry.id);
              else onOpenCheckpoint(entry.id);
            }}
            disabled={!open}
            className={`flex w-full items-center gap-4 py-4 text-left transition enabled:hover:opacity-80 disabled:opacity-60 ${
              !isLesson ? "bg-[var(--accent-soft)] px-3 -mx-3" : ""
            }`}
          >
            <span
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] font-mono text-[16px] font-bold text-white ${
                isLesson ? "bg-forest" : "bg-polred"
              }`}
            >
              {isLesson ? lesson!.id : <Star size={18} />}
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex flex-wrap items-center gap-2">
                <span className="text-[16px] font-bold">{title}</span>
                <span className="rounded-full border border-line px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-charcoal">
                  {isLesson ? lesson?.level : "Tổng kết"}
                </span>
              </span>
              <span className="font-polish block truncate text-[14px] italic text-charcoal">
                {isLesson
                  ? `${lesson!.subtitlePl} · ${lesson!.words.length} từ mới`
                  : `${checkpoint!.titlePl} · 10 bài tập sau Bài ${checkpoint!.afterLesson}`}
              </span>
              <span className="block text-[13px] text-charcoal">{status}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
