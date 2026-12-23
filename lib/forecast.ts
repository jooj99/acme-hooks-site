import type { Product } from "@/content/products";

/** Accepted values for each condition. The first value is the default. */
export const conditionOptions = {
  day: ["weekday", "saturday"],
  weather: ["dry", "rain"],
  event: ["none", "street_market"],
} as const;

export type Conditions = {
  [Name in keyof typeof conditionOptions]: (typeof conditionOptions)[Name][number];
};

export type Factor = "usual_weekday" | keyof Product["effects"];

export type Forecast = {
  product: string;
  forecast: number;
  /** Sales should land in this range on about 8 days in 10. */
  range: { low: number; high: number };
  reasons: { factor: Factor; change: number }[];
};

export type ForecastResponse = {
  sample: true;
  conditions: Conditions;
  forecasts: Forecast[];
};

export const factorLabels: Record<Factor, string> = {
  usual_weekday: "A usual weekday",
  saturday: "It is Saturday",
  rain: "Rain is forecast",
  street_market: "Street market outside",
};

/** The sample shop uses a fixed spread instead of one fitted to its history. */
const sampleSpread = 0.12;

/** Lowest and highest likely sales around a forecast for the sample shop. */
export function sampleRange(forecast: number): Forecast["range"] {
  return {
    low: Math.round(forecast * (1 - sampleSpread)),
    high: Math.round(forecast * (1 + sampleSpread)),
  };
}

export function getForecast(product: Product, conditions: Conditions): Forecast {
  const active = [conditions.day, conditions.weather, conditions.event];
  const reasons: Forecast["reasons"] = [{ factor: "usual_weekday", change: product.usual }];
  let forecast = product.usual;

  for (const factor of ["saturday", "rain", "street_market"] as const) {
    if (!active.includes(factor)) continue;
    const next = Math.round(forecast * product.effects[factor]);
    reasons.push({ factor, change: next - forecast });
    forecast = next;
  }

  return { product: product.id, forecast, range: sampleRange(forecast), reasons };
}

/** Body of a successful response from /api/v1/forecast. */
export function getForecastResponse(
  products: Product[],
  conditions: Conditions,
): ForecastResponse {
  return {
    sample: true,
    conditions,
    forecasts: products.map((product) => getForecast(product, conditions)),
  };
}

/** Path and query for the sandbox endpoint. Leaves out default values. */
export function getForecastPath(conditions: Conditions, product?: string): string {
  const query = new URLSearchParams(product ? { product } : {});
  for (const name of ["day", "weather", "event"] as const) {
    if (conditions[name] !== conditionOptions[name][0]) query.set(name, conditions[name]);
  }
  return `/api/v1/forecast?${query}`;
}

/** Signed change, such as +18 or −16. */
export function formatChange(change: number): string {
  if (change === 0) return "0";
  return change < 0 ? `−${Math.abs(change)}` : `+${change}`;
}
