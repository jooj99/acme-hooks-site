import type { Metadata } from "next";
import { Button } from "@/components/button";
import { Console } from "@/components/console";
import { DemoForm } from "@/components/demo-form";
import { FeatureGrid } from "@/components/feature-grid";
import { Frame } from "@/components/frame";
import { OutageComparison } from "@/components/outage-comparison";
import { PlanList } from "@/components/plan-list";
import { PostList } from "@/components/post-list";
import { Section } from "@/components/section";
import { SetupDiagram } from "@/components/setup-diagram";
import { demoHref, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...pageMetadata({ title: site.name, description: site.description, path: "/" }),
  title: { absolute: `${site.name}: webhook monitoring for developers` },
};

const demoTopics = [
  "Your own endpoint, connected during the call",
  "A failed event, from first attempt to replay",
  "Retry and alert settings that fit your team",
];

export default function HomePage() {
  return (
    <>
      <section>
        <Frame className="grid gap-8 px-gutter pt-section pb-16 lg:grid-cols-[3fr_2fr] lg:items-end lg:gap-16">
          <h1 className="max-w-[10ch] font-serif text-display">{site.headline}</h1>
          <div>
            <p className="max-w-prose text-lead text-muted">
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
        </Frame>
        <div className="bg-primary">
          <Frame inverse className="px-gutter pt-gutter lg:pt-16">
            <Console />
          </Frame>
        </div>
      </section>

      <Section
        flush
        title="Everything between “sent” and “handled”."
        intro="Most webhook bugs are found weeks later by someone asking why their account is wrong. We would like to shorten that."
      >
        <FeatureGrid />
      </Section>

      <Section
        flush
        title="The same outage, twice."
        intro="Webhooks fail at night, quietly, on somebody else’s server. What happens next depends on who is watching."
      >
        <OutageComparison />
      </Section>

      <Section
        title="Setup is one URL."
        intro="Change it in your provider’s dashboard. We pass the original body and headers through, so your signature checks keep working."
      >
        <SetupDiagram />
      </Section>

      <Section
        flush
        title="Pay for events, not for outages."
        intro="Plans are based on events per month. Retries are free on all of them."
      >
        <PlanList headingLevel="h3" />
      </Section>

      <Section flush title="Notes on webhooks." intro="How they break, and what to do about it.">
        <PostList headingLevel="h3" />
      </Section>

      <section id="demo" className="scroll-mt-16 bg-primary text-paper">
        <Frame inverse className="grid gap-stack px-gutter py-section lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="font-serif text-title text-balance">Bring your worst endpoint.</h2>
            <p className="mt-5 max-w-prose text-lead text-inverse-muted">
              A demo takes twenty minutes, with an engineer. Here is what we cover:
            </p>
            <ul className="mt-8 border-t border-inverse-line">
              {demoTopics.map((topic) => (
                <li key={topic} className="border-b border-inverse-line py-4">
                  {topic}
                </li>
              ))}
            </ul>
          </div>
          <div className="self-start bg-paper p-6 text-ink sm:p-8">
            <DemoForm />
          </div>
        </Frame>
      </section>
    </>
  );
}
