import type { Metadata } from "next";
import { BakePlanner } from "@/components/bake-planner";
import { Button } from "@/components/button";
import { DayTimeline } from "@/components/day-timeline";
import { DemoForm } from "@/components/demo-form";
import { Frame } from "@/components/frame";
import { GuessComparison } from "@/components/guess-comparison";
import { PastryIcon } from "@/components/pastry-icon";
import { PlanBreakdown } from "@/components/plan-breakdown";
import { Scallop } from "@/components/scallop";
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
      <section className="bg-pink">
        <Frame className="pt-10 pb-12 md:pt-14">
          <div className="flex items-center justify-between gap-8">
            <div>
              <h1 className="max-w-[13ch] font-display text-display text-balance text-cobalt">
                {site.headline}
              </h1>
              <p className="mt-8 max-w-prose text-lead">
                {site.name} tells independent bakeries how much of everything to bake tomorrow. It
                looks at past sales, the weather and what is happening on your street.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={demoHref}>Request a demo</Button>
                <Button href={loginHref} variant="secondary">
                  Look around a demo shop
                </Button>
              </div>
            </div>
            <PastryIcon
              pastry="croissant"
              className="hidden w-2/5 max-w-120 shrink-0 rotate-12 lg:block"
            />
          </div>
          <div className="mt-14">
            <BakePlanner />
          </div>
        </Frame>
      </section>
      <Scallop className="fill-pink" />

      <Section
        title="Every bake is a guess, and both ways of being wrong cost you"
        intro="Bake too few and you turn people away. Bake too many and you pay for the trash."
      >
        <GuessComparison />
      </Section>

      <Section
        tone="butter"
        title="Every number shows its math"
        intro="You can see what went into the plan, and change any part you disagree with."
      >
        <PlanBreakdown />
      </Section>

      <Section tone="cobalt" title="It fits around the day you already have">
        <DayTimeline />
      </Section>

      <Section title="Made for small counters">
        <UseCaseList headingLevel="h3" />
      </Section>

      <section id="demo" className="scroll-mt-16 bg-pink">
        <Frame className="grid gap-stack py-section lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="font-display text-title text-balance text-cobalt">
              See tomorrow’s bake for your shop
            </h2>
            <p className="mt-5 max-w-prose text-lead">
              Bring a few weeks of sales. We will go through a plan together in twenty minutes, at a
              time that is not four in the morning.
            </p>
            <div className="mt-10 hidden gap-4 lg:flex">
              <PastryIcon pastry="cookie" className="size-32" />
              <PastryIcon pastry="baguette" className="size-32" />
              <PastryIcon pastry="roll" className="size-32" />
            </div>
          </div>
          <div className="self-start rounded-card bg-paper p-6 sm:p-9">
            <DemoForm />
          </div>
        </Frame>
      </section>
    </>
  );
}
