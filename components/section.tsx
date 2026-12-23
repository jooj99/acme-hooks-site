import type { ReactNode } from "react";
import { Frame } from "@/components/frame";

const tones = {
  paper: { section: "", intro: "text-muted" },
  mist: { section: "bg-mist", intro: "text-muted" },
  petrol: { section: "bg-petrol text-paper", intro: "text-petrol-soft" },
};

type SectionProps = {
  title: string;
  intro?: string;
  tone?: keyof typeof tones;
  children?: ReactNode;
};

/** Page section with a consistent heading and spacing. */
export function Section({ title, intro, tone = "paper", children }: SectionProps) {
  const styles = tones[tone];

  return (
    <section className={styles.section}>
      <Frame className="py-section">
        <h2 className="max-w-[26ch] text-title font-medium text-balance">{title}</h2>
        {intro && <p className={`mt-6 max-w-prose text-lead ${styles.intro}`}>{intro}</p>}
        {children && <div className="mt-12">{children}</div>}
      </Frame>
    </section>
  );
}

type PageHeaderProps = {
  title: string;
  intro?: string;
  /** Shown beside the title on wide screens, and below it on small ones. */
  aside?: ReactNode;
  children?: ReactNode;
};

/** Petrol band with the page title. Use it once, at the top of a page. */
export function PageHeader({ title, intro, aside, children }: PageHeaderProps) {
  return (
    <section className="bg-petrol text-paper">
      <Frame
        className={`pt-12 pb-16 md:pt-20 md:pb-24 ${
          aside ? "grid items-center gap-12 lg:grid-cols-[1fr_28rem]" : ""
        }`}
      >
        <div>
          <h1 className="max-w-[17ch] text-display font-medium text-balance">{title}</h1>
          {intro && <p className="mt-6 max-w-prose text-lead text-petrol-soft">{intro}</p>}
          {children && <div className="mt-8">{children}</div>}
        </div>
        {aside}
      </Frame>
    </section>
  );
}
