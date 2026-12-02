// PolskiMon — phát âm bằng Web Speech API (giọng pl-PL).
// LƯU Ý TRUNG THỰC: đây là giọng đọc máy trên thiết bị của người dùng,
// KHÔNG phải bản thu của người bản xứ. Không bao giờ ghi khác đi trong UI.

export function supportsSpeech(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function speak(text: string): boolean {
  if (!supportsSpeech()) return false;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "pl-PL";
    u.rate = 0.88; // khớp artifact
    const voices = window.speechSynthesis.getVoices();
    const pl = voices.find((v) => v.lang?.toLowerCase().startsWith("pl"));
    if (pl) u.voice = pl;
    window.speechSynthesis.speak(u);
    return true;
  } catch {
    return false;
  }
}
