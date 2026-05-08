# Threads & Trends

Pakistan-made fashion — streetwear, office wear, and bespoke stitching.
Built with **Vite + React 18 + React Router v6 + Tailwind v4**.

## Quick start

```bash
npm install
npm run dev
```

## Build

```bash
npm run build      # outputs ./dist
npm run preview    # serves the production build locally
```

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import the repo at https://vercel.com/new.
3. Vercel auto-detects Vite. The included `vercel.json` enables SPA fallback so deep links and refresh work.
4. (Optional) set `VITE_ADMIN_WHATSAPP` in **Project → Settings → Environment Variables**.

## Project structure

```
src/
├── assets/         Static images (imported via ESM)
├── components/     Reusable UI
│   ├── layout/     Navbar, Footer
│   └── products/   ProductCard
├── context/        React Context providers (Cart)
├── data/           Static catalog & constants
├── pages/          Route-level pages (lazy-loaded)
├── styles/         Tailwind v4 entry (styles.css)
├── App.tsx         Router + layout
└── main.tsx        Entry point
```

## Environment

Copy `.env.example` to `.env` and adjust as needed. Only variables prefixed
with `VITE_` are exposed to the client.

## Notes

- Cart persists to `localStorage`.
- Checkout opens WhatsApp with a pre-filled order message (Cash on Delivery flow).
- All page components are lazy-loaded via `React.lazy` for fast initial paint.

After getting the code 
got to cmd
type npm i
npm run dev for running th website
