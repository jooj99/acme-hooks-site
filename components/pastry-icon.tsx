import type { ReactNode } from "react";
import type { Pastry } from "@/content/products";

const drawings: Record<Pastry, ReactNode> = {
  croissant: (
    <>
      <g className="fill-crust">
        <ellipse cx="6.500" cy="32" rx="4.500" ry="7.500" transform="rotate(38 6.500 32)" />
        <ellipse cx="41.500" cy="32" rx="4.500" ry="7.500" transform="rotate(-38 41.500 32)" />
      </g>
      <g className="fill-crust-light">
        <ellipse cx="13.500" cy="25" rx="6.500" ry="11" transform="rotate(24 13.500 25)" />
        <ellipse cx="34.500" cy="25" rx="6.500" ry="11" transform="rotate(-24 34.500 25)" />
      </g>
      <ellipse cx="24" cy="21.500" rx="8" ry="12.500" className="fill-crust" />
      <path
        d="M20.500 14c-1.500 4-1.500 10 0 14"
        className="fill-none stroke-crust-light stroke-2"
        strokeLinecap="round"
      />
    </>
  ),
  roll: (
    <>
      <circle cx="24" cy="24" r="20" className="fill-crust-light" />
      <path
        d="M22 24a3 3 0 0 1 6 0a6 6 0 0 1-12 0a9 9 0 0 1 18 0a12 12 0 0 1-24 0a15 15 0 0 1 28-7.500"
        className="fill-none stroke-crust-dark stroke-3"
        strokeLinecap="round"
      />
    </>
  ),
  sourdough: (
    <>
      <path
        d="M3 30C3 17 12 9 24 9s21 8 21 21c0 6-4 9-9 9H12c-5 0-9-3-9-9Z"
        className="fill-crust"
      />
      <path
        d="M14 17c3 3 4 8 3 13M23 14c3 4 4 10 3 16M32 16c3 4 4 9 3 14"
        className="fill-none stroke-crust-light stroke-3"
        strokeLinecap="round"
      />
    </>
  ),
  baguette: (
    <g transform="rotate(-35 24 24)">
      <rect x="0" y="17" width="48" height="14" rx="7" className="fill-crust" />
      <path
        d="m9 27 4-6M18 27l4-6M27 27l4-6M36 27l4-6"
        className="fill-none stroke-crust-light stroke-3"
        strokeLinecap="round"
      />
    </g>
  ),
  bagel: (
    <>
      <circle cx="24" cy="24" r="13" className="fill-none stroke-crust stroke-[14]" />
      <path
        d="M13 16l1 1M24 9v1M34 15l-1 1M38 25h1M32 35l1 1M20 38v1M10 28l1-1"
        className="stroke-paper stroke-2"
        strokeLinecap="round"
      />
    </>
  ),
  cookie: (
    <>
      <circle cx="24" cy="24" r="19" className="fill-crust-light" />
      <g className="fill-crust-dark">
        <circle cx="17" cy="16" r="3" />
        <circle cx="30" cy="14" r="2.500" />
        <circle cx="34" cy="26" r="3" />
        <circle cx="22" cy="27" r="3" />
        <circle cx="13" cy="28" r="2" />
        <circle cx="27" cy="36" r="2.500" />
      </g>
    </>
  ),
};

/** Flat, decorative pastry drawing. Size it with `className`. */
export function PastryIcon({ pastry, className = "" }: { pastry: Pastry; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
      {drawings[pastry]}
    </svg>
  );
}
