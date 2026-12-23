import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

const base =
  "inline-flex items-center justify-center rounded-control border px-5 py-3 text-small font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60";

const variants = {
  primary: "border-petrol bg-petrol text-paper hover:border-petrol-deep hover:bg-petrol-deep",
  secondary: "border-petrol text-petrol hover:bg-petrol hover:text-paper",
  /** For use on a petrol background. */
  inverse: "border-paper bg-paper text-petrol hover:border-amber hover:bg-amber",
  /** Second choice next to an inverse button. */
  inverseSecondary: "border-petrol-soft text-paper hover:border-paper hover:bg-paper hover:text-petrol",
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
