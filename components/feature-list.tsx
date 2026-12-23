const features = [
  {
    title: "Ranges, not just points",
    body: "Each forecast comes with a low and a high that should hold on 8 days in 10. Bake toward the high for cheap items, and the low for expensive ones.",
  },
  {
    title: "Sell-outs corrected",
    body: "If you ran out at eleven, your sales say less than people wanted. We estimate the rest before the model learns from that day.",
  },
  {
    title: "Weather and holidays included",
    body: "We match every shop to its local forecast and calendar. You do not have to find, clean or join any of it.",
  },
  {
    title: "Your own events",
    body: "Post a street market, a road closure or a school trip. The model learns what each kind does to each product.",
  },
  {
    title: "New products on day one",
    body: "A new item borrows from similar ones until it has a few weeks of its own sales.",
  },
  {
    title: "Overrides that teach",
    body: "Change any number. We keep yours for the plan, and compare both with what sold.",
  },
];

/** What the model takes care of. */
export function FeatureList() {
  return (
    <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {features.map((feature) => (
        <li key={feature.title} className="border-t border-ink pt-5">
          <h3 className="text-lead font-semibold">{feature.title}</h3>
          <p className="mt-2 text-muted">{feature.body}</p>
        </li>
      ))}
    </ul>
  );
}
