import { useMemo, useState } from "react";
import Image from "next/image";
import { ArrowRight, Volume2, Check, X, Lock } from "lucide-react";
import { LESSONS, TOTAL_WORDS, FAQS, PATH, pathEntryId, pathTitle, pathSubtitle, CHECKPOINTS } from "@/lib/data";
import { speak, supportsSpeech } from "@/lib/speech";
import type { Progress } from "@/lib/progress";

const TRY_WORDS = [
  { pl: "Cześć", vi: "Xin chào (thân mật)" },
  { pl: "Dziękuję", vi: "Cảm ơn" },
  { pl: "Do zobaczenia", vi: "Hẹn gặp lại" },
];

const MINI_QUIZ = [
  {
    q: "“Dzień dobry” nghĩa là gì?",
    say: "Dzień dobry",
    options: ["Xin chào (ban ngày)", "Cảm ơn", "Tạm biệt", "Xin lỗi"],
    answer: 0,
  },
  {
    q: "“pięć” là số mấy?",
    say: "pięć",
    options: ["Ba", "Bốn", "Năm", "Mười"],
    answer: 2,
  },
  {
    q: "“mama” nghĩa là gì?",
    say: "mama",
    options: ["Bố", "Mẹ", "Chị gái", "Bà"],
    answer: 1,
  },
];

const FEATURES = [
  {
    t: "Từ vựng có phát âm",
    d: "Nghĩa tiếng Việt + cách đọc gần đúng + ví dụ song ngữ.",
  },
  {
    t: "Flashcard 2 lựa chọn",
    d: "Đã thuộc / Chưa thuộc — đơn giản, ôn lặp lại đúng lúc.",
  },
  {
    t: "Quiz mở khóa",
    d: "10 câu mỗi bài, đạt 60% mới qua bài và mở mục tiếp theo.",
  },
  {
    t: "16 âm đặc biệt",
    d: "ą ę ł ś ć ń ź ż… với mẹo riêng cho người Việt.",
  },
];

export default function Landing({
  onStart,
  onOpenLesson,
  onOpenCheckpoint,
  progress,
}: {
  onStart: () => void;
  onOpenLesson: (id: number) => void;
  onOpenCheckpoint: (id: string) => void;
  progress: Progress;
}) {
  const [miniIdx, setMiniIdx] = useState(0);
  const [miniPicked, setMiniPicked] = useState<number | null>(null);
  const [miniScore, setMiniScore] = useState(0);
  const [miniDone, setMiniDone] = useState(false);
  const [heard, setHeard] = useState<string | null>(null);

  const q = MINI_QUIZ[miniIdx];
  const unlocked = useMemo(() => {
    const set = new Set<number | string>();
    PATH.forEach((entry, i) => {
      if (i === 0 || progress.completed.includes(pathEntryId(PATH[i - 1]))) {
        set.add(pathEntryId(entry));
      }
    });
    return set;
  }, [progress.completed]);

  function pickMini(i: number) {
    if (miniPicked !== null) return;
    setMiniPicked(i);
    if (i === q.answer) setMiniScore((s) => s + 1);
  }
  function nextMini() {
    if (miniIdx + 1 >= MINI_QUIZ.length) setMiniDone(true);
    else {
      setMiniIdx((v) => v + 1);
      setMiniPicked(null);
    }
  }

  return (
    <div className="fade-up">
      {/* HERO — lưới editorial 2 cột */}
      <section className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-start">
        <div className="pt-2 lg:pt-8">
          <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-polred">
            PolskiMon · Cho người Việt · A0 → A1
          </p>
          <h1 className="mt-3 text-4xl leading-[1.25] sm:text-5xl">
            Học tiếng Ba Lan từ con số 0 — cho người Việt
          </h1>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-charcoal">
            Chào hỏi, đếm số, gia đình, thời gian, ăn uống, đi lại, nhà cửa, sức
            khoẻ — bằng tiếng Việt, có phát âm, flashcard và kiểm tra. Mỗi ngày chỉ
            10 phút, học đến đâu chắc đến đó.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              onClick={onStart}
              className="flex items-center gap-2 rounded-[10px] bg-polred px-6 py-3.5 text-[16px] font-bold text-white transition hover:bg-[#b03d32]"
            >
              Bắt đầu học <ArrowRight size={18} />
            </button>
            <button
              onClick={() => {
                if (speak("Dzień dobry")) setHeard("Dzień dobry");
              }}
              className="flex items-center gap-2 rounded-[10px] border-2 border-ink px-5 py-3 text-[15px] font-bold text-ink transition hover:bg-ink hover:text-white"
            >
              <Volume2 size={17} /> Nghe thử: Dzień dobry
            </button>
          </div>
          {/* Số liệu có nhãn */}
          <dl className="mt-8 flex gap-8 border-t border-line pt-5">
            <div>
              <dt className="text-[12px] font-bold uppercase tracking-wider text-charcoal">
                Từ vựng
              </dt>
              <dd className="mt-1 font-mono text-3xl font-bold">{TOTAL_WORDS}</dd>
            </div>
            <div>
              <dt className="text-[12px] font-bold uppercase tracking-wider text-charcoal">
                Bài học
              </dt>
              <dd className="mt-1 font-mono text-3xl font-bold">{LESSONS.length}</dd>
            </div>
            <div>
              <dt className="text-[12px] font-bold uppercase tracking-wider text-charcoal">
                Bài tổng kết
              </dt>
              <dd className="mt-1 font-mono text-3xl font-bold">{CHECKPOINTS.length}</dd>
            </div>
          </dl>
          <p className="mt-3 text-[13px] text-charcoal">
            Giọng đọc máy trên trình duyệt của bạn (giọng pl-PL), không phải bản thu
            người bản xứ.
          </p>
          {!supportsSpeech() && (
            <p className="mt-2 text-[13px] text-polred">
              Trình duyệt này không hỗ trợ đọc giọng nói — bạn vẫn học từ vựng và làm
              quiz bình thường.
            </p>
          )}
        </div>

        {/* Thẻ phát âm thử — ảnh Warsaw thật phía trên */}
        <div className="overflow-hidden rounded-[10px] border border-line bg-white">
          <Image
            src="/warsaw-banner.png"
            alt="Phố cổ Warsaw: nhà mái đỏ và tháp xanh ngọc"
            width={1202}
            height={420}
            className="h-44 w-full object-cover sm:h-52"
            priority
          />
          <div className="p-6">
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-charcoal">
              Thử phát âm ngay
            </p>
            <p className="font-polish mt-2 text-3xl">Dzień dobry</p>
            <button
              onClick={() => {
                if (speak("Dzień dobry")) setHeard("Dzień dobry");
              }}
              className={`mt-3 flex items-center gap-2 rounded-[10px] px-4 py-2.5 text-[14px] font-bold transition ${
                heard === "Dzień dobry"
                  ? "bg-polred text-white"
                  : "border border-line bg-paper text-ink hover:border-polred"
              }`}
            >
              <Volume2 size={15} /> Nghe phát âm
            </button>
            <div className="mt-4 flex flex-wrap gap-2">
              {TRY_WORDS.map((w) => (
                <button
                  key={w.pl}
                  onClick={() => {
                    if (speak(w.pl)) setHeard(w.pl);
                  }}
                  className={`flex items-center gap-2 rounded-full border px-4 py-2 text-[14px] transition ${
                    heard === w.pl
                      ? "border-polred bg-polred text-white"
                      : "border-line bg-paper text-ink hover:border-polred"
                  }`}
                >
                  <Volume2 size={15} />
                  <span className="font-polish">{w.pl}</span>
                  <span className="text-[13px] opacity-80">· {w.vi}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MINI QUIZ + LỘ TRÌNH — chung một khung, 2 cột */}
      <section className="mt-12 rounded-[10px] border border-line bg-white p-6 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Mini quiz */}
          <div>
            <h2 className="text-2xl">Mini quiz: 3 câu đầu tiên</h2>
            {miniDone ? (
              <div className="mt-4">
                <p className="font-polish text-3xl text-forest">
                  {miniScore}/3 câu đúng
                </p>
                <p className="mt-2 text-charcoal">
                  {miniScore === 3
                    ? "Quá tốt — bạn có tai nghe tiếng Ba Lan đấy. Vào học Bài 1 thôi!"
                    : "Tốt rồi — bắt đầu từ Bài 1, 3 câu này sẽ thành dễ ợt."}
                </p>
                <button
                  onClick={onStart}
                  className="mt-4 rounded-[10px] bg-polred px-5 py-3 font-bold text-white"
                >
                  Vào học ngay
                </button>
              </div>
            ) : (
              <>
                <p className="mt-1 text-[13px] font-bold text-charcoal">
                  Câu {miniIdx + 1}/3
                </p>
                <div className="mt-2 flex items-start gap-3">
                  <p className="font-polish flex-1 text-3xl leading-snug">{q.q}</p>
                  <button
                    onClick={() => speak(q.say)}
                    className="mt-1 flex shrink-0 items-center gap-1 rounded-[10px] border border-line px-3 py-2 text-[13px] font-bold transition hover:border-polred hover:text-polred"
                    aria-label={`Nghe phát âm ${q.say}`}
                  >
                    <Volume2 size={15} /> Nghe
                  </button>
                </div>
                <div className="mt-4 flex flex-col gap-2">
                  {q.options.map((opt, i) => {
                    const isAnswer = i === q.answer;
                    const isPicked = i === miniPicked;
                    return (
                      <button
                        key={opt}
                        onClick={() => pickMini(i)}
                        disabled={miniPicked !== null}
                        className={`flex items-center justify-between rounded-[10px] border px-4 py-3 text-left text-[15px] transition ${
                          miniPicked === null
                            ? "border-line hover:border-polred"
                            : isAnswer
                              ? "border-forest bg-[#EAF0E8] text-forest"
                              : isPicked
                                ? "border-polred bg-[#FBEBE8] text-polred"
                                : "border-line opacity-60"
                        }`}
                      >
                        {opt}
                        {miniPicked !== null && isAnswer && <Check size={16} />}
                        {miniPicked !== null && isPicked && !isAnswer && <X size={16} />}
                      </button>
                    );
                  })}
                </div>
                {miniPicked !== null && (
                  <>
                    <p className="mt-3 text-[15px] font-bold">
                      {miniPicked === q.answer ? (
                        <span className="text-forest">Chính xác!</span>
                      ) : (
                        <span className="text-polred">
                          Chưa đúng — đáp án: {q.options[q.answer]}
                        </span>
                      )}
                    </p>
                    <button
                      onClick={nextMini}
                      className="mt-3 rounded-[10px] bg-forest px-5 py-2.5 font-bold text-white"
                    >
                      {miniIdx + 1 >= MINI_QUIZ.length ? "Xem kết quả" : "Câu tiếp theo"}
                    </button>
                  </>
                )}
              </>
            )}
          </div>

          {/* Lộ trình — danh sách đánh số 01/02/03 */}
          <div>
            <h2 className="text-2xl">Lộ trình học, theo thứ tự</h2>
            <p className="mt-1 text-charcoal">
              Mỗi bài: học từ vựng → ôn bằng thẻ ghi nhớ → làm kiểm tra 10 câu, đạt
              60% thì mở mục tiếp theo. Sau mỗi 3 bài có một bài tổng kết riêng: tự
              đặt câu, điền dạng đúng của từ và trả lời những câu hỏi khó hơn.
            </p>
            <ol className="mt-4 divide-y divide-line border-y border-line">
              {PATH.map((entry, i) => {
                const id = pathEntryId(entry);
                const open = unlocked.has(id);
                const done = progress.completed.includes(id);
                return (
                  <li key={String(id)}>
                    <button
                      onClick={() => {
                        if (!open) return;
                        if (entry.kind === "lesson") onOpenLesson(entry.id);
                        else onOpenCheckpoint(entry.id);
                      }}
                      disabled={!open}
                      className="flex w-full items-center gap-4 py-4 text-left transition enabled:hover:opacity-80 disabled:opacity-60"
                    >
                      <span className="font-mono text-2xl font-bold text-polred">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[16px] font-bold">
                          {pathTitle(entry)}
                        </span>
                        <span className="font-polish block truncate text-[14px] italic text-charcoal">
                          {pathSubtitle(entry)}
                        </span>
                      </span>
                      {done ? (
                        <span className="flex shrink-0 items-center gap-1 text-[12px] font-bold text-forest">
                          <Check size={14} /> Đã qua
                        </span>
                      ) : !open ? (
                        <Lock size={15} className="shrink-0 text-charcoal" />
                      ) : (
                        <ArrowRight size={16} className="shrink-0 text-charcoal" />
                      )}
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* MON — thẻ trắng, logo 220px */}
      <section className="mt-12 rounded-[10px] border border-line bg-white p-6 sm:p-10">
        <div className="flex flex-col items-center gap-8 text-center sm:flex-row sm:text-left">
          <Image
            src="/polskimon-logo.webp"
            alt="Mon — linh vật PolskiMon"
            width={220}
            height={220}
            className="h-[220px] w-[220px] shrink-0 rounded-[10px]"
          />
          <div>
            <h2 className="text-3xl">Chào bạn, mình là Mon!</h2>
            <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-charcoal">
              Mình là bé quái trắng xù xù của PolskiMon.
            </p>
            <p className="mt-2 max-w-xl text-[16px] leading-relaxed text-charcoal">
              Mình sẽ đồng hành cùng bạn từ câu “Dzień dobry” đầu tiên. Học đều mỗi
              ngày, Mon sẽ lớn lên cùng chuỗi ngày học của bạn.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
              {["Đỏ", "Trắng", "Cờ Ba Lan"].map((pill) => (
                <span
                  key={pill}
                  className="rounded-full border border-line bg-paper px-3.5 py-1.5 text-[13px] font-bold"
                >
                  {pill}
                </span>
              ))}
            </div>
            <button
              onClick={onStart}
              className="mt-5 rounded-[10px] bg-polred px-6 py-3 font-bold text-white transition hover:bg-[#b03d32]"
            >
              Học cùng Mon
            </button>
          </div>
        </div>
      </section>

      {/* TÍNH NĂNG — không thẻ, không icon, viền trên butter */}
      <section className="mt-12">
        <h2 className="text-2xl">Vì sao học với PolskiMon</h2>
        <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => (
            <div key={f.t} className="border-t-2 border-butter pt-4">
              <p className="text-[16px] font-bold">{f.t}</p>
              <p className="mt-1 text-[14px] leading-relaxed text-charcoal">{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ — 2 cột, <details> */}
      <section className="mt-12">
        <h2 className="text-2xl">Hỏi nhanh đáp gọn</h2>
        <div className="mt-5 grid gap-x-8 gap-y-4 md:grid-cols-2">
          {FAQS.map((f) => (
            <details key={f.q} className="rounded-[10px] border border-line bg-white px-5 py-4">
              <summary className="cursor-pointer text-[15px] font-bold">{f.q}</summary>
              <p className="mt-2 text-[15px] leading-relaxed text-charcoal">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA CUỐI — dải forest */}
      <section className="mt-12 rounded-[10px] bg-forest px-6 py-10 text-center text-white">
        <h2 className="text-3xl text-white">Vào học thôi</h2>
        <p className="mt-2 text-white/85">
          10 phút mỗi ngày là đủ. Mon đợi bạn ở Bài 1.
        </p>
        <button
          onClick={onStart}
          className="mt-5 rounded-[10px] bg-white px-6 py-3 font-bold text-forest transition hover:opacity-90"
        >
          Học Bài 1 miễn phí
        </button>
      </section>
    </div>
  );
}
