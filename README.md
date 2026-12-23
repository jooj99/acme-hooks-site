# Wako Labs site

Marketing site and web app for Wako Labs, audio infrastructure for AI agents. Built with Next.js (App Router), TypeScript, Tailwind CSS and MDX.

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
app/llms.txt/   Plain-text overview of the site for AI agents
components/     Shared components (Header, Footer, Button, Section, CTA)
                and page visuals (ListeningDemo, Spectrogram, AgentSession)
content/        Copy and data: site.ts, pricing.ts, use-cases.ts, blog posts
lib/            Helpers: site URL, metadata, session, posts, spectrograms
```

- **Pricing:** plan names, prices and limits live only in `content/pricing.ts`. Pages read from it, so don't type a price into a page.
- **Use cases:** add an entry to `content/use-cases.ts`. The page, index, footer, sitemap and `llms.txt` pick it up.
- **Blog posts:** add an `.mdx` file to `content/blog/` that exports `metadata`, then list it in `lib/posts.ts`.
- **App pages:** call `requireSession()` in every page and Server Action under `app/app/`. The demo session is a fixed cookie value, not real authentication.

## Design conventions

- Colors, fonts, type sizes and layout spacing are tokens in `app/globals.css`. Use the token utilities (`bg-paper`, `text-muted`, `py-section`), not raw values.
- Mostly black on off-white. Red (`signal`) is for detections, links, errors and the closing call to action.
- The `heat` colors are the spectrogram scale. Don't use them for interface elements on a light background.
- Headlines are light sans-serif in sentence case, without a full stop. Monospace is for file names, times and code.
- Square corners and 1px borders. No shadows or gradients.
- Spectrograms are drawn in code by `lib/spectrogram.ts`. Label sample data and synthesized audio as such.
- Use `Section` for page sections and `Button` for every button or button-style link.
- Copy is plain and specific. No invented customers, quotes or usage numbers.

## Contributing

Branch from `main` and open a PR. CI runs lint, typecheck and build, and each PR gets a preview deployment.
