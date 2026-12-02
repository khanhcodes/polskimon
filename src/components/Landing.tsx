import { useMemo, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Volume2,
  Check,
  X,
  Lock,
  Sparkles,
  BookOpen,
  Layers,
  GraduationCap,
  ChevronDown,
} from "lucide-react";
import WarsawHero from "./WarsawHero";
import { LESSONS, TOTAL_WORDS, SOUNDS, FAQS } from "@/lib/data";
import { speak, supportsSpeech } from "@/lib/speech";
import type { Progress } from "@/lib/progress";

const TRY_WORDS = [
  { pl: "Dzień dobry", vi: "Xin chào (ban ngày)" },
  { pl: "Dziękuję", vi: "Cảm ơn" },
  { pl: "Cześć", vi: "Xin chào (thân mật)" },
  { pl: "Do widzenia", vi: "Tạm biệt" },
];

const MINI_QUIZ = [
  { q: "“Dzień dobry” nghĩa là gì?", options: ["Xin chào (ban ngày)", "Cảm ơn", "Tạm biệt", "Xin lỗi"], answer: 0 },
  { q: "“pięć” là số mấy?", options: ["Ba", "Bốn", "Năm", "Mười"], answer: 2 },
  { q: "“mama” nghĩa là gì?", options: ["Bố", "Mẹ", "Chị gái", "Bà"], answer: 1 },
];

export default function Landing({
  onStart,
  onOpenLesson,
  progress,
}: {
  onStart: () => void;
  onOpenLesson: (id: number) => void;
  progress: Progress;
}) {
  const [miniIdx, setMiniIdx] = useState(0);
  const [miniPicked, setMiniPicked] = useState<number | null>(null);
  const [miniScore, setMiniScore] = useState(0);
  const [miniDone, setMiniDone] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [heard, setHeard] = useState<string | null>(null);

  const q = MINI_QUIZ[miniIdx];
  const unlocked = useMemo(() => {
    const set = new Set<number>([1]);
    progress.completed.forEach((id) => set.add(id + 1));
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
      {/* HERO */}
      <section className="overflow-hidden rounded-2xl border border-line bg-white">
        <WarsawHero className="h-52 w-full object-cover sm:h-72" />
        <div className="px-6 py-8 sm:px-10 sm:py-10">
          <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-polred">
            PolskiMon · Cho người Việt · A0 → A1
          </p>
          <h1 className="mt-3 max-w-2xl text-4xl leading-[1.25] sm:text-5xl">
            Học tiếng Ba Lan từ con số 0
          </h1>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-charcoal">
            Chào hỏi, đếm số, nói về gia đình — bằng tiếng Việt, có phát âm, flashcard
            và kiểm tra. Mỗi ngày chỉ 10 phút, học đến đâu chắc đến đó.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              onClick={onStart}
              className="flex items-center gap-2 rounded-xl bg-polred px-6 py-3.5 text-[16px] font-bold text-white transition hover:bg-[#b03d32]"
            >
              Bắt đầu học <ArrowRight size={18} />
            </button>
            <span className="font-mono text-[13px] font-bold text-charcoal">
              {TOTAL_WORDS} từ · 3 bài · {SOUNDS.length} âm đặc biệt · Miễn phí
            </span>
          </div>
          {/* Nghe thử */}
          <div className="mt-8 border-t border-line pt-6">
            <p className="text-[13px] font-bold uppercase tracking-wider text-charcoal">
              Nghe thử ngay — bấm để nghe phát âm
            </p>
            <p className="mt-1 text-[13px] text-charcoal">
              Giọng đọc máy trên trình duyệt của bạn (giọng pl-PL), không phải bản thu
              người bản xứ.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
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
            {!supportsSpeech() && (
              <p className="mt-2 text-[13px] text-polred">
                Trình duyệt này không hỗ trợ đọc giọng nói — bạn vẫn học từ vựng và làm
                quiz bình thường.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* MINI QUIZ */}
      <section className="mt-10">
        <h2 className="text-2xl">Thử 3 câu xem bạn hợp không</h2>
        <p className="mt-1 text-charcoal">
          Không cần biết gì trước — đoán thử cũng được, app sẽ giải thích ngay.
        </p>
        <div className="mt-4 rounded-2xl border border-line bg-white p-6">
          {miniDone ? (
            <div className="text-center">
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
                className="mt-4 rounded-xl bg-polred px-5 py-3 font-bold text-white"
              >
                Vào học ngay
              </button>
            </div>
          ) : (
            <>
              <p className="text-[13px] font-bold text-charcoal">
                Câu {miniIdx + 1}/3
              </p>
              <p className="font-polish mt-1 text-xl">{q.q}</p>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {q.options.map((opt, i) => {
                  const isAnswer = i === q.answer;
                  const isPicked = i === miniPicked;
                  return (
                    <button
                      key={opt}
                      onClick={() => pickMini(i)}
                      disabled={miniPicked !== null}
                      className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-[15px] transition ${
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
                <button
                  onClick={nextMini}
                  className="mt-4 rounded-xl bg-ink px-5 py-2.5 font-bold text-white"
                >
                  {miniIdx + 1 >= MINI_QUIZ.length ? "Xem kết quả" : "Câu tiếp theo"}
                </button>
              )}
            </>
          )}
        </div>
      </section>

      {/* LỘ TRÌNH */}
      <section className="mt-12">
        <h2 className="text-2xl">Lộ trình 3 bài đầu</h2>
        <p className="mt-1 text-charcoal">
          Qua bài kiểm tra 60% mới mở khóa bài tiếp theo.
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {LESSONS.map((l) => {
            const open = unlocked.has(l.id);
            const done = progress.completed.includes(l.id);
            return (
              <button
                key={l.id}
                onClick={() => open && onOpenLesson(l.id)}
                className={`rounded-2xl border bg-white p-5 text-left transition ${
                  open ? "border-line hover:border-polred hover:shadow-sm" : "opacity-70"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-butter px-2.5 py-1 font-mono text-[11px] font-bold">
                    {l.level} · Bài {l.id}
                  </span>
                  {done ? (
                    <span className="flex items-center gap-1 text-[12px] font-bold text-forest">
                      <Check size={14} /> Đã qua
                    </span>
                  ) : !open ? (
                    <Lock size={15} className="text-charcoal" />
                  ) : null}
                </div>
                <h3 className="mt-3 text-xl">{l.title}</h3>
                <p className="font-polish mt-1 text-[15px] italic text-polred">
                  {l.subtitlePl}
                </p>
                <p className="mt-2 text-[14px] leading-relaxed text-charcoal">
                  {l.description}
                </p>
                <p className="mt-3 font-mono text-[12px] font-bold text-charcoal">
                  {l.words.length} từ · Quiz 10 câu
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* MON + TÍNH NĂNG */}
      <section className="mt-12 grid gap-4 md:grid-cols-2">
        <div className="flex gap-4 rounded-2xl border border-line bg-forest p-6 text-white">
          <Image
            src="/polskimon-logo.webp"
            alt="Mon — linh vật PolskiMon"
            width={96}
            height={96}
            className="h-24 w-24 shrink-0 rounded-2xl"
          />
          <div>
            <h3 className="text-xl text-white">Chào bạn, mình là Mon!</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-white/85">
              Mình sẽ đồng hành cùng bạn từ câu “Dzień dobry” đầu tiên. Học đều mỗi
              ngày, Mon sẽ lớn lên cùng chuỗi ngày học của bạn.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { icon: <BookOpen size={18} />, t: "Từ vựng có phát âm", d: "Nghĩa tiếng Việt + cách đọc gần đúng + ví dụ song ngữ." },
            { icon: <Layers size={18} />, t: "Flashcard 2 lựa chọn", d: "Đã thuộc / Chưa thuộc — đơn giản, ôn lặp lại đúng lúc." },
            { icon: <GraduationCap size={18} />, t: "Quiz mở khóa", d: "10 câu mỗi bài, đạt 60% mới qua bài và mở bài tiếp theo." },
            { icon: <Sparkles size={18} />, t: "16 âm đặc biệt", d: "ą ę ł ś ć ń ź ż… với mẹo riêng cho người Việt." },
          ].map((f) => (
            <div key={f.t} className="rounded-2xl border border-line bg-white p-4">
              <span className="text-polred">{f.icon}</span>
              <p className="mt-2 font-bold text-[15px]">{f.t}</p>
              <p className="mt-1 text-[13px] leading-relaxed text-charcoal">{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mt-12">
        <h2 className="text-2xl">Hỏi nhanh đáp gọn</h2>
        <div className="mt-4 divide-y divide-line rounded-2xl border border-line bg-white">
          {FAQS.map((f, i) => (
            <div key={f.q}>
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold text-[15px]"
              >
                {f.q}
                <ChevronDown
                  size={16}
                  className={`shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`}
                />
              </button>
              {openFaq === i && (
                <p className="px-5 pb-4 text-[15px] leading-relaxed text-charcoal">
                  {f.a}
                </p>
              )}
            </div>
          ))}
        </div>
        <div className="mt-8 rounded-2xl bg-polred px-6 py-8 text-center text-white">
          <h3 className="text-2xl text-white">Bắt đầu từ “Dzień dobry” hôm nay?</h3>
          <p className="mt-2 text-white/85">10 phút mỗi ngày là đủ. Mon đợi bạn ở Bài 1.</p>
          <button
            onClick={onStart}
            className="mt-5 rounded-xl bg-white px-6 py-3 font-bold text-polred"
          >
            Học Bài 1 miễn phí
          </button>
        </div>
      </section>
    </div>
  );
}
