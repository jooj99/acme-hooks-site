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
    id: "corner",
    name: "Corner",
    price: 0,
    shops: 1,
    description: "Try it on the products you argue about most.",
    features: ["5 products", "A daily bake sheet", "Weather and holidays"],
  },
  {
    id: "shop",
    name: "Shop",
    price: 49,
    shops: 1,
    description: "The whole counter, planned every evening.",
    features: [
      "Every product you sell",
      "Second-bake alerts by text",
      "Local events",
      "Ingredient totals for the week",
    ],
    featured: true,
  },
  {
    id: "group",
    name: "Group",
    price: 179,
    shops: 6,
    description: "One kitchen baking for several counters.",
    features: [
      "Everything in Shop",
      "A packing list per shop",
      "Moves between shops",
      "Separate logins for staff",
    ],
  },
];

export const pricingFaq = [
  {
    title: "Do I need a new register?",
    body: "No. We read daily sales from the one you have. If it can export a spreadsheet, that is enough.",
  },
  {
    title: "How much history do you need?",
    body: "About eight weeks to start. Two years is better, because then we have seen your holidays.",
  },
  {
    title: "What if the plan is wrong?",
    body: "Change it. You know things we do not, and the next plan learns from what you baked and what was left.",
  },
];

export function formatPrice(price: number): string {
  return `$${price.toLocaleString("en-US")}`;
}

export function formatShops(shops: number): string {
  return shops === 1 ? "1 shop" : `Up to ${shops} shops`;
}
