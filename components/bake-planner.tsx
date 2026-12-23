"use client";

import { type ComponentProps, type ReactNode, useState } from "react";
import { products } from "@/content/products";
import { type Conditions, formatChange, planBake } from "@/lib/bake-plan";

/** Right edge of the bars. Above the largest number the sample plan can reach. */
const scaleMax = 135;

const toWidth = (pieces: number) => `${(pieces / scaleMax) * 100}%`;

function Option({ children, ...input }: { children: ReactNode } & ComponentProps<"input">) {
  return (
    <label className="block cursor-pointer rounded-control border border-line px-3 py-1.5 text-small font-medium has-checked:border-petrol has-checked:bg-petrol has-checked:text-paper has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-petrol">
      <input {...input} className="sr-only" />
      {children}
    </label>
  );
}

/** Interactive sample plan. The bars move as the day, weather and street change. */
export function BakePlanner() {
  const [conditions, setConditions] = useState<Conditions>({
    saturday: true,
    rain: false,
    market: false,
  });
  const change = (next: Partial<Conditions>) => setConditions({ ...conditions, ...next });

  const plan = products.map((product) => ({
    ...product,
    pieces: planBake(product, conditions),
  }));
  const total = plan.reduce((sum, { pieces }) => sum + pieces, 0);

  return (
    <div className="rounded-card bg-paper text-ink">
      <div className="border-b border-line p-5 sm:p-6">
        <h2 className="text-lead font-semibold">Tomorrow’s bake</h2>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3">
          <fieldset className="relative flex gap-1.5">
            <legend className="sr-only">Day</legend>
            <Option
              type="radio"
              name="day"
              checked={!conditions.saturday}
              onChange={() => change({ saturday: false })}
            >
              Tuesday
            </Option>
            <Option
              type="radio"
              name="day"
              checked={conditions.saturday}
              onChange={() => change({ saturday: true })}
            >
              Saturday
            </Option>
          </fieldset>
          <fieldset className="relative flex gap-1.5">
            <legend className="sr-only">Weather</legend>
            <Option
              type="radio"
              name="weather"
              checked={!conditions.rain}
              onChange={() => change({ rain: false })}
            >
              Dry
            </Option>
            <Option
              type="radio"
              name="weather"
              checked={conditions.rain}
              onChange={() => change({ rain: true })}
            >
              Rain
            </Option>
          </fieldset>
          <div className="relative">
            <Option
              type="checkbox"
              name="market"
              checked={conditions.market}
              onChange={(event) => change({ market: event.target.checked })}
            >
              Street market
            </Option>
          </div>
        </div>
      </div>

      <ul className="px-5 py-3 sm:px-6">
        {plan.map(({ id, name, usual, pieces }) => (
          <li
            key={id}
            className="grid grid-cols-[7.5rem_1fr_2.5rem] items-center gap-3 py-2.5 sm:grid-cols-[8rem_1fr_2.5rem_3rem]"
          >
            <span className="text-small">{name}</span>
            <span aria-hidden="true" className="relative h-6 bg-mist">
              <span
                className="absolute inset-y-0 left-0 bg-amber transition-[width] duration-300 motion-reduce:transition-none"
                style={{ width: toWidth(pieces) }}
              />
              <span
                className="absolute -inset-y-1 w-0.5 bg-ink"
                style={{ left: toWidth(usual) }}
              />
            </span>
            <span className="text-right text-lead font-semibold tabular-nums">{pieces}</span>
            <span className="hidden text-right text-small text-muted tabular-nums sm:block">
              {formatChange(pieces - usual)}
            </span>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-t border-line p-5 text-small sm:px-6">
        <p role="status" className="font-semibold">
          {total} pieces to bake
        </p>
        <p className="text-muted">Sample bakery. The line marks a usual weekday.</p>
      </div>
    </div>
  );
}
