import type { ReactNode } from "react";
import { Spectrogram } from "@/components/spectrogram";

function AnswersVisual() {
  const moments = [
    { time: "Tue 03:12:40", length: "3.0 s" },
    { time: "Tue 04:40:06", length: "2.5 s" },
    { time: "Wed 01:05:51", length: "3.5 s" },
  ];

  return (
    <div className="w-full border border-ink bg-paper">
      <p className="border-b border-line px-4 py-3">When does it knock?</p>
      <ul className="font-mono text-label">
        {moments.map((moment) => (
          <li
            key={moment.time}
            className="flex justify-between border-b border-line px-4 py-2.5 last:border-b-0"
          >
            <span className="text-signal">{moment.time}</span>
            <span className="text-muted">{moment.length}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function DetectorsVisual() {
  const clips = [
    { sound: "pump-room", label: "knock", match: true },
    { sound: "support-call", label: "not a knock", match: false },
    { sound: "dawn-chorus", label: "not a knock", match: false },
  ] as const;

  return (
    <ul className="grid w-full grid-cols-1 gap-2 font-mono text-label">
      {clips.map((clip) => (
        <li key={clip.sound} className="flex items-center gap-3">
          <Spectrogram sound={clip.sound} columns={180} rows={24} className="h-12 min-w-0 flex-1" />
          <span
            className={`w-28 border px-2 py-1 text-center ${
              clip.match ? "border-signal bg-signal-tint text-signal-strong" : "border-line text-muted"
            }`}
          >
            {clip.label}
          </span>
        </li>
      ))}
    </ul>
  );
}

function PipelinesVisual() {
  const files = [
    { name: "thu-0100.wav", result: "clear" },
    { name: "thu-0200.wav", result: "clear" },
    { name: "thu-0300.wav", result: "2 knocks" },
    { name: "thu-0400.wav", result: "listening" },
  ];

  return (
    <ul className="w-full border border-ink bg-paper font-mono text-label">
      {files.map((file) => (
        <li
          key={file.name}
          className="flex justify-between border-b border-line px-4 py-2.5 last:border-b-0"
        >
          {file.name}
          <span className={file.result === "2 knocks" ? "text-signal" : "text-muted"}>
            {file.result}
          </span>
        </li>
      ))}
    </ul>
  );
}

const capabilities: { title: string; body: string; visual: ReactNode }[] = [
  {
    title: "Answers",
    body: "Ask about a recording in plain words. Get back the moments that match, with timestamps you can play.",
    visual: <AnswersVisual />,
  },
  {
    title: "Detectors",
    body: "Teach it a sound of your own. Your agent gathers the examples, trains the detector and tests it.",
    visual: <DetectorsVisual />,
  },
  {
    title: "Pipelines",
    body: "Run the detector on every new file, and send what it hears to the people who need to know.",
    visual: <PipelinesVisual />,
  },
];

/** The three things the product does, each with a small sample. */
export function Capabilities() {
  return (
    <ul className="grid grid-cols-1 gap-x-6 gap-y-12 lg:grid-cols-3">
      {capabilities.map((capability) => (
        <li key={capability.title}>
          <div className="flex h-64 items-center bg-panel p-6">{capability.visual}</div>
          <h3 className="mt-6 text-heading font-light">{capability.title}</h3>
          <p className="mt-2 max-w-prose text-muted">{capability.body}</p>
        </li>
      ))}
    </ul>
  );
}
