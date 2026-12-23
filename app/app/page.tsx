import { DetectorSettingsForm } from "@/app/app/detector-settings-form";
import { Frame } from "@/components/frame";
import { Spectrogram } from "@/components/spectrogram";
import { StatusBadge } from "@/components/status-badge";
import { recordings } from "@/content/demo-workspace";
import { getDetectorSettings, resultChannels } from "@/lib/detector-settings";
import { requireSession } from "@/lib/session";

const summary = [
  { label: "Recordings", value: recordings.length },
  {
    label: "With a match",
    value: recordings.filter((recording) => recording.status === "matched").length,
  },
  {
    label: "Knocks heard",
    value: recordings.reduce((total, recording) => total + recording.matches, 0),
  },
];

export default async function DashboardPage() {
  await requireSession();
  const settings = await getDetectorSettings();

  return (
    <>
      <Spectrogram sound="pump-room" className="h-32 w-full" />
      <Frame className="py-stack">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h1 className="text-title font-light">Bearing knock</h1>
          <p className="font-mono text-label text-muted">Sample data</p>
        </div>

        <dl className="mt-8 grid gap-4 sm:grid-cols-3">
          {summary.map(({ label, value }) => (
            <div key={label} className="flex items-baseline justify-between bg-panel px-5 py-4">
              <dt className="text-small text-muted">{label}</dt>
              <dd className="text-title font-light">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_22rem]">
          <section className="min-w-0">
            <h2 className="text-heading font-light">Recordings</h2>
            <table className="mt-4 w-full border-t border-ink text-left font-mono text-label">
              <thead className="text-muted">
                <tr className="border-b border-line">
                  <th scope="col" className="py-3 font-normal">
                    File
                  </th>
                  <th scope="col" className="hidden py-3 font-normal sm:table-cell">
                    Length
                  </th>
                  <th scope="col" className="px-4 py-3 text-right font-normal">
                    Matches
                  </th>
                  <th scope="col" className="py-3 text-center font-normal">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {recordings.map((recording) => (
                  <tr key={recording.file} className="border-b border-line">
                    <td className="py-3">
                      {recording.file}
                      <span className="block text-muted">{recording.place}</span>
                    </td>
                    <td className="hidden py-3 align-top text-muted sm:table-cell">
                      {recording.length}
                    </td>
                    <td className="px-4 py-3 text-right align-top text-muted">
                      {recording.matches}
                    </td>
                    <td className="w-px py-3 align-top">
                      <StatusBadge status={recording.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section>
            <h2 className="text-heading font-light">Detector settings</h2>
            <p className="mt-2 mb-6 text-small text-muted">
              Saved in this browser for eight hours. The demo does not send results.
            </p>
            <DetectorSettingsForm settings={settings} channels={resultChannels} />
          </section>
        </div>
      </Frame>
    </>
  );
}
