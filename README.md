# HeadScratch

Portfolio site for HeadScratch: websites and simple tools for small businesses, by Priyanshu.

## Stack

- Next.js 16 (App Router, TypeScript, Turbopack)
- Tailwind CSS v4, design tokens in `src/app/globals.css`
- No database or CMS: all content lives in `src/data/site.ts`

## Run it

```bash
npm install
npm run dev
```

## Edit it

Everything on the site is in `src/data/site.ts`.

- **Contacts:** `contact.whatsapp` (with country code), `contact.email` and `contact.profiles`. Anything left empty is not shown.
- **New project:** add it to `projects` with screenshots in `public/images/`, then set `demo` on the matching service. Its case study page is created automatically at `/work/<slug>`.

## Deploy

```bash
npx vercel deploy --prod
```

Set the WhatsApp number and email first: without them the site has no way to be contacted.

## Lighthouse (local production build, mobile, 2026-12-15)

| Page | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| Home | 90 | 100 | 100 | 100 |
| Case study | 99 | 100 | 100 | 100 |
