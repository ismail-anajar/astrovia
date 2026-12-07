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

Astrovia is a responsive, animation-rich marketing site for a creative agency. It includes a hero, services, portfolio, team, FAQ, and contact pages, with GSAP-powered motion, smooth scrolling, and a custom cursor.

## Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Routes](#routes)
- [Customization](#customization)
- [Deployment](#deployment)
- [Built by](#built-by)

## Features

- Responsive, mobile-first layout
- Animated hero, scroll effects, and smooth scrolling
- Custom cursor and interactive portfolio gallery
- Service, team, and portfolio detail pages
- Off-canvas navigation and search panel
- Client-side validated contact form that sends inquiries through Resend
- Per-page metadata for SEO

## Tech Stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack), React 19 |
| Language | TypeScript 5 |
| Styling | Sass/SCSS, Bootstrap 5, Font Awesome Pro |
| Animation | GSAP + ScrollSmoother, Swiper, Framer Motion |
| Forms | React Hook Form, React Toastify |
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
| `RESEND_API_KEY` | Server-side API key from [Resend API keys](https://resend.com/api-keys). |
| `CONTACT_TO_EMAIL` | Inbox that receives contact-form submissions (for example `astroviaagency@gmail.com`). |
| `CONTACT_FROM_EMAIL` | Sender, for example `Astrovia Website <noreply@astrovia.agency>`. The domain must be verified in Resend. |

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
├── app/          App Router pages, layouts, and global styles
├── components/   Page sections and reusable UI
├── layouts/      Headers, footers, and shell components
├── data/         Static content: portfolio, team, services, FAQ, etc.
├── emails/       HTML email templates
├── hooks/        GSAP, cursor, menu, and scroll hooks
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
| `/service-details` | Service details |
| `/service-details/[id]` | Service detail |
| `/portfolio` | Portfolio |
| `/portfolio/[slug]` | Project detail |
| `/team` | Team |
| `/team-details` | Team member |
| `/team-details/[id]` | Team member detail |
| `/faq` | FAQ |
| `/contact` | Contact |
| `/404` | Error page |

## Customization

- **Content** — update the files in `src/data/` and the page sections in `src/components/`.
- **Navigation** — edit `src/data/MenuRenderer/menu-light.ts`.
- **Styles** — global styles live in `src/app/globals.scss`; theme, component, and layout partials live in `public/assets/scss/`.
- **Metadata** — page titles and descriptions are defined in each `page.tsx` or `layout.tsx`.
- **Forms** — the contact form posts to `src/app/api/contact/route.ts`, which sends the inquiry through Resend. Set `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` to control the recipient and sender.

## Deployment

The project is ready for [Vercel](https://vercel.com/new). Import the repository, keep the default Next.js settings, and deploy. Add `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` to the project's environment variables.

For a Node.js host:

```bash
npm run build
npm run start
```

## Built by

Designed and built by Astrovia Agency.
