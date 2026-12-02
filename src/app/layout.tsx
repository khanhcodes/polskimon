import type { Metadata } from "next";
import "./globals.css";

// Fonts khóa theo context — tự host qua Fontsource (không gọi Google Fonts
// lúc build, build được cả khi không có mạng ra Google).
// Be Vietnam Pro: tiêu đề + body (thiết kế cho tiếng Việt).
// Lora: từ tiếng Ba Lan nổi bật (serif dễ đọc, hỗ trợ Latin Extended).
// JetBrains Mono: số liệu. KHÔNG dùng Instrument Serif / Playfair Display
// cho tiếng Việt (không có subset Vietnamese / nét mảnh khó đọc).
// Mỗi file <weight>.css của Fontsource đã gồm đủ subset vietnamese +
// latin + latin-ext.
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource/be-vietnam-pro/700.css";
import "@fontsource/be-vietnam-pro/800.css";
import "@fontsource/lora/400.css";
import "@fontsource/lora/500.css";
import "@fontsource/lora/600.css";
import "@fontsource/lora/700.css";
import "@fontsource/lora/400-italic.css";
import "@fontsource/lora/600-italic.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/700.css";

export const metadata: Metadata = {
  title: "PolskiMon — Học tiếng Ba Lan từ con số 0",
  description:
    "Học tiếng Ba Lan từ con số 0, cho người Việt. 3 bài đầu: chào hỏi, số đếm, gia đình — từ vựng, flashcard, kiểm tra và phát âm.",
  openGraph: {
    title: "PolskiMon — Học tiếng Ba Lan từ con số 0",
    description:
      "Học tiếng Ba Lan từ con số 0, cho người Việt. 3 bài đầu, flashcard, quiz và phát âm.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
