"use client";

import { type ComponentProps, type ReactNode, useState } from "react";
import { JsonCode } from "@/components/code-block";
import { CopyButton } from "@/components/copy-button";
import { products } from "@/content/products";
import { type Conditions, getForecast, getForecastPath, getForecastResponse } from "@/lib/forecast";
import { formatJson } from "@/lib/format-json";

/** Right edge of the bars. Above the highest range the sample shop can reach. */
const scaleMax = 150;

const toPercent = (pieces: number) => `${(pieces / scaleMax) * 100}%`;

function Option({ children, ...input }: { children: ReactNode } & ComponentProps<"input">) {
  return (
    <label className="block cursor-pointer rounded-control border border-petrol-line px-3 py-1.5 text-small has-checked:border-paper has-checked:bg-paper has-checked:text-petrol has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-amber">
      <input {...input} className="sr-only" />
      {children}
    </label>
  );
}

type RequestResult = { path: string; summary: string };

/** Interactive sample forecast next to the API request that returns it. */
export function ForecastConsole({ siteUrl }: { siteUrl: string }) {
  const [conditions, setConditions] = useState<Conditions>({
    day: "saturday",
    weather: "dry",
    event: "none",
  });
  const [selectedId, setSelectedId] = useState(products[0].id);
  const [result, setResult] = useState<RequestResult>();

  const change = (next: Partial<Conditions>) => setConditions({ ...conditions, ...next });
  const forecasts = products.map((product) => ({ ...product, ...getForecast(product, conditions) }));
  const total = forecasts.reduce((sum, { forecast }) => sum + forecast, 0);

  const path = getForecastPath(conditions, selectedId);
  const response = formatJson(
    getForecastResponse(
      products.filter(({ id }) => id === selectedId),
      conditions,
    ),
  );

  async function sendRequest() {
    const start = performance.now();
    setResult({ path, summary: "Sending…" });
    try {
      const { status } = await fetch(path, { cache: "no-store" });
      setResult({ path, summary: `${status} in ${Math.round(performance.now() - start)} ms` });
    } catch {
      setResult({ path, summary: "No response. Check your connection." });
    }
  }

  return (
    <div className="overflow-hidden rounded-card border border-petrol-line bg-petrol-deep">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-petrol-line p-4 sm:px-6">
        <h2 className="basis-full text-small font-medium sm:basis-auto">Set the conditions</h2>
        <fieldset className="relative flex gap-1.5">
          <legend className="sr-only">Day</legend>
          <Option
            type="radio"
            name="day"
            checked={conditions.day === "weekday"}
            onChange={() => change({ day: "weekday" })}
          >
            Weekday
          </Option>
          <Option
            type="radio"
            name="day"
            checked={conditions.day === "saturday"}
            onChange={() => change({ day: "saturday" })}
          >
            Saturday
          </Option>
        </fieldset>
        <fieldset className="relative flex gap-1.5">
          <legend className="sr-only">Weather</legend>
          <Option
            type="radio"
            name="weather"
            checked={conditions.weather === "dry"}
            onChange={() => change({ weather: "dry" })}
          >
            Dry
          </Option>
          <Option
            type="radio"
            name="weather"
            checked={conditions.weather === "rain"}
            onChange={() => change({ weather: "rain" })}
          >
            Rain
          </Option>
        </fieldset>
        <div className="relative">
          <Option
            type="checkbox"
            name="event"
            checked={conditions.event === "street_market"}
            onChange={(event) => change({ event: event.target.checked ? "street_market" : "none" })}
          >
            Street market
          </Option>
        </div>
      </div>

      <div className="grid lg:grid-cols-2">
        <div className="flex min-w-0 flex-col border-b border-petrol-line lg:border-r lg:border-b-0">
          <ul className="flex-1 py-2">
            {forecasts.map(({ id, name, forecast, range }) => (
              <li key={id}>
                <button
                  type="button"
                  aria-pressed={id === selectedId}
                  onClick={() => setSelectedId(id)}
                  className="grid w-full grid-cols-[7.5rem_1fr_2.5rem] items-center gap-3 border-l-2 border-transparent px-4 py-3 text-left -outline-offset-4 hover:bg-petrol aria-pressed:border-amber aria-pressed:bg-petrol sm:px-6"
                >
                  <span className="text-small">{name}</span>
                  <span aria-hidden="true" className="relative h-6">
                    <span
                      className="absolute inset-y-0 bg-petrol-line transition-[left,width] duration-300 motion-reduce:transition-none"
                      style={{ left: toPercent(range.low), width: toPercent(range.high - range.low) }}
                    />
                    <span
                      className="absolute inset-y-2 left-0 rounded-r-xs bg-amber transition-[width] duration-300 motion-reduce:transition-none"
                      style={{ width: toPercent(forecast) }}
                    />
                  </span>
                  <span className="text-right font-mono text-body">{forecast}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-t border-petrol-line px-4 py-3 text-small text-petrol-soft sm:px-6">
            <p role="status">{total} pieces in total</p>
            <p>Shaded: the likely range</p>
          </div>
        </div>

        <div className="flex min-w-0 flex-col">
          <div className="flex items-center gap-3 border-b border-petrol-line px-4 py-3 sm:px-6">
            <p className="min-w-0 flex-1 font-mono text-code wrap-anywhere">
              <span className="text-petrol-soft">GET</span> {path}
            </p>
            <CopyButton text={`curl "${siteUrl}${path}"`} label="Copy cURL" />
          </div>
          <pre
            tabIndex={0}
            className="min-h-88 flex-1 overflow-x-auto px-4 py-4 font-mono text-code -outline-offset-4 sm:px-6"
          >
            <code>
              <JsonCode code={response} />
            </code>
          </pre>
          <div className="flex items-center justify-between gap-4 border-t border-petrol-line px-4 py-3 text-small text-petrol-soft sm:px-6">
            <p aria-live="polite">
              {result?.path === path ? result.summary : "Sample shop. No key needed."}
            </p>
            <button
              type="button"
              onClick={sendRequest}
              className="shrink-0 rounded-control bg-amber px-3 py-1.5 font-semibold text-petrol-deep hover:bg-paper"
            >
              Send request
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
