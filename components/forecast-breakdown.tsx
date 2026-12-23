import { products } from "@/content/products";
import { type Conditions, factorLabels, formatChange, getForecast } from "@/lib/forecast";

const [croissant] = products;
const conditions: Conditions = { day: "saturday", weather: "rain", event: "street_market" };

/** One forecast as a waterfall: the usual day, then each reason to change it. */
export function ForecastBreakdown() {
  const { forecast, reasons } = getForecast(croissant, conditions);

  const ends = reasons.map((_, index) =>
    reasons.slice(0, index + 1).reduce((sum, reason) => sum + reason.change, 0),
  );
  const scaleMax = Math.max(...ends);

  const rows = [
    ...reasons.map(({ factor, change }, index) => ({
      label: factorLabels[factor],
      value: index === 0 ? String(change) : formatChange(change),
      start: Math.min(index === 0 ? 0 : ends[index - 1], ends[index]),
      size: Math.abs(change),
      color: "bg-slate",
    })),
    { label: "Croissants to bake", value: String(forecast), start: 0, size: forecast, color: "bg-amber" },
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
            <span className="text-right font-mono text-heading">{row.value}</span>
          </li>
        ))}
      </ul>
      <figcaption className="sr-only">Example plan for a rainy Saturday with a street market.</figcaption>
    </figure>
  );
}
