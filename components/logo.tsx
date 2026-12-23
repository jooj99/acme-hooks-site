import { site } from "@/content/site";

/** Hook mark and company name. Inherits text color. */
export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5 font-serif text-heading">
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 shrink-0">
        <path
          d="M5 2v12a7 7 0 0 0 14 0V9m-5 5 5-5 5 5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        />
      </svg>
      {site.name}
    </span>
  );
}
