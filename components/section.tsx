import type { ReactNode } from "react";
import { Frame } from "@/components/frame";
import { Scallop } from "@/components/scallop";

const tones = {
  paper: { section: "", title: "text-cobalt", intro: "text-muted" },
  butter: { section: "bg-butter", title: "text-cobalt", intro: "text-ink" },
  cobalt: { section: "bg-cobalt text-paper", title: "", intro: "text-cobalt-soft" },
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
        <h2 className={`max-w-[24ch] font-display text-title text-balance ${styles.title}`}>
          {title}
        </h2>
        {intro && <p className={`mt-6 max-w-prose text-lead ${styles.intro}`}>{intro}</p>}
        {children && <div className="mt-12">{children}</div>}
      </Frame>
    </section>
  );
}

type PageHeaderProps = {
  title: string;
  intro?: string;
  /** Illustration beside the title on wide screens. */
  art?: ReactNode;
  children?: ReactNode;
};

/** Pink band with the page title. Use it once, at the top of a page. */
export function PageHeader({ title, intro, art, children }: PageHeaderProps) {
  return (
    <>
      <section className="bg-pink">
        <Frame className="flex items-center justify-between gap-12 pt-12 pb-12 md:pt-20 md:pb-16">
          <div>
            <h1 className="max-w-[15ch] font-display text-display text-balance text-cobalt">
              {title}
            </h1>
            {intro && <p className="mt-8 max-w-prose text-lead">{intro}</p>}
            {children && <div className="mt-8">{children}</div>}
          </div>
          {art && <div className="hidden shrink-0 lg:block">{art}</div>}
        </Frame>
      </section>
      <Scallop className="fill-pink" />
    </>
  );
}
