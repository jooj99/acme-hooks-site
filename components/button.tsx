import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

const base =
  "inline-flex items-center justify-center border px-5 py-2.5 text-small font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60";

const variants = {
  primary:
    "border-primary bg-primary text-paper hover:border-primary-strong hover:bg-primary-strong",
  secondary: "border-ink text-ink hover:bg-ink hover:text-paper",
  /** For use on a primary-colored background. */
  inverse: "border-paper bg-paper text-primary hover:bg-panel",
};

type SharedProps = {
  variant?: keyof typeof variants;
  /** Layout only (margin, width). Add a variant to change colors. */
  className?: string;
  children: ReactNode;
};

type LinkButtonProps = SharedProps & { href: string };
type NativeButtonProps = SharedProps &
  Omit<ComponentProps<"button">, keyof SharedProps> & { href?: undefined };

/** Renders a link when given `href`, otherwise a native button. */
export function Button({
  variant = "primary",
  className = "",
  children,
  ...props
}: LinkButtonProps | NativeButtonProps) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (props.href !== undefined) {
    return (
      <Link href={props.href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" {...props} className={classes}>
      {children}
    </button>
  );
}
