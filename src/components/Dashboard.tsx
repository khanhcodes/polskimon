import { useMemo } from "react";
import { ArrowRight, Flame, Target, Lightbulb, Clock } from "lucide-react";
import WarsawHero from "./WarsawHero";
import { PathList } from "./PathList";
import {
  LESSONS,
  TOTAL_WORDS,
  PATH,
  pathEntryId,
  checkpointById,
} from "@/lib/data";
import type { Progress } from "@/lib/progress";
import { levelFor, xpIntoLevel, isCardDue } from "@/lib/progress";

// Dashboard (tab Tổng quan) kiểu artifact:
// - Banner ảnh + dòng ngày hôm nay (vi-VN đầy đủ), "Hôm nay học tiếp nhé",
//   intro theo cấp / số bài đã qua / thẻ đến hạn.
// - "Tiếp tục học" KHÔNG phải card: tiêu đề lớn, nút "Bắt đầu bài học" /
//   "Học tiếp bài này" (bài tổng kết: "Bắt đầu bài tổng kết" / "Làm tiếp bài
//   tổng kết"), dòng mono "N từ mới · A0" / "10 bài tập · đặt câu & thử thách".
// - Lộ trình là list chia dòng (PathList) + ghi chú cuối.
// - Cột phải: Mục tiêu cấp độ, Ôn từ vựng, Gợi ý (viền trái butter),
//   Hoạt động gần đây (list bài đã qua + điểm cao nhất x/10).

/** Điểm cao nhất dạng "x/10" — bestCorrect mới, fallback từ bestScore (%). */
function bestOutOf10(p: Progress, id: number | string): number {
  const c = p.bestCorrect?.[id];
  if (c !== undefined) return c;
  return Math.round(((p.bestScore[id] ?? 0) * 10) / 100);
}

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
  const xpLeft = 200 - xpIntoLevel(progress.xp);

  const allWords = useMemo(() => LESSONS.flatMap((l) => l.words), []);
  const dueCount = useMemo(
    () => allWords.filter((w) => isCardDue(progress, w.id)).length,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [progress.cards, allWords],
  );
  const passedLessons = LESSONS.filter((l) =>
    progress.completed.includes(l.id),
  ).length;
  const allDone = progress.completed.length >= PATH.length;

  const nextEntry = useMemo(() => {
    const done = new Set(progress.completed);
    return PATH.find((e) => !done.has(pathEntryId(e)));
  }, [progress.completed]);
  const nextLesson =
    nextEntry?.kind === "lesson"
      ? LESSONS.find((l) => l.id === nextEntry.id)
      : undefined;
  const nextCheckpoint =
    nextEntry?.kind === "checkpoint" ? checkpointById(nextEntry.id) : undefined;

  // Gợi ý — 5 biến thể nguyên văn artifact, đúng thứ tự ưu tiên của artifact:
  // (a) ≥10 thẻ đến hạn, (b) chưa qua bài nào, (c) mục tiếp theo là bài học,
  // (d) mục tiếp theo là bài tổng kết, (e) đã hoàn thành toàn bộ lộ trình.
  const insight = useMemo(() => {
    if (dueCount >= 10)
      return `Bạn có ${dueCount} thẻ đang chờ ôn. Ôn 10 phút bây giờ sẽ giúp nhớ lâu hơn nhiều so với học từ mới.`;
    if (progress.completed.length === 0)
      return "Bài đầu tiên đang chờ bạn: chào hỏi và giới thiệu bản thân bằng tiếng Ba Lan chỉ trong vài phút.";
    if (nextLesson)
      return `Bạn đã qua ${passedLessons}/8 bài. Bài tiếp theo — “${nextLesson.title}” — nối tiếp đúng những gì bạn vừa học.`;
    if (nextCheckpoint)
      return `Đã đến ${nextCheckpoint.title.toLowerCase()} — phần đặt câu và thử thách khó hơn một chút, để chốt lại chặng vừa học.`;
    if (allDone)
      return "Bạn đã hoàn thành toàn bộ lộ trình hiện có. Ôn thẻ mỗi ngày để giữ vốn từ thật bền.";
    return "";
  }, [progress.completed.length, allDone, dueCount, nextCheckpoint, nextLesson, passedLessons]);

  const today = new Date().toLocaleDateString("vi-VN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const totalReviews = progress.reviews ?? 0;

  return (
    <div className="fade-up">
      <div className="overflow-hidden rounded-[10px] border border-line bg-card">
        <WarsawHero className="h-36 w-full object-cover sm:h-44" />
        <div className="px-6 py-6 sm:px-8">
          <p className="text-[13px] font-medium capitalize text-charcoal">{today}</p>
          <h1 className="mt-2 text-3xl sm:text-4xl">Hôm nay học tiếp nhé</h1>
          <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-charcoal">
            Bạn đang ở cấp {level} trên lộ trình A0 → A1 dành cho người Việt —{" "}
            {passedLessons > 0 ? `đã hoàn thành ${passedLessons}/8 bài, ` : ""}
            {dueCount > 0
              ? `có ${dueCount} thẻ đang chờ ôn.`
              : "hôm nay không có thẻ nào đến hạn ôn."}
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_300px]">
        <div className="min-w-0">
          {/* Tiếp tục học — không card */}
          <section>
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-polred">
              Tiếp tục học
            </p>
            {allDone ? (
              <>
                <h2 className="mt-2 text-3xl sm:text-4xl">
                  Bạn đã hoàn thành cả 8 bài và 3 bài tổng kết!
                </h2>
                <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-charcoal">
                  Giữ nhịp bằng cách ôn thẻ mỗi ngày — vốn từ sẽ bền hơn nhiều so với
                  học dồn.
                </p>
                <div className="mt-5">
                  <button
                    onClick={onReview}
                    className="flex items-center gap-2 rounded-[10px] bg-polred px-5 py-3 font-bold text-white transition hover:bg-[#b03d32]"
                  >
                    Ôn thẻ ngay <ArrowRight size={17} />
                  </button>
                </div>
              </>
            ) : (
              <>
                <h2 className="mt-2 text-3xl sm:text-4xl">
                  {nextLesson ? `Bài ${nextLesson.id}: ${nextLesson.title}` : nextCheckpoint!.title}
                </h2>
                <p className="font-polish mt-1 text-[16px] italic text-charcoal">
                  {nextLesson ? nextLesson.subtitlePl : nextCheckpoint!.titlePl}
                </p>
                <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-charcoal">
                  {nextLesson ? nextLesson.description : nextCheckpoint!.intro}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <button
                    onClick={() =>
                      nextLesson
                        ? onOpenLesson(nextLesson.id)
                        : onOpenCheckpoint(nextCheckpoint!.id)
                    }
                    className="flex items-center gap-2 rounded-[10px] bg-polred px-5 py-3 font-bold text-white transition hover:bg-[#b03d32]"
                  >
                    {nextLesson
                      ? progress.completed.length === 0
                        ? "Bắt đầu bài học"
                        : "Học tiếp bài này"
                      : progress.bestScore[nextCheckpoint!.id] === undefined
                        ? "Bắt đầu bài tổng kết"
                        : "Làm tiếp bài tổng kết"}{" "}
                    <ArrowRight size={17} />
                  </button>
                  <span className="font-mono text-[13px] text-charcoal">
                    {nextLesson
                      ? `${nextLesson.words.length} từ mới · ${nextLesson.level}`
                      : "10 bài tập · đặt câu & thử thách"}
                  </span>
                </div>
              </>
            )}
          </section>

          <section className="mt-10">
            <div className="flex flex-wrap items-baseline gap-3">
              <h2 className="text-xl">Lộ trình của bạn</h2>
              <span className="font-mono text-[13px] font-bold text-charcoal">
                {passedLessons}/8 bài
              </span>
            </div>
            <div className="mt-3">
              <PathList
                progress={progress}
                onOpenLesson={onOpenLesson}
                onOpenCheckpoint={onOpenCheckpoint}
              />
            </div>
            <p className="mt-4 text-[14px] leading-relaxed text-charcoal">
              Lộ trình hiện có 8 bài học và 3 bài tổng kết đặt câu &amp; thử thách —
              đạt 60% ở mỗi mục để mở mục tiếp theo.
            </p>
          </section>
        </div>

        <aside className="min-w-0 space-y-4">
          <div className="rounded-[10px] border border-line bg-card p-5">
            <p className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-wider text-charcoal">
              <Target size={15} className="text-polred" /> Mục tiêu cấp độ
            </p>
            <p className="mt-3 font-mono text-2xl font-bold">
              Cấp {level}
              <span className="text-[15px] text-charcoal"> · {progress.xp} XP</span>
            </p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-paper">
              <div
                className="h-full rounded-full bg-polred transition-all duration-300"
                style={{ width: `${xpIntoLevel(progress.xp) / 2}%` }}
              />
            </div>
            <p className="mt-2 text-[13px] text-charcoal">
              Còn {xpLeft} XP nữa để lên cấp {level + 1}.
            </p>
            <p className="mt-1 flex items-center gap-1 text-[13px] text-charcoal">
              <Flame size={14} className="text-polred" /> Chuỗi học {progress.streak}{" "}
              ngày
              {progress.longestStreak > progress.streak &&
                ` · dài nhất ${progress.longestStreak} ngày`}
            </p>
          </div>

          <div className="rounded-[10px] border border-line bg-card p-5">
            <p className="text-[13px] font-bold uppercase tracking-wider text-charcoal">
              Ôn từ vựng
            </p>
            {dueCount > 0 ? (
              <>
                <p className="mt-2 text-[15px]">
                  <span className="font-mono font-bold text-polred">{dueCount}</span> /{" "}
                  {TOTAL_WORDS} thẻ đang đến hạn ôn hôm nay.
                </p>
                <button
                  onClick={onReview}
                  className="mt-3 w-full rounded-[10px] bg-ink px-4 py-2.5 font-bold text-white"
                >
                  Bắt đầu ôn thẻ
                </button>
              </>
            ) : (
              <p className="mt-2 text-[15px]">
                Bạn đã ôn hết rồi. Làm tốt lắm — quay lại vào ngày mai nhé.
              </p>
            )}
            <p className="mt-3 text-[13px] text-charcoal">
              Tổng số lượt ôn đã lưu: {totalReviews}
            </p>
          </div>

          <div className="border-l-2 border-butter pl-4">
            <p className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-wider text-charcoal">
              <Lightbulb size={15} className="text-polred" /> Gợi ý cho bạn
            </p>
            <p className="mt-2 text-[14px] leading-relaxed text-charcoal">{insight}</p>
          </div>

          <div className="rounded-[10px] border border-line bg-card p-5">
            <p className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-wider text-charcoal">
              <Clock size={15} className="text-polred" /> Hoạt động gần đây
            </p>
            {progress.completed.length === 0 ? (
              <p className="mt-2 text-[14px] text-charcoal">
                Bài học đầu tiên của bạn đang chờ. Hoàn thành một bài kiểm tra, hoạt
                động sẽ hiện ở đây.
              </p>
            ) : (
              <ul className="mt-2 space-y-2">
                {[...progress.completed].reverse().map((id) => {
                  const entry = PATH.find((e) => pathEntryId(e) === id);
                  const label =
                    entry?.kind === "lesson"
                      ? `Bài ${entry.id}: ${LESSONS.find((l) => l.id === entry.id)?.title ?? ""}`
                      : (checkpointById(String(id))?.title ?? String(id));
                  return (
                    <li key={String(id)} className="text-[14px] leading-snug">
                      <span>{label}</span>{" "}
                      <span className="whitespace-nowrap font-mono text-[12px] font-bold text-charcoal">
                        — điểm cao nhất {bestOutOf10(progress, id)}/10 · đã qua
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
