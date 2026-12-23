import { CTA } from "@/components/cta";
import { PlanList } from "@/components/plan-list";
import { Section } from "@/components/section";
import { pricingFaq } from "@/content/pricing";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Pricing",
  description: "Acme Hooks pricing, based on how many webhook events you receive each month.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <>
      <Section
        as="h1"
        flush
        title="Pay for events, not for outages."
        intro="Plans are based on events per month. Retries are free on all of them."
      >
        <PlanList headingLevel="h2" />
      </Section>

      <Section flush title="Questions, answered.">
        <dl className="grid md:grid-cols-3">
          {pricingFaq.map((item) => (
            <div
              key={item.question}
              className="border-b border-line px-gutter py-stack last:border-b-0 md:border-b-0 md:not-last:border-r"
            >
              <dt className="font-serif text-heading">{item.question}</dt>
              <dd className="mt-4 text-muted">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <CTA />
    </>
  );
}
