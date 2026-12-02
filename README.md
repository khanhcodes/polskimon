# PolskiMon

Learn Polish from zero, in Vietnamese. A free web app for Vietnamese beginners: everyday vocabulary, pronunciation, flashcards, quizzes, and review checkpoints.

**Live:** https://polskimon.vercel.app/

## Screenshots

![Landing page](docs/screenshots/landing.png)
![Dashboard](docs/screenshots/dashboard.png)
![Lesson](docs/screenshots/lesson.png)
![Quiz](docs/screenshots/quiz.png)

## Features

- **8 lessons (A0–A1), 128 words** — everyday vocabulary: greetings, numbers, family, time, food, directions, home, health
- **3 review checkpoints** — 10 exercises each: sentence building, fill-in-the-correct-form, choose-the-correct-sentence
- **Flashcards with spaced repetition** — just two choices: known or still learning
- **Quizzes** — 10 questions per lesson; score 60%+ to unlock the next step
- **Pronunciation** — the 16 Polish sounds Vietnamese learners mix up most, with audio
- **Progress** — XP, levels, and streaks, saved in your browser
- **Interactive landing page** — try a mini-quiz and explore the roadmap before starting

## Tech

- Next.js 14 (App Router), TypeScript, Tailwind CSS
- Self-hosted fonts (Be Vietnam Pro, Lora, JetBrains Mono) with full Vietnamese support
- No backend yet — progress lives in localStorage
- Deployed on Vercel

## How it's built

**Frontend** — Next.js 14 (App Router) + React + TypeScript + Tailwind CSS. All screens are React components in `src/components/`; lesson content lives in `src/lib/data.ts`; the unlock path and XP rules in `src/lib/progress.ts`.

**Backend** — none yet. No API routes, no database. Progress (XP, streaks, known words, quiz scores) is stored in the browser's localStorage, so it stays on one device. The next step is a real backend — accounts + a database (Postgres/Prisma) — so progress syncs everywhere.

## Run locally

```bash
npm install
npm run dev
```

## Roadmap

More A1/A2 lessons → accounts → AI tutor → Listening / Speaking / Reading / Writing → admin & CMS.

Made by [K](https://khanhcodes.github.io/)
