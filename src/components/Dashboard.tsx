import { useMemo } from "react";
import { ArrowRight, Flame, Star, Target, Lightbulb, Clock } from "lucide-react";
import WarsawHero from "./WarsawHero";
import { LESSONS, TOTAL_WORDS, PATH, pathEntryId, pathTitle, pathSubtitle, checkpointById } from "@/lib/data";
import type { Progress } from "@/lib/progress";
import { levelFor, xpIntoLevel } from "@/lib/progress";

export default function Dashboard({
  progress,
  onOpenLesson,
  onOpenCheckpoint,
  onReview,
  onPronunciation,
}: {
  progress: Progress;
  onOpenLesson: (id: number) => void;
  onOpenCheckpoint: (id: string) => void;
  onReview: () => void;
  onPronunciation: () => void;
}) {
  const level = levelFor(progress.xp);
  const learnedCount = Object.keys(progress.learned).length;
  const dueCount = TOTAL_WORDS - learnedCount;

  // Mục tiếp theo trong lộ trình (bài học hoặc bài tổng kết chưa qua).
  const nextEntry = useMemo(() => {
    const done = new Set(progress.completed);
    return PATH.find((e) => !done.has(pathEntryId(e))) ?? PATH[PATH.length - 1];
  }, [progress.completed]);
  const nextLesson =
    nextEntry.kind === "lesson"
      ? LESSONS.find((l) => l.id === nextEntry.id)
      : undefined;
  const nextCheckpoint =
    nextEntry.kind === "checkpoint" ? checkpointById(nextEntry.id) : undefined;
  const nextIsLesson = nextEntry.kind === "lesson" && nextLesson !== undefined;

  const unlocked = useMemo(() => {
    const set = new Set<number | string>();
    PATH.forEach((entry, i) => {
      if (i === 0 || progress.completed.includes(pathEntryId(PATH[i - 1]))) {
        set.add(pathEntryId(entry));
      }
    });
    return set;
  }, [progress.completed]);

  const insight = useMemo(() => {
    const weak = LESSONS.find(
      (l) => progress.bestScore[l.id] !== undefined && progress.bestScore[l.id] < 60,
    );
    if (weak)
      return `Bài ${weak.id} (${weak.title}) bạn mới đạt ${progress.bestScore[weak.id]}% — dành 8 phút ôn lại từ vựng bài này hôm nay nhé.`;
    if (progress.completed.length === 0)
      return "Bạn mới bắt đầu — học Bài 1 hôm nay, chỉ cần nhớ 5 từ đầu tiên là đã thắng ngày hôm nay rồi.";
    return `Bạn đã thuộc ${learnedCount}/${TOTAL_WORDS} từ. Tiếp tục ${pathTitle(nextEntry)} để giữ chuỗi ${progress.streak} ngày.`;
  }, [progress, learnedCount, nextEntry]);

  const weekDays = useMemo(() => {
    const out: { label: string; mins: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
        d.getDate(),
      ).padStart(2, "0")}`;
      out.push({
        label: ["CN", "T2", "T3", "T4", "T5", "T6", "T7"][d.getDay()],
        mins: progress.activity[key] ?? 0,
      });
    }
    return out;
  }, [progress.activity]);

  return (
    <div className="fade-up">
      <div className="overflow-hidden rounded-[10px] border border-line bg-white">
        <WarsawHero className="h-36 w-full object-cover sm:h-44" />
        <div className="px-6 py-6 sm:px-8">
          <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-polred">
            Cấp độ {level} · {progress.xp} XP
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl">Hôm nay học tiếp nhé</h1>
          <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-charcoal">
            {insight}
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_300px]">
        {/* Cột chính */}
        <div>
          <section className="rounded-[10px] border border-line bg-forest p-6 text-white sm:p-7">
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-butter">
              {nextIsLesson
                ? `Tiếp tục học · Bài ${nextLesson!.id}`
                : "Tiếp tục học · Bài tổng kết"}
            </p>
            <h2 className="mt-2 text-2xl text-white sm:text-[28px]">
              {nextIsLesson ? nextLesson!.title : nextCheckpoint!.title}
            </h2>
            <p className="font-polish mt-1 text-[16px] italic text-butter">
              {nextIsLesson ? nextLesson!.subtitlePl : nextCheckpoint!.titlePl}
            </p>
            <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-white/85">
              {nextIsLesson ? nextLesson!.objective : nextCheckpoint!.intro}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                onClick={() =>
                  nextIsLesson
                    ? onOpenLesson(nextLesson!.id)
                    : onOpenCheckpoint(nextCheckpoint!.id)
                }
                className="flex items-center gap-2 rounded-[10px] bg-polred px-5 py-3 font-bold text-white transition hover:bg-[#b03d32]"
              >
                {nextIsLesson ? "Học tiếp" : "Làm bài tổng kết"}{" "}
                <ArrowRight size={17} />
              </button>
              <span className="font-mono text-[13px] text-white/80">
                {nextIsLesson
                  ? `${nextLesson!.words.length} từ · Quiz 10 câu · ~15 phút`
                  : "10 bài tập · Đạt 60% để qua · ~15 phút"}
              </span>
            </div>
          </section>

          <section className="mt-6">
            <h2 className="text-xl">Lộ trình của bạn</h2>
            <div className="mt-3 space-y-3">
              {PATH.map((entry, i) => {
                const id = pathEntryId(entry);
                const done = progress.completed.includes(id);
                const open = unlocked.has(id);
                const best = progress.bestScore[id];
                const isLesson = entry.kind === "lesson";
                return (
                  <button
                    key={String(id)}
                    onClick={() => {
                      if (!open) return;
                      if (isLesson) onOpenLesson(entry.id);
                      else onOpenCheckpoint(entry.id);
                    }}
                    disabled={!open}
                    className="flex w-full items-center gap-4 rounded-[10px] border border-line bg-white px-5 py-4 text-left transition enabled:hover:border-polred disabled:opacity-60"
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-mono text-[15px] font-bold ${
                        done ? "bg-forest text-white" : "bg-butter text-ink"
                      }`}
                    >
                      {done ? <Star size={17} /> : i + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[16px] font-bold">
                        {pathTitle(entry)}
                      </span>
                      <span className="font-polish block truncate text-[14px] italic text-charcoal">
                        {pathSubtitle(entry)}
                      </span>
                    </span>
                    <span className="shrink-0 text-right font-mono text-[12px] font-bold text-charcoal">
                      {isLesson
                        ? LESSONS.find((l) => l.id === entry.id)?.level
                        : "Tổng kết"}
                      <br />
                      {best !== undefined
                        ? `cao nhất ${best}%`
                        : isLesson
                          ? `${LESSONS.find((l) => l.id === entry.id)?.words.length ?? 0} từ`
                          : "10 bài tập"}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* Cột phụ */}
        <aside className="space-y-4">
          <div className="rounded-[10px] border border-line bg-white p-5">
            <p className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-wider text-charcoal">
              <Target size={15} className="text-polred" /> Mục tiêu hôm nay
            </p>
            <p className="mt-3 font-mono text-2xl font-bold">
              {learnedCount}
              <span className="text-[15px] text-charcoal">/{TOTAL_WORDS} từ đã thuộc</span>
            </p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-paper">
              <div
                className="h-full rounded-full bg-polred transition-all duration-300"
                style={{ width: `${(learnedCount / TOTAL_WORDS) * 100}%` }}
              />
            </div>
            <p className="mt-2 flex items-center gap-1 text-[13px] text-charcoal">
              <Flame size={14} className="text-polred" /> Chuỗi {progress.streak} ngày ·{" "}
              {progress.xp} XP · Cấp {level} (còn {200 - xpIntoLevel(progress.xp)} XP lên cấp)
            </p>
          </div>

          <div className="rounded-[10px] border border-line bg-white p-5">
            <p className="text-[13px] font-bold uppercase tracking-wider text-charcoal">
              Ôn từ vựng
            </p>
            <p className="mt-2 text-[15px]">
              Còn <span className="font-mono font-bold text-polred">{dueCount} từ</span>{" "}
              chưa thuộc, đến hạn ôn hôm nay.
            </p>
            <button
              onClick={onReview}
              className="mt-3 w-full rounded-[10px] bg-ink px-4 py-2.5 font-bold text-white"
            >
              Ôn ngay
            </button>
            <button
              onClick={onPronunciation}
              className="mt-2 w-full rounded-[10px] border border-line px-4 py-2.5 font-bold"
            >
              Luyện phát âm 16 âm
            </button>
          </div>

          <div className="rounded-[10px] border border-line bg-white p-5">
            <p className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-wider text-charcoal">
              <Lightbulb size={15} className="text-polred" /> Gợi ý cho bạn
            </p>
            <p className="mt-2 text-[14px] leading-relaxed text-charcoal">{insight}</p>
          </div>

          <div className="rounded-[10px] border border-line bg-white p-5">
            <p className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-wider text-charcoal">
              <Clock size={15} className="text-polred" /> Hoạt động 7 ngày qua
            </p>
            <div className="mt-3 flex items-end justify-between gap-1.5">
              {weekDays.map((d, i) => (
                <div key={i} className="flex flex-1 flex-col items-center gap-1">
                  <div
                    className={`w-full rounded-t ${d.mins > 0 ? "bg-sage" : "bg-paper"}`}
                    style={{ height: `${Math.max(d.mins > 0 ? 18 : 6, Math.min(d.mins * 8, 56))}px` }}
                    title={`${d.mins} lượt học`}
                  />
                  <span className="text-[11px] text-charcoal">{d.label}</span>
                </div>
              ))}
            </div>
            <p className="mt-2 text-[13px] text-charcoal">
              Đã làm {progress.quizzesTaken} bài kiểm tra · {progress.completed.length}
              /11 mục đã qua
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
