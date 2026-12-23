import { CardGrid } from "@/components/card-grid";
import { CTA } from "@/components/cta";
import { PastryIcon } from "@/components/pastry-icon";
import { PlanList } from "@/components/plan-list";
import { PageHeader, Section } from "@/components/section";
import { Frame } from "@/components/frame";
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
        intro="Monthly, with no contract and no charge per pastry."
        art={<PastryIcon pastry="cookie" className="size-72" />}
      />

      <Frame className="pt-12">
        <PlanList />
      </Frame>

      <Section title="Common questions">
        <CardGrid items={pricingFaq} />
      </Section>

      <CTA />
    </>
  );
}
