// PolskiMon — tiến độ lưu trên trình duyệt (localStorage). MVP: chưa có backend/auth.
// Khớp artifact:
// - XP quiz: qua lần đầu +50, qua lại mà điểm cao hơn +10, KHÔNG cộng theo câu đúng.
// - Flashcard Leitner box 0–5: "Chưa thuộc" → box 0, ôn lại sau 10 phút;
//   "Đã thuộc" → box+1, +2 XP CHỈ khi thẻ đến hạn; lịch ôn 10 phút → 1/2/4/7/15 ngày.
// - Level: 200 XP / cấp. Quiz đạt 60% mới qua bài và mở khóa mục tiếp theo.
// - Streak theo ngày UTC (như artifact), có longestStreak.

export interface CardState {
  box: number; // 0–5
  dueAt: number; // timestamp ms — đến hạn ôn
}

export interface Progress {
  xp: number;
  learned: Record<string, true>; // wordId -> đã thuộc
  cards: Record<string, CardState>; // wordId -> Leitner box + hạn ôn
  bestScore: Record<string, number>; // lessonId (number) hoặc checkpointId (string) -> % cao nhất
  bestCorrect: Record<string, number>; // itemId -> số câu đúng cao nhất (trên tổng 10 câu)
  reviews: number; // tổng số lượt ôn thẻ đã lưu
  completed: (number | string)[]; // lessonId / checkpointId đã qua (đạt ≥60%)
  quizzesTaken: number;
  lastDay: string; // YYYY-MM-DD (UTC) lần học gần nhất
  streak: number;
  longestStreak: number;
  activity: Record<string, number>; // YYYY-MM-DD -> phút (ước lượng theo lượt học)
}

const KEY = "polskimon-progress-v1";

// Lịch ôn theo box sau khi đánh "Đã thuộc": box 1→1 ngày, 2→2, 3→4, 4→7, 5→15.
// Box 0 (mới / chưa thuộc): ôn lại sau 10 phút.
const BOX_INTERVAL_MS = [
  10 * 60 * 1000,
  24 * 60 * 60 * 1000,
  2 * 24 * 60 * 60 * 1000,
  4 * 24 * 60 * 60 * 1000,
  7 * 24 * 60 * 60 * 1000,
  15 * 24 * 60 * 60 * 1000,
];

export const emptyProgress: Progress = {
  xp: 0,
  learned: {},
  cards: {},
  bestScore: {},
  bestCorrect: {},
  reviews: 0,
  completed: [],
  quizzesTaken: 0,
  lastDay: "",
  streak: 0,
  longestStreak: 0,
  activity: {},
};

export function loadProgress(): Progress {
  if (typeof window === "undefined") return emptyProgress;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return emptyProgress;
    const parsed = JSON.parse(raw);
    return { ...emptyProgress, ...parsed, cards: parsed.cards ?? {} };
  } catch {
    return emptyProgress;
  }
}

export function saveProgress(p: Progress) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    // localStorage đầy / bị chặn: bỏ qua, không crash app
  }
}

/** Ngày UTC dạng YYYY-MM-DD (artifact dùng UTC). */
export function todayKey(): string {
  const d = new Date();
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(
    d.getUTCDate(),
  ).padStart(2, "0")}`;
}

function utcKey(d: Date): string {
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(
    d.getUTCDate(),
  ).padStart(2, "0")}`;
}

export function levelFor(xp: number): number {
  return Math.floor(xp / 200) + 1;
}

export function xpIntoLevel(xp: number): number {
  return xp % 200;
}

/** Thẻ có đến hạn ôn chưa (thẻ mới chưa từng ôn thì coi như đến hạn). */
export function isCardDue(p: Progress, wordId: string, now = Date.now()): boolean {
  const card = p.cards[wordId];
  if (!card) return true;
  return card.dueAt <= now;
}

/**
 * Đánh giá một thẻ Leitner. Trả về progress mới + số XP cộng thêm.
 * - Chưa thuộc: box 0, ôn lại sau 10 phút, 0 XP.
 * - Đã thuộc: +2 XP CHỈ khi thẻ đến hạn; box+1 (tối đa 5), hẹn lịch theo box mới.
 *   Thẻ chưa đến hạn mà vẫn đánh "Đã thuộc" thì không đổi box/lịch, không +XP.
 */
export function reviewCard(
  p: Progress,
  wordId: string,
  known: boolean,
  now = Date.now(),
): { progress: Progress; xpGain: number } {
  const card = p.cards[wordId];
  const withReview = { ...p, reviews: (p.reviews ?? 0) + 1 };
  if (!known) {
    return {
      progress: {
        ...withReview,
        cards: { ...p.cards, [wordId]: { box: 0, dueAt: now + BOX_INTERVAL_MS[0] } },
      },
      xpGain: 0,
    };
  }
  const due = !card || card.dueAt <= now;
  if (!due) return { progress: withReview, xpGain: 0 };
  const box = Math.min((card?.box ?? 0) + 1, 5);
  const next: Progress = {
    ...withReview,
    xp: p.xp + 2,
    learned: { ...p.learned, [wordId]: true },
    cards: {
      ...p.cards,
      [wordId]: { box, dueAt: now + BOX_INTERVAL_MS[box] },
    },
  };
  return { progress: touchStreak(next), xpGain: 2 };
}

/** Cập nhật streak khi học trong ngày (UTC): hôm nay nối tiếp hôm qua thì +1, cách ngày thì reset về 1. */
export function touchStreak(p: Progress): Progress {
  const today = todayKey();
  if (p.lastDay === today) return p;
  const y = new Date(Date.now() - 24 * 60 * 60 * 1000);
  const yesterday = utcKey(y);
  const streak = p.lastDay === yesterday ? p.streak + 1 : 1;
  return {
    ...p,
    lastDay: today,
    streak,
    longestStreak: Math.max(p.longestStreak ?? 0, streak),
    activity: { ...p.activity, [today]: (p.activity[today] ?? 0) + 1 },
  };
}
