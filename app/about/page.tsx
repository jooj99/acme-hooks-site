import { CTA } from "@/components/cta";
import { Section } from "@/components/section";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About",
  description: "Why we are building Acme Hooks, and how we decide what goes into it.",
  path: "/about",
});

const principles = [
  {
    title: "Record first, deliver second",
    body: "An event is written down before we try to forward it. Everything else we do depends on that order.",
  },
  {
    title: "Quiet until it matters",
    body: "An alert nobody reads is a log line with extra steps. We send few of them, and each one says what to do next.",
  },
  {
    title: "Easy to leave",
    body: "Setup is a URL change, and so is removal. You should stay because it works, not because it is wired into your code.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Section as="h1" title="We got tired of missing webhooks.">
        <div className="max-w-prose space-y-5 text-lead">
          <p>
            Webhooks run a surprising amount of a small SaaS company: billing, provisioning,
            email, support. They are also just HTTP requests, sent once or twice by someone
            else’s server to yours, with nobody watching.
          </p>
          <p>
            We kept building the same fix at different jobs. A table for incoming events, a
            retry worker, an alert that was either silent or unbearable. It was never anyone’s
            actual project, so it was never finished.
          </p>
          <p>
            Acme Hooks is that project, finished properly. We are a small, early team, and we
            build for engineers at companies like ours.
          </p>
        </div>
      </Section>

      <Section title="How we decide what to build.">
        <ul className="grid gap-8 md:grid-cols-3">
          {principles.map((principle) => (
            <li key={principle.title} className="border-t border-ink pt-5">
              <h3 className="font-serif text-heading">{principle.title}</h3>
              <p className="mt-3 text-muted">{principle.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <CTA />
    </>
  );
}
