import { Button } from "@/components/button";
import { formatPrice, formatShops, plans } from "@/content/pricing";
import { demoHref } from "@/content/site";

/** Pricing cards. The featured plan is shown on cobalt. */
export function PlanList() {
  return (
    <ul className="grid gap-4 lg:grid-cols-3">
      {plans.map((plan) => {
        const muted = plan.featured ? "text-cobalt-soft" : "text-muted";

        return (
          <li
            key={plan.id}
            className={`flex flex-col rounded-card p-7 sm:p-9 ${
              plan.featured ? "bg-cobalt text-paper" : "bg-pink-soft"
            }`}
          >
            <h2 className="text-heading font-semibold">{plan.name}</h2>
            <p className="mt-4 whitespace-nowrap">
              <span
                className={`font-display text-display ${plan.featured ? "text-butter" : "text-cobalt"}`}
              >
                {formatPrice(plan.price)}
              </span>
              <span className={`text-small ${muted}`}> /mo</span>
            </p>
            <p className="mt-3 text-lead font-semibold">{formatShops(plan.shops)}</p>
            <p className={`mt-2 ${muted}`}>{plan.description}</p>
            <ul className="mt-6 mb-9 list-disc space-y-2 pl-5">
              {plan.features.map((feature) => (
                <li key={feature}>{feature}</li>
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
