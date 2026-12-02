import { useMemo, useState } from "react";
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
import LessonVisual from "./LessonVisual";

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

function buildQuiz(lesson: Lesson): QuizQ[] {
  const words = lesson.words;
  const pickDistractors = (correct: string, pool: string[]) =>
    shuffle(pool.filter((x) => x !== correct)).slice(0, 3);
  const qs: QuizQ[] = [];
  shuffle(words)
    .slice(0, 4)
    .forEach((w) => {
      const opts = shuffle([w.vi, ...pickDistractors(w.vi, words.map((x) => x.vi))]);
      qs.push({ kind: "pl-vi", prompt: `“${w.pl}” nghĩa là gì?`, options: opts, answer: opts.indexOf(w.vi) });
    });
  shuffle(words)
    .slice(0, 3)
    .forEach((w) => {
      const opts = shuffle([w.pl, ...pickDistractors(w.pl, words.map((x) => x.pl))]);
      qs.push({ kind: "vi-pl", prompt: `“${w.vi}” nói bằng tiếng Ba Lan là gì?`, options: opts, answer: opts.indexOf(w.pl) });
    });
  shuffle(words)
    .slice(0, 3)
    .forEach((w) => {
      const opts = shuffle([w.vi, ...pickDistractors(w.vi, words.map((x) => x.vi))]);
      qs.push({ kind: "listen", prompt: "Nghe và chọn nghĩa đúng:", promptPl: w.pl, options: opts, answer: opts.indexOf(w.vi) });
    });
  return shuffle(qs);
}

export default function LessonView({
  lesson,
  progress,
  onBack,
  onMarkLearned,
  onQuizDone,
}: {
  lesson: Lesson;
  progress: Progress;
  onBack: () => void;
  onMarkLearned: (wordId: string) => void;
  onQuizDone: (lessonId: number, scorePct: number, correct: number) => void;
}) {
  const [mode, setMode] = useState<Mode>("vocab");
  const [flashIdx, setFlashIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [flashDone, setFlashDone] = useState(false);

  const [quiz, setQuiz] = useState<QuizQ[] | null>(null);
  const [qi, setQi] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const queue = useMemo(
    () => lesson.words.filter((w) => !progress.learned[w.id]),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [lesson.id, progress.learned],
  );
  const flashQueue = queue.length > 0 ? queue : lesson.words;
  const current = flashQueue[Math.min(flashIdx, flashQueue.length - 1)];
  const learnedInLesson = lesson.words.filter((w) => progress.learned[w.id]).length;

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
    setFlipped(false);
    if (flashIdx + 1 >= flashQueue.length) setFlashDone(true);
    else setFlashIdx((v) => v + 1);
  }

  const tabs: { id: Mode; label: string; icon: React.ReactNode }[] = [
    { id: "vocab", label: "Từ vựng", icon: <BookOpen size={16} /> },
    { id: "flash", label: "Ôn thẻ", icon: <Layers size={16} /> },
    { id: "quiz", label: "Kiểm tra", icon: <GraduationCap size={16} /> },
  ];

  return (
    <div className="fade-up">
      <button
        onClick={onBack}
        className="mb-4 flex items-center gap-1 text-[14px] font-bold text-charcoal hover:text-ink"
      >
        <ArrowLeft size={16} /> Quay lại tổng quan
      </button>
      <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-polred">
        {lesson.level} · Bài {lesson.id}
      </p>
      <h1 className="mt-2 text-3xl sm:text-4xl">{lesson.title}</h1>
      <p className="font-polish mt-1 text-xl italic text-polred">{lesson.subtitlePl}</p>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-charcoal">
        {lesson.description}
      </p>
      <div className="mt-3 flex flex-wrap gap-2 font-mono text-[12px] font-bold">
        <span className="rounded-full bg-butter px-3 py-1">{lesson.words.length} từ mới</span>
        <span className="rounded-full bg-white px-3 py-1 ring-1 ring-line">
          Đã thuộc {learnedInLesson}/{lesson.words.length}
        </span>
        {progress.bestScore[lesson.id] !== undefined && (
          <span className="rounded-full bg-white px-3 py-1 ring-1 ring-line">
            Điểm cao nhất {progress.bestScore[lesson.id]}%
          </span>
        )}
      </div>

      <div className="mt-6 flex gap-2 border-b border-line">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => {
              setMode(t.id);
              if (t.id === "flash") {
                setFlashIdx(0);
                setFlipped(false);
                setFlashDone(false);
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
              <div className="rounded-[10px] border border-line bg-white p-6">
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
                  className="rounded-[10px] border border-line bg-white px-5 py-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-polish text-[22px] leading-snug">{w.pl}</p>
                      <p className="mt-0.5 text-[15px] font-bold">{w.vi}</p>
                      <p className="mt-0.5 font-mono text-[13px] text-charcoal">
                        Đọc: {w.pron}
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
                        <span className="flex items-center gap-1 rounded-full bg-[#EAF0E8] px-2.5 py-1 text-[12px] font-bold text-forest">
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
                </article>
              );
            })}
          </div>
          <aside className="space-y-4">
            <div className="rounded-[10px] border border-line bg-white p-5">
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
            <div className="rounded-[10px] border border-line bg-white p-5">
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
            <button
              onClick={() => {
                setFlashIdx(0);
                setFlipped(false);
                setFlashDone(false);
                setMode("flash");
              }}
              className="w-full rounded-[10px] bg-ink px-4 py-3 font-bold text-white"
            >
              Ôn thẻ ngay
            </button>
            <button
              onClick={startQuiz}
              className="w-full rounded-[10px] bg-polred px-4 py-3 font-bold text-white"
            >
              Làm kiểm tra (10 câu)
            </button>
          </aside>
        </div>
      )}

      {/* ÔN THẺ — CHỈ 2 LỰA CHỌN */}
      {mode === "flash" && (
        <div className="mt-6 mx-auto max-w-xl">
          {flashDone ? (
            <div className="rounded-[10px] border border-line bg-white p-8 text-center">
              <p className="font-polish text-3xl">Hết thẻ rồi!</p>
              <p className="mt-2 text-charcoal">
                Bạn đã ôn hết {flashQueue.length} thẻ bài này. Từ chưa thuộc sẽ quay lại
                sau 10 phút — cứ ôn đều là nhớ.
              </p>
              <div className="mt-4 flex justify-center gap-2">
                <button
                  onClick={() => {
                    setFlashIdx(0);
                    setFlashDone(false);
                  }}
                  className="flex items-center gap-1 rounded-[10px] border border-line px-4 py-2.5 font-bold"
                >
                  <RotateCcw size={15} /> Ôn lại
                </button>
                <button
                  onClick={startQuiz}
                  className="rounded-[10px] bg-polred px-4 py-2.5 font-bold text-white"
                >
                  Làm kiểm tra
                </button>
              </div>
            </div>
          ) : (
            current && (
              <>
                <p className="text-center font-mono text-[13px] font-bold text-charcoal">
                  Thẻ {Math.min(flashIdx + 1, flashQueue.length)}/{flashQueue.length} · Chưa
                  thuộc sẽ quay lại sau 10 phút
                </p>
                <div
                  className="flip-scene mt-3 cursor-pointer"
                  onClick={() => setFlipped((f) => !f)}
                >
                  <div className={`flip-inner relative h-64 w-full ${flipped ? "flipped" : ""}`}>
                    <div className="flip-face absolute inset-0 flex flex-col items-center justify-center rounded-[10px] border border-line bg-white p-6 text-center">
                      <p className="font-polish text-4xl">{current.pl}</p>
                      <p className="mt-3 font-mono text-[13px] text-charcoal">
                        Đọc: {current.pron}
                      </p>
                      <p className="mt-4 text-[13px] text-charcoal">
                        Bấm vào thẻ để lật xem nghĩa
                      </p>
                    </div>
                    <div className="flip-face flip-back absolute inset-0 flex flex-col items-center justify-center rounded-[10px] bg-forest p-6 text-center text-white">
                      <p className="text-2xl font-bold">{current.vi}</p>
                      <p className="font-polish mt-2 text-[16px] italic text-butter">
                        {current.ex}
                      </p>
                      <p className="mt-1 text-[14px] text-white/80">{current.exVi}</p>
                    </div>
                  </div>
                </div>
                <div className="mt-3 flex justify-center">
                  <button
                    onClick={() => speak(current.pl)}
                    className="flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-[14px] font-bold"
                  >
                    <Volume2 size={15} /> Nghe lại
                  </button>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <button
                    onClick={() => flashAnswer(false)}
                    className="flex items-center justify-center gap-2 rounded-[10px] border-2 border-line bg-white px-4 py-3.5 font-bold transition hover:border-polred hover:text-polred"
                  >
                    <X size={18} /> Chưa thuộc
                  </button>
                  <button
                    onClick={() => flashAnswer(true)}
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

      {/* KIỂM TRA */}
      {mode === "quiz" && (
        <div className="mt-6 mx-auto max-w-2xl">
          {!quiz ? (
            <div className="rounded-[10px] border border-line bg-white p-8 text-center">
              <p className="font-polish text-3xl">Kiểm tra Bài {lesson.id}</p>
              <p className="mx-auto mt-2 max-w-md text-charcoal">
                10 câu: Ba Lan → Việt, Việt → Ba Lan và nghe chọn nghĩa. Đạt{" "}
                <strong>60%</strong> là qua bài (+50 XP) và mở khóa bài tiếp theo.
              </p>
              <button
                onClick={startQuiz}
                className="mt-5 rounded-[10px] bg-polred px-6 py-3 font-bold text-white"
              >
                Bắt đầu làm bài
              </button>
            </div>
          ) : quizFinished ? (
            <div className="rounded-[10px] border border-line bg-white p-8 text-center">
              <p className="font-polish text-4xl">
                {Math.round((correctCount / quiz.length) * 100)}%
              </p>
              <p className="mt-2 text-[16px]">
                Bạn đúng {correctCount}/{quiz.length} câu.{" "}
                {correctCount / quiz.length >= 0.6
                  ? "Đã qua bài! +50 XP — bài tiếp theo đã mở khóa."
                  : "Chưa đạt 60% — ôn lại từ vựng rồi làm lại nhé, không sao cả."}
              </p>
              <div className="mt-5 flex justify-center gap-2">
                <button
                  onClick={onBack}
                  className="rounded-[10px] border border-line px-4 py-2.5 font-bold"
                >
                  Về tổng quan
                </button>
                <button
                  onClick={startQuiz}
                  className="flex items-center gap-1 rounded-[10px] bg-ink px-4 py-2.5 font-bold text-white"
                >
                  <RotateCcw size={15} /> Làm lại
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-[10px] border border-line bg-white p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[13px] font-bold text-charcoal">
                  Câu {qi + 1}/10 · Đúng {correctCount}
                </p>
                <span className="rounded-full bg-butter px-2.5 py-1 font-mono text-[11px] font-bold">
                  {quiz[qi].kind === "pl-vi"
                    ? "Ba Lan → Việt"
                    : quiz[qi].kind === "vi-pl"
                      ? "Việt → Ba Lan"
                      : "Nghe → chọn nghĩa"}
                </span>
              </div>
              {quiz[qi].kind === "listen" && quiz[qi].promptPl ? (
                <div className="mt-4 flex items-center gap-3">
                  <button
                    onClick={() => speak(quiz[qi].promptPl!)}
                    className="flex items-center gap-2 rounded-[10px] bg-forest px-4 py-3 font-bold text-white"
                  >
                    <Volume2 size={18} /> Nghe từ này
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
                            ? "border-forest bg-[#EAF0E8] font-bold text-forest"
                            : isPicked
                              ? "border-polred bg-[#FBEBE8] text-polred"
                              : "border-line opacity-60"
                      }`}
                    >
                      <span className={quiz[qi].kind === "vi-pl" ? "font-polish" : ""}>
                        {opt}
                      </span>
                      {picked !== null && isAnswer && (
                        <span className="float-right">✓ Đúng</span>
                      )}
                      {picked !== null && isPicked && !isAnswer && (
                        <span className="float-right">✗ Chưa đúng</span>
                      )}
                    </button>
                  );
                })}
              </div>
              {picked !== null && (
                <button
                  onClick={nextQuiz}
                  className="mt-5 w-full rounded-[10px] bg-ink px-4 py-3 font-bold text-white"
                >
                  {qi + 1 >= quiz.length ? "Xem kết quả" : "Câu tiếp theo"}
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
