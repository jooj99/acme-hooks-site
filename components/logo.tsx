import { site } from "@/content/site";

/** Level-meter W and company name. Inherits text color. */
export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5 text-heading font-light">
      <svg viewBox="0 0 23 18" aria-hidden="true" className="h-4.5 w-auto shrink-0">
        <path d="M0 0h3v18H0zM5 9h3v9H5zM10 4h3v14h-3zM15 9h3v9h-3z" fill="currentColor" />
        <path d="M20 0h3v18h-3z" className="fill-signal" />
      </svg>
      {site.name}
    </span>
  );
}
