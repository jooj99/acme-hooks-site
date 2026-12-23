import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  /** Short monospace label above the title. */
  label?: string;
  title: string;
  intro?: string;
  /** Use "h1" for the first section on a page. */
  as?: "h1" | "h2";
  children?: ReactNode;
};

/** Page-width block with a consistent heading, spacing and bottom border. */
export function Section({
  id,
  label,
  title,
  intro,
  as: Heading = "h2",
  children,
}: SectionProps) {
  return (
    <section id={id} className="scroll-mt-6 border-b border-line">
      <div className="mx-auto max-w-page px-gutter py-section">
        {label && <p className="mb-4 font-mono text-label text-primary">{label}</p>}
        <Heading
          className={`max-w-[26ch] font-serif text-balance ${
            Heading === "h1" ? "text-display" : "text-title"
          }`}
        >
          {title}
        </Heading>
        {intro && <p className="mt-5 max-w-prose text-lead text-muted">{intro}</p>}
        {children && <div className="mt-block">{children}</div>}
      </div>
    </section>
  );
}
