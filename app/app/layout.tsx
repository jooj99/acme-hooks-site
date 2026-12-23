import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { logOut } from "@/app/login/actions";
import { Button } from "@/components/button";
import { Logo } from "@/components/logo";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false },
};

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="bg-ink text-paper">
        <div className="mx-auto flex max-w-page items-center gap-4 px-gutter py-3">
          <Link href="/app">
            <Logo />
          </Link>
          <span className="hidden font-mono text-label text-inverse-muted sm:inline">
            Demo workspace
          </span>
          <form action={logOut} className="ml-auto">
            <Button type="submit" variant="inverse">
              Log out
            </Button>
          </form>
        </div>
      </header>
      <main id="main" className="flex-1">
        {children}
      </main>
    </>
  );
}
