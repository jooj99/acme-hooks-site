import type { ReactNode } from "react";
import { Button } from "@/components/button";
import { CodeBlock } from "@/components/code-block";
import { Frame } from "@/components/frame";
import { PageHeader } from "@/components/section";
import { products } from "@/content/products";
import { demoHref } from "@/content/site";
import {
  type Conditions,
  conditionOptions,
  getForecastPath,
  getForecastResponse,
} from "@/lib/forecast";
import { formatJson } from "@/lib/format-json";
import { pageMetadata } from "@/lib/metadata";
import { getSiteUrl } from "@/lib/site-url";

export const metadata = pageMetadata({
  title: "Docs",
  description: "Call the sandbox forecast API without a key, and read what each field means.",
  path: "/docs",
});

const exampleConditions: Conditions = { day: "saturday", weather: "rain", event: "none" };

const parameters = [
  { name: "product", values: products.map(({ id }) => id), fallback: "every product" },
  ...Object.entries(conditionOptions).map(([name, values]) => ({
    name,
    values: [...values],
    fallback: values[0],
  })),
];

const fields = [
  { name: "sample", body: "Always true in the sandbox." },
  { name: "forecasts[].forecast", body: "Pieces we expect to sell." },
  {
    name: "forecasts[].range",
    body: "Low and high. Live models fit this to your history, so that sales land inside it on about 8 days in 10. The sandbox uses 12% either side.",
  },
  {
    name: "forecasts[].reasons",
    body: "What moved the number, in order. The changes add up to the forecast.",
  },
];

const topics = [
  { id: "try-it", title: "Try it" },
  { id: "parameters", title: "Parameters" },
  { id: "response", title: "Response" },
  { id: "errors", title: "Errors" },
  { id: "your-data", title: "Your own data" },
];

function Topic({ id, children }: { id: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="scroll-mt-28 text-heading font-semibold">
        {topics.find((topic) => topic.id === id)?.title}
      </h2>
      <div className="mt-4 space-y-5">{children}</div>
    </section>
  );
}

export default function DocsPage() {
  const [croissant] = products;
  const { origin } = getSiteUrl();

  return (
    <>
      <PageHeader
        title="Forecast API"
        intro="The sandbox answers for a sample bakery. It needs no key, stores nothing, and works from a terminal or a browser."
      />

      <Frame className="grid gap-12 py-16 lg:grid-cols-[12rem_1fr] lg:gap-20">
        <nav aria-label="On this page" className="self-start lg:sticky lg:top-28">
          <ul className="flex flex-wrap gap-x-5 lg:block">
            {topics.map((topic) => (
              <li key={topic.id}>
                <a
                  href={`#${topic.id}`}
                  className="inline-block py-1.5 text-small underline-offset-4 hover:underline"
                >
                  {topic.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 max-w-3xl space-y-16">
          <Topic id="try-it">
            <p>Ask how many croissants the shop will sell on a rainy Saturday:</p>
            <CodeBlock
              title="Terminal"
              code={`curl "${origin}${getForecastPath(exampleConditions, croissant.id)}"`}
            />
            <CodeBlock
              title="200 OK"
              language="json"
              code={formatJson(getForecastResponse([croissant], exampleConditions))}
            />
          </Topic>

          <Topic id="parameters">
            <p>All of them are optional query parameters.</p>
            <dl className="border-t border-line">
              {parameters.map((parameter) => (
                <div
                  key={parameter.name}
                  className="grid gap-x-6 gap-y-1 border-b border-line py-4 sm:grid-cols-[9rem_1fr]"
                >
                  <dt className="font-mono text-small font-medium">{parameter.name}</dt>
                  <dd>
                    <span className="font-mono text-small">{parameter.values.join(", ")}</span>
                    <span className="block text-small text-muted">
                      Default: {parameter.fallback}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </Topic>

          <Topic id="response">
            <dl className="border-t border-line">
              {fields.map((field) => (
                <div key={field.name} className="border-b border-line py-4">
                  <dt className="font-mono text-small font-medium">{field.name}</dt>
                  <dd className="mt-1 text-muted">{field.body}</dd>
                </div>
              ))}
            </dl>
          </Topic>

          <Topic id="errors">
            <p>A value we do not know returns status 400, with the values that would work:</p>
            <CodeBlock
              title="400 Bad Request"
              language="json"
              code={formatJson({
                error: {
                  code: "invalid_parameter",
                  parameter: "weather",
                  message: `Use one of: ${conditionOptions.weather.join(", ")}.`,
                },
              })}
            />
          </Topic>

          <Topic id="your-data">
            <p>
              Sending sales and receiving webhooks is in private beta. Keys are given out by hand
              for now, after a short call to look at your data.
            </p>
            <Button href={demoHref}>Request a demo</Button>
          </Topic>
        </div>
      </Frame>
    </>
  );
}
