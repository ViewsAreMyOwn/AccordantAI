@AGENTS.md

# Accordant AI Advisory — Site

Enterprise AI consultancy website for **Accordant AI Advisory** (UK). Built with Next.js 16 / React 19 / Tailwind v4, deployed to AWS Amplify, Neon Postgres backend.

---

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16.2 with App Router |
| Language | TypeScript 5 |
| Styling | Tailwind CSS v4 (CSS-based config — see below) |
| Fonts | Geist Sans / Geist Mono via `next/font/google` |
| Icons | lucide-react |
| Blog | MDX files via `next-mdx-remote/rsc` + `gray-matter` |
| Database | Neon Postgres via `@neondatabase/serverless` |
| Deployment | AWS Amplify (`output: 'standalone'`) |
| Path alias | `@/` resolves to the site root |

---

## Running locally

```bash
npm install
npm run dev        # http://localhost:3000 (or next available port)
```

**Required env vars** — create `.env.local` (gitignored):

```
DATABASE_URL=<neon-connection-string>
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

The DB schema is in `scripts/init-db.mjs`. Run once per fresh database:

```bash
node scripts/init-db.mjs
```

Tables created: `contact_submissions`, `newsletter_subscribers`.

---

## Tailwind v4 — critical differences

This project uses **Tailwind v4**, which has a CSS-based configuration, not `tailwind.config.ts`.

All brand tokens are defined in `app/globals.css` inside `@theme {}`:

```css
@theme {
  --color-navy:       #07111F;
  --color-oxford:     #10243A;
  --color-slate-brand:#334155;
  --color-mist:       #F5F7FA;
  --color-cloud:      #E8EEF5;
  --color-signal:     #2F80ED;
  --color-cyan:       #04C6F5;  /* primary accent */
  --color-gold:       #C9A227;
}
```

These auto-generate canonical utility classes: `bg-navy`, `text-cyan`, `border-cloud`, etc.

**Rules:**
- Never use arbitrary hex values like `text-[#04C6F5]` — always use the canonical class.
- Use `shrink-0` not `flex-shrink-0` (v4 canonical form).
- Use `bg-linear-to-r` not `bg-gradient-to-r` (v4 canonical form).
- Do not edit or create `tailwind.config.ts` — it is not used.

---

## Project structure

```
app/
  layout.tsx              Root layout — Nav + Footer wrap all pages
  page.tsx                Homepage (hero, stats, services grid, why section, insights preview, CTA)
  globals.css             Tailwind v4 @theme + base styles
  about/page.tsx          About page
  services/page.tsx       Six service cards with deliverables
  contact/
    page.tsx              Contact page layout
    ContactForm.tsx       'use client' form using useActionState
  insights/
    page.tsx              Blog index
    [slug]/page.tsx       Individual post — uses MDXRemote
  api/newsletter/route.ts POST handler for newsletter signup
  sitemap.ts              Auto-generated XML sitemap
  robots.ts               robots.txt
  opengraph-image.tsx     Dynamic OG image (next/og)
  not-found.tsx           404 page

components/
  Nav.tsx                 Sticky nav, 'use client', h-20, logo at h-12
  Footer.tsx              Newsletter strip + links + LinkedIn SVG (inline — not from lucide)
  ParticleNetwork.tsx     Canvas particle network for hero — 'use client'

lib/
  db.ts                   Lazy-init Neon sql() helper (safe for build-time)
  insights.ts             getAllInsights() / getInsight(slug) — reads MDX from disk
  utils.ts                cn() className helper

content/insights/         MDX blog posts (frontmatter + markdown body)

actions/
  contact.ts              Server action — validates with Zod, inserts to Neon

scripts/
  init-db.mjs             One-shot DB schema initialisation
```

---

## Brand and visual conventions

- **Background sections:** alternate `bg-navy`, `bg-oxford`, `bg-mist`, `bg-white`.
- **Dark sections** use `text-white`, `text-white/70`, `text-white/60` for hierarchy.
- **Light sections** use `text-navy` (headings), `text-slate-brand` (body).
- **Accent:** `text-cyan`, `bg-cyan`, `border-cyan` — primary interactive colour.
- **CTA buttons:** `bg-cyan hover:bg-cyan/90 text-navy font-semibold rounded` (primary), `border border-white/30 hover:border-white/60 text-white` (ghost).
- **Cards on dark:** `bg-white/5 rounded-lg border border-white/10`.
- **Cards on light:** `bg-white rounded-lg border border-cloud` or `bg-mist rounded-lg`.
- **No "eyebrow" labels** — do not add small uppercase tracking-widest labels above section headings (e.g. `<p className="text-cyan text-xs font-semibold tracking-widest uppercase">`). They look AI-generated. Exception: category chips on blog cards are kept.

---

## Images and logos

- **Logo:** `public/logo.png` — 2000×500px RGBA. Render with plain `<img>` at `h-12 w-auto` (nav) / `h-10 w-auto` (footer). No CSS filter — preserve original colours.
- **Hero background:** Unsplash URL loaded with a plain `<img aria-hidden>` tag (not `next/image`) to avoid the optimisation proxy adding load delay in dev. `loading="eager"`.
- **LinkedIn icon:** inline SVG in `Footer.tsx` — lucide-react removed the `Linkedin` named export.

---

## Adding a blog post

Create a new `.mdx` file in `content/insights/` with this frontmatter:

```mdx
---
title: 'Your post title'
excerpt: 'One or two sentence summary shown in cards and meta description.'
date: '2025-MM-DD'
category: 'AI Strategy'   # AI Strategy | Governance | Microsoft Copilot | Regulation | Adoption
author: 'Accordant AI Advisory'
readingTime: 5
---

Post body in markdown...
```

No other steps needed — `getAllInsights()` reads the directory at build time.

---

## Contact form flow

1. `app/contact/ContactForm.tsx` — client component, `useActionState(submitContact, null)`
2. `actions/contact.ts` — server action, Zod validation, inserts to `contact_submissions` table
3. `app/api/newsletter/route.ts` — POST handler for footer newsletter form, inserts to `newsletter_subscribers`

---

## Deployment (AWS Amplify)

Config is in `amplify.yml`. Build command: `npm ci && npm run build`. Output from `.next/`.

**Set these env vars in the Amplify console before first build:**
- `DATABASE_URL` — Neon connection string (with `sslmode=require`)
- `NEXT_PUBLIC_SITE_URL` — e.g. `https://accordantai.co.uk`

The `next.config.ts` sets `output: 'standalone'` and security headers on all routes.

---

## Key gotchas

- **`lib/db.ts` uses a lazy getter** — do not call `neon()` at module scope or the build will throw when `DATABASE_URL` is absent during static generation.
- **`ParticleNetwork` must be `'use client'`** — it uses canvas + requestAnimationFrame. The canvas has `pointer-events: none` so clicks pass through to hero CTAs.
- **OG image route** is at `app/opengraph-image.tsx` using `next/og` `ImageResponse` — edge runtime, no Node APIs.
- **`generateStaticParams`** in `app/insights/[slug]/page.tsx` pre-renders all blog posts at build time.
