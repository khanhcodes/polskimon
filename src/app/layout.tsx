import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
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
  title: "PolskiMon — App học tiếng Ba Lan cho người Việt, từ con số 0",
  description:
    "App học tiếng Ba Lan cho người Việt, bắt đầu từ con số 0. 8 bài học, 128 từ vựng đời thường, 3 bài tổng kết — học từ vựng, nghe phát âm, ôn flashcard, làm bài kiểm tra. Miễn phí, học mọi lúc mọi nơi.",
  keywords: [
    "app học tiếng Ba Lan",
    "học tiếng Ba Lan",
    "học tiếng Ba Lan cho người Việt",
    "học tiếng Ba Lan từ đầu",
    "học tiếng Ba Lan online",
    "từ vựng tiếng Ba Lan",
    "phát âm tiếng Ba Lan",
    "PolskiMon",
  ],
  metadataBase: new URL("https://polskimon.vercel.app"),
  alternates: { canonical: "https://polskimon.vercel.app/" },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.ico", apple: "/apple-touch-icon.png" },
  openGraph: {
    title: "PolskiMon — App học tiếng Ba Lan cho người Việt, từ con số 0",
    description:
      "App học tiếng Ba Lan cho người Việt, bắt đầu từ con số 0. 8 bài học, 128 từ, flashcard, quiz và phát âm — miễn phí.",
    url: "https://polskimon.vercel.app/",
    siteName: "PolskiMon",
    locale: "vi_VN",
    type: "website",
    images: [
      {
        url: "https://polskimon.vercel.app/warsaw-banner.png",
        width: 1202,
        height: 420,
        alt: "PolskiMon — học tiếng Ba Lan từ con số 0",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PolskiMon — App học tiếng Ba Lan cho người Việt, từ con số 0",
    description:
      "App học tiếng Ba Lan cho người Việt, bắt đầu từ con số 0. 8 bài học, 128 từ, flashcard, quiz và phát âm — miễn phí.",
    images: ["https://polskimon.vercel.app/warsaw-banner.png"],
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "PolskiMon",
  url: "https://polskimon.vercel.app/",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Web",
  inLanguage: "vi",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "VND" },
  description:
    "App học tiếng Ba Lan cho người Việt, bắt đầu từ con số 0. 8 bài học, 128 từ vựng đời thường, 3 bài tổng kết — học từ vựng, nghe phát âm, ôn flashcard, làm bài kiểm tra.",
  author: { "@type": "Person", name: "Kaitlyn Nguyen", url: "https://khanhcodes.github.io/" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
