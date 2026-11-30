# virajlande.vercel.app

Personal product portfolio for Viraj Lande — Next.js (App Router, static export) · Tailwind CSS v4 · Framer Motion · GA4.
The full brief is in [`CLAUDE.md`](./CLAUDE.md); outstanding content is in [`TODO.md`](./TODO.md).

## Editing content
All copy lives in **`src/content/site.ts`**; case studies live in **`src/content/case-studies/index.ts`**.

- `**bold**` renders bold.
- `[[TODO: …]]` shows an amber placeholder in `npm run dev` and is **hidden in production**. A block that is only a TODO disappears from the live site.
- `[[CONFIRM]]` flags draft copy that still needs sign-off (dev only).
- After editing, run `npm run todos` to refresh `TODO.md`.

## Commands
```bash
npm install
npm run dev      # http://localhost:3000 — placeholders visible
npm run build    # static export to ./out (also runs type-check)
npm run lint
npm run todos    # regenerate TODO.md
```

## Deploy (Vercel)
1. vercel.com → Add New → Project → import `Isildur66/viraj-portfolio` (framework: Next.js, defaults are fine).
2. Settings → Environment Variables → `NEXT_PUBLIC_GA_ID = G-XXXXXXXXXX` (Production). Redeploy.
3. Settings → Domains → `virajlande.vercel.app` (or a custom domain; then update `site.url`).

## Analytics events
`resume_download`, `contact_click`, `case_study_open`, `case_study_read_complete`, `section_view`, `outbound_click`,
`theme_toggle`, `email_copy` — see `src/lib/analytics.ts`. In dev they log to the console. GA runs under Consent Mode v2:
`analytics_storage` is denied until the visitor clicks Accept.
