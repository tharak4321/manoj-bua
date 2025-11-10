# Manoj BUA Estimator

A zero-dependency (no UI libraries) Next.js 14 app with Tailwind that calculates Built-Up Area (BUA) per floor with detailed step-by-step explanation.

## Local dev
```bash
pnpm i   # or npm i / yarn
pnpm dev # http://localhost:3000
```

## Deploy to Vercel
1. Push this repo to GitHub.
2. In Vercel, **New Project** → import the repo.
3. Framework preset: **Next.js**. No extra build env needed.
4. Build command: `next build` (auto). Output: `.vercel/output` (auto).
5. Deploy.

No shadcn or external UI deps required.
