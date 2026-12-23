import type { Metadata } from "next";
import Link from "next/link";
import { Backtest } from "@/components/backtest";
import { Button } from "@/components/button";
import { DataFlow } from "@/components/data-flow";
import { DemoForm } from "@/components/demo-form";
import { FeatureList } from "@/components/feature-list";
import { ForecastBreakdown } from "@/components/forecast-breakdown";
import { ForecastConsole } from "@/components/forecast-console";
import { Frame } from "@/components/frame";
import { Section } from "@/components/section";
import { UseCaseList } from "@/components/use-case-list";
import { demoHref, docsHref, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { getSiteUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  ...pageMetadata({ title: site.name, description: site.description, path: "/" }),
  title: { absolute: `${site.name}: the demand forecasting API for fresh food` },
};

export default function HomePage() {
  return (
    <>
      <section className="bg-petrol text-paper">
        <Frame className="pt-10 pb-16 md:pt-16 md:pb-24">
          <Link
            href={docsHref}
            className="inline-block rounded-control border border-petrol-line px-3 py-1.5 text-small text-petrol-soft hover:border-petrol-soft hover:text-paper"
          >
            New: a sandbox API, no key needed <span aria-hidden="true">→</span>
          </Link>
          <div className="mt-8 grid gap-x-16 gap-y-8 lg:grid-cols-[3fr_2fr] lg:items-end">
            <h1 className="max-w-[14ch] text-display font-medium text-balance">{site.headline}</h1>
            <div>
              <p className="max-w-prose text-lead text-petrol-soft">
                Send your sales. Get back a number for every product, in every shop, for tomorrow,
                with a range and the reasons behind it.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button href={docsHref} variant="inverse">
                  Read the docs
                </Button>
                <Button href={demoHref} variant="inverseSecondary">
                  Request a demo
                </Button>
              </div>
            </div>
          </div>
          <div className="mt-14">
            <ForecastConsole siteUrl={getSiteUrl().origin} />
          </div>
        </Frame>
      </section>

      <Section
        title="Sales in, tomorrow out"
        intro="Two API calls and an optional webhook. The dashboard does the same with a spreadsheet. The payloads below are examples."
      >
        <DataFlow />
      </Section>

      <Section
        tone="petrol"
        title="Test it on your own past first"
        intro="Upload your history, and we forecast each past day using only what was known the evening before. Then you compare."
      >
        <Backtest />
      </Section>

      <Section
        tone="mist"
        title="Every number shows its math"
        intro="The response lists what moved the forecast and by how much, so you can check it, display it or overrule it."
      >
        <ForecastBreakdown />
      </Section>

      <Section title="Built for things that go stale">
        <FeatureList />
      </Section>

      <Section title="Where it fits">
        <UseCaseList headingLevel="h3" />
      </Section>

      <section id="demo" className="scroll-mt-16 bg-mist">
        <Frame className="grid gap-stack py-section lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-title font-medium text-balance">See it on your own data</h2>
            <p className="mt-5 max-w-prose text-lead text-muted">
              Bring an export of your sales. In a twenty-minute call, an engineer will run a
              backtest with you and go through where it misses.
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
