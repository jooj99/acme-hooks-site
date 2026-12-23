import Link from "next/link";
import { navLinks, site } from "@/content/site";

export function Footer() {
  return (
    <footer className="mx-auto flex w-full max-w-page flex-col gap-8 px-gutter py-block sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="font-serif text-heading">{site.name}</p>
        <p className="mt-1 text-small text-muted">Webhook monitoring for developers who like sleep.</p>
      </div>
      <nav aria-label="Footer" className="flex gap-6">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="py-2 text-small underline-offset-4 hover:underline"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </footer>
  );
}
