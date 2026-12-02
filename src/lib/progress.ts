// PolskiMon — tiến độ lưu trên trình duyệt (localStorage). MVP: chưa có backend/auth.
// XP: câu quiz đúng +10, flashcard Đã thuộc (khi đến hạn) +2, qua bài +50.
// Level: 200 XP / cấp. Quiz đạt 60% mới qua bài và mở khóa bài tiếp theo.

export interface Progress {
  xp: number;
  learned: Record<string, true>; // wordId -> đã thuộc
  bestScore: Record<string, number>; // lessonId (number) hoặc checkpointId (string) -> % cao nhất
  completed: (number | string)[]; // lessonId / checkpointId đã qua (đạt ≥60%)
  quizzesTaken: number;
  lastDay: string; // YYYY-MM-DD lần học gần nhất
  streak: number;
  activity: Record<string, number>; // YYYY-MM-DD -> phút (ước lượng theo lượt học)
}

const KEY = "polskimon-progress-v1";

export const emptyProgress: Progress = {
  xp: 0,
  learned: {},
  bestScore: {},
  completed: [],
  quizzesTaken: 0,
  lastDay: "",
  streak: 0,
  activity: {},
};

export function loadProgress(): Progress {
  if (typeof window === "undefined") return emptyProgress;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return emptyProgress;
    return { ...emptyProgress, ...JSON.parse(raw) };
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

export function todayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate(),
  ).padStart(2, "0")}`;
}

export function levelFor(xp: number): number {
  return Math.floor(xp / 200) + 1;
}

export function xpIntoLevel(xp: number): number {
  return xp % 200;
}

/** Cập nhật streak khi học trong ngày: hôm nay nối tiếp hôm qua thì +1, cách ngày thì reset về 1. */
export function touchStreak(p: Progress): Progress {
  const today = todayKey();
  if (p.lastDay === today) return p;
  const y = new Date();
  y.setDate(y.getDate() - 1);
  const yesterday = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, "0")}-${String(
    y.getDate(),
  ).padStart(2, "0")}`;
  return {
    ...p,
    lastDay: today,
    streak: p.lastDay === yesterday ? p.streak + 1 : 1,
    activity: { ...p.activity, [today]: (p.activity[today] ?? 0) + 1 },
  };
}
