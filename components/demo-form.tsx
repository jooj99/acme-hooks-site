"use client";

import { type FormEvent, useState } from "react";
import { Button } from "@/components/button";
import { type DemoErrors, type DemoField, type DemoResponse, demoFields } from "@/lib/demo-request";

type Status = "idle" | "sending" | "success" | "error";

const inputClasses =
  "mt-2 block w-full border border-ink bg-paper px-3 py-2.5 text-body aria-invalid:border-alert";

const labels: Record<DemoField, string> = {
  name: "Name",
  email: "Work email",
  company: "Company",
  message: "What are your webhooks doing? (optional)",
};

export function DemoForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<DemoErrors>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    setErrors({});

    try {
      const response = await fetch("/api/demo", { method: "POST", body: new FormData(form) });
      const result: DemoResponse = await response.json();

      if (result.ok) {
        setStatus("success");
        return;
      }

      const firstInvalid = demoFields.find((field) => result.errors[field]);
      setErrors(result.errors);
      setStatus(firstInvalid ? "idle" : "error");
      if (firstInvalid) {
        form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="border border-primary p-6">
        <p className="font-serif text-heading">Request received.</p>
        <p className="mt-2 text-muted">Thanks. That one got through on the first attempt.</p>
      </div>
    );
  }

  const fieldProps = (field: DemoField) => ({
    id: `demo-${field}`,
    name: field,
    className: inputClasses,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `demo-${field}-error` : undefined,
  });

  const label = (field: DemoField) => (
    <label htmlFor={`demo-${field}`} className="text-small font-medium">
      {labels[field]}
    </label>
  );

  const error = (field: DemoField) =>
    errors[field] && (
      <p id={`demo-${field}-error`} className="mt-2 text-small text-alert">
        {errors[field]}
      </p>
    );

  return (
    <form
      action="/api/demo"
      method="post"
      onSubmit={handleSubmit}
      noValidate
      className="grid gap-6 sm:grid-cols-2"
    >
      <div>
        {label("name")}
        <input {...fieldProps("name")} type="text" autoComplete="name" required />
        {error("name")}
      </div>
      <div>
        {label("company")}
        <input {...fieldProps("company")} type="text" autoComplete="organization" required />
        {error("company")}
      </div>
      <div className="sm:col-span-2">
        {label("email")}
        <input {...fieldProps("email")} type="email" autoComplete="email" required />
        {error("email")}
      </div>
      <div className="sm:col-span-2">
        {label("message")}
        <textarea {...fieldProps("message")} rows={4} />
        {error("message")}
      </div>
      <div className="sm:col-span-2">
        <Button type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Request a demo"}
        </Button>
        {status === "error" && (
          <p role="alert" className="mt-4 text-small text-alert">
            The request failed. Check your connection and try again.
          </p>
        )}
      </div>
    </form>
  );
}
