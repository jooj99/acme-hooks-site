type Step = { time: string; text: string };

const without: Step[] = [
  { time: "Tue 02:14", text: "The billing endpoint starts timing out." },
  { time: "Tue 03:20", text: "The provider runs out of retries." },
  { time: "Tue 09:00", text: "Everyone starts work. Nothing looks wrong." },
  { time: "Thu 16:40", text: "A customer asks why they paid and got nothing." },
  { time: "Fri 11:00", text: "You write a script to find out who else." },
];

const withAcme: Step[] = [
  { time: "Tue 02:14", text: "The billing endpoint starts timing out." },
  { time: "Tue 02:15", text: "Events are held, and on-call gets one alert." },
  { time: "Tue 02:31", text: "You roll back the deploy." },
  { time: "Tue 02:32", text: "You replay the held events. They all arrive." },
  { time: "Tue 02:40", text: "You go back to bed." },
];

function Timeline({ title, steps, inverse }: { title: string; steps: Step[]; inverse?: boolean }) {
  const line = inverse ? "border-inverse-line" : "border-line";
  const muted = inverse ? "text-inverse-muted" : "text-muted";

  return (
    <div className={`px-gutter py-stack lg:py-16 ${inverse ? "bg-primary text-paper" : ""}`}>
      <h3 className="font-serif text-heading">{title}</h3>
      <ol className={`mt-6 border-t ${line}`}>
        {steps.map((step) => (
          <li
            key={step.time}
            className={`grid gap-x-6 gap-y-1 border-b py-4 sm:grid-cols-[6rem_1fr] ${line}`}
          >
            <span className={`font-mono text-label sm:pt-1 ${muted}`}>{step.time}</span>
            <span>{step.text}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Side-by-side timeline of one outage, with and without the product. */
export function OutageComparison() {
  return (
    <div className="grid lg:grid-cols-2">
      <Timeline title="Without Acme Hooks" steps={without} />
      <Timeline title="With Acme Hooks" steps={withAcme} inverse />
    </div>
  );
}
