import { Button } from "@/components/button";
import { formatEvents, formatPrice, plans } from "@/content/pricing";
import { demoHref } from "@/content/site";

export function PlanList() {
  return (
    <ul className="grid border-t border-l border-ink md:grid-cols-3">
      {plans.map((plan) => (
        <li
          key={plan.id}
          className={`flex flex-col border-r border-b border-ink p-6 lg:p-8 ${
            plan.featured ? "bg-panel" : ""
          }`}
        >
          <h2 className="font-serif text-heading">{plan.name}</h2>
          <p className="mt-2 text-small text-muted md:min-h-16">{plan.description}</p>
          <p className="mt-6">
            <span className="font-serif text-title">{formatPrice(plan.price)}</span>
            <span className="font-mono text-label text-muted"> /mo</span>
          </p>
          <p className="mt-2 font-mono text-label text-primary">
            {formatEvents(plan.eventsPerMonth)} events/mo
          </p>
          <ul className="mt-6 mb-8 border-t border-line text-small">
            {plan.features.map((feature) => (
              <li key={feature} className="border-b border-line py-2.5">
                {feature}
              </li>
            ))}
          </ul>
          <Button
            href={demoHref}
            variant={plan.featured ? "primary" : "secondary"}
            className="mt-auto"
          >
            Request a demo
          </Button>
        </li>
      ))}
    </ul>
  );
}
