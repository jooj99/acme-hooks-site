import { Button } from "@/components/button";
import { formatHours, formatPrice, plans } from "@/content/pricing";
import { demoHref } from "@/content/site";

/** Pricing columns. The featured plan is shown on ink. */
export function PlanList() {
  return (
    <ul className="grid gap-6 lg:grid-cols-3">
      {plans.map((plan) => {
        const line = plan.featured ? "border-inverse-line" : "border-line";
        const muted = plan.featured ? "text-inverse-muted" : "text-muted";

        return (
          <li
            key={plan.id}
            className={`flex flex-col p-6 sm:p-8 ${
              plan.featured ? "bg-ink text-paper" : "bg-panel"
            }`}
          >
            <h2 className="text-heading font-light">{plan.name}</h2>
            <p className={`mt-2 text-small lg:min-h-11 ${muted}`}>{plan.description}</p>
            <p className="mt-8 whitespace-nowrap">
              <span className="text-display font-light">{formatPrice(plan.price)}</span>
              <span className={`text-small ${muted}`}> /mo</span>
            </p>
            <p className="mt-4">{formatHours(plan.hoursPerMonth)} hours of audio a month</p>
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
