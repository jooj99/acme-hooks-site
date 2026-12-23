# Wako Labs site

> **This is a demo site.** Wako Labs is a fictional company, and its products, prices and data are made up. The sandbox API works, but it only returns sample numbers.

Marketing site and web app for Wako Labs, a demand forecasting API for fresh food. Built with Next.js (App Router), TypeScript, Tailwind CSS and MDX.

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
app/api/v1/     Public sandbox API. Answers for the sample bakery, no key.
components/     Shared components (Header, Footer, Button, Section, CTA)
                and page visuals (ForecastConsole, Backtest, CodeBlock)
content/        Copy and data: site.ts, pricing.ts, products.ts, use-cases.ts,
                blog posts
lib/            Helpers: site URL, metadata, session, posts, forecast,
                backtest
```

- **Pricing:** plan names, prices and limits live only in `content/pricing.ts`. Pages read from it, so don't type a price into a page.
- **Use cases:** add an entry to `content/use-cases.ts`. The page, index, footer and sitemap pick it up.
- **Forecasts:** products and their sales effects live in `content/products.ts`, and the calculation in `lib/forecast.ts`. The console, the sandbox API, the docs and the dashboard all use both, so their numbers always match.
- **Sandbox API:** if you change `app/api/v1/forecast/route.ts`, check that `/docs` still describes it.
- **Blog posts:** add an `.mdx` file to `content/blog/` that exports `metadata`, then list it in `lib/posts.ts`.
- **App pages:** call `requireSession()` in every page and Server Action under `app/app/`. The demo session is a fixed cookie value, not real authentication.

## Design conventions

- Colors, fonts, type sizes, radii and layout spacing are tokens in `app/globals.css`. Use the token utilities (`bg-petrol`, `text-muted`, `rounded-card`), not raw values.
- Petrol for page tops and dark sections, white and mist for the rest. Amber is the only accent: it marks planned numbers in charts and key text on petrol. Other chart bars are slate.
- Instrument Sans for text, with medium-weight headlines in sentence case. Spline Sans Mono for code, API names and data.
- Small corner radii (`rounded-control`, `rounded-card`) and 1px borders. No shadows or gradients.
- No illustrations or decorative icons. Show the product instead: a chart, a table or a `CodeBlock`.
- Label sample and simulated data as such.
- Start a page with `PageHeader`, use `Section` for the rest, and use `Button` for every button or button-style link.
- Copy is plain and specific. No invented customers, quotes or usage numbers.

## Contributing

Branch from `main` and open a PR. CI runs lint, typecheck and build, and each PR gets a preview deployment.
