"use client";

import { type PointerEvent, useState } from "react";
import type { BacktestDay } from "@/lib/backtest";

const scale = { min: 40, max: 150 };
const gridLines = [60, 80, 100, 120, 140];

const toY = (value: number) => 100 - ((value - scale.min) / (scale.max - scale.min)) * 100;

const formatDay = (date: string) =>
  new Date(date).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });

/** Sold against forecast for each day, with a crosshair. For use on petrol. */
export function BacktestChart({ days }: { days: BacktestDay[] }) {
  const [active, setActive] = useState(days.length - 2);
  const day = days[active];

  const toX = (index: number) => (index / (days.length - 1)) * 100;
  const toPoints = (value: (day: BacktestDay) => number) =>
    days.map((item, index) => `${toX(index)},${toY(value(item))}`);
  const band = [...toPoints((item) => item.high), ...toPoints((item) => item.low).reverse()];

  function handlePointer(event: PointerEvent<HTMLDivElement>) {
    const { left, width } = event.currentTarget.getBoundingClientRect();
    const index = Math.round(((event.clientX - left) / width) * (days.length - 1));
    setActive(Math.min(Math.max(index, 0), days.length - 1));
  }

  return (
    <figure className="min-w-0 rounded-card border border-petrol-line bg-petrol-deep p-4 sm:p-6">
      <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-small sm:grid-cols-4">
        <div>
          <dt className="text-petrol-soft">Day</dt>
          <dd className="font-mono">{formatDay(day.date)}</dd>
        </div>
        <div>
          <dt className="flex items-center gap-2 text-petrol-soft">
            <span aria-hidden="true" className="h-0.5 w-4 bg-paper" />
            Sold
          </dt>
          <dd className="font-mono">{day.sold}</dd>
        </div>
        <div>
          <dt className="flex items-center gap-2 text-petrol-soft">
            <span aria-hidden="true" className="h-0.5 w-4 bg-amber" />
            Forecast
          </dt>
          <dd className="font-mono">{day.forecast}</dd>
        </div>
        <div>
          <dt className="flex items-center gap-2 text-petrol-soft">
            <span aria-hidden="true" className="h-3 w-4 bg-petrol-line" />
            Range
          </dt>
          <dd className="font-mono">
            {day.low} to {day.high}
          </dd>
        </div>
      </dl>

      <div className="mt-6 flex gap-3">
        <div aria-hidden="true" className="relative w-7 font-mono text-code text-petrol-soft">
          {gridLines.map((value) => (
            <span
              key={value}
              className="absolute right-0 -translate-y-1/2"
              style={{ top: `${toY(value)}%` }}
            >
              {value}
            </span>
          ))}
        </div>
        <div
          onPointerMove={handlePointer}
          onPointerDown={handlePointer}
          className="relative h-64 min-w-0 flex-1 touch-pan-y sm:h-80"
        >
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute inset-0 size-full overflow-visible"
          >
            {gridLines.map((value) => (
              <line
                key={value}
                x1="0"
                x2="100"
                y1={toY(value)}
                y2={toY(value)}
                className="stroke-petrol-line stroke-1 opacity-60"
                vectorEffect="non-scaling-stroke"
              />
            ))}
            <polygon points={band.join(" ")} className="fill-petrol-line opacity-70" />
            <polyline
              points={toPoints((item) => item.forecast).join(" ")}
              className="fill-none stroke-amber stroke-2"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
            <polyline
              points={toPoints((item) => item.sold).join(" ")}
              className="fill-none stroke-paper stroke-2"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <span
            aria-hidden="true"
            className="absolute inset-y-0 w-px bg-petrol-soft"
            style={{ left: `${toX(active)}%` }}
          />
          {(["forecast", "sold"] as const).map((key) => (
            <span
              key={key}
              aria-hidden="true"
              className={`absolute size-2.5 -translate-1/2 rounded-full ring-2 ring-petrol-deep ${
                key === "sold" ? "bg-paper" : "bg-amber"
              }`}
              style={{ left: `${toX(active)}%`, top: `${toY(day[key])}%` }}
            />
          ))}
        </div>
      </div>
      <div
        aria-hidden="true"
        className="mt-3 ml-10 flex justify-between font-mono text-code text-petrol-soft"
      >
        <span>{formatDay(days[0].date)}</span>
        <span>{formatDay(days[days.length - 1].date)}</span>
      </div>

      <figcaption className="mt-5 text-small text-petrol-soft">
        Croissants per day at the sample shop. Simulated data.
      </figcaption>
      <details className="mt-3 text-small">
        <summary className="cursor-pointer underline underline-offset-4">Show as a table</summary>
        <div tabIndex={0} role="region" aria-label="Backtest data" className="mt-4 max-h-72 overflow-auto">
          <table className="w-full text-left font-mono text-code">
            <thead className="text-petrol-soft">
              <tr>
                <th scope="col" className="py-1.5 font-normal">Day</th>
                <th scope="col" className="py-1.5 text-right font-normal">Sold</th>
                <th scope="col" className="py-1.5 text-right font-normal">Forecast</th>
                <th scope="col" className="py-1.5 text-right font-normal">Range</th>
              </tr>
            </thead>
            <tbody>
              {days.map((item) => (
                <tr key={item.date} className="border-t border-petrol-line">
                  <th scope="row" className="py-1.5 font-normal">{formatDay(item.date)}</th>
                  <td className="py-1.5 text-right">{item.sold}</td>
                  <td className="py-1.5 text-right">{item.forecast}</td>
                  <td className="py-1.5 text-right">{item.low}–{item.high}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}
