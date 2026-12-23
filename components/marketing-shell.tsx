import type { ReactNode } from "react";
import { Announcement } from "@/components/announcement";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

/** Header, main area and footer for public pages. */
export function MarketingShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Announcement />
      <Header />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
    </>
  );
}
