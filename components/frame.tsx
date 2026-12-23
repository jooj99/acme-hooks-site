import type { ReactNode } from "react";

/** Page-width column. */
export function Frame({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-page px-gutter ${className}`}>{children}</div>;
}
