import { CardGrid } from "@/components/card-grid";
import { CTA } from "@/components/cta";
import { Frame } from "@/components/frame";
import { PlanList } from "@/components/plan-list";
import { PageHeader, Section } from "@/components/section";
import { pricingFaq } from "@/content/pricing";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Pricing",
  description: `${site.name} pricing, based on how many shops you bake for.`,
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <>
      <PageHeader
        title="Priced by the shop"
        intro="Monthly, with no contract and no charge per request."
      />

      <Frame className="pt-section">
        <PlanList />
      </Frame>

      <Section title="Common questions">
        <CardGrid items={pricingFaq} />
      </Section>

      <CTA />
    </>
  );
}
