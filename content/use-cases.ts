export type UseCase = {
  slug: string;
  name: string;
  title: string;
  description: string;
  /** Webhooks this kind of team usually depends on. */
  events: { type: string; ifMissed: string }[];
  benefits: { title: string; body: string }[];
};

export const useCases: UseCase[] = [
  {
    slug: "fintech",
    name: "Fintech",
    title: "Every payment event, accounted for.",
    description:
      "Webhook monitoring for teams that move money, where a missed event means a balance is wrong.",
    events: [
      { type: "payment.settled", ifMissed: "The money arrived, but the balance says otherwise." },
      { type: "payout.failed", ifMissed: "A customer waits for a transfer that is not coming." },
      { type: "dispute.opened", ifMissed: "The response deadline passes before anyone sees it." },
    ],
    benefits: [
      {
        title: "A record of every event",
        body: "Each webhook is stored with its payload, response and timing, so you can answer “did we receive it?” without guessing.",
      },
      {
        title: "Replay without duplicates",
        body: "Replayed events keep their original ID. Your handler can tell a second delivery from a second payment.",
      },
      {
        title: "Alerts before reconciliation",
        body: "Find out about a failing endpoint when it fails, not when the month-end numbers do not match.",
      },
    ],
  },
  {
    slug: "ecommerce",
    name: "E-commerce",
    title: "Orders that make it to the warehouse.",
    description:
      "Webhook monitoring for online stores, where a missed event means a paid order that never ships.",
    events: [
      { type: "order.created", ifMissed: "The customer has paid, and nobody is packing the box." },
      { type: "inventory.updated", ifMissed: "You sell the last one twice." },
      { type: "refund.issued", ifMissed: "The refund went out, and so did the parcel." },
    ],
    benefits: [
      {
        title: "Ready for a busy day",
        body: "When a sale slows your server down, events are held and retried with backoff instead of being dropped.",
      },
      {
        title: "One place to look",
        body: "Store, payment and shipping webhooks show up in the same log, so you can follow one order across all three.",
      },
      {
        title: "Replay a bad hour",
        body: "Select everything that failed during an outage and send it again once the fix is out.",
      },
    ],
  },
];

export function getUseCase(slug: string): UseCase | undefined {
  return useCases.find((useCase) => useCase.slug === slug);
}
