# HeadScratch

Portfolio site for HeadScratch: websites and simple tools for small businesses, by Priyanshu.

**Live:** https://headscratch.vercel.app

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
- **New project:** add it to `projects` with screenshots in `public/images/`, set its `label` (demo, real or own product), then set `demo` on the matching service. `scores` is optional. Its case study page is created automatically at `/work/<slug>`.

- **Prices:** the "from" prices and what affects them are in `pricing`. Extras for existing websites are in `addOns`.
- **Small tools:** the wording, prices and example rows for the "Try a small version" tools are in `tries`.

## Deploy

```bash
npx vercel deploy --prod
```

The Vercel project `headscratch` is not connected to GitHub, so pushes do not deploy by themselves.

## Lighthouse (live site, mobile, 2026-12-16)

| Page | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| Home | 97 | 100 | 100 | 100 |
| Therapy with Dr. Adya | 99 | 100 | 100 | 100 |
| Mergyn | 99 | 100 | 100 | 100 |
| Laal Bahi | 97 | 100 | 100 | 100 |
| Kettle & Crumb | 97 | 100 | 100 | 100 |
