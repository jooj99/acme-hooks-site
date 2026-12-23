import type { Metadata } from "next";
import { Button } from "@/components/button";
import { DemoForm } from "@/components/demo-form";
import { EventLog } from "@/components/event-log";
import { Section } from "@/components/section";
import { demoHref, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...pageMetadata({ title: site.name, description: site.description, path: "/" }),
  title: { absolute: `${site.name}: webhook monitoring for developers` },
};

const features = [
  {
    title: "Catch",
    body: "Every webhook is recorded before it reaches your server: headers, payload, response code and timing. If your endpoint is down, you still have the event.",
  },
  {
    title: "Retry",
    body: "Failed deliveries are retried with backoff and jitter. Set the schedule per endpoint, or replay events by hand once the fix is out.",
  },
  {
    title: "Alert",
    body: "Your team hears about a failing endpoint when it starts failing, with the response attached. One alert per incident, not one per event.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-page items-center gap-block px-gutter py-section lg:grid-cols-2 lg:gap-16">
          <div>
            <h1 className="font-serif text-display text-balance">{site.headline}</h1>
            <p className="mt-6 max-w-prose text-lead text-muted">
              Acme Hooks sits between your providers and your endpoints. It catches failed
              webhooks, retries them, and tells your team what broke.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={demoHref}>Request a demo</Button>
              <Button href="/pricing" variant="secondary">
                See pricing
              </Button>
            </div>
          </div>
          <EventLog />
        </div>
      </section>

      <Section
        title="Failures you hear about from us, not from customers."
        intro="Most webhook bugs are found weeks later by someone asking why their account is wrong. We would like to shorten that."
      >
        <ul className="grid gap-8 md:grid-cols-3">
          {features.map((feature) => (
            <li key={feature.title} className="border-t border-ink pt-5">
              <h3 className="font-serif text-heading">{feature.title}</h3>
              <p className="mt-3 text-muted">{feature.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        title="Setup is one URL."
        intro="Swap the webhook URL in your provider’s dashboard for the one we give you. We pass the original body and headers through, so your signature checks keep working."
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <pre
            tabIndex={0}
            className="overflow-x-auto border border-ink bg-panel p-5 font-mono text-label"
          >
            <code>{`# Before
https://api.yourapp.example/hooks/billing

# After
https://in.acmehooks.example/ep_billing
  -> https://api.yourapp.example/hooks/billing`}</code>
          </pre>
          <div className="border border-alert p-5 font-mono text-label">
            <p className="text-alert">Alert: /hooks/billing is failing</p>
            <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1">
              <dt className="text-muted">Response</dt>
              <dd>Timeout after 10 seconds</dd>
              <dt className="text-muted">Since</dt>
              <dd>14:02:31 UTC</dd>
              <dt className="text-muted">Next step</dt>
              <dd>Retrying. No events lost.</dd>
            </dl>
          </div>
        </div>
      </Section>

      <Section
        id="demo"
        title="Request a demo."
        intro="Twenty minutes with an engineer. Bring your least reliable endpoint."
      >
        <div className="max-w-prose">
          <DemoForm />
        </div>
      </Section>
    </>
  );
}
