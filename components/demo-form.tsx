"use client";

import { type FormEvent, useState } from "react";
import { Button } from "@/components/button";
import { controlProps, Field } from "@/components/field";
import { type DemoErrors, type DemoField, type DemoResponse, demoFields } from "@/lib/demo-request";

type Status = "idle" | "sending" | "success" | "error";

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

  const field = (name: DemoField) => ({
    id: `demo-${name}`,
    label: labels[name],
    error: errors[name],
  });

  const control = (name: DemoField) => ({
    ...controlProps(`demo-${name}`, errors[name]),
    name,
  });

  return (
    <form
      action="/api/demo"
      method="post"
      onSubmit={handleSubmit}
      noValidate
      className="grid gap-6 sm:grid-cols-2"
    >
      <Field {...field("name")}>
        <input {...control("name")} type="text" autoComplete="name" required />
      </Field>
      <Field {...field("company")}>
        <input {...control("company")} type="text" autoComplete="organization" required />
      </Field>
      <Field {...field("email")} className="sm:col-span-2">
        <input {...control("email")} type="email" autoComplete="email" required />
      </Field>
      <Field {...field("message")} className="sm:col-span-2">
        <textarea {...control("message")} rows={4} />
      </Field>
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
