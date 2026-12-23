export type Plan = {
  id: string;
  name: string;
  /** US dollars per month. */
  price: number;
  eventsPerMonth: number;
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
    eventsPerMonth: 10_000,
    description: "For side projects and for finding out what you have been missing.",
    features: ["1 endpoint", "3 days of event history", "Automatic retries", "Email alerts"],
  },
  {
    id: "pro",
    name: "Pro",
    price: 29,
    eventsPerMonth: 250_000,
    description: "For products where a missed webhook becomes a support ticket.",
    features: [
      "20 endpoints",
      "30 days of event history",
      "Custom retry policies",
      "Email, Slack and PagerDuty alerts",
    ],
    featured: true,
  },
  {
    id: "scale",
    name: "Scale",
    price: 199,
    eventsPerMonth: 5_000_000,
    description: "For teams running several services behind a lot of webhooks.",
    features: [
      "Unlimited endpoints",
      "90 days of event history",
      "Bulk replay",
      "Alert routing by endpoint",
    ],
  },
];

export const pricingFaq = [
  {
    question: "What counts as an event?",
    answer:
      "One webhook received from a provider. Retries of that webhook are free. Charging you more because your server was down would be a strange way to help.",
  },
  {
    question: "What happens if I go over my limit?",
    answer:
      "We keep accepting and forwarding events, and we email you. If it happens two months in a row, we ask you to move up a plan.",
  },
  {
    question: "Can I change plans later?",
    answer:
      "Yes, in either direction. Upgrades apply immediately. Downgrades apply at the start of the next billing month.",
  },
];

export function formatPrice(price: number): string {
  return `$${price.toLocaleString("en-US")}`;
}

export function formatEvents(events: number): string {
  return events.toLocaleString("en-US");
}
