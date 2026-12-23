"use client";

import { useEffect, useRef } from "react";
import { createSpectrogram, type Sound } from "@/lib/spectrogram";

type SpectrogramProps = {
  sound: Sound;
  /** Resolution in cells. The canvas stretches to fill its container. */
  columns?: number;
  rows?: number;
  className?: string;
};

function readHeatScale(): number[][] {
  const styles = getComputedStyle(document.documentElement);
  return [0, 1, 2, 3, 4].map((step) => {
    const hex = styles.getPropertyValue(`--color-heat-${step}`).trim().slice(1);
    const full = hex.length === 3 ? [...hex].map((digit) => digit + digit).join("") : hex;
    return [0, 2, 4].map((start) => parseInt(full.slice(start, start + 2), 16));
  });
}

/** Decorative spectrogram, drawn on a canvas in the `heat` token colors. */
export function Spectrogram({
  sound,
  columns = 360,
  rows = 72,
  className = "",
}: SpectrogramProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const context = canvasRef.current?.getContext("2d");
    if (!context) return;

    const scale = readHeatScale();
    const image = context.createImageData(columns, rows);

    createSpectrogram(sound, columns, rows).forEach((value, index) => {
      const position = value * (scale.length - 1);
      const step = Math.min(Math.floor(position), scale.length - 2);
      for (let channel = 0; channel < 3; channel++) {
        const from = scale[step][channel];
        const to = scale[step + 1][channel];
        image.data[index * 4 + channel] = from + (to - from) * (position - step);
      }
      image.data[index * 4 + 3] = 255;
    });

    context.putImageData(image, 0, 0);
  }, [sound, columns, rows]);

  return (
    <canvas
      ref={canvasRef}
      width={columns}
      height={rows}
      aria-hidden="true"
      className={`block bg-heat-0 [image-rendering:pixelated] ${className}`}
    />
  );
}
