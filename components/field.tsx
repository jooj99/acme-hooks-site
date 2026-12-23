import type { ReactNode } from "react";

/** Shared classes for inputs, selects and textareas. */
export const inputClasses =
  "mt-2 block w-full border border-ink bg-paper px-3 py-2.5 text-body aria-invalid:border-signal";

/** Props that connect a control to the label and error rendered by `Field`. */
export function controlProps(id: string, error?: string) {
  return {
    id,
    className: inputClasses,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-error` : undefined,
  };
}

type FieldProps = {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
};

/** Label, control and error message. Spread `controlProps(id, error)` on the control. */
export function Field({ id, label, error, className, children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="text-small font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-small text-signal">
          {error}
        </p>
      )}
    </div>
  );
}
