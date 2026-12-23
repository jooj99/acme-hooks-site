import { site } from "@/content/site";

/** Loaf-on-a-shelf mark and company name. Inherits text color. */
export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5 text-heading font-semibold whitespace-nowrap">
      <svg viewBox="0 0 20 16" aria-hidden="true" className="h-5 w-auto shrink-0">
        <path d="M0 10a10 10 0 0 1 20 0z" fill="currentColor" />
        <path d="M0 13h20v3H0z" className="fill-amber" />
      </svg>
      {site.name}
    </span>
  );
}
