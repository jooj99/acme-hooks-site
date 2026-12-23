import type { Metadata } from "next";
import { AgentSession } from "@/components/agent-session";
import { Capabilities } from "@/components/capabilities";
import { CardGrid } from "@/components/card-grid";
import { ConnectBox } from "@/components/connect-box";
import { DemoForm } from "@/components/demo-form";
import { Frame } from "@/components/frame";
import { ListeningDemo } from "@/components/listening-demo";
import { Section } from "@/components/section";
import { UseCaseList } from "@/components/use-case-list";
import { formatHours, plans } from "@/content/pricing";
import { site } from "@/content/site";
import { getConnectUrl } from "@/lib/connect-url";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...pageMetadata({ title: site.name, description: site.description, path: "/" }),
  title: { absolute: `${site.name}: audio infrastructure for AI agents` },
};

const ownership = [
  {
    title: "We read files where they are",
    body: "Connect your own storage and the recordings stay in it. We listen there and keep only the results.",
  },
  {
    title: "You own the detectors",
    body: "Anything you train is yours, along with the examples it learned from. Export it whenever you like.",
  },
  {
    title: `The first ${formatHours(plans[0].hoursPerMonth)} hours are free`,
    body: "Every month, with no card. That is enough to know whether this is useful to you.",
  },
];

export default function HomePage() {
  const connectUrl = getConnectUrl();

  return (
    <>
      <section>
        <Frame className="pt-section pb-16">
          <h1 className="text-display font-light text-balance">{site.headline}</h1>
          <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:gap-16">
            <p className="max-w-prose text-lead text-muted">
              {site.name} is audio infrastructure for AI agents. The agent you already use can
              search recordings, learn a new sound, and listen to every file that comes in.
            </p>
            <ConnectBox url={connectUrl} />
          </div>
        </Frame>
        <ListeningDemo />
      </section>

      <Section lead="What you get" title="Answers, detectors and pipelines from your audio">
        <Capabilities />
      </Section>

      <Section lead="Set up once" title="Paste one line, then ask for what you need">
        <AgentSession connectUrl={connectUrl} />
      </Section>

      <Section title="Put your recordings to work">
        <UseCaseList headingLevel="h3" />
      </Section>

      <Section title="Your recordings stay yours">
        <CardGrid items={ownership} />
      </Section>

      <section id="demo" className="scroll-mt-16 bg-signal text-paper">
        <Frame className="grid gap-stack py-section lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-title font-light text-balance">Bring us a recording</h2>
            <p className="mt-5 max-w-prose text-lead">
              Tell us what you need to hear in it. In a twenty-minute demo, an engineer will show
              you what a detector for it would take.
            </p>
          </div>
          <div className="self-start bg-paper p-6 text-ink sm:p-8">
            <DemoForm />
          </div>
        </Frame>
      </section>
    </>
  );
}
