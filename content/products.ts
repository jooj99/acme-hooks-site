export type Pastry = "croissant" | "roll" | "sourdough" | "baguette" | "bagel" | "cookie";

export type Product = {
  id: Pastry;
  name: string;
  /** Pieces sold on a dry weekday with nothing going on. */
  usual: number;
  /** How each condition multiplies sales. */
  effects: { saturday: number; rain: number; market: number };
};

/** Products of the sample bakery used on the home page and in the demo workspace. */
export const products: Product[] = [
  {
    id: "croissant",
    name: "Croissants",
    usual: 72,
    effects: { saturday: 1.5, rain: 0.85, market: 1.2 },
  },
  {
    id: "roll",
    name: "Cinnamon rolls",
    usual: 40,
    effects: { saturday: 1.6, rain: 1.1, market: 1.15 },
  },
  {
    id: "sourdough",
    name: "Sourdough",
    usual: 36,
    effects: { saturday: 1.5, rain: 0.95, market: 1.25 },
  },
  {
    id: "baguette",
    name: "Baguettes",
    usual: 48,
    effects: { saturday: 1.3, rain: 0.8, market: 1.3 },
  },
  {
    id: "bagel",
    name: "Bagels",
    usual: 60,
    effects: { saturday: 1.1, rain: 0.9, market: 1.05 },
  },
  {
    id: "cookie",
    name: "Cookies",
    usual: 56,
    effects: { saturday: 1.25, rain: 1.1, market: 1.3 },
  },
];
