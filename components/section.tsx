import type { ReactNode } from "react";
import { Frame } from "@/components/frame";

type SectionProps = {
  id?: string;
  /** Muted first line, set at the same size as the title. */
  lead?: string;
  title: string;
  intro?: string;
  /** Use "h1" for the first section on a page. */
  as?: "h1" | "h2";
  children?: ReactNode;
};

/** Page section with a consistent heading, spacing and bottom border. */
export function Section({
  id,
  lead,
  title,
  intro,
  as: Heading = "h2",
  children,
}: SectionProps) {
  const isPageTitle = Heading === "h1";

  return (
    <section id={id} className="scroll-mt-20 border-b border-line">
      <Frame className="py-section">
        <Heading
          className={`font-light text-balance ${
            isPageTitle ? "max-w-[16ch] text-display" : "max-w-[30ch] text-title"
          }`}
        >
          {lead && <span className="block text-muted">{lead}</span>}
          {title}
        </Heading>
        {intro && <p className="mt-6 max-w-prose text-lead text-muted">{intro}</p>}
        {children && <div className={isPageTitle ? "mt-16" : "mt-12"}>{children}</div>}
      </Frame>
    </section>
  );
}
