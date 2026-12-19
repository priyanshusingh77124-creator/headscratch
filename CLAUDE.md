@AGENTS.md

# HeadScratch (portfolio)

## Goal
Priyanshu's freelance portfolio, trading as **HeadScratch**. It turns small-business owners into WhatsApp or email enquiries. It shows real projects as well as demos. Every demo project links back here. Unlike the demos, this is a real business site: real contact details only, never placeholders.

## Stack
- Next.js 16 (App Router, TypeScript, Turbopack), Tailwind CSS v4 (tokens in `@theme` in `src/app/globals.css`)
- No database or CMS. No animation or UI libraries. Client components only where something is interactive: the small tools in `src/components/tries/`, `MessageBuilder`, `HeroAsk`, `CheckUp`, `FloatingContact`, `Templates` and `LinkMaker`. Client components get their wording as props and import only types from `site.ts`, so phones don't download the whole file. `htmlparser2` reads pages for the check-up. Deployed on Vercel.
- Read `node_modules/next/dist/docs/` before using a Next API.

## Pages
- `/`: hero with work hanging from the line and a box to type a problem into, work, what HeadScratch makes (with one shop drawn three ways), services, a made-up night, check-up and add-ons, products, prices, how it goes, questions, contact and about
- `/for/[business]`: one page per entry in `audiences`, for linking to in cold messages
- `/check`: free website check-up. `/check?url=` is a shareable result. Only report what was really found.
- `/work/[slug]`: one case study per entry in `projects`
- `/templates`: the demos as starting points (`templates` in `site.ts`). A name box puts the visitor's business on every demo through `?for=&city=`, and "Make it yours" builds a WhatsApp or email brief. Prices come from `pricing.tiers`; a template without a `tier` says the price depends on the job.
- `/make-link`: private, noindex, not in the sitemap or menu, and a 404 in the copy for bids. Makes a preview link and an honest first message. Email leads; WhatsApp shows only once a number is typed, for people who have said yes (cold WhatsApp risks a block on the number clients use).

## Design direction: "rough work"
The rough-work margin of an Indian exam sheet: ballpoint on cool white paper, a pink margin rule, one highlighter.

| Token | Hex | Use |
|---|---|---|
| `paper` | `#F5F8FD` | Page background |
| `rule` | `#C9D5EE` | Ruled lines between rows and sections |
| `ink` | `#1F2FA8` | Links, buttons, the scribble, the work section |
| `night` | `#14183A` | Text |
| `pencil` | `#4A5078` | Secondary text |
| `margin` | `#E0457B` | The margin rule only, never text |
| `marker` | `#FFE14D` | Highlighter behind answers; buttons and text on `ink` only |

- **Type:** Familjen Grotesk for everything, 700 for headings. (Atkinson Hyperlegible was tried and dropped: its slashed zeros make prices look like code.)
- **Signature:** the hero scribble that untangles into a straight line, with finished projects hanging from it. It draws once on load and is the only animation. Keep everything else quiet.
- **One dark section:** the made-up night sits on `night`, with the margin rule in pink and times in `marker`.
- **One shop, three looks:** switched by radio buttons and CSS alone. Its colours are its own, on purpose. Nothing else on the site uses them.
- **Small tools:** some services have a small working version (`tryIt` in `site.ts`). They run in the browser, really compute their result, send nothing anywhere, and say they are pretend. Never fake a result.
- Services are problem and worked answer either side of the margin rule. No card grids, no all-caps labels, no arrows on links.

## Rules
- **Two copies:** `NEXT_PUBLIC_FOR_BIDS=1` builds the copy for Upwork and similar, which ban contact details before a contract. Publish both after every change (see README). After any change to contact details, build it and search `.next/static` and `.next/server/app` for the phone number and email.
- **All editable content lives in `src/data/site.ts`.** Empty contacts and profiles are not shown.
- **Honesty:** no invented clients, testimonials, numbers or prices. Prices are Priyanshu’s own "from" prices. Every project has a `label` saying whether it is a demo, a real project or Priyanshu’s own product. A service gets `links` only when that project is live.
- **Real clients:** show public pages only, never client data or reviews, and only with their permission.
- When a demo ships: add it to `projects`, set `links` on its service, add screenshots to `public/images/`.
- Mobile-first, Lighthouse 90+ on mobile, WCAG AA, one h1 per page.
- After every UI change: Playwright screenshots at 375, 768 and 1440 px, reviewed before calling a step done. Full-page captures restart the scribble, so check the hero in a normal viewport capture.
- Push after each commit (branch `main`). Never commit `.env*` files or secrets.
