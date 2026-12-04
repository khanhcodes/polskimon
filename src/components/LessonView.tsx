import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  Volume2,
  Check,
  X,
  BookOpen,
  Layers,
  GraduationCap,
  RotateCcw,
} from "lucide-react";
import type { Lesson, Word } from "@/lib/data";
import { speak } from "@/lib/speech";
import type { Progress } from "@/lib/progress";
import { isCardDue } from "@/lib/progress";
import LessonVisual from "./LessonVisual";
import { Flashcard } from "./Flashcard";

type Mode = "vocab" | "flash" | "quiz";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

interface QuizQ {
  kind: "pl-vi" | "vi-pl" | "listen";
  prompt: string;
  promptPl?: string;
  options: string[];
  answer: number;
}

// Quiz kiểu artifact: chọn 10 từ xáo trộn, loại câu luân phiên
// pl-vi → vi-pl → listen theo thứ tự; câu nghe tự phát sau 350ms.
function buildQuiz(lesson: Lesson): QuizQ[] {
  const words = lesson.words;
  const pickDistractors = (correct: string, pool: string[]) =>
    shuffle(pool.filter((x) => x !== correct)).slice(0, 3);
  const kinds: QuizQ["kind"][] = ["pl-vi", "vi-pl", "listen"];
  return shuffle(words).slice(0, 10).map((w, i) => {
    const kind = kinds[i % 3];
    if (kind === "pl-vi") {
      const opts = shuffle([w.vi, ...pickDistractors(w.vi, words.map((x) => x.vi))]);
      return { kind, prompt: `“${w.pl}” nghĩa là gì?`, options: opts, answer: opts.indexOf(w.vi) };
    }
    if (kind === "vi-pl") {
      const opts = shuffle([w.pl, ...pickDistractors(w.pl, words.map((x) => x.pl))]);
      return { kind, prompt: `“${w.vi}” nói bằng tiếng Ba Lan là gì?`, options: opts, answer: opts.indexOf(w.pl) };
    }
    const opts = shuffle([w.vi, ...pickDistractors(w.vi, words.map((x) => x.vi))]);
    return { kind, prompt: "Nghe và chọn nghĩa đúng:", promptPl: w.pl, options: opts, answer: opts.indexOf(w.vi) };
  });
}

export default function LessonView({
  lesson,
  progress,
  onBack,
  onMarkLearned,
  onMarkUnknown,
  onQuizDone,
}: {
  lesson: Lesson;
  progress: Progress;
  onBack: () => void;
  onMarkLearned: (wordId: string) => void;
  onMarkUnknown: (wordId: string) => void;
  onQuizDone: (lessonId: number, scorePct: number, correct: number) => void;
}) {
  const [mode, setMode] = useState<Mode>("vocab");
  const [flashIdx, setFlashIdx] = useState(0);
  const [flashDone, setFlashDone] = useState(false);

  const [quiz, setQuiz] = useState<QuizQ[] | null>(null);
  const [qi, setQi] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [lastXpGain, setLastXpGain] = useState(0);

  // Câu nghe tự phát sau 350ms khi hiện câu hỏi (như artifact).
  useEffect(() => {
    if (mode !== "quiz" || !quiz || quizFinished) return;
    const q = quiz[qi];
    if (q.kind === "listen" && q.promptPl) {
      const t = window.setTimeout(() => speak(q.promptPl!), 350);
      return () => window.clearTimeout(t);
    }
  }, [mode, quiz, qi, quizFinished]);

  // Hàng đợi flashcard: chỉ thẻ đến hạn theo Leitner (thẻ mới chưa ôn thì
  // coi như đến hạn). Hết thẻ đến hạn thì hiện trạng thái trống kiểu artifact.
  const dueQueue = useMemo(
    () => lesson.words.filter((w) => isCardDue(progress, w.id)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [lesson.id, progress.cards],
  );
  const flashQueue = dueQueue;
  const current = flashQueue[Math.min(flashIdx, flashQueue.length - 1)];

  function startQuiz() {
    setQuiz(buildQuiz(lesson));
    setQi(0);
    setPicked(null);
    setCorrectCount(0);
    setQuizFinished(false);
    setMode("quiz");
  }

  function answerQuiz(i: number) {
    if (picked !== null || !quiz) return;
    setPicked(i);
    if (i === quiz[qi].answer) setCorrectCount((c) => c + 1);
  }

  function nextQuiz() {
    if (!quiz) return;
    if (qi + 1 >= quiz.length) {
      const pct = Math.round((correctCount / quiz.length) * 100);
      // XP như artifact: qua lần đầu +50, qua lại mà điểm cao hơn +10.
      const wasPassed = progress.completed.includes(lesson.id);
      const prevBest = progress.bestScore[lesson.id] ?? 0;
      const xpGain =
        pct >= 60 && !wasPassed ? 50 : pct >= 60 && pct > prevBest ? 10 : 0;
      setLastXpGain(xpGain);
      setQuizFinished(true);
      onQuizDone(lesson.id, pct, correctCount);
    } else {
      setQi((v) => v + 1);
      setPicked(null);
    }
  }

  function flashAnswer(known: boolean) {
    if (!current) return;
    if (known) onMarkLearned(current.id);
    else onMarkUnknown(current.id);
    if (flashIdx + 1 >= flashQueue.length) setFlashDone(true);
    else setFlashIdx((v) => v + 1);
  }

  const tabs: { id: Mode; label: string; icon: React.ReactNode }[] = [
    { id: "vocab", label: "Từ vựng", icon: <BookOpen size={16} /> },
    { id: "flash", label: "Thẻ ghi nhớ", icon: <Layers size={16} /> },
    { id: "quiz", label: "Kiểm tra", icon: <GraduationCap size={16} /> },
  ];

  return (
    <div className="fade-up">
      <button
        onClick={onBack}
        className="mb-4 flex items-center gap-1 text-[14px] font-bold text-charcoal hover:text-ink"
      >
        <ArrowLeft size={16} /> Lộ trình
      </button>
      <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-polred">
        Bài {lesson.id} · Cấp độ {lesson.level}
      </p>
      <h1 className="mt-2 text-3xl sm:text-4xl">{lesson.title}</h1>
      <p className="font-polish mt-1 text-xl italic text-polred">{lesson.subtitlePl}</p>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-charcoal">
        {lesson.description}
      </p>

      <div className="mt-6 flex gap-2 border-b border-line" role="tablist" aria-label="Chế độ học">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => {
              setMode(t.id);
              if (t.id === "flash") {
                setFlashIdx(0);
                setFlashDone(false);
              }
              if (t.id === "quiz") {
                setQuiz(buildQuiz(lesson));
                setQi(0);
                setPicked(null);
                setCorrectCount(0);
                setQuizFinished(false);
              }
            }}
            className={`flex items-center gap-2 px-4 py-2.5 text-[15px] font-bold transition ${
              mode === t.id
                ? "border-b-2 border-polred text-ink"
                : "text-charcoal hover:text-ink"
            }`}
          >
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {/* TỪ VỰNG */}
      {mode === "vocab" && (
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_300px]">
          <div className="space-y-3">
            {lesson.visual && <LessonVisual kind={lesson.visual} />}
            {lesson.dialogue && (
              <div className="rounded-[10px] border border-line bg-card p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-[16px]">Hội thoại mẫu</h3>
                  <button
                    onClick={() => {
                      lesson.dialogue!.forEach((line, i) => {
                        window.setTimeout(() => speak(line.pl), i * 1600);
                      });
                    }}
                    className="flex items-center gap-2 rounded-[10px] bg-forest px-3 py-2 text-[13px] font-bold text-white transition hover:opacity-90"
                  >
                    <Volume2 size={15} /> Nghe cả đoạn
                  </button>
                </div>
                <div className="mt-4 space-y-4">
                  {lesson.dialogue.map((line, i) => (
                    <div key={i} className="flex gap-3">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-butter font-mono text-[12px] font-bold">
                        {line.speaker.slice(0, 1)}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[13px] font-bold text-charcoal">
                          {line.speaker}
                        </p>
                        <p className="font-polish text-[16px] leading-snug">{line.pl}</p>
                        <p className="text-[14px] text-charcoal">{line.vi}</p>
                      </div>
                      <button
                        onClick={() => speak(line.pl)}
                        className="h-9 w-9 shrink-0 rounded-full border border-line p-2 transition hover:border-polred hover:text-polred"
                        aria-label={`Nghe: ${line.pl}`}
                      >
                        <Volume2 size={15} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {lesson.words.map((w) => {
              const known = !!progress.learned[w.id];
              return (
                <article
                  key={w.id}
                  className="rounded-[10px] border border-line bg-card px-5 py-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-polish text-[22px] leading-snug">{w.pl}</p>
                      <p className="mt-0.5 text-[15px] font-bold">{w.vi}</p>
                      <p className="mt-0.5 font-mono text-[13px] text-charcoal">
                        IPA: {w.pron}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      {w.gender && (
                        <span className="rounded-full bg-butter px-2.5 py-1 text-[12px] font-bold">
                          {w.gender === "m"
                            ? "giống đực"
                            : w.gender === "f"
                              ? "giống cái"
                              : "giống trung"}
                        </span>
                      )}
                      {known && (
                        <span className="flex items-center gap-1 rounded-full bg-[var(--soft-green)] px-2.5 py-1 text-[12px] font-bold text-forest">
                          <Check size={13} /> Đã thuộc
                        </span>
                      )}
                      <button
                        onClick={() => speak(w.pl)}
                        className="rounded-full border border-line p-2.5 transition hover:border-polred hover:text-polred"
                        aria-label={`Nghe phát âm ${w.pl}`}
                      >
                        <Volume2 size={17} />
                      </button>
                    </div>
                  </div>
                  <p className="mt-3 border-t border-line pt-3 text-[14px] leading-relaxed text-charcoal">
                    <span className="font-polish text-ink">{w.ex}</span>
                    <br />
                    {w.exVi}
                  </p>
                  <button
                    onClick={() => speak(w.ex)}
                    className="mt-2 flex items-center gap-1.5 text-[13px] font-bold text-polred hover:underline"
                    aria-label={`Nghe câu ví dụ ${w.ex}`}
                  >
                    <Volume2 size={14} /> Nghe câu ví dụ
                  </button>
                </article>
              );
            })}
          </div>
          <aside className="space-y-4">
            <div className="rounded-[10px] border border-line bg-card p-5">
              <h3 className="text-[16px]">Mục tiêu bài học</h3>
              {lesson.objectives ? (
                <ul className="mt-2 list-disc space-y-1 pl-5 text-[14px] leading-relaxed text-charcoal">
                  {lesson.objectives.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-[14px] leading-relaxed text-charcoal">
                  {lesson.objective}
                </p>
              )}
            </div>
            <div className="rounded-[10px] border border-line bg-card p-5">
              <h3 className="text-[16px]">
                {lesson.grammarPoints
                  ? `Ngữ pháp: ${lesson.grammarTitle ?? lesson.grammar}`
                  : "Ghi chú ngữ pháp"}
              </h3>
              {lesson.grammarPoints ? (
                <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-charcoal">
                  {lesson.grammarPoints.map((g) => (
                    <li key={g}>{g}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-[14px] leading-relaxed text-charcoal">
                  {lesson.grammar}
                </p>
              )}
            </div>
            <p className="mt-4 border-t border-line pt-3 text-[13px] text-charcoal">
              {lesson.words.length} từ mới · Kiểm tra đạt 60% để qua bài và mở bài
              tiếp theo.
            </p>
          </aside>
        </div>
      )}

      {/* ÔN THẺ — CHỈ 2 LỰA CHỌN */}
      {mode === "flash" && (
        <div className="mt-6 mx-auto max-w-xl">
          {flashQueue.length === 0 ? (
            <div className="rounded-[10px] border border-line bg-card p-8 text-center">
              <p className="font-polish text-3xl">Bạn đã ôn hết rồi. Làm tốt lắm.</p>
              <p className="mt-2 text-charcoal">
                Chưa có thẻ nào đến hạn ôn. Học từ mới trong các bài học, thẻ sẽ tự
                vào lịch ôn lặp lại ngắt quãng.
              </p>
            </div>
          ) : flashDone ? (
            <div className="rounded-[10px] border border-line bg-card p-8 text-center">
              <p className="font-polish text-3xl">Đã ôn xong {flashQueue.length} thẻ!</p>
              <p className="mt-2 text-charcoal">
                Các thẻ đã được xếp lịch ôn tiếp theo theo mức độ thuộc của bạn.
              </p>
              <div className="mt-4 flex justify-center gap-2">
                <button
                  onClick={() => {
                    setFlashIdx(0);
                    setFlashDone(false);
                  }}
                  className="flex items-center gap-1 rounded-[10px] border border-line px-4 py-2.5 font-bold"
                >
                  <RotateCcw size={15} /> Ôn lại từ đầu
                </button>
              </div>
            </div>
          ) : (
            current && (
              <Flashcard
                key={`${current.id}-${flashIdx}`}
                word={current}
                index={flashIdx}
                total={flashQueue.length}
                onAnswer={flashAnswer}
              />
            )
          )}
        </div>
      )}

      {/* KIỂM TRA */}
      {mode === "quiz" && (
        <div className="mt-6 mx-auto max-w-2xl">
          {quizFinished && quiz ? (
            <div className="rounded-[10px] border border-line bg-card p-8 text-center">
              <p className="font-polish text-4xl">
                {Math.round((correctCount / quiz.length) * 100)}%
              </p>
              <p className="mt-2 text-[16px]">
                Đúng {correctCount}/{quiz.length} câu — cần đạt ít nhất 60% để qua bài.
              </p>
              <p className="mt-1 text-[16px] font-bold">
                {correctCount / quiz.length >= 0.6 ? (
                  <span className="text-forest">
                    {lastXpGain > 0 ? `Đã qua bài! +${lastXpGain} XP` : "Đã qua bài!"}
                  </span>
                ) : (
                  <span className="text-polred">
                    Chưa qua — ôn lại từ vựng rồi thử lại nhé.
                  </span>
                )}
              </p>
              <div className="mt-5 flex justify-center gap-2">
                <button
                  onClick={startQuiz}
                  className="flex items-center gap-1 rounded-[10px] bg-ink px-4 py-2.5 font-bold text-white"
                >
                  <RotateCcw size={15} /> Làm lại bài kiểm tra
                </button>
              </div>
            </div>
          ) : quiz ? (
            <div className="rounded-[10px] border border-line bg-card p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[13px] font-bold text-charcoal">
                  Câu {qi + 1}/{quiz.length} · Đúng {correctCount}
                </p>
                <span className="rounded-full bg-butter px-2.5 py-1 font-mono text-[11px] font-bold">
                  {quiz[qi].kind === "pl-vi"
                    ? "Từ này nghĩa là gì?"
                    : quiz[qi].kind === "vi-pl"
                      ? "Chọn từ tiếng Ba Lan đúng"
                      : "Nghe và chọn nghĩa đúng"}
                </span>
              </div>
              {quiz[qi].kind === "listen" && quiz[qi].promptPl ? (
                <div className="mt-4 flex items-center gap-3">
                  <button
                    onClick={() => speak(quiz[qi].promptPl!)}
                    className="flex items-center gap-2 rounded-[10px] bg-forest px-4 py-3 font-bold text-white"
                  >
                    <Volume2 size={18} /> Nghe câu hỏi
                  </button>
                  <p className="text-[15px]">{quiz[qi].prompt}</p>
                </div>
              ) : (
                <p className="font-polish mt-4 text-2xl">{quiz[qi].prompt}</p>
              )}
              <div className="mt-5 grid gap-2">
                {quiz[qi].options.map((opt, i) => {
                  const isAnswer = i === quiz[qi].answer;
                  const isPicked = i === picked;
                  return (
                    <button
                      key={opt}
                      onClick={() => answerQuiz(i)}
                      disabled={picked !== null}
                      className={`rounded-[10px] border px-4 py-3 text-left text-[15px] transition ${
                        picked === null
                          ? "border-line hover:border-polred"
                          : isAnswer
                            ? "border-forest bg-[var(--soft-green)] font-bold text-forest"
                            : isPicked
                              ? "border-polred bg-[var(--soft-red)] text-polred"
                              : "border-line opacity-60"
                      }`}
                    >
                      <span className={quiz[qi].kind === "vi-pl" ? "font-polish" : ""}>
                        {opt}
                      </span>
                      {picked !== null && isAnswer && (
                        <span className="float-right">
                          <Check size={16} />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
              {picked !== null && (
                <>
                  <p className="mt-3 text-[15px] font-bold">
                    {picked === quiz[qi].answer ? (
                      <span className="text-forest">Chính xác!</span>
                    ) : (
                      <span className="text-polred">
                        Chưa đúng — đáp án: {quiz[qi].options[quiz[qi].answer]}
                      </span>
                    )}
                  </p>
                  <button
                    onClick={nextQuiz}
                    className="mt-5 w-full rounded-[10px] bg-ink px-4 py-3 font-bold text-white"
                  >
                    {qi + 1 >= quiz.length ? "Xem kết quả" : "Câu tiếp theo"}
                  </button>
                </>
              )}
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
