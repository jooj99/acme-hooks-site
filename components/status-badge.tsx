export type RecordingStatus = "matched" | "clear" | "listening";

const styles: Record<RecordingStatus, string> = {
  matched: "border-signal bg-signal-tint text-signal-strong",
  clear: "border-line text-muted",
  listening: "border-ink text-ink",
};

export function StatusBadge({ status }: { status: RecordingStatus }) {
  return (
    <span className={`block border px-2 text-center font-mono text-label ${styles[status]}`}>
      {status}
    </span>
  );
}
