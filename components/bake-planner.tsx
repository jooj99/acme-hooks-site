"use client";

import { type ReactNode, useState } from "react";
import { PastryIcon } from "@/components/pastry-icon";
import { products } from "@/content/products";
import { type Conditions, planBake } from "@/lib/bake-plan";

const traySlots = 15;
const piecesPerSlot = 10;

function Option({ children, ...input }: { children: ReactNode } & React.ComponentProps<"input">) {
  return (
    <label className="block cursor-pointer rounded-full border-2 border-cobalt px-4 py-2 text-small font-semibold text-cobalt has-checked:bg-cobalt has-checked:text-paper has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-cobalt">
      <input {...input} className="sr-only" />
      {children}
    </label>
  );
}

/** Interactive sample plan. The trays fill up as the day, weather and street change. */
export function BakePlanner() {
  const [conditions, setConditions] = useState<Conditions>({
    saturday: true,
    rain: false,
    market: false,
  });
  const change = (next: Partial<Conditions>) => setConditions({ ...conditions, ...next });

  const plan = products.map((product) => {
    const pieces = planBake(product, conditions);
    return { ...product, pieces, filledSlots: Math.round(pieces / piecesPerSlot) };
  });
  const total = plan.reduce((sum, { pieces }) => sum + pieces, 0);

  return (
    <div className="rounded-card border-2 border-cobalt bg-paper p-5 sm:p-8">
      <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
        <h2 className="basis-full text-heading font-semibold xl:basis-auto">
          What will tomorrow be like?
        </h2>
        <fieldset className="relative flex flex-wrap gap-2">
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
        <fieldset className="relative flex flex-wrap gap-2">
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
            Street market outside
          </Option>
        </div>
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        {plan.map(({ id, name, pieces, filledSlots }) => (
          <li key={id} className="rounded-card bg-pink-soft p-3 sm:p-5">
            <div className="grid grid-cols-5 gap-1 sm:gap-2">
              {Array.from({ length: traySlots }, (_, slot) => (
                <span key={slot} className="relative flex items-center justify-center">
                  {slot >= filledSlots && (
                    <span className="absolute size-1.5 rounded-full bg-pink sm:size-2.5" />
                  )}
                  <PastryIcon
                    pastry={id}
                    className={`relative w-full transition duration-300 motion-reduce:transition-none ${
                      slot < filledSlots ? "" : "scale-50 opacity-0"
                    }`}
                  />
                </span>
              ))}
            </div>
            <p className="mt-4 flex flex-wrap items-baseline justify-between gap-x-3">
              <span className="text-small font-semibold">{name}</span>
              <span className="font-display text-title text-cobalt">{pieces}</span>
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap justify-between gap-x-8 gap-y-2 text-small">
        <p role="status" className="font-semibold">
          {total} pieces to bake
        </p>
        <p className="text-muted">Sample bakery. One pastry on a tray stands for ten.</p>
      </div>
    </div>
  );
}
