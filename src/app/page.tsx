"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Volume2, Check, X } from "lucide-react";
import Landing from "@/components/Landing";
import Dashboard from "@/components/Dashboard";
import LessonView from "@/components/LessonView";
import Pronunciation from "@/components/Pronunciation";
import { Sidebar, MobileTopBar, MobileBottomNav, type Section } from "@/components/Sidebar";
import { BrandMark } from "@/components/BrandMark";
import { LESSONS, TOTAL_WORDS, PATH, pathEntryId, checkpointById } from "@/lib/data";
import { speak } from "@/lib/speech";
import CheckpointView from "@/components/CheckpointView";
import { AuthorIconLink, DonateLink } from "@/components/HeaderLinks";
import {
  emptyProgress,
  loadProgress,
  saveProgress,
  touchStreak,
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

  const markLearned = useCallback(
    (wordId: string) => {
      update((p) => {
        if (p.learned[wordId]) return p;
        return touchStreak({ ...p, xp: p.xp + 2, learned: { ...p.learned, [wordId]: true } });
      });
    },
    [update],
  );

  // Quy tắc XP như artifact: qua lần đầu +50; qua lại mà điểm cao hơn lần
  // trước +10; mỗi câu đúng +10. Áp dụng chung cho bài học và bài tổng kết.
  const quizDone = useCallback(
    (itemId: number | string, scorePct: number, correct: number) => {
      update((p) => {
        const passed = scorePct >= 60;
        const prevPassed = p.completed.includes(itemId);
        const prevBest = p.bestScore[itemId] ?? 0;
        const improved = passed && prevPassed && scorePct > prevBest;
        const xpGain =
          correct * 10 + (passed && !prevPassed ? 50 : improved ? 10 : 0);
        const next: Progress = touchStreak({
          ...p,
          xp: p.xp + xpGain,
          quizzesTaken: p.quizzesTaken + 1,
          bestScore: { ...p.bestScore, [itemId]: Math.max(prevBest, scorePct) },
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

  // --- Ôn thẻ toàn bộ (review) ---
  const reviewQueue = useMemo(
    () =>
      LESSONS.flatMap((l) => l.words).filter((w) => !progress.learned[w.id]),
    [progress.learned],
  );
  const [reviewIdx, setReviewIdx] = useState(0);
  const [reviewFlipped, setReviewFlipped] = useState(false);
  const reviewWord = reviewQueue[Math.min(reviewIdx, Math.max(reviewQueue.length - 1, 0))];

  function reviewAnswer(known: boolean) {
    if (!reviewWord) return;
    if (known) markLearned(reviewWord.id);
    setReviewFlipped(false);
    setReviewIdx((v) => Math.min(v + 1, reviewQueue.length));
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      {view === "landing" ? (
        <div className="mx-auto max-w-app px-4 pb-16 sm:px-6">
          <header className="flex items-center justify-between gap-3 py-5">
            <BrandMark size={46} onHome={goLanding} />
            <div className="flex items-center gap-2">
              <AuthorIconLink />
              <span className="hidden sm:block">
                <DonateLink />
              </span>
              <button
                onClick={goApp}
                className="rounded-[10px] border-2 border-forest px-4 py-2.5 text-[14px] font-bold text-forest transition hover:bg-forest hover:text-white"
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
            <BrandMark size={30} onHome={goLanding} />
            <p className="text-[13px] text-charcoal">
              PolskiMon — học tiếng Ba Lan cho người Việt · Lộ trình A0 → A1 · 128 từ
              trong 8 bài · 3 bài tổng kết
            </p>
          </footer>
        </div>
      ) : (
        <>
          <MobileTopBar onHome={goLanding} />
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
          <main className="mx-auto max-w-app px-4 pb-24 pt-6 sm:px-6 md:pb-12 md:pl-[17rem] md:pr-6">
            {section === "dashboard" && !lesson && !checkpoint && (
              <Dashboard
                progress={progress}
                onOpenLesson={openLesson}
                onOpenCheckpoint={openCheckpoint}
                onReview={() => {
                  setSection("review");
                  setReviewIdx(0);
                  setReviewFlipped(false);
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
                  Ôn thẻ · Toàn bộ
                </p>
                <h1 className="mt-2 text-3xl">Ôn từ chưa thuộc</h1>
                <p className="mt-2 text-[15px] text-charcoal">
                  Còn {reviewQueue.length}/{TOTAL_WORDS} từ chưa thuộc. Chỉ 2 lựa chọn:{" "}
                  <strong>Đã thuộc</strong> hoặc <strong>Chưa thuộc</strong>.
                </p>
                {reviewQueue.length === 0 || reviewIdx >= reviewQueue.length ? (
                  <div className="mt-6 rounded-[10px] border border-line bg-white p-8 text-center">
                    <p className="font-polish text-3xl">Bạn thuộc hết rồi!</p>
                    <p className="mt-2 text-charcoal">
                      Tuyệt vời — {TOTAL_WORDS}/{TOTAL_WORDS} từ đã thuộc. Học thêm bài mới hoặc làm lại quiz để
                      giữ chuỗi ngày học nhé.
                    </p>
                    <button
                      onClick={() => setSection("dashboard")}
                      className="mt-4 rounded-[10px] bg-polred px-5 py-3 font-bold text-white"
                    >
                      Về tổng quan
                    </button>
                  </div>
                ) : (
                  reviewWord && (
                    <>
                      <p className="mt-6 text-center font-mono text-[13px] font-bold text-charcoal">
                        Thẻ {Math.min(reviewIdx + 1, reviewQueue.length)}/{reviewQueue.length}
                      </p>
                      <div
                        className="flip-scene mt-3 cursor-pointer"
                        onClick={() => setReviewFlipped((f) => !f)}
                      >
                        <div
                          className={`flip-inner relative h-64 w-full ${reviewFlipped ? "flipped" : ""}`}
                        >
                          <div className="flip-face absolute inset-0 flex flex-col items-center justify-center rounded-[10px] border border-line bg-white p-6 text-center">
                            <p className="font-polish text-4xl">{reviewWord.pl}</p>
                            <p className="mt-3 font-mono text-[13px] text-charcoal">
                              Đọc: {reviewWord.pron}
                            </p>
                            <p className="mt-4 text-[13px] text-charcoal">
                              Bấm vào thẻ để lật xem nghĩa
                            </p>
                          </div>
                          <div className="flip-face flip-back absolute inset-0 flex flex-col items-center justify-center rounded-[10px] bg-forest p-6 text-center text-white">
                            <p className="text-2xl font-bold">{reviewWord.vi}</p>
                            <p className="font-polish mt-2 text-[16px] italic text-butter">
                              {reviewWord.ex}
                            </p>
                            <p className="mt-1 text-[14px] text-white/80">{reviewWord.exVi}</p>
                          </div>
                        </div>
                      </div>
                      <div className="mt-3 flex justify-center">
                        <button
                          onClick={() => speak(reviewWord.pl)}
                          className="flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-[14px] font-bold"
                        >
                          <Volume2 size={15} /> Nghe lại
                        </button>
                      </div>
                      <div className="mt-4 grid grid-cols-2 gap-3">
                        <button
                          onClick={() => reviewAnswer(false)}
                          className="flex items-center justify-center gap-2 rounded-[10px] border-2 border-line bg-white px-4 py-3.5 font-bold transition hover:border-polred hover:text-polred"
                        >
                          <X size={18} /> Chưa thuộc
                        </button>
                        <button
                          onClick={() => reviewAnswer(true)}
                          className="flex items-center justify-center gap-2 rounded-[10px] bg-forest px-4 py-3.5 font-bold text-white transition hover:opacity-90"
                        >
                          <Check size={18} /> Đã thuộc · +2 XP
                        </button>
                      </div>
                    </>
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
