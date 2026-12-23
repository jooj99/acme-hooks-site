const moments = [
  {
    time: "4:30 am",
    title: "Print the bake sheet",
    body: "One page, one number per product, in the order you bake.",
  },
  {
    time: "11 am",
    title: "Check the counter",
    body: "If something is selling faster than planned, you get a text while there is time for a second bake.",
  },
  {
    time: "6 pm",
    title: "Count what is left",
    body: "It takes two minutes on your phone, and it is the only thing we ask you to type.",
  },
  {
    time: "8 pm",
    title: "Go home",
    body: "Tomorrow’s plan is ready. Change any number you disagree with.",
  },
];

/** A day with the product, in order. For use on a petrol section. */
export function DayTimeline() {
  return (
    <ol className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
      {moments.map((moment) => (
        <li key={moment.time} className="border-t border-petrol-line pt-5">
          <p className="text-heading font-medium text-amber">{moment.time}</p>
          <h3 className="mt-6 text-lead font-semibold">{moment.title}</h3>
          <p className="mt-2 text-petrol-soft">{moment.body}</p>
        </li>
      ))}
    </ol>
  );
}
