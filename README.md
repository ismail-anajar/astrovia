<div align="center">
  <img src="public/assets/img/logo/astrovia-logo.png" alt="Astrovia logo" width="260" />
  <h1>Astrovia</h1>
  <p>A creative agency website for brands that want to stand out.</p>

  <p>
    <a href="https://nextjs.org"><img src="https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs&logoColor=white" alt="Next.js 16" /></a>
    <a href="https://react.dev"><img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" alt="React 19" /></a>
    <a href="https://www.typescriptlang.org"><img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" alt="TypeScript 5" /></a>
    <a href="https://sass-lang.com"><img src="https://img.shields.io/badge/Sass-1.97-CC6699?logo=sass&logoColor=white" alt="Sass" /></a>
  </p>
</div>

---

Astrovia is a responsive, animation-rich marketing site for a creative agency. It includes a hero, services, portfolio, team, FAQ, and contact pages, with GSAP-powered motion, smooth scrolling, and a custom cursor. Services replace the older static detail pages with structured, admin-editable detail content stored in PostgreSQL.

## Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Routes](#routes)
- [Admin area](#admin-area)
- [Customization](#customization)
- [Deployment](#deployment)
- [Built by](#built-by)

## Features

- Responsive, mobile-first layout
- Animated hero, scroll effects, and smooth scrolling
- Custom cursor and interactive portfolio gallery
- Service, team, and portfolio detail pages
- Structured service-page editor in the admin: hero, banner, process, offerings, FAQ, closing CTA, and SEO fields
- Admin editors for the home page (hero, about, services/portfolio headings, CTAs, gallery), the about page (hero, project strip, approach, team, history), and the site footer/social links
- Off-canvas navigation and search panel
- Client-side validated contact form that sends inquiries through Resend
- Hidden admin area for services, team, portfolio, FAQs, and inquiries with two-step authentication and image uploads
- Per-page metadata, canonical URLs, Open Graph/Twitter cards, JSON-LD structured data, `sitemap.xml`, `robots.txt`, and a generated social image
- `llms.txt` and `llms-full.txt` knowledge files for AI search and assistant crawlers

## Tech Stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack), React 19 |
| Language | TypeScript 5 |
| Styling | Sass/SCSS, Bootstrap 5, Font Awesome Pro, Tailwind CSS in the admin |
| Admin UI | Base UI, shadcn-style components, Lucide icons |
| Data | Prisma 7 + Neon PostgreSQL |
| Animation | GSAP + ScrollSmoother, Swiper, Framer Motion |
| Forms | React Hook Form, React Toastify |
| Uploads | UploadThing (admin images converted to WebP in the browser) |
| Email | Resend |
| Media | Next Image, React Photo View |
| Fonts | Inter and Jost via `next/font`, Sequel Sans locally |

## Getting Started

**Prerequisites:** Node.js 20.9+ and npm.

```bash
git clone git@github.com:ismail-anajar/astrovia.git
cd astrovia
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment variables

The contact form sends email through [Resend](https://resend.com). Create a `.env` file (or copy `.env.example`) and set:

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Neon PostgreSQL pooled connection used by Prisma at runtime. |
| `UPLOADTHING_TOKEN` | Server-side UploadThing token used by the admin image uploads. |
| `SEED_ADMIN_EMAIL` | Email for the single admin account created by `npx prisma db seed`. |
| `SEED_ADMIN_PASSWORD` | Password for the admin account (at least 12 characters). |
| `RESEND_API_KEY` | Server-side API key from [Resend API keys](https://resend.com/api-keys). |
| `CONTACT_TO_EMAIL` | Inbox that receives contact-form submissions (for example `astroviaagency@gmail.com`). |
| `CONTACT_FROM_EMAIL` | Sender, for example `Astrovia Website <noreply@astrovia.agency>`. The domain must be verified in Resend. |
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL, for example `https://astrovia.agency`. Used by metadata, sitemap, robots, and structured data. |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Optional Google Search Console verification token. |
| `NEXT_PUBLIC_BING_SITE_VERIFICATION` | Optional Bing Webmaster Tools verification token. |

To test before verifying a domain, use `Astrovia Website <onboarding@resend.dev>` as the sender and the email address on your Resend account as the recipient.

## Available Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run start` | Runs the production build |
| `npm run lint` | Runs ESLint |
| `npx tsc --noEmit` | Type-checks the project |
| `npm run clean` | Removes `node_modules`, `.next`, and lockfiles (Unix shells only) |

## Project Structure

```text
src/
├── app/          App Router pages, layouts, API routes, and global styles
├── components/   Page sections, admin UI, and reusable components
├── layouts/      Headers, footers, and shell components
├── data/         Seed-source content and data for unused template sections
├── emails/       HTML email templates
├── generated/    Generated Prisma client (do not edit by hand)
├── hooks/        GSAP, cursor, menu, and scroll hooks
├── lib/          Content queries, auth, SEO/schema, and shared helpers
├── provider/     Client-side app providers
├── svg/          Icon components
├── types/        Shared TypeScript types
└── utils/        Small helpers

public/
└── assets/       Images, fonts, CSS, and template SCSS
```

## Routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about-us` | About |
| `/services` | Services |
| `/services/[slug]` | Service detail, rendered from admin-managed content |
| `/portfolio` | Portfolio |
| `/portfolio/[slug]` | Project detail |
| `/team` | Team |
| `/team-details/[id]` | Team member detail |
| `/faq` | FAQ |
| `/contact` | Contact |
| `/404` | Error page (noindex) |
| `/sitemap.xml` | Generated sitemap |
| `/robots.txt` | Generated robots policy |
| `/llms.txt` | Short AI-readable company brief |
| `/llms-full.txt` | Expanded AI-readable company brief |
| `/og` | Generated 1200×630 social image |

## Admin area

The admin is never linked from the public site. Its entry point is `/admin-access`:

| Route | Purpose |
| --- | --- |
| `/admin-access` | First step: email and password. |
| `/admin-access/verify` | Second step: the 6-digit code sent by email. |
| `/admin/*` | Dashboard, home page, about page, footer/social links, services, team, portfolio, FAQs, and inquiries. |

Sign-in uses two factors. The password is verified first; then Resend emails a one-time 6-digit code that expires after 10 minutes, can be used once, allows five attempts, and is rate-limited per account. Without a valid session, every `/admin/*` URL returns a real 404 instead of redirecting, so the panel stays invisible to visitors. Sessions are `httpOnly` cookies backed by the `AdminSession` table.

The admin manages the public site's content. Home page sections (hero title, description, buttons, gallery, about intro/CTA/features, and the services and portfolio headings/CTAs) are edited at `/admin/home-page`. About page content (hero, project strip, approach features and capabilities, team section, and history collage) is edited at `/admin/about-page`. Footer copy, contact details, quick links, legal links, and social profiles (used in the footer, home hero, off-canvas menus, and Organization `sameAs` schema). All three editors fall back to `src/data/home-page-data.ts`, `src/data/about-page-data.ts`, and `src/data/site-settings-data.ts` until the first save. Services have a two-column editor: basics, cover image, publish state, and a structured detail-page editor with hero, banner, process, offerings, FAQ, closing CTA, and SEO sections. The services table also has an inline publish switch for taking a service live or back to draft without opening the editor. Detail sections are stored as JSON in `Service.detailContent`; public service pages read that database content and its uploaded image URLs. Missing or invalid detail content is reported rather than replaced with static copy. Uploads are compressed to WebP in the browser and stored through UploadThing.

Before using the admin:

```bash
npx prisma db push
npx prisma db seed
```

This database has no Prisma migration history, so `npx prisma migrate deploy` is not the workflow here. The SQL file under `prisma/migrations/` records the detail-content columns for reference.

`SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD`, `RESEND_API_KEY`, and `CONTACT_FROM_EMAIL` must be set. The Resend sender domain must be verified; while testing, `onboarding@resend.dev` can only send to the email address on the Resend account.

To seed or refresh only the five portfolio case studies without rerunning the other seed data, run `npm run db:seed:portfolio`. It uploads their cover and gallery images to UploadThing and stores the uploaded URLs with each project's details. This command requires `DATABASE_URL` and `UPLOADTHING_TOKEN`; repeated runs reuse matching uploads.

To seed the six service detail pages without rerunning the other seed data, run `npm run db:seed:services`. It fills missing detail content from the service seed data, preserves details already saved in the database, uploads local service cover/detail images to UploadThing, and stores their URLs and keys in the database. It requires `DATABASE_URL` and `UPLOADTHING_TOKEN`; repeated runs reuse matching uploads.

## Customization

- **Content** — manage the home page, footer, social links, services, team, portfolio projects, FAQs, and inquiries in `/admin`. Public content is read from the database through `src/lib/content.ts` with static fallbacks in `src/data/`; `src/data/service-details-data.ts` is used as seed input for missing service records.
- **Navigation** — edit `src/data/MenuRenderer/menu-light.ts`.
- **Styles** — global styles live in `src/app/globals.scss`; theme, component, and layout partials live in `public/assets/scss/`.
- **Metadata** — page titles and descriptions are defined in each `page.tsx` or `layout.tsx` with the `pageMetadata` helper in `src/lib/seo.ts`. Business details live in `src/config/site.ts`; structured data builders live in `src/lib/schema.ts`.
- **Forms** — the contact form posts to `src/app/api/contact/route.ts`, which sends the inquiry through Resend. Set `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` to control the recipient and sender.

## SEO and AI discoverability

The site ships with the technical foundation search engines and LLM products need:

- **Canonical metadata** — every route has a unique title, description, canonical URL, Open Graph image, and Twitter card. Shared defaults live in `src/lib/seo.ts`.
- **Structured data** — Organization, ProfessionalService, WebSite, WebPage, Service, FAQPage, CreativeWork, Person, ItemList, and BreadcrumbList JSON-LD are generated from the shared content layer and database-backed page records. See `src/lib/schema.ts`.
- **Crawl files** — `src/app/sitemap.ts` and `src/app/robots.ts` generate `/sitemap.xml` and `/robots.txt`. The robots policy explicitly allows major AI crawlers (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended, and others).
- **LLM knowledge files** — `/llms.txt` is a short, link-rich brief; `/llms-full.txt` contains expanded service, process, FAQ, and case-study details. Both are generated from the shared content layer by `src/lib/llms.ts`.
- **Social image** — `/og` generates a branded 1200×630 card with `next/og`. Service pages use their own cover in `public/assets/img/og/services/`, and project pages use their project cover in `public/assets/img/og/projects/`, so shared links never fall back to the generic card. Regenerate those files if the source image changes.
- **Entity consistency** — name, description, email, location, services, and social profiles come from `src/config/site.ts`. Update that file when business details change.
- **Internal linking** — navigation and footer links point at canonical routes, and legacy template URLs permanently redirect in `next.config.ts`.

### After launch

Technical SEO gets a site indexed; it cannot guarantee the #1 result. To compete for a top position and earn LLM citations:

1. Verify the domain in [Google Search Console](https://search.google.com/search-console) and [Bing Webmaster Tools](https://www.bing.com/webmasters), then submit `/sitemap.xml`.
2. Add real social profiles to `siteConfig.social` so Organization schema can publish `sameAs` links.
3. Add the confirmed phone number and postal address to `siteConfig` and create a Google Business Profile if the studio serves a local market.
4. Replace the remaining placeholder team and testimonial content with real people, roles, and client quotes. E-E-A-T signals come from verifiable experience.
5. Publish useful, original content regularly: case studies, process explainers, pricing guidance, and comparison articles that answer the questions buyers actually search for.
6. Earn mentions and links from industry directories, design galleries, client sites, press, and podcasts. LLMs learn entities from corroborating sources, not from metadata alone.
7. Track queries in Search Console and rework pages whose titles or descriptions underperform.

## Deployment

The project is ready for [Vercel](https://vercel.com/new). Import the repository, keep the default Next.js settings, and deploy. Add `DATABASE_URL`, `UPLOADTHING_TOKEN`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, `SEED_ADMIN_EMAIL`, and `SEED_ADMIN_PASSWORD` to the project's environment variables. Also set `NEXT_PUBLIC_SITE_URL` to the production domain, then run `npx prisma db push` and `npx prisma db seed` once against the production database.

For a Node.js host:

```bash
npm run build
npm run start
```

## Built by

Designed and built by Astrovia Agency.
