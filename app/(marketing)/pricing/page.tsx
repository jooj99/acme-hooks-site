import { CTA } from "@/components/cta";
import { PlanList } from "@/components/plan-list";
import { Section } from "@/components/section";
import { pricingFaq } from "@/content/pricing";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Pricing",
  description: `${site.name} pricing, based on how many hours of audio you listen to each month.`,
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <>
      <Section
        as="h1"
        title="Pay by the hour of audio"
        intro="Ask as many questions as you like. Training detectors is included in every plan."
      >
        <PlanList />
      </Section>

      <Section title="Common questions">
        <dl className="grid gap-8 md:grid-cols-3">
          {pricingFaq.map((item) => (
            <div key={item.question} className="border-t border-ink pt-5">
              <dt className="text-heading font-light">{item.question}</dt>
              <dd className="mt-3 text-muted">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <CTA />
    </>
  );
}
