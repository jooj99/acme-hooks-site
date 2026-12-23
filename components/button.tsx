import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

const base =
  "inline-flex items-center justify-center rounded-full border-2 px-5 py-2.5 text-small font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60";

const variants = {
  primary: "border-cobalt bg-cobalt text-paper hover:border-cobalt-deep hover:bg-cobalt-deep",
  secondary: "border-cobalt text-cobalt hover:bg-cobalt hover:text-paper",
  /** For use on a cobalt background. */
  inverse: "border-paper bg-paper text-cobalt hover:border-butter hover:bg-butter",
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
