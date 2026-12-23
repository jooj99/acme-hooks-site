import { BacktestChart } from "@/components/backtest-chart";
import { backtest, backtestMiss } from "@/lib/backtest";

const results = [
  { label: "Forecast", value: backtestMiss.forecast, color: "bg-amber" },
  { label: "Same day last week", value: backtestMiss.lastWeek, color: "bg-slate" },
];

/** Backtest chart with the average miss next to it. For use on a petrol section. */
export function Backtest() {
  const largest = Math.max(...results.map(({ value }) => value));

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_18rem] lg:gap-14">
      <BacktestChart days={backtest} />
      <div>
        <h3 className="text-lead font-medium">Average miss per day</h3>
        <dl className="mt-6 grid gap-6">
          {results.map(({ label, value, color }) => (
            <div key={label}>
              <dt className="text-small text-petrol-soft">{label}</dt>
              <dd className="mt-1">
                <span className="font-mono text-heading">{value.toFixed(1)}</span>
                <span className="text-small text-petrol-soft"> croissants</span>
                <span
                  aria-hidden="true"
                  className={`mt-2 block h-2 rounded-r-xs ${color}`}
                  style={{ width: `${(value / largest) * 100}%` }}
                />
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 text-small text-petrol-soft">
          Last week’s number is what most shops use today, so it is the one to beat. If we cannot
          beat it on your data, you will see that before you pay.
        </p>
      </div>
    </div>
  );
}
