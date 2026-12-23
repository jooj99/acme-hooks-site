"use client";

import { useEffect, useState } from "react";
import { Frame } from "@/components/frame";
import { Spectrogram } from "@/components/spectrogram";
import { playPumpRoom } from "@/lib/play-pump-room";
import { pumpRoomSounds, recordingSeconds } from "@/lib/spectrogram";

const sounds = Object.values(pumpRoomSounds);
const percent = (value: number) => `${value * 100}%`;

/** Hero visual: a playable, synthesized recording with the detected sounds marked. */
export function ListeningDemo() {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;

    const stop = playPumpRoom();
    const timer = setTimeout(() => setPlaying(false), recordingSeconds * 1000);

    return () => {
      clearTimeout(timer);
      stop();
    };
  }, [playing]);

  return (
    <figure className="bg-ink text-paper">
      <div className="relative h-72 overflow-hidden md:h-104">
        <Spectrogram sound="pump-room" className="absolute inset-0 size-full" />
        <ul className="font-mono text-label">
          {sounds.map((sound) => (
            <li
              key={sound.label}
              className="absolute border border-paper"
              style={{
                left: percent(sound.start / recordingSeconds),
                width: percent((sound.end - sound.start) / recordingSeconds),
                bottom: percent(sound.low),
                height: percent(sound.high - sound.low),
              }}
            >
              <span
                className={`absolute bottom-full bg-paper px-1.5 whitespace-nowrap text-ink ${
                  sound.end > recordingSeconds * 0.75 ? "-right-px" : "-left-px"
                }`}
              >
                {sound.label}
              </span>
            </li>
          ))}
        </ul>
        {playing && (
          <span
            aria-hidden="true"
            className="absolute inset-y-0 w-0.5 animate-playhead bg-paper"
          />
        )}
      </div>
      <Frame className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-4">
        <figcaption className="font-mono text-label text-inverse-muted">
          pump-room.wav, 12 seconds. A synthesized example.
        </figcaption>
        <button
          type="button"
          onClick={() => setPlaying(!playing)}
          className="border border-paper px-4 py-2 text-small hover:bg-paper hover:text-ink"
        >
          {playing ? "Stop" : "Play the recording"}
        </button>
      </Frame>
    </figure>
  );
}
