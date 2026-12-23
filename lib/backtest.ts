import { sampleRange } from "@/lib/forecast";

export type BacktestDay = {
  date: string;
  sold: number;
  forecast: number;
  low: number;
  high: number;
  /** Sales on the same weekday one week earlier. */
  lastWeek: number;
};

const firstDay = Date.UTC(2026, 9, 5);
const dayLength = 24 * 60 * 60 * 1000;
const totalDays = 35;

/** Typical croissant sales, Monday to Sunday. */
const weekdayPattern = [70, 72, 73, 76, 88, 108, 96];
const rainyDays = new Set([2, 9, 10, 16, 19, 25, 26, 33]);
const marketDays = new Set([12, 26]);

/** Small seeded random generator, so the sample never changes between builds. */
function createRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

function simulate(): BacktestDay[] {
  const random = createRandom(11);

  const days = Array.from({ length: totalDays }, (_, index) => {
    const rain = rainyDays.has(index) ? 0.85 : 1;
    const market = marketDays.has(index) ? 1.2 : 1;
    const forecast = Math.round(weekdayPattern[index % 7] * rain * market);
    const noise = 1 + (random() + random() - 1) * 0.16;
    return { index, forecast, sold: Math.round(forecast * noise) };
  });

  return days.slice(7).map(({ index, forecast, sold }) => ({
    date: new Date(firstDay + index * dayLength).toISOString().slice(0, 10),
    sold,
    forecast,
    ...sampleRange(forecast),
    lastWeek: days[index - 7].sold,
  }));
}

/** Four simulated weeks of croissant sales, with the forecast for each day. */
export const backtest = simulate();

const averageMiss = (guess: (day: BacktestDay) => number) =>
  backtest.reduce((sum, day) => sum + Math.abs(guess(day) - day.sold), 0) / backtest.length;

export const backtestMiss = {
  forecast: averageMiss((day) => day.forecast),
  lastWeek: averageMiss((day) => day.lastWeek),
};
