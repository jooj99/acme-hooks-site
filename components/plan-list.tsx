import { Button } from "@/components/button";
import { formatEvents, formatPrice, plans } from "@/content/pricing";
import { demoHref } from "@/content/site";

/** Pricing columns. The featured plan is shown on the primary color. */
export function PlanList({ headingLevel: Heading }: { headingLevel: "h2" | "h3" }) {
  return (
    <ul className="grid md:grid-cols-3">
      {plans.map((plan) => {
        const line = plan.featured ? "border-inverse-line" : "border-line";
        const muted = plan.featured ? "text-inverse-muted" : "text-muted";

        return (
          <li
            key={plan.id}
            className={`flex flex-col px-gutter py-stack ${
              plan.featured ? "bg-primary text-paper" : ""
            }`}
          >
            <Heading className="font-serif text-heading">{plan.name}</Heading>
            <p className={`mt-2 text-small md:min-h-18 ${muted}`}>{plan.description}</p>
            <p className="mt-8">
              <span className="font-serif text-display">{formatPrice(plan.price)}</span>
              <span className={`font-mono text-label ${muted}`}> /mo</span>
            </p>
            <p className="mt-4 font-mono text-label">
              {formatEvents(plan.eventsPerMonth)} events/mo
            </p>
            <ul className={`mt-8 mb-10 border-t text-small ${line}`}>
              {plan.features.map((feature) => (
                <li key={feature} className={`border-b py-3 ${line}`}>
                  {feature}
                </li>
              ))}
            </ul>
            <Button
              href={demoHref}
              variant={plan.featured ? "inverse" : "secondary"}
              className="mt-auto"
            >
              Request a demo
            </Button>
          </li>
        );
      })}
    </ul>
  );
}
