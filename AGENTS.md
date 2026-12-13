# AGENTS.md

Astrovia is a Next.js 16 App Router marketing site (React 19, strict TypeScript, SCSS) built by Astrovia Agency. Expect unused template code and a few broken imports.

## Commands

- Use npm (`package-lock.json` is present): `npm install`, `npm run dev`, `npm run lint`, `npm run build`.
- `npx tsc --noEmit` is the only typecheck; there is no npm script for it.
- No tests, test runner, CI, Prettier, or pre-commit hooks.
- `npm run clean` uses `rm -rf`; it fails in the default Windows npm shell.

Baseline before your changes: `npm run lint`, `npx tsc --noEmit`, and `npm run build` pass.

## Routes and layouts

- Routes are in `src/app`; route-group names are not in URLs. Live public routes: `/`, `/about-us`, `/contact`, `/services`, `/services/[slug]`, `/team`, `/team-details`, `/team-details/[slug]`, `/faq`, `/portfolio`, `/portfolio/[slug]`, `/portfolio-details`, `/service-details`, `/404`. Unknown URLs use `src/app/not-found.tsx`.
- Admin routes live under `src/app/(admin)/admin`: `/admin-access`, `/admin-access/verify`, and protected `/admin/*` pages for dashboard, services, team, portfolio, FAQs, and inquiries. `/admin` is the dashboard when authenticated; unauthenticated requests redirect to `/admin-access` (public `/admin/*` URLs render a 404).
- `src/app/layout.tsx` already renders the whole shell: providers, cursor, smooth-scroll wrapper, `PageHeader`, and `CreativeAgencyFooter`.
- Most `(light)` section layouts (`about-us`, `contact`, `services`, `team`, `team-details`, `404`, `portfolio-details`, `service-details`) repeat that shell with `BrandingStudioFooter` and `BootstrapLoader`. Those pages currently render duplicate headers, footers, cursors, and smooth-scroll wrappers (verified on `/contact`). New routes should inherit the root shell; do not copy a nested layout unless you intend the duplication.
- `/faq` and `/portfolio` have no nested layout and inherit the root shell only.
- Dynamic pages use Next 16 async params: `async function Page(props: PageParamsProps) { const { id } = await props.params; }`. `PageParamsProps` types `id` as `number`, but runtime values are strings; existing lookups use `==`.
- `@/*` maps to `src/*`.

## Styling and assets

- `src/app/globals.scss` is the global style entrypoint. It forwards `public/assets/css/{bootstrap.min,spacing,font-awesome-pro}.css` and `public/assets/scss/main.scss`, which forwards `theme`, `components`, and `layout`.
- Template SCSS lives under `public/assets/scss/**`, not `src/`. Add partials there and wire them into the relevant `index.scss`; there are no CSS modules.
- Images are local under `public/assets/...` and referenced as `/assets/...`. `next.config.ts` allows UploadThing's remote hosts for admin-uploaded images; add other remote `next/image` sources to `images.remotePatterns` first.
- Bootstrap JS is lazy-loaded only by `src/layouts/BootstrapLoader.tsx`; nested layouts use it, the root layout does not.

## Animation and client behavior

- GSAP ScrollSmoother depends on `#smooth-wrapper` > `#smooth-content`; the custom cursor uses `#magic-cursor`. Layouts supply these.
- Global animations are class-driven (`.tp_fade_anim`, `.tp-text-perspective`, `.reveal-text`, `.jump-anim`, etc.). Adding those classes opts an element into animation; check `src/hooks/useGsapAnimation.ts` before reusing names.
- Route-specific animations are in `src/config/animationConfig.ts`, but its keys are old template paths (`/creative-agency`, `/digital-studio`, `/service`, ...). Current routes like `/` and `/services` do not match, so they only run common animations. Add the real path to animate a current page.

## Content and state

- Public content is database-backed through Prisma + Neon and edited in `/admin`. `src/lib/content.ts` caches queries and falls back to `src/data/*` when the database is unreachable.
- Service detail sections are stored as JSON in `Service.detailContent`; portfolio detail sections use `PortfolioProject.detailContent` and `detailOrder`. Parse/default helpers live in `src/lib/service-detail-content.ts`.
- The six seeded services fall back to `src/data/service-details-data.ts` until an admin saves them. New services derive fallback hero/SEO copy from title, description, and cover image.
- The contact form posts to `src/app/api/contact/route.ts`, which sends the inquiry through Resend. It does not only show a toast.
- `src/data/MenuRenderer/menu-light.ts` points at non-existent template routes (`/service`, `/about-me`, `/contact-us`, `/pricing`, ...); footer quick links are `#` placeholders. Use the live routes above when touching navigation.
- Dark-theme logic (`darkMenu`, `SmartLink`'s `/dark` prefix, `useHeaderMenu`) and many shop/product/blog/career components are unused leftovers.
- Branding, metadata titles, footer strings, and emails use Astrovia Agency.

## Admin

- Admin UI lives in `src/components/admin` and uses Tailwind + Base UI, not the public SCSS. `src/styles/admin.css` scopes Tailwind with `@source "../app/(admin)"` and `@source "../components/admin"`.
- Auth is in `src/lib/auth.ts`: password first, then a 6-digit Resend code, then a database-backed `httpOnly` session. Unauthenticated `/admin/*` requests render a 404.
- Content server actions are in `src/app/(admin)/admin/actions/content.ts`; after writes they call `revalidateTag`/`revalidatePath`. Image uploads go through UploadThing and are converted to WebP in the browser (`src/lib/image-webp.ts`).
- Use `npx prisma db push` for schema changes. The existing database has no `_prisma_migrations` history, so do not run `npx prisma migrate deploy` against it. `prisma/migrations/` keeps a reference SQL file only.

## Do not trust

- `README.md` describes this project; keep its setup and route details in sync with `src/app`.
- Many files under `src/components`, `src/layouts`, `src/data`, and `src/svg` are unreachable from current routes. Check imports from `src/app` before treating a file as live or deleting it.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
