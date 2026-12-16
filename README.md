# HeadScratch

Portfolio site for HeadScratch: custom websites, apps and tools for small businesses, by Priyanshu.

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
- **New project:** add it to `projects` with screenshots in `public/images/`, set its `label` (demo, real or own product), then set `links` on the matching service. `onLine: true` hangs it from the line at the top; four fit. `scores` is optional. Its case study page is created automatically at `/work/<slug>`.
- **Pages for one kind of business:** `audiences` makes `/for/clinics`, `/for/cafes`, `/for/guesthouses`, `/for/shops`, `/for/classes` and `/for/app-ideas`. Link to the right one when you write to a business.

- **Prices:** the "from" prices and what affects them are in `pricing`. Extras for existing websites are in `addOns`.
- **Small tools:** the wording, prices and example rows for the "Try a small version" tools are in `tries`.

## Free website check-up

`/check` opens a public page, reads its code and marks 12 things. `/check?url=example.com` links straight to a result.

- `src/lib/check/address.ts` decides which addresses may be opened. `open.ts` fetches the page and refuses private network addresses at every step. `analyse.ts` marks it.
- The wording is in `check` in `site.ts`. Run `npm test` after changing any of it.

## Copy for freelance sites

Upwork and others don't allow contact details before a contract. Building with `NEXT_PUBLIC_FOR_BIDS=1` leaves out the phone number, email, prices and contact form, hides the site from search engines, and opens the demos with `?plain`, which hides their contact links. It's published at https://headscratch-work.vercel.app, a second Vercel project called `headscratch-work`.

## Deploy

```bash
npx vercel deploy --prod
```

To publish the copy for freelance sites, set `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID` to the `headscratch-work` project (`npx vercel project inspect headscratch-work` shows the ID), then run the same command with `--build-env NEXT_PUBLIC_FOR_BIDS=1`. Publish both after every change.

The Vercel project `headscratch` is not connected to GitHub, so pushes do not deploy by themselves.

## Lighthouse (live site, mobile, 2026-12-16)

| Page | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| Home | 97 | 100 | 100 | 100 |
| Therapy with Dr. Adya | 99 | 100 | 100 | 100 |
| Mergyn | 99 | 100 | 100 | 100 |
| Laal Bahi | 97 | 100 | 100 | 100 |
| Kettle & Crumb | 97 | 100 | 100 | 100 |
