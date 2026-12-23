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
                and page visuals (BakePlanner, PlanBreakdown, PastryIcon)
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

- Colors, fonts, type sizes, radii and layout spacing are tokens in `app/globals.css`. Use the token utilities (`bg-pink`, `text-muted`, `rounded-card`), not raw values.
- Large areas of flat color: pink for page tops, butter and cobalt for sections, cobalt for headlines and buttons. The `crust` colors are for food and charts.
- Bagel Fat One (`font-display`) is for headlines and big numbers. Everything else is Instrument Sans.
- Rounded cards and pill buttons. No shadows or gradients.
- Pastries are SVGs in `components/pastry-icon.tsx`. Add new ones there, in the same flat style.
- Label sample data as such.
- Start a page with `PageHeader`, use `Section` for the rest, and use `Button` for every button or button-style link.
- Copy is plain and specific. No invented customers, quotes or usage numbers.

## Contributing

Branch from `main` and open a PR. CI runs lint, typecheck and build, and each PR gets a preview deployment.
