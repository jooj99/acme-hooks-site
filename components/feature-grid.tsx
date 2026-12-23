import type { ReactNode } from "react";

/** Default retry schedule. `state` shows an event delivered on the fourth attempt. */
const attempts = [
  { wait: "0s", state: "failed" },
  { wait: "10s", state: "failed" },
  { wait: "1m", state: "failed" },
  { wait: "10m", state: "delivered" },
  { wait: "1h", state: "unused" },
  { wait: "6h", state: "unused" },
  { wait: "24h", state: "unused" },
] as const;

const attemptStyles = {
  failed: "border-alert bg-alert",
  delivered: "border-primary bg-primary",
  unused: "border-line bg-paper",
};

const storedEvents = ["evt_4k81", "evt_4k82", "evt_4k85"];

function CatchVisual() {
  return (
    <div className="w-full max-w-md border border-ink bg-paper">
      <p className="flex justify-between border-b border-line px-4 py-2.5">
        <span>POST /hooks/billing</span>
        <span className="text-primary">stored</span>
      </p>
      <pre className="overflow-hidden px-4 py-3 text-muted">{`content-type: application/json
webhook-id: evt_4k81
webhook-signature: v1,9f2c...

{ "type": "invoice.paid", "amount": 4900 }`}</pre>
    </div>
  );
}

function RetryVisual() {
  return (
    <ol className="grid w-full max-w-md grid-cols-7 gap-1.5 text-center">
      {attempts.map((attempt) => (
        <li key={attempt.wait}>
          <span className={`block h-16 border ${attemptStyles[attempt.state]}`} />
          <span className="mt-2 block">{attempt.wait}</span>
          <span className="sr-only">{attempt.state}</span>
        </li>
      ))}
    </ol>
  );
}

function AlertVisual() {
  return (
    <div className="w-full max-w-md border border-alert bg-paper">
      <p className="border-b border-alert bg-alert-tint px-4 py-2.5 text-alert">
        /hooks/billing is failing
      </p>
      <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 px-4 py-3">
        <dt className="text-muted">Response</dt>
        <dd>Timeout after 10 seconds</dd>
        <dt className="text-muted">Since</dt>
        <dd>14:02:31 UTC</dd>
        <dt className="text-muted">Next step</dt>
        <dd>Retrying. No events lost.</dd>
      </dl>
    </div>
  );
}

function ReplayVisual() {
  return (
    <div className="w-full max-w-md border border-ink bg-paper">
      <ul>
        {storedEvents.map((id) => (
          <li key={id} className="flex items-center gap-3 border-b border-line px-4 py-2.5">
            <span aria-hidden="true" className="size-3 border border-primary bg-primary" />
            {id}
            <span className="ml-auto text-muted">refund.issued</span>
          </li>
        ))}
      </ul>
      <p className="bg-primary px-4 py-2.5 text-paper">Replay {storedEvents.length} events</p>
    </div>
  );
}

type Feature = { title: string; body: string; visual: ReactNode; className: string };

const features: Feature[] = [
  {
    title: "Catch every event",
    body: "Webhooks are recorded before they reach your server: headers, payload, response and timing. If your endpoint is down, you still have the event.",
    visual: <CatchVisual />,
    className: "lg:col-span-7 lg:border-r",
  },
  {
    title: "Retry on a sane schedule",
    body: "Seven attempts over about 31 hours, with jitter. Long enough to cover a bad night and the morning after.",
    visual: <RetryVisual />,
    className: "lg:col-span-5",
  },
  {
    title: "Alert once, usefully",
    body: "Your team hears about an endpoint when it starts failing. One alert per incident, not one per event.",
    visual: <AlertVisual />,
    className: "lg:col-span-5 lg:border-r",
  },
  {
    title: "Replay after the fix",
    body: "Ship the fix, pick the events that failed, and send them again. No script, no database archaeology.",
    visual: <ReplayVisual />,
    className: "lg:col-span-7",
  },
];

/** Ruled grid of product features, each with a small HTML/CSS illustration. */
export function FeatureGrid() {
  return (
    <ul className="grid grid-cols-1 lg:grid-cols-12">
      {features.map((feature) => (
        <li
          key={feature.title}
          className={`flex flex-col border-b border-line last:border-b-0 lg:nth-last-2:border-b-0 ${feature.className}`}
        >
          <div className="flex min-h-72 flex-1 items-center justify-center border-b border-line bg-panel px-gutter py-stack font-mono text-label">
            {feature.visual}
          </div>
          <div className="px-gutter py-8">
            <h3 className="font-serif text-heading">{feature.title}</h3>
            <p className="mt-2 max-w-prose text-muted">{feature.body}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
