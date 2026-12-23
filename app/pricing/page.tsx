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
        title="Pay for events, not for outages."
        intro="Plans are based on events per month. Retries are free on all of them."
      >
        <PlanList />
      </Section>

      <Section title="Questions, answered.">
        <dl className="grid gap-8 md:grid-cols-3">
          {pricingFaq.map((item) => (
            <div key={item.question} className="border-t border-ink pt-5">
              <dt className="font-medium">{item.question}</dt>
              <dd className="mt-3 text-muted">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <CTA />
    </>
  );
}
