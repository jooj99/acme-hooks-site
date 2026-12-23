import { CodeBlock } from "@/components/code-block";
import { formatJson } from "@/lib/format-json";

const steps = [
  {
    title: "1. Send sales",
    body: "Post each sale as it happens, or upload a spreadsheet once a day. Sending the same sale twice is safe.",
    code: {
      title: "POST /v1/sales",
      body: {
        id: "sale_1041",
        shop: "main-street",
        product: "croissant",
        quantity: 2,
        sold_at: "2026-12-19T10:40:00Z",
      },
    },
  },
  {
    title: "2. We fit a model",
    body: "One for each product in each shop, refitted every night. Weather, holidays and local events are filled in for you.",
    code: {
      title: "model.fitted",
      body: {
        shop: "main-street",
        product: "croissant",
        days_of_history: 412,
        sold_out_days: 23,
        average_miss: 4.1,
      },
    },
  },
  {
    title: "3. Get tomorrow",
    body: "Read the forecast when you need it, or let a signed webhook tell your system that it is ready.",
    code: {
      title: "POST your-app.com/webhooks",
      body: {
        type: "forecast.ready",
        shop: "main-street",
        date: "2026-12-20",
        products: 38,
        total: 1204,
      },
    },
  },
];

/** The three steps of an integration, each with an example payload. */
export function DataFlow() {
  return (
    <ol className="grid gap-x-6 gap-y-12 lg:grid-cols-3">
      {steps.map((step) => (
        <li key={step.title} className="flex min-w-0 flex-col">
          <h3 className="text-heading font-medium">{step.title}</h3>
          <p className="mt-3 mb-6 max-w-prose text-muted">{step.body}</p>
          <CodeBlock
            title={step.code.title}
            code={formatJson(step.code.body)}
            language="json"
            className="mt-auto"
          />
        </li>
      ))}
    </ol>
  );
}
