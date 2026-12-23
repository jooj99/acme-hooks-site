import Link from "next/link";
import { Frame } from "@/components/frame";
import { Logo } from "@/components/logo";
import { demoHref, loginHref, site } from "@/content/site";
import { useCases } from "@/content/use-cases";
import { posts } from "@/lib/posts";

const columns = [
  {
    title: "Product",
    links: [
      { label: "Pricing", href: "/pricing" },
      { label: "Request a demo", href: demoHref },
      { label: "Log in", href: loginHref },
    ],
  },
  {
    title: "Use cases",
    links: [
      { label: "All use cases", href: "/use-cases" },
      ...useCases.map(({ name, slug }) => ({ label: name, href: `/use-cases/${slug}` })),
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Reading",
    links: posts.slice(0, 3).map((post) => ({ label: post.title, href: `/blog/${post.slug}` })),
  },
];

export function Footer() {
  return (
    <footer className="overflow-hidden bg-ink text-paper">
      <Frame className="border-transparent">
        <div className="grid gap-stack px-gutter pt-section pb-stack lg:grid-cols-[2fr_5fr]">
          <div>
            <Logo />
            <p className="mt-3 text-small text-inverse-muted">{site.tagline}</p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {columns.map((column) => (
              <div key={column.title}>
                <p className="font-mono text-label text-inverse-muted">{column.title}</p>
                <ul className="mt-3">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-block py-1.5 text-small underline-offset-4 hover:underline"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <p
          aria-hidden="true"
          className="px-gutter pt-stack font-serif text-wordmark whitespace-nowrap text-primary select-none"
        >
          {site.name}
        </p>
      </Frame>
    </footer>
  );
}
