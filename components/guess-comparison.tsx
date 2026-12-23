const outcomes = [
  {
    baked: 60,
    title: "Too few",
    result: "Gone by 10:40 am. Everyone after that leaves without one.",
    width: "33%",
    bar: "bg-pink",
  },
  {
    baked: 150,
    title: "Too many",
    result: "Full until closing, and 39 go in the trash.",
    width: "100%",
    bar: "bg-crust-light",
  },
  {
    baked: 108,
    title: "About right",
    result: "The last one sells at 5:40 pm, twenty minutes before closing.",
    width: "97%",
    bar: "bg-cobalt",
  },
];

/** The same Saturday with three different bakes. Bars show how long croissants lasted. */
export function GuessComparison() {
  return (
    <figure>
      <ul className="grid gap-10">
        {outcomes.map((outcome) => (
          <li key={outcome.baked}>
            <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
              <h3 className="text-heading font-semibold">
                {outcome.title}: {outcome.baked} croissants
              </h3>
              <p className="text-muted">{outcome.result}</p>
            </div>
            <div className="mt-4 h-10 overflow-hidden rounded-full bg-pink-soft sm:h-14">
              <div
                className={`h-full rounded-full ${outcome.bar}`}
                style={{ width: outcome.width }}
              />
            </div>
          </li>
        ))}
      </ul>
      <div aria-hidden="true" className="mt-4 flex justify-between text-small text-muted">
        <span>7 am</span>
        <span>Noon</span>
        <span>6 pm</span>
      </div>
      <figcaption className="mt-6 text-small text-muted">
        An example Saturday. Each bar shows how long there were croissants on the counter.
      </figcaption>
    </figure>
  );
}
