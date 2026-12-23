export type UseCase = {
  slug: string;
  name: string;
  title: string;
  description: string;
  /** Sample of what the shop receives. */
  sheet: { title: string; rows: { label: string; value: string }[] };
  /** Questions the plan settles. */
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
        { label: "Sourdough", value: "54 loaves" },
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
        body: "Sourdough starts the day before, so its number comes the day before too.",
      },
      {
        title: "A second bake on purpose",
        body: "A text arrives while the oven is still warm, not when the shelf is already empty.",
      },
      {
        title: "One sheet on the wall",
        body: "The plan prints on a single page that anyone on the early shift can follow.",
      },
    ],
  },
  {
    slug: "cafes",
    name: "Cafes",
    title: "Order pastries you will sell",
    description: "For cafes that buy in. Get tomorrow’s order right before the supplier’s cutoff.",
    sheet: {
      title: "Order before 5 pm",
      rows: [
        { label: "Croissants", value: "36" },
        { label: "Cinnamon rolls", value: "18" },
        { label: "Cookies", value: "24" },
      ],
    },
    questions: [
      "How many croissants do we order for Monday?",
      "Which pastry never survives past ten?",
      "Do we need extra for the school break?",
    ],
    benefits: [
      {
        title: "Ready before the cutoff",
        body: "Tell us when your supplier stops taking orders. The plan is done an hour before.",
      },
      {
        title: "Less in the trash",
        body: "Pastries you buy in cost more than ones you bake, so the plan leans to the careful side.",
      },
      {
        title: "Orders written for you",
        body: "Copy the finished list into an email, or let us send it to your supplier.",
      },
    ],
  },
  {
    slug: "several-shops",
    name: "Several shops",
    title: "One oven, every counter",
    description: "Bake once in the central kitchen, and send each shop what it will sell.",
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
        title: "A plan for each counter",
        body: "The shop by the station and the shop by the park have different mornings, and different numbers.",
      },
      {
        title: "Packing lists for the van",
        body: "Each shop gets its own list, sorted in the order the van makes its stops.",
      },
      {
        title: "Move it, don’t toss it",
        body: "When one shop is slow and another is busy, we suggest what to move and when.",
      },
    ],
  },
];

export function getUseCase(slug: string): UseCase | undefined {
  return useCases.find((useCase) => useCase.slug === slug);
}
