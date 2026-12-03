"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Landing from "@/components/Landing";
import Dashboard from "@/components/Dashboard";
import LessonView from "@/components/LessonView";
import Pronunciation from "@/components/Pronunciation";
import { Sidebar, MobileTopBar, MobileBottomNav, type Section } from "@/components/Sidebar";
import { BrandMark } from "@/components/BrandMark";
import { PathList } from "@/components/PathList";
import { LESSONS, TOTAL_WORDS, CHECKPOINTS, PATH, pathEntryId, checkpointById } from "@/lib/data";
import CheckpointView from "@/components/CheckpointView";
import { Flashcard } from "@/components/Flashcard";
import { MadeByKLanding, DonateLinkLanding, GroupLinkLanding } from "@/components/HeaderLinks";
import {
  emptyProgress,
  loadProgress,
  saveProgress,
  touchStreak,
  reviewCard,
  isCardDue,
  type Progress,
} from "@/lib/progress";

type View = "landing" | "app";

export default function Home() {
  const [view, setView] = useState<View>("landing");
  const [section, setSection] = useState<Section>("dashboard");
  const [activeLesson, setActiveLesson] = useState<number | null>(null);
  const [activeCheckpoint, setActiveCheckpoint] = useState<string | null>(null);
  const [progress, setProgress] = useState<Progress>(emptyProgress);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setProgress(loadProgress());
    setLoaded(true);
  }, []);

  const update = useCallback((fn: (p: Progress) => Progress) => {
    setProgress((prev) => {
      const next = fn(prev);
      saveProgress(next);
      return next;
    });
  }, []);

  // Mở khóa theo PATH (bài học + bài tổng kết xen kẽ): mục đầu mở sẵn, mục sau
  // chỉ mở khi mục trước đó đã qua (đạt ≥60%).
  const unlocked = useMemo(() => {
    const set = new Set<number | string>();
    PATH.forEach((entry, i) => {
      if (i === 0 || progress.completed.includes(pathEntryId(PATH[i - 1]))) {
        set.add(pathEntryId(entry));
      }
    });
    return set;
  }, [progress.completed]);

  const openLesson = useCallback(
    (id: number) => {
      if (!unlocked.has(id)) return;
      setActiveLesson(id);
      setActiveCheckpoint(null);
      setSection("dashboard");
      setView("app");
      window.scrollTo({ top: 0 });
    },
    [unlocked],
  );

  const openCheckpoint = useCallback(
    (id: string) => {
      if (!unlocked.has(id)) return;
      setActiveCheckpoint(id);
      setActiveLesson(null);
      setSection("dashboard");
      setView("app");
      window.scrollTo({ top: 0 });
    },
    [unlocked],
  );

  const goApp = useCallback(() => {
    setView("app");
    setSection("dashboard");
    setActiveLesson(null);
    setActiveCheckpoint(null);
    window.scrollTo({ top: 0 });
  }, []);

  const goLanding = useCallback(() => {
    setView("landing");
    window.scrollTo({ top: 0 });
  }, []);

  // Đánh giá thẻ Leitner: "Đã thuộc" +2 XP chỉ khi thẻ đến hạn,
  // "Chưa thuộc" về box 0, ôn lại sau 10 phút.
  const markLearned = useCallback(
    (wordId: string) => {
      update((p) => reviewCard(p, wordId, true).progress);
    },
    [update],
  );

  const markUnknown = useCallback(
    (wordId: string) => {
      update((p) => reviewCard(p, wordId, false).progress);
    },
    [update],
  );

  // Quy tắc XP quiz như artifact: qua lần đầu +50; qua lại mà điểm cao hơn
  // lần trước +10; KHÔNG cộng theo câu đúng. Áp dụng chung cho bài học
  // và bài tổng kết.
  const quizDone = useCallback(
    (itemId: number | string, scorePct: number, correct: number) => {
      update((p) => {
        const passed = scorePct >= 60;
        const prevPassed = p.completed.includes(itemId);
        const prevBest = p.bestScore[itemId] ?? 0;
        const improved = passed && prevPassed && scorePct > prevBest;
        const xpGain = passed && !prevPassed ? 50 : improved ? 10 : 0;
        const next: Progress = touchStreak({
          ...p,
          xp: p.xp + xpGain,
          quizzesTaken: p.quizzesTaken + 1,
          bestScore: { ...p.bestScore, [itemId]: Math.max(prevBest, scorePct) },
          bestCorrect: {
            ...p.bestCorrect,
            [itemId]: Math.max(p.bestCorrect?.[itemId] ?? 0, correct),
          },
          completed:
            passed && !prevPassed ? [...p.completed, itemId] : p.completed,
        });
        return next;
      });
    },
    [update],
  );

  const lesson = activeLesson ? LESSONS.find((l) => l.id === activeLesson) : undefined;
  const checkpoint = activeCheckpoint
    ? checkpointById(activeCheckpoint)
    : undefined;

  // --- Ôn thẻ toàn bộ (review) — CHỈ thẻ đến hạn theo Leitner ---
  const reviewQueue = useMemo(
    () =>
      LESSONS.flatMap((l) => l.words).filter((w) => isCardDue(progress, w.id)),
    [progress],
  );
  const [reviewIdx, setReviewIdx] = useState(0);
  const reviewWord = reviewQueue[Math.min(reviewIdx, Math.max(reviewQueue.length - 1, 0))];

  function reviewAnswer(known: boolean) {
    if (!reviewWord) return;
    if (known) markLearned(reviewWord.id);
    else markUnknown(reviewWord.id);
    setReviewIdx((v) => Math.min(v + 1, reviewQueue.length));
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      {view === "landing" ? (
        <div className="mx-auto max-w-app px-4 pb-16 sm:px-6">
          <header className="flex flex-wrap items-center justify-between gap-x-3 gap-y-3 py-5">
            <BrandMark size={46} wordmarkSize={28} onHome={goLanding} />
            <div className="flex shrink-0 items-center gap-1">
              <MadeByKLanding />
              <DonateLinkLanding />
              <GroupLinkLanding />
              <button
                onClick={goApp}
                className="shrink-0 whitespace-nowrap rounded-[10px] border border-forest px-4 py-2.5 text-sm font-semibold text-forest transition hover:bg-[#eef2ec]"
              >
                Vào học
              </button>
            </div>
          </header>
          <Landing
            onStart={goApp}
            onOpenLesson={openLesson}
            onOpenCheckpoint={openCheckpoint}
            progress={progress}
          />
          <footer className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
            <BrandMark size={30} withText={false} onHome={goLanding} />
            <p className="text-[13px] text-charcoal">
              PolskiMon — học tiếng Ba Lan cho người Việt · Lộ trình A0 → A1 ·{" "}
              {TOTAL_WORDS} từ trong {LESSONS.length} bài và {CHECKPOINTS.length} bài
              tổng kết
            </p>
          </footer>
        </div>
      ) : (
        <>
          <MobileTopBar onHome={goLanding} progress={progress} />
          <Sidebar
            section={section}
            onSection={(s) => {
              setSection(s);
              setActiveLesson(null);
              setActiveCheckpoint(null);
            }}
            onHome={goLanding}
            progress={progress}
          />
          <main className="mx-auto max-w-app px-4 pb-24 pt-6 sm:px-6 lg:pb-12 lg:pl-60 lg:pr-6">
            {section === "path" && !lesson && !checkpoint && (
              <div className="fade-up">
                <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-polred">
                  Lộ trình A0 → A1
                </p>
                <h1 className="mt-2 text-3xl sm:text-4xl">
                  Học tiếng Ba Lan, bắt đầu từ con số 0.
                </h1>
                <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-charcoal">
                  Mỗi bài có từ vựng kèm cách đọc, audio phát âm, thẻ ghi nhớ ôn ngắt
                  quãng và bài kiểm tra đạt 60% để mở mục tiếp theo. Sau mỗi 3 bài là
                  một bài tổng kết đặt câu &amp; thử thách khó hơn.
                </p>
                <div className="mt-6">
                  <PathList
                    progress={progress}
                    onOpenLesson={openLesson}
                    onOpenCheckpoint={openCheckpoint}
                  />
                </div>
                <p className="mt-6 text-[14px] leading-relaxed text-charcoal">
                  Lộ trình hiện có 8 bài học và 3 bài tổng kết — các bài sau sẽ nối
                  tiếp vào cùng lộ trình này.
                </p>
              </div>
            )}
            {section === "dashboard" && !lesson && !checkpoint && (
              <Dashboard
                progress={progress}
                onOpenLesson={openLesson}
                onOpenCheckpoint={openCheckpoint}
                onReview={() => {
                  setSection("review");
                  setReviewIdx(0);
                }}
                onPronunciation={() => setSection("pronunciation")}
              />
            )}
            {section === "dashboard" && lesson && (
              <LessonView
                lesson={lesson}
                progress={progress}
                onBack={() => setActiveLesson(null)}
                onMarkLearned={markLearned}
                onMarkUnknown={markUnknown}
                onQuizDone={quizDone}
              />
            )}
            {section === "dashboard" && checkpoint && (
              <CheckpointView
                checkpoint={checkpoint}
                progress={progress}
                onBack={() => setActiveCheckpoint(null)}
                onDone={quizDone}
              />
            )}
            {section === "pronunciation" && <Pronunciation />}
            {section === "review" && (
              <div className="fade-up mx-auto max-w-xl">
                <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-polred">
                  Ôn lặp lại ngắt quãng
                </p>
                <h1 className="mt-2 text-3xl">Ôn thẻ hôm nay</h1>
                <p className="mt-2 text-[15px] leading-relaxed text-charcoal">
                  Bấm “Chưa thuộc” thì thẻ quay lại sau 10 phút. Bấm “Đã thuộc” thì
                  thẻ được lùi lịch xa dần tới 15 ngày và bạn được +2 XP. Tổng số lượt
                  ôn đã lưu: {progress.reviews ?? 0}.
                </p>
                {reviewQueue.length === 0 || reviewIdx >= reviewQueue.length ? (
                  <div className="mt-6 rounded-[10px] border border-line bg-card p-8 text-center">
                    <p className="font-polish text-3xl">Bạn đã ôn hết rồi. Làm tốt lắm.</p>
                    <p className="mt-2 text-charcoal">
                      Chưa có thẻ nào đến hạn ôn. Học từ mới trong các bài học, thẻ sẽ
                      tự vào lịch ôn lặp lại ngắt quãng.
                    </p>
                  </div>
                ) : (
                  reviewWord && (
                    <div className="mt-6">
                      <Flashcard
                        key={`${reviewWord.id}-${reviewIdx}`}
                        word={reviewWord}
                        index={reviewIdx}
                        total={reviewQueue.length}
                        onAnswer={reviewAnswer}
                      />
                    </div>
                  )
                )}
              </div>
            )}
          </main>
          <MobileBottomNav
            section={section}
            onSection={(s) => {
              setSection(s);
              setActiveLesson(null);
              setActiveCheckpoint(null);
            }}
            onHome={goLanding}
          />
          {!loaded && <p className="sr-only">Đang tải tiến độ học của bạn…</p>}
        </>
      )}
    </div>
  );
}
