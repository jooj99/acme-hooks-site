export type UseCase = {
  slug: string;
  name: string;
  title: string;
  description: string;
  /** Sample of what the team receives. */
  sheet: { title: string; rows: { label: string; value: string }[] };
  /** Questions the forecast answers. */
  questions: string[];
  benefits: { title: string; body: string }[];
};

export const useCases: UseCase[] = [
  {
    slug: "bakeries",
    name: "Bakeries",
    title: "Bake for the day you will have",
    description: "A number for every product, ready before the first batch goes in.",
    sheet: {
      title: "Mix tonight",
      rows: [
        { label: "Sourdough", value: "54" },
        { label: "Baguettes", value: "62" },
        { label: "Bagels", value: "66" },
      ],
    },
    questions: [
      "How much dough do we mix tonight?",
      "Is it worth a second bake at eleven?",
      "What do we cut back on when it rains?",
    ],
    benefits: [
      {
        title: "Dough decided early",
        body: "Sourdough starts the day before, so its forecast looks two days ahead.",
      },
      {
        title: "Sell-outs caught in time",
        body: "When something sells faster than its range, you get an alert while the oven is still warm.",
      },
      {
        title: "One sheet on the wall",
        body: "The plan prints on a single page that anyone on the early shift can follow.",
      },
    ],
  },
  {
    slug: "several-shops",
    name: "Several shops",
    title: "One kitchen, every counter",
    description: "Make it once in a central kitchen, and send each shop what it will sell.",
    sheet: {
      title: "Bagels, 300 total",
      rows: [
        { label: "Station", value: "118" },
        { label: "Main Street", value: "104" },
        { label: "Park", value: "78" },
      ],
    },
    questions: [
      "How do we split 300 bagels between three shops?",
      "Which shop runs out first on a Sunday?",
      "Can the station shop take what the park shop cannot sell?",
    ],
    benefits: [
      {
        title: "A model for each counter",
        body: "The station and the park have different mornings, so they get different models.",
      },
      {
        title: "Totals that add up",
        body: "Shop forecasts always sum to the kitchen forecast, so the van leaves with the right load.",
      },
      {
        title: "New shops from day one",
        body: "A new shop starts from the ones most like it, then moves to its own sales as they arrive.",
      },
    ],
  },
  {
    slug: "point-of-sale",
    name: "Point-of-sale software",
    title: "Add forecasting to your product",
    description: "You already have the sales. Show your customers what to do with them.",
    sheet: {
      title: "forecast.ready, today",
      rows: [
        { label: "shop_0118", value: "200 OK" },
        { label: "shop_0119", value: "200 OK" },
        { label: "shop_0120", value: "200 OK" },
      ],
    },
    questions: [
      "Which customers have enough history to start?",
      "How do we show a range without confusing people?",
      "Can each customer’s data stay separate?",
    ],
    benefits: [
      {
        title: "Two calls to integrate",
        body: "Send sales with one and read forecasts with the other. The rest is optional.",
      },
      {
        title: "Reasons you can display",
        body: "Every forecast lists what moved it, in short codes you can translate and style yourself.",
      },
      {
        title: "Kept apart",
        body: "Each customer has its own key and its own models. Nothing is trained across accounts.",
      },
    ],
  },
];

export function getUseCase(slug: string): UseCase | undefined {
  return useCases.find((useCase) => useCase.slug === slug);
}
