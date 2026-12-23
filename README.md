# Wako Labs site

Marketing site and web app for Wako Labs, bake planning for independent bakeries. Built with Next.js (App Router), TypeScript, Tailwind CSS and MDX.

## Setup

You need Node.js 24 (see `.nvmrc`) and pnpm. `corepack enable` installs the right pnpm version.

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

The site runs at http://localhost:3000.

`NEXT_PUBLIC_SITE_URL` is required. The build stops with an error if it is missing.

| Command          | What it does                  |
| ---------------- | ----------------------------- |
| `pnpm dev`       | Start the development server  |
| `pnpm lint`      | Run ESLint                    |
| `pnpm typecheck` | Generate route types, run tsc |
| `pnpm build`     | Production build              |

## Project structure

```text
app/            Root layout, design tokens (globals.css), robots.ts, sitemap.ts
app/(marketing) Public pages, with the shared header and footer
app/login/      Demo login. Sets the session cookie.
app/app/        Dashboard. Redirects to /login without a session.
app/api/demo/   Demo request endpoint. Validates input, stores nothing.
components/     Shared components (Header, Footer, Button, Section, CTA)
                and page visuals (BakePlanner, PlanBreakdown, SampleSheet)
content/        Copy and data: site.ts, pricing.ts, products.ts, use-cases.ts,
                blog posts
lib/            Helpers: site URL, metadata, session, posts, bake plan
```

- **Pricing:** plan names, prices and limits live only in `content/pricing.ts`. Pages read from it, so don't type a price into a page.
- **Use cases:** add an entry to `content/use-cases.ts`. The page, index, footer and sitemap pick it up.
- **Sample bakery:** products and their sales effects live in `content/products.ts`. The planner, the breakdown and the dashboard all use `lib/bake-plan.ts`.
- **Blog posts:** add an `.mdx` file to `content/blog/` that exports `metadata`, then list it in `lib/posts.ts`.
- **App pages:** call `requireSession()` in every page and Server Action under `app/app/`. The demo session is a fixed cookie value, not real authentication.

## Design conventions

- Colors, fonts, type sizes, radii and layout spacing are tokens in `app/globals.css`. Use the token utilities (`bg-petrol`, `text-muted`, `rounded-card`), not raw values.
- Petrol for page tops and dark sections, white and mist for the rest. Amber is the only accent: it marks planned numbers in charts and key text on petrol. Other chart bars are slate.
- One typeface, Instrument Sans. Large headlines are medium weight in sentence case.
- Small corner radii (`rounded-control`, `rounded-card`) and 1px borders. No shadows or gradients.
- No illustrations or decorative icons. Show the product instead: a chart, a table or a `SampleSheet`.
- Label sample data as such.
- Start a page with `PageHeader`, use `Section` for the rest, and use `Button` for every button or button-style link.
- Copy is plain and specific. No invented customers, quotes or usage numbers.

## Contributing

Branch from `main` and open a PR. CI runs lint, typecheck and build, and each PR gets a preview deployment.
