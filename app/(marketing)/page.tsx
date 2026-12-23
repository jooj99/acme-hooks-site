import type { Metadata } from "next";
import { BakePlanner } from "@/components/bake-planner";
import { Button } from "@/components/button";
import { DayTimeline } from "@/components/day-timeline";
import { DemoForm } from "@/components/demo-form";
import { Frame } from "@/components/frame";
import { GuessComparison } from "@/components/guess-comparison";
import { PlanBreakdown } from "@/components/plan-breakdown";
import { Section } from "@/components/section";
import { UseCaseList } from "@/components/use-case-list";
import { demoHref, loginHref, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...pageMetadata({ title: site.name, description: site.description, path: "/" }),
  title: { absolute: `${site.name}: bake planning for independent bakeries` },
};

export default function HomePage() {
  return (
    <>
      <section className="bg-petrol text-paper">
        <Frame className="grid items-center gap-12 pt-12 pb-16 md:pt-16 md:pb-24 xl:grid-cols-[1fr_38rem]">
          <div>
            <h1 className="max-w-[13ch] text-display font-medium text-balance">{site.headline}</h1>
            <p className="mt-6 max-w-prose text-lead text-petrol-soft">
              {site.name} tells independent bakeries how much of everything to bake tomorrow. It
              looks at past sales, the weather and what is happening on your street.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={demoHref} variant="inverse">
                Request a demo
              </Button>
              <Button href={loginHref} variant="inverseSecondary">
                Open the demo shop
              </Button>
            </div>
          </div>
          <BakePlanner />
        </Frame>
      </section>

      <Section
        title="Every bake is a guess, and both ways of being wrong cost you"
        intro="Bake too few and you turn people away. Bake too many and you pay for the trash."
      >
        <GuessComparison />
      </Section>

      <Section
        tone="mist"
        title="Every number shows its math"
        intro="You can see what went into the plan, and change any part you disagree with."
      >
        <PlanBreakdown />
      </Section>

      <Section tone="petrol" title="It fits around the day you already have">
        <DayTimeline />
      </Section>

      <Section title="Made for small counters">
        <UseCaseList headingLevel="h3" />
      </Section>

      <section id="demo" className="scroll-mt-16 bg-mist">
        <Frame className="grid gap-stack py-section lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-title font-medium text-balance">
              See tomorrow’s bake for your shop
            </h2>
            <p className="mt-5 max-w-prose text-lead text-muted">
              Bring a few weeks of sales. We will go through a plan together in twenty minutes, at a
              time that is not four in the morning.
            </p>
          </div>
          <div className="self-start rounded-card bg-paper p-6 sm:p-9">
            <DemoForm />
          </div>
        </Frame>
      </section>
    </>
  );
}
