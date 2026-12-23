import { site } from "@/content/site";

/** Cinnamon-roll mark and company name. Inherits text color. */
export function Logo() {
  return (
    <span className="inline-flex items-center gap-2 font-display text-heading whitespace-nowrap">
      <svg viewBox="7 6 34 32" aria-hidden="true" className="size-7 shrink-0">
        <path
          d="M22 24a3 3 0 0 1 6 0a6 6 0 0 1-12 0a9 9 0 0 1 18 0a12 12 0 0 1-24 0a15 15 0 0 1 28-7.500"
          className="fill-none stroke-current stroke-4"
          strokeLinecap="round"
        />
      </svg>
      {site.name}
    </span>
  );
}
