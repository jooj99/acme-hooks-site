import type { ReactNode } from "react";
import { Frame } from "@/components/frame";

type SectionProps = {
  id?: string;
  /** Short monospace label above the title. */
  label?: string;
  title: string;
  intro?: string;
  /** Use "h1" for the first section on a page. */
  as?: "h1" | "h2";
  /** Run children edge to edge, for ruled grids. */
  flush?: boolean;
  children?: ReactNode;
};

/** Framed page section with a consistent heading, spacing and bottom border. */
export function Section({
  id,
  label,
  title,
  intro,
  as: Heading = "h2",
  flush = false,
  children,
}: SectionProps) {
  const isPageTitle = Heading === "h1";

  return (
    <section id={id} className="scroll-mt-20 border-b border-line">
      <Frame>
        <div className={`px-gutter pt-section ${children ? "pb-stack" : "pb-section"}`}>
          {label && <p className="mb-5 font-mono text-label text-primary">{label}</p>}
          <div
            className={isPageTitle ? "" : "grid gap-5 lg:grid-cols-[3fr_2fr] lg:items-end lg:gap-16"}
          >
            <Heading
              className={`font-serif text-balance ${
                isPageTitle ? "max-w-[18ch] text-display" : "max-w-[22ch] text-title"
              }`}
            >
              {title}
            </Heading>
            {intro && (
              <p className={`max-w-prose text-lead text-muted ${isPageTitle ? "mt-7" : ""}`}>
                {intro}
              </p>
            )}
          </div>
        </div>
        {children && (
          <div className={flush ? "border-t border-line" : "px-gutter pb-section"}>{children}</div>
        )}
      </Frame>
    </section>
  );
}
