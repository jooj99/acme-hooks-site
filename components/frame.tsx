import type { ReactNode } from "react";

type FrameProps = {
  /** Use on a primary or ink background. */
  inverse?: boolean;
  className?: string;
  children: ReactNode;
};

/** Page-width column with a thin vertical rule on each side. */
export function Frame({ inverse = false, className = "", children }: FrameProps) {
  return (
    <div
      className={`mx-auto w-full max-w-page xl:border-x ${
        inverse ? "border-inverse-line" : "border-line"
      } ${className}`}
    >
      {children}
    </div>
  );
}
