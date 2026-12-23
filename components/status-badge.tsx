export type EventStatus = "delivered" | "failed" | "retried";

const styles: Record<EventStatus, string> = {
  delivered: "border-line text-muted",
  failed: "border-alert bg-alert-tint text-alert",
  retried: "border-primary bg-primary-tint text-primary",
};

export function StatusBadge({ status }: { status: EventStatus }) {
  return (
    <span className={`block border px-2 text-center font-mono text-label ${styles[status]}`}>
      {status}
    </span>
  );
}
