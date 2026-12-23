import { AlertSettingsForm } from "@/app/app/alert-settings-form";
import { Frame } from "@/components/frame";
import { type EventStatus, StatusBadge } from "@/components/status-badge";
import { workspaceEvents } from "@/content/demo-workspace";
import { alertChannels, getAlertSettings } from "@/lib/alert-settings";
import { requireSession } from "@/lib/session";

const summary: { label: string; status: EventStatus }[] = [
  { label: "Delivered first time", status: "delivered" },
  { label: "Delivered after a retry", status: "retried" },
  { label: "Still failing", status: "failed" },
];

export default async function DashboardPage() {
  await requireSession();
  const settings = await getAlertSettings();

  return (
    <Frame className="border-b">
      <div className="flex flex-wrap items-end justify-between gap-4 px-gutter py-stack">
        <h1 className="font-serif text-title">Dashboard</h1>
        <p className="font-mono text-label text-muted">Sample data</p>
      </div>

      <dl className="grid border-y border-line sm:grid-cols-3">
        {summary.map(({ label, status }) => (
          <div
            key={status}
            className="flex items-baseline justify-between border-b border-line px-gutter py-5 last:border-b-0 sm:flex-col-reverse sm:border-b-0 sm:not-last:border-r"
          >
            <dt className="text-small text-muted">{label}</dt>
            <dd
              className={`font-serif text-title ${status === "failed" ? "text-alert" : "text-ink"}`}
            >
              {workspaceEvents.filter((event) => event.status === status).length}
            </dd>
          </div>
        ))}
      </dl>

      <div className="grid lg:grid-cols-[1fr_24rem]">
        <section className="min-w-0 border-b border-line lg:border-r lg:border-b-0">
          <h2 className="px-gutter py-6 font-serif text-heading">Recent events</h2>
          <table className="w-full border-t border-line text-left font-mono text-label">
            <thead className="text-muted">
              <tr className="border-b border-line">
                <th scope="col" className="hidden py-3 pl-gutter font-normal sm:table-cell">
                  Time
                </th>
                <th scope="col" className="py-3 pl-gutter font-normal">
                  Event
                </th>
                <th scope="col" className="px-2 py-3 text-right font-normal">
                  Attempts
                </th>
                <th scope="col" className="py-3 pr-gutter pl-2 text-center font-normal">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {workspaceEvents.map((event) => (
                <tr key={event.id} className="border-b border-line last:border-b-0">
                  <td className="hidden py-3 pl-gutter align-top text-muted sm:table-cell">
                    {event.time}
                  </td>
                  <td className="py-3 pl-gutter">
                    {event.type}
                    <span className="block text-muted">{event.endpoint}</span>
                  </td>
                  <td className="px-2 py-3 text-right align-top text-muted">{event.attempts}</td>
                  <td className="w-px py-3 pr-gutter pl-2 align-top">
                    <StatusBadge status={event.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="px-gutter py-6">
          <h2 className="font-serif text-heading">Alert settings</h2>
          <p className="mt-2 mb-6 text-small text-muted">
            Saved in this browser for eight hours. The demo does not send alerts.
          </p>
          <AlertSettingsForm settings={settings} channels={alertChannels} />
        </section>
      </div>
    </Frame>
  );
}
