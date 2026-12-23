import Link from "next/link";
import { Button } from "@/components/button";
import { Logo } from "@/components/logo";
import { demoHref, loginHref, navLinks } from "@/content/site";

export function Header() {
  return (
    <header className="z-10 border-b border-line bg-paper sm:sticky sm:top-0">
      <div className="mx-auto flex max-w-page flex-wrap items-center gap-x-4 px-gutter sm:gap-x-8">
        <Link href="/" className="py-4.5">
          <Logo />
        </Link>
        <Button href={demoHref} className="ml-auto sm:order-last sm:ml-0">
          Request a demo
        </Button>
        <nav
          aria-label="Main"
          className="flex basis-full flex-wrap gap-x-5 sm:gap-x-6 border-t border-line sm:ml-auto sm:basis-auto sm:border-t-0"
        >
          {[...navLinks, { label: "Log in", href: loginHref }].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="py-3 text-small underline-offset-4 hover:underline"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
