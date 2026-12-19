# HeadScratch

Portfolio site for HeadScratch: custom websites, apps and tools for small businesses, by Priyanshu.

**Live:** https://headscratch.in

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

## Templates and preview links

`/templates` shows the demos as starting points, from `templates` in `src/data/site.ts`. A visitor types their business name and every demo opens with it (`?for=Sharma+Sweets&city=Lucknow`). Each demo's `PreviewFor` component swaps the made-up name and leaves its "this is a demo" lines alone.

`/make-link` is private: noindex, not in the sitemap and a 404 in the copy for bids. Type a business, pick a demo and it writes the preview link and a first message, sent by email, that says the details are made up and makes it easy to say no. WhatsApp appears only once a number is typed, for people who have already agreed to hear from you. See `../guides/OUTREACH_PLAYBOOK.md` for how to use it.

## Copy for freelance sites

Upwork and others don't allow contact details before a contract. Building with `NEXT_PUBLIC_FOR_BIDS=1` leaves out the phone number, email, prices and contact form, hides the site from search engines, and opens the demos with `?plain`, which hides their contact links. It's published at https://work.headscratch.in, a second Vercel project called `headscratch-work`.

## Deploy

```bash
npx vercel deploy --prod
```

To publish the copy for freelance sites, set `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID` to the `headscratch-work` project (`npx vercel project inspect headscratch-work` shows the ID), then run the same command with `--build-env NEXT_PUBLIC_FOR_BIDS=1`. Publish both after every change.

The Vercel project `headscratch` is not connected to GitHub, so pushes do not deploy by themselves.

## LinkedIn page

[linkedin.com/company/headscratch-in](https://www.linkedin.com/company/headscratch-in) (`headscratch` was taken). The site links to it from the contact section, and it is listed in `sameAs` and `/llms.txt`, so search engines and AI assistants can tell the two belong to the same business.

- Logo, banner and the HTML they were drawn from: `brand/linkedin/`. Re-render the PNGs from `logo.html` (800 × 800) and `banner.html` (2256 × 382) in a browser at that size.
- About text: `brand/linkedin/about.txt`. Posts, with the image and date for each: `brand/linkedin/posts.md`.
- The page speaks as HeadScratch. Keep founder announcements and personal profile links off it for now.

## Search engines and AI assistants

- **Words for search results:** `seo` in `src/data/site.ts` holds the home page title and description, the skills listed for search engines, and the opening of `/llms.txt`. Each business page has a plain `seoTitle`, so its heading can stay playful. When content really changes, update `seo.updated`, because it goes in the sitemap.
- **Structured data:** `src/lib/seo.ts` describes the business, Priyanshu, the services, prices, questions, case studies and the free check-up for Google and AI tools. It's built from `site.ts`, so it never says more than the pages do. Check it at https://validator.schema.org.
- **`/llms.txt`:** a plain summary of the site for AI assistants, also built from `site.ts`. The copy for bids leaves out contact details and prices.
- **Google Search Console:** the domain property `headscratch.in` is verified by a TXT record in GoDaddy DNS. Don't delete that record. Owners are Priyanshu’s personal Google account and headnscratcher@gmail.com.
- **Bing, ChatGPT search, Copilot and others:** after a deploy that adds or changes pages, tell IndexNow. The key file is in `public/`.

```bash
curl -X POST https://api.indexnow.org/indexnow -H "Content-Type: application/json" -d '{"host":"headscratch.in","key":"c5282dc8fd3089a8f87356e156682628","keyLocation":"https://headscratch.in/c5282dc8fd3089a8f87356e156682628.txt","urlList":["https://headscratch.in/"]}'
```

## Lighthouse (live site, mobile, 2026-12-19)

The home page scores 100 for performance, accessibility, best practices and SEO. The other rows are from 2026-12-16.

| Page | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| Home | 100 | 100 | 100 | 100 |
| Therapy with Dr. Adya | 99 | 100 | 100 | 100 |
| Mergyn | 99 | 100 | 100 | 100 |
| Laal Bahi | 97 | 100 | 100 | 100 |
| Kettle & Crumb | 97 | 100 | 100 | 100 |
