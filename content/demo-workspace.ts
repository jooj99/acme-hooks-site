import type { RecordingStatus } from "@/components/status-badge";

type Recording = {
  file: string;
  place: string;
  length: string;
  matches: number;
  status: RecordingStatus;
};

/** Sample recordings for the demo workspace, newest first. */
export const recordings: Recording[] = [
  { file: "thu-0400.wav", place: "Pump room", length: "60 min", matches: 0, status: "listening" },
  { file: "thu-0300.wav", place: "Pump room", length: "60 min", matches: 2, status: "matched" },
  { file: "thu-0200.wav", place: "Pump room", length: "60 min", matches: 0, status: "clear" },
  { file: "thu-0100.wav", place: "Pump room", length: "60 min", matches: 0, status: "clear" },
  { file: "wed-0100.wav", place: "Pump room", length: "60 min", matches: 1, status: "matched" },
  { file: "wed-0000.wav", place: "Loading bay", length: "60 min", matches: 0, status: "clear" },
  { file: "tue-0300.wav", place: "Pump room", length: "60 min", matches: 1, status: "matched" },
];
