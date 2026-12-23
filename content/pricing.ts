export type Plan = {
  id: string;
  name: string;
  /** US dollars per month. */
  price: number;
  /** Most shops the plan covers. */
  shops: number;
  description: string;
  features: string[];
  featured?: boolean;
};

/** Single source of truth for plan names, prices and limits. */
export const plans: Plan[] = [
  {
    id: "build",
    name: "Build",
    price: 0,
    shops: 1,
    description: "Connect one shop and see whether the numbers hold up.",
    features: ["Forecasts for 10 products", "Backtest on your history", "API and dashboard"],
  },
  {
    id: "run",
    name: "Run",
    price: 99,
    shops: 5,
    description: "Everything you need to plan from it every day.",
    features: [
      "Every product you sell",
      "Signed webhooks",
      "Sell-out alerts during the day",
      "Your own events and overrides",
    ],
    featured: true,
  },
  {
    id: "platform",
    name: "Platform",
    price: 499,
    shops: 100,
    description: "Put forecasts inside the software you sell.",
    features: [
      "Everything in Run",
      "One API key per customer",
      "Bulk history imports",
      "Usage reports by shop",
    ],
  },
];

export const pricingFaq = [
  {
    title: "Do you charge per request?",
    body: "No. You pay for shops, so read a forecast as often as you like within the rate limit.",
  },
  {
    title: "How much history do you need?",
    body: "Eight weeks is enough to start. With two years, the model has seen your holidays too.",
  },
  {
    title: "What if we are not developers?",
    body: "Use the dashboard. Upload a spreadsheet of sales, and tomorrow’s plan arrives by email.",
  },
];

export function formatPrice(price: number): string {
  return `$${price.toLocaleString("en-US")}`;
}

export function formatShops(shops: number): string {
  return shops === 1 ? "1 shop" : `Up to ${shops} shops`;
}
