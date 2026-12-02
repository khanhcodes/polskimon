// PolskiMon — Bài tổng kết (checkpoint): 10 bài tập, 3 dạng khó hơn quiz thường.
// (1) Đặt câu — chạm vào các từ đã xáo trộn để ghép thành câu đúng (ngân hàng từ
//     = đúng các token của đáp án, không có từ gây nhiễu; chấm bằng so khớp chuỗi).
// (2) Điền dạng đúng của từ — gõ đáp án; thiếu dấu Ba Lan vẫn tính đúng nhưng
//     hiện đáp án chuẩn có dấu.
// (3) Thử thách — chọn câu đúng ngữ pháp trong các lựa chọn gần giống nhau,
//     kèm giải thích.
// Đạt 60% để qua bài và mở mục tiếp theo trong lộ trình, như quiz bài học.
"use client";

import { useRef, useState } from "react";
import { ArrowLeft, Check, RotateCcw, Volume2, X } from "lucide-react";
import type { Checkpoint, CheckpointExercise } from "@/lib/data";
import type { Progress } from "@/lib/progress";

function hashSeed(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function seededShuffle<T>(arr: T[], seed: number): T[] {
  const a = [...arr];
  let s = seed;
  const rand = () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Bỏ dấu Ba Lan để chấm bài điền: thiếu dấu vẫn tính đúng. */
export function stripDiacritics(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/ł/g, "l")
    .replace(/Ł/g, "L")
    .toLowerCase()
    .trim();
}

const KIND_LABEL: Record<CheckpointExercise["kind"], string> = {
  build: "Đặt câu — ghép từ thành câu",
  fill: "Điền dạng đúng của từ",
  choice: "Thử thách — chọn câu đúng",
};

function ExerciseCard({
  ex,
  isLast,
  onResult,
  onNext,
}: {
  ex: CheckpointExercise;
  isLast: boolean;
  onResult: (ok: boolean) => void;
  onNext: () => void;
}) {
  const [checked, setChecked] = useState<null | { ok: boolean; flagged?: boolean }>(null);

  // --- Đặt câu ---
  const [bank] = useState<string[]>(
    () => (ex.kind === "build" ? seededShuffle(ex.answer, hashSeed(ex.id)) : []),
  );
  const [picked, setPicked] = useState<string[]>([]);

  // --- Điền từ ---
  const [fillValue, setFillValue] = useState("");

  // --- Chọn câu đúng ---
  const [choicePicked, setChoicePicked] = useState<number | null>(null);

  function checkBuild() {
    if (checked || ex.kind !== "build" || picked.length === 0) return;
    const ok = picked.join(" ") === ex.answer.join(" ");
    setChecked({ ok });
    onResult(ok);
  }

  function checkFill() {
    if (checked || ex.kind !== "fill" || fillValue.trim() === "") return;
    const exact = fillValue.trim() === ex.answer;
    const stripped =
      !exact && stripDiacritics(fillValue) === stripDiacritics(ex.answer);
    const ok = exact || stripped;
    setChecked({ ok, flagged: stripped });
    onResult(ok);
  }

  function pickChoice(i: number) {
    if (checked || ex.kind !== "choice") return;
    setChoicePicked(i);
    const ok = ex.options[i] === ex.answer;
    setChecked({ ok });
    onResult(ok);
  }

  const nextLabel = isLast ? "Xem kết quả" : "Bài tiếp theo";

  return (
    <div className="rounded-[10px] border border-line bg-white p-6 sm:p-8">
      <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-polred">
        {KIND_LABEL[ex.kind]}
      </p>

      {ex.kind === "build" && (
        <>
          <p className="mt-3 text-[15px] text-charcoal">
            Viết lại câu này bằng tiếng Ba Lan — chạm vào các từ theo đúng thứ tự:
          </p>
          <p className="font-polish mt-2 text-2xl">“{ex.vi}”</p>
          <div className="mt-5 min-h-14 rounded-[10px] border-2 border-dashed border-line bg-paper p-3">
            {picked.length === 0 ? (
              <p className="text-[14px] text-charcoal">
                Chạm vào từ bên dưới để ghép câu…
              </p>
            ) : (
              <p className="flex flex-wrap gap-2">
                {picked.map((t, i) => (
                  <button
                    key={`${t}-${i}`}
                    onClick={() => {
                      if (checked) return;
                      setPicked((p) => p.filter((_, j) => j !== i));
                    }}
                    className="rounded-[10px] bg-forest px-3 py-1.5 font-polish text-[15px] font-bold text-white"
                    title="Chạm để bỏ từ này ra"
                  >
                    {t}
                  </button>
                ))}
              </p>
            )}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {bank.map((t, i) => {
              const used = picked.filter((p) => p === t).length;
              const total = bank.filter((b) => b === t).length;
              const disabled = used >= total || checked !== null;
              return (
                <button
                  key={`${t}-${i}`}
                  onClick={() => {
                    if (disabled) return;
                    setPicked((p) => [...p, t]);
                  }}
                  disabled={disabled}
                  className={`rounded-[10px] border px-4 py-2.5 font-polish text-[16px] font-bold transition ${
                    disabled
                      ? "border-line bg-paper opacity-40"
                      : "border-line bg-white hover:border-polred"
                  }`}
                >
                  {t}
                </button>
              );
            })}
          </div>
          {checked === null ? (
            <button
              onClick={checkBuild}
              disabled={picked.length === 0}
              className="mt-5 w-full rounded-[10px] bg-ink px-4 py-3 font-bold text-white transition enabled:hover:opacity-90 disabled:opacity-40"
            >
              Kiểm tra câu này
            </button>
          ) : (
            <Feedback
              ok={checked.ok}
              correctText={`Đáp án: ${ex.answer.join(" ")}`}
              note={ex.note}
              nextLabel={nextLabel}
              onNext={onNext}
            />
          )}
        </>
      )}

      {ex.kind === "fill" && (
        <>
          <p className="mt-3 text-[15px] text-charcoal">{ex.hintVi}</p>
          <p className="mt-4 flex flex-wrap items-center gap-2 text-[18px] leading-relaxed">
            {ex.before && <span>{ex.before}</span>}
            <input
              value={fillValue}
              onChange={(e) => setFillValue(e.target.value)}
              disabled={checked !== null}
              placeholder="…"
              aria-label="Điền từ còn thiếu"
              className="w-36 rounded-[10px] border-2 border-line bg-paper px-3 py-2 text-center font-polish text-[18px] font-bold outline-none focus:border-polred disabled:opacity-70"
            />
            {ex.after && <span>{ex.after}</span>}
          </p>
          <p className="mt-3 text-[13px] text-charcoal">
            Gõ cả dấu Ba Lan nếu nhớ được (ą, ę, ł, ś…) — thiếu dấu vẫn tính đúng
            nhưng Mon sẽ nhắc đáp án chuẩn.
          </p>
          {checked === null ? (
            <button
              onClick={checkFill}
              disabled={fillValue.trim() === ""}
              className="mt-5 w-full rounded-[10px] bg-ink px-4 py-3 font-bold text-white transition enabled:hover:opacity-90 disabled:opacity-40"
            >
              Kiểm tra
            </button>
          ) : (
            <Feedback
              ok={checked.ok}
              correctText={
                checked.flagged
                  ? `Đúng! Đáp án chuẩn có dấu: ${ex.answer}`
                  : `Đáp án: ${ex.answer}`
              }
              note={ex.note}
              nextLabel={nextLabel}
              onNext={onNext}
            />
          )}
        </>
      )}

      {ex.kind === "choice" && (
        <>
          <p className="font-polish mt-3 text-2xl">{ex.question}</p>
          <div className="mt-5 grid gap-2">
            {ex.options.map((opt, i) => {
              const isAnswer = opt === ex.answer;
              const isPicked = i === choicePicked;
              return (
                <button
                  key={opt}
                  onClick={() => pickChoice(i)}
                  disabled={checked !== null}
                  className={`rounded-[10px] border px-4 py-3 text-left text-[15px] transition ${
                    checked === null
                      ? "border-line hover:border-polred"
                      : isAnswer
                        ? "border-forest bg-[#EAF0E8] font-bold text-forest"
                        : isPicked
                          ? "border-polred bg-[#FBEBE8] text-polred"
                          : "border-line opacity-60"
                  }`}
                >
                  <span className="font-polish">{opt}</span>
                  {checked !== null && isAnswer && (
                    <span className="float-right">✓ Đúng</span>
                  )}
                  {checked !== null && isPicked && !isAnswer && (
                    <span className="float-right">✗ Chưa đúng</span>
                  )}
                </button>
              );
            })}
          </div>
          {checked !== null && (
            <Feedback
              ok={checked.ok}
              correctText={`Giải thích: ${ex.explainVi}`}
              note={null}
              nextLabel={nextLabel}
              onNext={onNext}
            />
          )}
        </>
      )}
    </div>
  );
}

function Feedback({
  ok,
  correctText,
  note,
  nextLabel,
  onNext,
}: {
  ok: boolean;
  correctText: string;
  note: string | null;
  nextLabel: string;
  onNext: () => void;
}) {
  return (
    <div className="mt-5">
      <p className="text-[15px] font-bold">
        {ok ? (
          <span className="text-forest">Chính xác!</span>
        ) : (
          <span className="text-polred">Chưa đúng — {correctText}</span>
        )}
      </p>
      {ok && correctText.startsWith("Đáp án:") && (
        <p className="mt-1 text-[14px] text-charcoal">{correctText}</p>
      )}
      {note && <p className="mt-2 text-[14px] leading-relaxed text-charcoal">{note}</p>}
      <button
        onClick={onNext}
        className="mt-4 w-full rounded-[10px] bg-forest px-4 py-3 font-bold text-white transition hover:opacity-90"
      >
        {nextLabel}
      </button>
    </div>
  );
}

export default function CheckpointView({
  checkpoint,
  progress,
  onBack,
  onDone,
}: {
  checkpoint: Checkpoint;
  progress: Progress;
  onBack: () => void;
  onDone: (checkpointId: string, scorePct: number, correct: number) => void;
}) {
  const [idx, setIdx] = useState(0);
  const [finished, setFinished] = useState(false);
  const correctRef = useRef(0);
  const doneCalledRef = useRef(false);
  const [correctShown, setCorrectShown] = useState(0);

  const ex = checkpoint.exercises[idx];
  const isLast = idx + 1 >= checkpoint.exercises.length;
  const best = progress.bestScore[checkpoint.id];

  function handleResult(ok: boolean) {
    if (ok) {
      correctRef.current += 1;
      setCorrectShown(correctRef.current);
    }
  }

  function handleNext() {
    if (isLast) {
      const pct = Math.round((correctRef.current / checkpoint.exercises.length) * 100);
      setFinished(true);
      if (!doneCalledRef.current) {
        doneCalledRef.current = true;
        onDone(checkpoint.id, pct, correctRef.current);
      }
    } else {
      setIdx((v) => v + 1);
    }
  }

  function restart() {
    correctRef.current = 0;
    setCorrectShown(0);
    setIdx(0);
    setFinished(false);
    doneCalledRef.current = false;
  }

  const pct = Math.round((correctRef.current / checkpoint.exercises.length) * 100);
  const passed = pct >= 60;

  return (
    <div className="fade-up">
      <button
        onClick={onBack}
        className="mb-4 flex items-center gap-1 text-[14px] font-bold text-charcoal hover:text-ink"
      >
        <ArrowLeft size={16} /> Quay lại tổng quan
      </button>
      <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-polred">
        Bài tổng kết · Sau Bài {checkpoint.afterLesson}
      </p>
      <h1 className="mt-2 text-3xl sm:text-4xl">{checkpoint.title}</h1>
      <p className="font-polish mt-1 text-xl italic text-polred">{checkpoint.titlePl}</p>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-charcoal">
        {checkpoint.intro}
      </p>
      <div className="mt-3 flex flex-wrap gap-2 font-mono text-[12px] font-bold">
        <span className="rounded-full bg-butter px-3 py-1">10 bài tập · khó hơn quiz thường</span>
        {best !== undefined && (
          <span className="rounded-full bg-white px-3 py-1 ring-1 ring-line">
            Điểm cao nhất {best}%
          </span>
        )}
      </div>

      <div className="mt-6 mx-auto max-w-2xl">
        {finished ? (
          <div className="rounded-[10px] border border-line bg-white p-8 text-center">
            <p className="font-polish text-4xl">{pct}%</p>
            <p className="mt-2 text-[16px]">
              Bạn đúng {correctRef.current}/{checkpoint.exercises.length} bài.{" "}
              {passed
                ? "Đã qua bài tổng kết! Mục tiếp theo đã mở khóa."
                : "Chưa đạt 60% — ôn lại các bài trước rồi làm lại nhé, không sao cả."}
            </p>
            <div className="mt-5 flex justify-center gap-2">
              <button
                onClick={onBack}
                className="rounded-[10px] border border-line px-4 py-2.5 font-bold"
              >
                Về tổng quan
              </button>
              <button
                onClick={restart}
                className="flex items-center gap-1 rounded-[10px] bg-ink px-4 py-2.5 font-bold text-white"
              >
                <RotateCcw size={15} /> Làm lại
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-3 flex items-center justify-between">
              <p className="font-mono text-[13px] font-bold text-charcoal">
                Bài {idx + 1}/10 · Đúng {correctShown}
              </p>
              <span className="rounded-full bg-butter px-2.5 py-1 font-mono text-[11px] font-bold">
                {KIND_LABEL[ex.kind].split(" — ")[0]}
              </span>
            </div>
            <ExerciseCard
              key={ex.id}
              ex={ex}
              isLast={isLast}
              onResult={handleResult}
              onNext={handleNext}
            />
            <p className="mt-3 flex items-center justify-center gap-2 text-center text-[13px] text-charcoal">
              <Volume2 size={14} /> Mẹo: đọc to câu trả lời sau khi làm xong — nhớ lâu
              hơn chỉ nhìn.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
