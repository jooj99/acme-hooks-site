import Link from "next/link";
import { Frame } from "@/components/frame";
import { Logo } from "@/components/logo";
import { demoHref, docsHref, loginHref, site } from "@/content/site";
import { useCases } from "@/content/use-cases";
import { posts } from "@/lib/posts";

const columns = [
  {
    title: "Product",
    links: [
      { label: "Docs", href: docsHref },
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
    <footer className="border-t border-petrol-line bg-petrol text-paper">
      <Frame className="grid gap-16 py-section lg:grid-cols-[2fr_5fr]">
        <div>
          <Logo />
          <p className="mt-3 text-small text-petrol-soft">{site.tagline}</p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {columns.map((column) => (
            <div key={column.title}>
              <p className="text-small text-petrol-soft">{column.title}</p>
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
      </Frame>
    </footer>
  );
}
