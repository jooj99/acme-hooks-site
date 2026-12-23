import { EventLog } from "@/components/event-log";

const endpoints = [
  { path: "/hooks/billing", failing: true },
  { path: "/hooks/orders", failing: false },
  { path: "/hooks/users", failing: false },
  { path: "/hooks/email", failing: false },
  { path: "/hooks/search", failing: false },
];

const attempts = [
  { label: "Attempt 1", result: "timeout", failed: true },
  { label: "Attempt 2", result: "200 OK", failed: false },
];

/** Relative delivery volume, in percent. Illustrative only. */
const volume = [
  38, 44, 41, 52, 47, 58, 63, 55, 49, 61, 70, 66, 59, 72, 78, 64, 57, 68, 81, 74, 69, 62, 76, 88,
  79, 71, 65, 73, 84, 92, 86, 77, 70, 64, 75, 83, 90, 82, 74, 68,
];
const failedBars = new Set([13, 14, 15, 28]);

const payload = `{
  "type": "refund.issued",
  "id": "evt_4k81",
  "amount": 4900,
  "currency": "usd"
}`;

/** Hero visual: the product console, built in HTML and CSS with sample data. */
export function Console() {
  return (
    <figure className="border border-b-0 border-ink bg-paper font-mono text-label text-ink">
      <figcaption className="flex items-center justify-between border-b border-ink bg-panel px-4 py-3">
        <span>production</span>
        <span className="text-muted">Sample data</span>
      </figcaption>

      <div className="grid md:grid-cols-[13rem_1fr] lg:grid-cols-[13rem_1fr_17rem]">
        <div className="hidden border-r border-line md:block">
          <p className="border-b border-line px-4 py-3">Endpoints</p>
          <ul>
            {endpoints.map((endpoint) => (
              <li
                key={endpoint.path}
                className={`flex items-center gap-2.5 px-4 py-2.5 ${
                  endpoint.failing ? "bg-alert-tint text-alert" : ""
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`size-2 ${endpoint.failing ? "bg-alert" : "bg-primary"}`}
                />
                {endpoint.path}
                {endpoint.failing && <span className="sr-only">(failing)</span>}
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0">
          <div
            role="img"
            aria-label="Bar chart of deliveries over time, with a few bars marked as failed"
            className="flex h-24 items-end gap-px border-b border-line px-4 pt-4 sm:gap-1"
          >
            {volume.map((height, index) => (
              <span
                key={index}
                className={`flex-1 ${failedBars.has(index) ? "bg-alert" : "bg-primary"}`}
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
          <EventLog />
        </div>

        <div className="hidden border-l border-line lg:block">
          <p className="border-b border-line px-4 py-3">refund.issued</p>
          <ul className="border-b border-line px-4 py-3">
            {attempts.map((attempt) => (
              <li key={attempt.label} className="flex justify-between py-1.5">
                <span className="text-muted">{attempt.label}</span>
                <span className={attempt.failed ? "text-alert" : "text-primary"}>
                  {attempt.result}
                </span>
              </li>
            ))}
          </ul>
          <pre className="px-4 py-4">{payload}</pre>
        </div>
      </div>
    </figure>
  );
}
