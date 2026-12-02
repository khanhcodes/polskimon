# PolskiMon — Học tiếng Ba Lan từ con số 0

Web app học tiếng Ba Lan cho người Việt, bắt đầu từ con số 0 (A0 → A1).
Giao diện tiếng Việt. Hiện có **8 bài học** (128 từ/cụm từ) **+ 3 bài tổng kết**
(checkpoint, 10 bài tập khó hơn mỗi bài: đặt câu, điền dạng đúng, chọn câu
đúng ngữ pháp), landing page tương tác, dashboard, flashcard, quiz và tab
phát âm. Lộ trình (PATH): Bài 1, 2, 3, Tổng kết 1, Bài 4, 5, 6, Tổng kết 2,
Bài 7, 8, Tổng kết cuối — đạt 60% mới mở mục tiếp theo.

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
    data.ts        # 8 bài học (128 từ), 3 bài tổng kết (30 bài tập), PATH lộ trình, 16 âm đặc biệt, FAQ
    speech.ts      # Web Speech API giọng pl-PL (giọng máy, không phải thu người thật)
    progress.ts    # XP / streak / localStorage
  components/
    BrandMark.tsx  # logo PolskiMon (bấm vào → landing page)
    HeaderLinks.tsx # link tác giả 'Made by K' (text trơn, không viền → khanhcodes.github.io) + Donate me (PayPal)
    Sidebar.tsx    # sidebar desktop + bottom nav mobile
    Landing.tsx    # landing tương tác: nghe thử, mini quiz 3 câu, lộ trình 11 mục
    Dashboard.tsx  # tổng quan editorial, tiếp tục học, gợi ý, hoạt động 7 ngày
    LessonView.tsx # từ vựng + hội thoại + flashcard (2 lựa chọn) + quiz 10 câu
    LessonVisual.tsx # hình "Nhìn & nhớ": đồng hồ, thực đơn, sơ đồ chỉ đường, sơ đồ căn hộ, cơ thể
    CheckpointView.tsx # bài tổng kết: đặt câu, điền dạng đúng, chọn câu đúng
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
- Quiz: 10 câu/bài, đạt **60%** mới qua bài và mở khóa mục tiếp theo trong
  lộ trình. Flashcard Đã thuộc (thẻ đến hạn) +2 XP, qua bài lần đầu +50 XP
  (qua lại mà điểm cao hơn +10 XP), 200 XP = 1 cấp.
- Header: link tác giả 'Made by K' (text trơn, không viền, không icon) → https://khanhcodes.github.io/
  (tab mới); nút **Donate me** → PayPal donations với business email
  kaitngkhanh@gmail.com (tab mới).
- Bài tổng kết: 10 bài tập (4 đặt câu ghép từ, 3 điền dạng đúng, 3 chọn câu
  đúng kèm giải thích); điền thiếu dấu Ba Lan vẫn tính đúng nhưng hiện đáp án
  chuẩn có dấu.

## Nội dung 8 bài + 3 bài tổng kết

- **Bài 1 — Chào hỏi & giới thiệu (A0)** · **Bài 2 — Số đếm & hỏi giá, tuổi (A1)**
  · **Bài 3 — Gia đình (A1)** · **Tổng kết 1** (sau Bài 3)
- **Bài 4 — Thời gian & một ngày của bạn (A1)** · **Bài 5 — Ăn uống & đi chợ (A1)**
  · **Bài 6 — Đi lại & hỏi đường (A1)** · **Tổng kết 2** (sau Bài 6)
- **Bài 7 — Nhà cửa & nơi ở (A1)** · **Bài 8 — Sức khoẻ & đi khám (A1)**
  · **Tổng kết cuối** (sau Bài 8)

## Lộ trình tiếp theo (chưa làm)

Deploy Vercel → mở rộng bài A1/A2 → đăng nhập → AI Tutor → module
Nghe/Nói/Đọc/Viết → Admin/CMS. Chi tiết đầy đủ trong
`~/workspace/polskimon-context.md`.
