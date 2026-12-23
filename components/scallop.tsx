import { useId } from "react";

/** Awning-style edge. Place it after a section, with a fill that matches the section. */
export function Scallop({ className }: { className: string }) {
  const id = useId();

  return (
    <svg aria-hidden="true" className={`block h-6 w-full ${className}`}>
      <pattern id={id} width="48" height="24" patternUnits="userSpaceOnUse">
        <ellipse cx="24" cy="0" rx="24" ry="22" />
      </pattern>
      <rect width="100%" height="24" fill={`url(#${id})`} />
    </svg>
  );
}
