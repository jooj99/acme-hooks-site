import { products } from "@/content/products";
import { explainPlan, formatChange, planBake } from "@/lib/bake-plan";

const [croissants] = products;
const conditions = { saturday: true, rain: true, market: true };

/** One planned number as a waterfall: the usual day, then each reason to change it. */
export function PlanBreakdown() {
  const steps = explainPlan(croissants, conditions);
  const total = planBake(croissants, conditions);

  const ends = steps.map((_, index) =>
    steps.slice(0, index + 1).reduce((sum, step) => sum + step.change, 0),
  );
  const scaleMax = Math.max(...ends);

  const rows = [
    ...steps.map((step, index) => {
      const from = index === 0 ? 0 : ends[index - 1];
      return {
        label: step.label,
        value: index === 0 ? String(step.change) : formatChange(step.change),
        start: Math.min(from, ends[index]),
        size: Math.abs(step.change),
        color: "bg-slate",
      };
    }),
    { label: "Croissants to bake", value: String(total), start: 0, size: total, color: "bg-amber" },
  ];

  return (
    <figure className="rounded-card bg-paper px-5 py-2 sm:px-8 sm:py-4">
      <ul>
        {rows.map((row) => (
          <li
            key={row.label}
            className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-3 border-b border-line py-5 last:border-b-0 last:font-semibold md:grid-cols-[14rem_1fr_5rem]"
          >
            <span>{row.label}</span>
            <span
              aria-hidden="true"
              className="relative order-last col-span-2 h-6 md:order-none md:col-span-1 md:h-9"
            >
              <span
                className={`absolute inset-y-0 ${row.color}`}
                style={{
                  left: `${(row.start / scaleMax) * 100}%`,
                  width: `${(row.size / scaleMax) * 100}%`,
                }}
              />
            </span>
            <span className="text-right text-heading font-medium tabular-nums">{row.value}</span>
          </li>
        ))}
      </ul>
      <figcaption className="sr-only">Example plan for a rainy Saturday with a street market.</figcaption>
    </figure>
  );
}
