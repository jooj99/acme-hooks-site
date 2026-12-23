type EventStatus = "delivered" | "failed" | "retried";

type LogEvent = {
  time: string;
  type: string;
  endpoint: string;
  response: string;
  status: EventStatus;
};

const events: LogEvent[] = [
  { time: "14:02:07", type: "invoice.paid", endpoint: "/hooks/billing", response: "200", status: "delivered" },
  { time: "14:02:09", type: "order.created", endpoint: "/hooks/orders", response: "503", status: "failed" },
  { time: "14:02:11", type: "user.updated", endpoint: "/hooks/users", response: "200", status: "delivered" },
  { time: "14:02:19", type: "order.created", endpoint: "/hooks/orders", response: "200", status: "retried" },
  { time: "14:02:24", type: "invoice.paid", endpoint: "/hooks/billing", response: "200", status: "delivered" },
  { time: "14:02:31", type: "refund.issued", endpoint: "/hooks/billing", response: "timeout", status: "failed" },
  { time: "14:02:41", type: "refund.issued", endpoint: "/hooks/billing", response: "200", status: "retried" },
];

const statusStyles: Record<EventStatus, string> = {
  delivered: "border-line text-muted",
  failed: "border-alert text-alert",
  retried: "border-primary text-primary",
};

/** Hero visual: a sample log of delivered, failed and retried webhooks. */
export function EventLog() {
  return (
    <figure className="border border-ink bg-panel font-mono text-label">
      <figcaption className="flex justify-between border-b border-ink px-4 py-3">
        <span>Event log</span>
        <span className="text-muted">Sample data</span>
      </figcaption>
      <table className="w-full text-left">
        <thead className="sr-only">
          <tr>
            <th scope="col">Time</th>
            <th scope="col">Event</th>
            <th scope="col">Response</th>
            <th scope="col">Status</th>
          </tr>
        </thead>
        <tbody>
          {events.map((event) => (
            <tr key={event.time} className="border-b border-line last:border-b-0">
              <td className="hidden py-3 pl-4 align-top text-muted sm:table-cell">{event.time}</td>
              <td className="py-3 pl-4">
                {event.type}
                <span className="block text-muted">{event.endpoint}</span>
              </td>
              <td
                className={`px-2 py-3 text-right align-top ${
                  event.status === "failed" ? "text-alert" : "text-muted"
                }`}
              >
                {event.response}
              </td>
              <td className="w-px py-3 pr-4 pl-2 align-top">
                <span className={`block border px-2 text-center ${statusStyles[event.status]}`}>
                  {event.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
