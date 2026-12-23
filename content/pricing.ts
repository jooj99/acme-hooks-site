export type Plan = {
  id: string;
  name: string;
  /** US dollars per month. */
  price: number;
  hoursPerMonth: number;
  description: string;
  features: string[];
  featured?: boolean;
};

/** Single source of truth for plan names, prices and limits. */
export const plans: Plan[] = [
  {
    id: "free",
    name: "Free",
    price: 0,
    hoursPerMonth: 10,
    description: "Enough to find out whether your recordings have anything to say.",
    features: ["1 project", "Questions and search", "1 detector", "Uploads up to 1 hour each"],
  },
  {
    id: "studio",
    name: "Studio",
    price: 39,
    hoursPerMonth: 200,
    description: "For one team with a folder of audio and a sound to look for.",
    features: [
      "10 projects",
      "20 detectors",
      "Pipelines on new files",
      "Read from your own storage",
    ],
    featured: true,
  },
  {
    id: "fleet",
    name: "Fleet",
    price: 249,
    hoursPerMonth: 2_000,
    description: "For many microphones that never switch off.",
    features: [
      "Unlimited projects",
      "Unlimited detectors",
      "Live streams",
      "Results sent to your own systems",
    ],
  },
];

export const pricingFaq = [
  {
    question: "What counts as an hour?",
    answer:
      "An hour of audio we listen to for the first time. Asking more questions about the same recording does not use more hours.",
  },
  {
    question: "Does training cost extra?",
    answer:
      "No. Training a detector is included in every plan, and so is training it again when the first version is wrong.",
  },
  {
    question: "What does my agent cost?",
    answer:
      "Whatever its maker charges you. We bill for listening, and your agent’s provider bills for the agent.",
  },
];

export function formatPrice(price: number): string {
  return `$${price.toLocaleString("en-US")}`;
}

export function formatHours(hours: number): string {
  return hours.toLocaleString("en-US");
}
