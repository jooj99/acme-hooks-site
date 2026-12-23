import { PastryIcon } from "@/components/pastry-icon";
import { products } from "@/content/products";
import { explainPlan, planBake } from "@/lib/bake-plan";

const [croissants] = products;
const conditions = { saturday: true, rain: true, market: true };

function formatChange(change: number): string {
  return change < 0 ? `−${Math.abs(change)}` : `+${change}`;
}

/** One planned number, broken into the reasons behind it. */
export function PlanBreakdown() {
  const steps = explainPlan(croissants, conditions);

  return (
    <div className="grid gap-4 lg:grid-cols-[3fr_2fr]">
      <ul className="grid gap-4 sm:grid-cols-2">
        {steps.map((step, index) => (
          <li key={step.label} className="rounded-card bg-paper p-6">
            <span className="block font-display text-display text-cobalt">
              {index === 0 ? step.change : formatChange(step.change)}
            </span>
            <span className="mt-3 block font-semibold">{step.label}</span>
          </li>
        ))}
      </ul>
      <div className="flex flex-col justify-between gap-8 rounded-card bg-cobalt p-6 text-paper sm:p-8">
        <PastryIcon pastry="croissant" className="size-32 sm:size-44" />
        <p>
          <span className="block font-display text-display">
            {planBake(croissants, conditions)}
          </span>
          <span className="mt-3 block text-lead font-semibold">croissants to bake</span>
        </p>
      </div>
    </div>
  );
}
