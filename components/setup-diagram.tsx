const stops = [
  { title: "Your provider", detail: "Sends the webhook" },
  { title: "Acme Hooks", detail: "Records, forwards, retries" },
  { title: "Your endpoint", detail: "Same body, same headers" },
];

/** The one-line URL change, and the path a webhook takes afterwards. */
export function SetupDiagram() {
  return (
    <div className="border border-ink">
      <pre
        tabIndex={0}
        className="overflow-x-auto bg-ink p-6 font-mono text-small text-paper lg:p-8"
      >
        <code>
          <span className="text-inverse-muted">{"- https://api.yourapp.example/hooks/billing\n"}</span>
          {"+ https://in.acmehooks.example/ep_billing"}
        </code>
      </pre>
      <ol className="grid md:grid-cols-3">
        {stops.map((stop, index) => (
          <li
            key={stop.title}
            className="relative border-t border-ink p-6 md:not-first:border-l lg:p-8"
          >
            {index > 0 && (
              <span
                aria-hidden="true"
                className="absolute top-0 left-6 flex size-8 -translate-y-1/2 items-center justify-center border border-ink bg-paper md:top-1/2 md:left-0 md:-translate-x-1/2"
              >
                <span className="rotate-90 md:rotate-0">→</span>
              </span>
            )}
            <p className="font-serif text-heading">{stop.title}</p>
            <p className="mt-1 font-mono text-label text-muted">{stop.detail}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
