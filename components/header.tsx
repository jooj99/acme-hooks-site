import Link from "next/link";
import { Button } from "@/components/button";
import { Logo } from "@/components/logo";
import { demoHref, loginHref, navLinks } from "@/content/site";

export function Header() {
  return (
    <header className="z-10 border-b border-petrol-line bg-petrol text-paper lg:sticky lg:top-0">
      <div className="mx-auto flex max-w-page flex-wrap items-center gap-x-3 px-gutter pt-3 lg:gap-x-8 lg:pb-3">
        <Link href="/" className="py-2">
          <Logo />
        </Link>
        <Button href={demoHref} variant="inverse" className="ml-auto lg:order-last lg:ml-0">
          Request a demo
        </Button>
        <nav
          aria-label="Main"
          className="flex basis-full flex-wrap gap-x-5 lg:ml-auto lg:basis-auto lg:gap-x-7"
        >
          {[...navLinks, { label: "Log in", href: loginHref }].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="py-3 text-small font-medium underline-offset-4 hover:underline"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
