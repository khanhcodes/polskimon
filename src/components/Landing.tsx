import { useMemo, useState } from "react";
import Image from "next/image";
import { ArrowRight, Volume2, Check, X, Lock, Star, Users } from "lucide-react";
import { GROUP_URL } from "@/components/HeaderLinks";
import {
  LESSONS,
  TOTAL_WORDS,
  FAQS,
  PATH,
  pathEntryId,
  CHECKPOINTS,
  SOUNDS,
  checkpointById,
} from "@/lib/data";
import { speak, supportsSpeech } from "@/lib/speech";
import type { Progress } from "@/lib/progress";

const TRY_WORDS = [
  { pl: "Cześć", vi: "Xin chào (thân mật)" },
  { pl: "Dziękuję", vi: "Cảm ơn" },
  { pl: "Do zobaczenia", vi: "Hẹn gặp lại" },
];

// Mini quiz cố định của artifact (LANDING_QUIZ, 3 câu) — chép nguyên văn.
const MINI_QUIZ = [
  {
    prompt: "Dzień dobry",
    q: "“Dzień dobry” nghĩa là gì?",
    options: ["Xin chào (lịch sự, ban ngày)", "Tạm biệt", "Cảm ơn", "Xin lỗi"],
    answer: 0,
  },
  {
    prompt: "Dziękuję",
    q: "“Dziękuję” nghĩa là gì?",
    options: ["Xin mời", "Bạn khoẻ không?", "Cảm ơn", "Hẹn gặp lại"],
    answer: 2,
  },
  {
    prompt: "pięć",
    q: "“pięć” là số mấy?",
    options: ["3 — ba", "5 — năm", "7 — bảy", "10 — mười"],
    answer: 1,
  },
];

// Tính năng — nguyên văn artifact.
const FEATURES = [
  {
    t: "Nghe phát âm ngay trong bài",
    d: "Mọi từ và câu ví dụ đều có nút nghe giọng Ba Lan (pl-PL). Nghe xong đọc theo, khỏi đoán cách đọc từ mặt chữ lạ như ł, ą, szcz.",
  },
  {
    t: "Phiên âm IPA chuẩn quốc tế",
    d: "Dưới mỗi từ có phiên âm IPA — ví dụ Dziękuję [dʑɛŋˈkujɛ] — để bạn mở miệng nói được ngay từ lần đầu, đúng chuẩn chứ không đoán mò.",
  },
  {
    t: "Ôn thẻ chỉ 2 nút: Đã thuộc / Chưa thuộc",
    d: "Lật thẻ, tự chấm một trong hai. “Chưa thuộc” quay lại sau 10 phút, “Đã thuộc” được +2 XP và lùi lịch ôn xa dần — nhớ lâu mà không rối.",
  },
  {
    t: "Kiểm tra 10 câu, qua 60% mở bài mới",
    d: "Quiz hỏi cả hai chiều Ba Lan ↔ Việt và có câu nghe. Đạt 60% là qua bài, nhận XP và mở khoá bài tiếp theo trên lộ trình.",
  },
];

// Mon — 2 pills (theo artifact): Tinh nghịch, Kiên trì.
const MON_PILLS: { dot: string; text: string }[] = [
  { dot: "bg-white ring-1 ring-line", text: "Tinh nghịch" },
  { dot: "bg-polred", text: "Kiên trì" },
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
  function resetMini() {
    setMiniIdx(0);
    setMiniPicked(null);
    setMiniScore(0);
    setMiniDone(false);
  }

  return (
    <div className="fade-up">
      {/* HERO — lưới editorial 2 cột */}
      <section className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-start">
        <div className="pt-2 lg:pt-8">
          <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-polred">
            Dành cho người Việt · Từ A0 lên A1
          </p>
          <h1
            className="mt-3 text-4xl leading-[1.25] sm:text-5xl"
            style={{
              fontFamily:
                'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
              fontWeight: 700,
            }}
          >
            Học tiếng Ba Lan từ con số 0 cho người Việt
          </h1>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-charcoal">
            PolskiMon - Ứng dụng học tiếng Ba Lan dành cho người mới bắt đầu,
            giúp bạn làm quen phát âm, xây vốn từ và tự tin giao tiếp qua các
            tình huống đời sống thực tế—học mọi lúc, mọi nơi theo nhịp độ của
            riêng bạn.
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
          {/* Số liệu có nhãn — 4 chỉ số, số mono 24px */}
          <dl className="mt-8 flex flex-wrap gap-8 border-t border-line pt-5">
            <div>
              <dt className="text-[12px] font-bold uppercase tracking-wider text-charcoal">
                Từ &amp; cụm từ
              </dt>
              <dd className="mt-1 font-mono text-2xl font-bold">{TOTAL_WORDS}</dd>
            </div>
            <div>
              <dt className="text-[12px] font-bold uppercase tracking-wider text-charcoal">
                Bài học
              </dt>
              <dd className="mt-1 font-mono text-2xl font-bold">{LESSONS.length}</dd>
            </div>
            <div>
              <dt className="text-[12px] font-bold uppercase tracking-wider text-charcoal">
                Bài tổng kết
              </dt>
              <dd className="mt-1 font-mono text-2xl font-bold">{CHECKPOINTS.length}</dd>
            </div>
            <div>
              <dt className="text-[12px] font-bold uppercase tracking-wider text-charcoal">
                Âm đặc biệt
              </dt>
              <dd className="mt-1 font-mono text-2xl font-bold">{SOUNDS.length}</dd>
            </div>
          </dl>
          {!supportsSpeech() && (
            <p className="mt-3 text-[13px] text-polred">
              Trình duyệt này không hỗ trợ phát âm tự động — vào app bạn vẫn học được
              bằng phần “Đọc” dưới mỗi từ.
            </p>
          )}
        </div>

        {/* Thẻ phát âm thử — ảnh Warsaw thật phía trên */}
        <div className="overflow-hidden rounded-[10px] border border-line bg-card">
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
            <p className="mt-3 text-[14px] leading-relaxed text-charcoal">
              Nghĩa: Xin chào (lịch sự, ban ngày) · IPA: [dʑɛɲ ˈdɔbrɨ].
            </p>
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
      <section className="mt-12 rounded-[10px] border border-line bg-card p-6 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Mini quiz */}
          <div className="min-w-0">
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-polred">
              Thử ngay, không cần đăng ký
            </p>
            <h2 className="mt-2 text-2xl">Mini quiz: 3 câu đầu tiên</h2>
            {miniDone ? (
              <div className="mt-4">
                <p className="font-polish text-3xl text-forest">{miniScore}/3</p>
                <p className="mt-2 text-charcoal">
                  {miniScore === 3
                    ? "Đúng hết! Bạn đã sẵn sàng cho Bài 1 rồi."
                    : "Tốt rồi — vào Bài 1 học lại mấy từ này cho chắc nhé."}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    onClick={onStart}
                    className="rounded-[10px] bg-polred px-5 py-3 font-bold text-white"
                  >
                    Bắt đầu học
                  </button>
                  <button
                    onClick={resetMini}
                    className="rounded-[10px] border border-line px-5 py-3 font-bold"
                  >
                    Làm lại quiz
                  </button>
                </div>
              </div>
            ) : (
              <>
                <p className="mt-1 text-[13px] font-bold text-charcoal">
                  Câu {miniIdx + 1} / 3 · Đúng: {miniScore}
                </p>
                <div className="mt-2 flex items-start gap-3">
                  <p className="font-polish min-w-0 flex-1 text-3xl leading-snug">{q.prompt}</p>
                  <button
                    onClick={() => speak(q.prompt)}
                    className="mt-1 flex shrink-0 items-center gap-1 rounded-[10px] border border-line px-3 py-2 text-[13px] font-bold transition hover:border-polred hover:text-polred"
                    aria-label={`Nghe phát âm ${q.prompt}`}
                  >
                    <Volume2 size={15} /> Nghe
                  </button>
                </div>
                <p className="mt-2 text-[15px] text-charcoal">{q.q}</p>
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
                              ? "border-forest bg-[var(--soft-green)] text-forest"
                              : isPicked
                                ? "border-polred bg-[var(--soft-red)] text-polred"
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

          {/* Lộ trình — danh sách đánh số theo bài */}
          <div className="min-w-0">
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-polred">
              Lộ trình
            </p>
            <h2 className="mt-2 text-2xl">8 bài theo thứ tự, tổng kết sau mỗi 3 bài</h2>
            <ol className="mt-4 divide-y divide-line border-y border-line">
              {PATH.map((entry) => {
                const id = pathEntryId(entry);
                const open = unlocked.has(id);
                const done = progress.completed.includes(id);
                const isLesson = entry.kind === "lesson";
                const lesson = isLesson
                  ? LESSONS.find((l) => l.id === entry.id)
                  : undefined;
                const checkpoint = !isLesson ? checkpointById(entry.id) : undefined;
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
                      {isLesson ? (
                        <span className="font-mono text-2xl font-bold text-polred">
                          {String(lesson!.id).padStart(2, "0")}
                        </span>
                      ) : (
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-polred text-white">
                          <Star size={16} />
                        </span>
                      )}
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="block text-[16px] font-bold">
                            {isLesson ? lesson!.title : checkpoint!.title}
                          </span>
                          {!isLesson && (
                            <span className="rounded-full border border-line px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-charcoal">
                              Đặt câu · khó hơn
                            </span>
                          )}
                        </span>
                        <span className="font-polish block truncate text-[14px] italic text-charcoal">
                          {isLesson
                            ? `${lesson!.subtitlePl} · ${lesson!.words.length} từ mới`
                            : `${checkpoint!.titlePl} · 10 bài tập sau Bài ${checkpoint!.afterLesson}`}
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
            <p className="mt-4 text-[14px] leading-relaxed text-charcoal">
              Mỗi bài: học từ vựng → ôn bằng thẻ ghi nhớ → làm kiểm tra 10 câu, đạt
              60% thì mở mục tiếp theo. Sau mỗi 3 bài có một bài tổng kết riêng: tự
              đặt câu, điền dạng đúng của từ và trả lời những câu hỏi khó hơn.
            </p>
          </div>
        </div>
      </section>

      {/* MON — thẻ trắng, logo 220px, bo 24px */}
      <section className="mt-12 rounded-[10px] border border-line bg-card p-6 sm:p-10">
        <div className="grid items-center gap-8 lg:grid-cols-[220px_1fr_auto]">
          <Image
            src="/polskimon-logo.webp"
            alt="Mon — linh vật PolskiMon"
            width={220}
            height={220}
            className="mx-auto h-[220px] w-[220px] shrink-0 rounded-[24px]"
          />
          <div className="text-center lg:text-left">
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-polred">
              Linh vật của app
            </p>
            <h2 className="mt-2 text-3xl">Chào bạn, mình là Mon!</h2>
            <p className="mx-auto mt-3 max-w-xl text-[16px] leading-relaxed text-charcoal lg:mx-0">
              Mình là bé quái trắng xù xù của PolskiMon. Mình sẽ đồng hành cùng bạn
              từ câu “Dzień dobry” đầu tiên. Học đều mỗi ngày, Mon sẽ lớn lên cùng
              chuỗi ngày học của bạn.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2 lg:justify-start">
              {MON_PILLS.map((pill) => (
                <span
                  key={pill.text}
                  className="flex items-center gap-2 rounded-full border border-line bg-paper px-3.5 py-1.5 text-[13px] font-bold"
                >
                  <span className={`h-3 w-3 shrink-0 rounded-full ${pill.dot}`} />
                  {pill.text}
                </span>
              ))}
            </div>
          </div>
          <button
            onClick={onStart}
            className="mx-auto flex items-center gap-2 rounded-[10px] bg-polred px-6 py-3 font-bold text-white transition hover:bg-[#b03d32] lg:mx-0"
          >
            Học cùng Mon <ArrowRight size={17} />
          </button>
        </div>
      </section>

      {/* TÍNH NĂNG — không thẻ, không icon, viền trên butter */}
      <section className="mt-12">
        <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-polred">
          Vì sao học ở đây dễ vào?
        </p>
        <h2 className="font-display mt-2 max-w-2xl text-3xl leading-tight sm:text-4xl">
          Giải thích bằng tiếng Việt, luyện đúng kiểu người Việt cần
        </h2>
        <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {FEATURES.map((f) => (
            <div key={f.t} className="border-t-2 border-butter pt-4">
              <h3 className="font-display text-xl">{f.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal sm:text-base">{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ — 2 cột lg+, trái tiêu đề, phải danh sách <details> có divider */}
      <section className="relative left-1/2 mt-12 w-screen -translate-x-1/2 border-t border-line bg-card">
        <div className="mx-auto w-full max-w-app px-4 py-14 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-[320px_minmax(0,1fr)]">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-polred">
                Hỏi đáp
              </p>
              <h2 className="font-display mt-2 text-3xl leading-tight sm:text-4xl">
                Câu hỏi thường gặp
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal sm:text-base">
                Mấy điều người mới hay hỏi trước khi bắt đầu. Còn thắc mắc thì cứ vào học
                thử bài 1 — miễn phí, không cần đăng ký.
              </p>
            </div>
            <div className="divide-y divide-line border-y border-line">
              {FAQS.map((f) => (
                <details key={f.q} className="group py-1">
                  <summary className="cursor-pointer list-none py-3 text-base font-semibold marker:hidden [&::-webkit-details-marker]:hidden">
                    {f.q}
                  </summary>
                  <p className="pb-4 text-sm leading-relaxed text-charcoal sm:text-base">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* GROUP FACEBOOK — học cùng nhau trong group */}
      <section className="mt-12 border-t border-line pt-8">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[10px] bg-[#e3e9e1]">
              <Users size={26} className="text-forest" />
            </span>
            <div>
              <h2 className="text-2xl">Học cùng nhau trong group</h2>
              <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-charcoal">
                Vào group Facebook của cộng đồng PolskiMon để trao đổi bài học, hỏi
                đáp ngữ pháp, chia sẻ mẹo học và tìm bạn cùng luyện tiếng Ba Lan mỗi
                ngày.
              </p>
            </div>
          </div>
          <a
            href={GROUP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Tham gia group Facebook PolskiMon"
            className="inline-flex shrink-0 items-center gap-2 rounded-[10px] border border-forest bg-transparent px-5 py-3 font-bold text-forest transition hover:bg-[#e3e9e1]"
          >
            Tham gia group <ArrowRight size={17} />
          </a>
        </div>
      </section>

      {/* CTA CUỐI — dải forest full-bleed, chữ trái + nút phải */}
      <section className="relative left-1/2 mt-12 w-screen -translate-x-1/2 bg-forest text-white">
        <div className="mx-auto flex max-w-app flex-col items-start justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6">
          <div>
            <h2 className="text-3xl text-white">Vào học thôi</h2>
            <p className="mt-2 text-white/85">
              Bài 1 đang chờ: {LESSONS[0].title.toLowerCase()} — {LESSONS[0].words.length}{" "}
              từ đầu tiên, học xong dùng được ngay.
            </p>
          </div>
          <button
            onClick={onStart}
            className="inline-flex shrink-0 items-center gap-2 rounded-[10px] bg-polred px-6 py-3 font-bold text-white transition hover:bg-[#b03d32]"
          >
            Bắt đầu học <ArrowRight size={17} />
          </button>
        </div>
      </section>
    </div>
  );
}
