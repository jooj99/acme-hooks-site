const outcomes = [
  {
    baked: 60,
    title: "Too few",
    result: "Gone by 10:40 am. Everyone after that leaves without one.",
    width: "33%",
    bar: "bg-slate",
  },
  {
    baked: 150,
    title: "Too many",
    result: "Full until closing, and 39 go in the trash.",
    width: "100%",
    bar: "bg-slate",
  },
  {
    baked: 108,
    title: "About right",
    result: "The last one sells at 5:40 pm, twenty minutes before closing.",
    width: "97%",
    bar: "bg-amber",
  },
];

/** The same Saturday with three different bakes. Bars show how long croissants lasted. */
export function GuessComparison() {
  return (
    <figure>
      <ul className="grid gap-8">
        {outcomes.map((outcome) => (
          <li key={outcome.baked}>
            <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
              <h3 className="text-lead font-semibold">
                {outcome.title}: {outcome.baked} croissants
              </h3>
              <p className="text-muted">{outcome.result}</p>
            </div>
            <div className="mt-3 h-8 bg-mist sm:h-10">
              <div
                className={`h-full ${outcome.bar}`}
                style={{ width: outcome.width }}
              />
            </div>
          </li>
        ))}
      </ul>
      <div aria-hidden="true" className="mt-4 flex justify-between text-small text-muted">
        <span>7 am</span>
        <span>12:30 pm</span>
        <span>6 pm</span>
      </div>
      <figcaption className="mt-6 text-small text-muted">
        An example Saturday. Each bar shows how long there were croissants on the counter.
      </figcaption>
    </figure>
  );
}
