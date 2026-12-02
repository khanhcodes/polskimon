# PolskiMon — Học tiếng Ba Lan từ con số 0

Web app học tiếng Ba Lan cho người Việt, bắt đầu từ con số 0 (A0 → A1).
Giao diện tiếng Việt. MVP hiện có **3 bài học đầu** (45 từ/cụm từ), landing page
tương tác, dashboard, flashcard, quiz và tab phát âm.

> **Đây là MVP, chưa có backend.** Tiến độ (XP, chuỗi ngày, từ đã thuộc, điểm
> quiz) lưu trên trình duyệt của người dùng (localStorage). Chưa có đăng nhập,
> chưa có AI Tutor, chưa có DB. Đừng ghi khác đi khi giới thiệu app.

## Chạy local

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build production (Next.js)
npm start          # chạy bản production
```

## Deploy lên Vercel

Cách nhanh nhất (khuyên dùng):

1. Push repo này lên GitHub (hoặc GitLab / Bitbucket).
2. Vào [vercel.com/new](https://vercel.com/new) → Import repo → Framework
   Preset: **Next.js** → Deploy. Không cần biến môi trường.

Cách bằng CLI (cần đăng nhập Vercel 1 lần trên máy của bạn):

```bash
npm i -g vercel
vercel login
vercel link        # chọn / tạo project, framework Next.js
vercel --prod      # deploy production
```

`vercel.json` trong repo đã khai báo framework Next.js.

## Cấu trúc

```
src/
  app/
    layout.tsx     # fonts (Be Vietnam Pro / Lora / JetBrains Mono, subset vietnamese + latin-ext), metadata
    page.tsx       # shell: landing <-> app, điều hướng, tiến độ localStorage
    globals.css    # design tokens
  lib/
    data.ts        # 3 bài học (45 từ), 16 âm đặc biệt, FAQ
    speech.ts      # Web Speech API giọng pl-PL (giọng máy, không phải thu người thật)
    progress.ts    # XP / streak / localStorage
  components/
    BrandMark.tsx  # logo PolskiMon (bấm vào → landing page)
    Sidebar.tsx    # sidebar desktop + bottom nav mobile
    Landing.tsx    # landing tương tác: nghe thử, mini quiz 3 câu, lộ trình
    Dashboard.tsx  # tổng quan editorial, tiếp tục học, gợi ý, hoạt động 7 ngày
    LessonView.tsx # từ vựng + flashcard (2 lựa chọn) + quiz 10 câu
    Pronunciation.tsx
    WarsawHero.tsx # ảnh raster phố cổ Warsaw (public/warsaw-banner.png)
public/
  polskimon-logo.webp
  warsaw-banner.png  # ảnh Warsaw cắt từ ảnh người dùng gửi (1202×420)
```

## Quy tắc thiết kế (đã khóa — đừng đổi bừa)

- Màu: giấy ấm `#F7F5F0`, mực `#202522`, đỏ Ba Lan `#C8463B`, xanh rừng
  `#263B32`, sage `#A5B49D`, butter `#E8DDAE`. Không gradient tím-xanh, không
  glassmorphism.
- Font: tiêu đề tiếng Việt **Be Vietnam Pro Bold**, từ tiếng Ba Lan nổi bật
  **Lora** serif, body **Be Vietnam Pro**, số **JetBrains Mono**. Tất cả load
  với subset `vietnamese` + `latin-ext`. **KHÔNG** dùng Instrument Serif hay
  Playfair Display cho tiếng Việt (không có subset Vietnamese / nét mảnh khó
  đọc — đã gỡ ngày 2026-12-02).
- Layout desktop: sidebar trái, nội dung tối đa 1152px. Mobile: bottom nav.
- Bo góc thẻ/nút: **10px** (`--radius`), không dùng rounded-2xl. Dark theme theo
  `prefers-color-scheme` (nền tối `#191d1a`) qua biến trong `globals.css`.
- Flashcard chỉ 2 lựa chọn: **Đã thuộc / Chưa thuộc**. Đừng thêm lại 4 mức.
- Câu chào dashboard: **“Hôm nay học tiếp nhé”** (không dùng “Sẵn sàng cho
  buổi học hôm nay”).
- Logo: bấm vào logo/tên **PolskiMon.** luôn về landing page. Mở app mặc định
  là landing.
- Quiz: 10 câu/bài, đạt **60%** mới qua bài (+50 XP) và mở khóa bài tiếp theo.
  Câu đúng +10 XP, flashcard Đã thuộc +2 XP, 200 XP = 1 cấp.

## Nội dung 3 bài

- **Bài 1 — Chào hỏi & giới thiệu (A0):** Dzień dobry, Cześć, Dziękuję…
- **Bài 2 — Số đếm & hỏi giá, tuổi (A1):** jeden–sto, Ile to kosztuje?…
- **Bài 3 — Gia đình (A1):** mama, tata, siostra, brat, babcia…

## Lộ trình tiếp theo (chưa làm)

Deploy Vercel → mở rộng bài A1/A2 → đăng nhập → AI Tutor → module
Nghe/Nói/Đọc/Viết → Admin/CMS. Chi tiết đầy đủ trong
`~/workspace/polskimon-context.md`.
