import { CardGrid } from "@/components/card-grid";
import { CTA } from "@/components/cta";
import { PageHeader, Section } from "@/components/section";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About",
  description: `Why we are building ${site.name}, and how we decide what goes into it.`,
  path: "/about",
});

const principles = [
  {
    title: "Beat the obvious guess",
    body: "Last week’s number is free. A forecast that cannot beat it on your data is not worth paying for.",
  },
  {
    title: "Show the math",
    body: "A number nobody understands gets ignored by Thursday. Every forecast comes with its reasons.",
  },
  {
    title: "Admit the range",
    body: "Some days are hard to call. We return a wide range on those, and do not hide it behind one number.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader title="Fresh food deserves better math" />

      <Section title="Most forecasting assumes you can sell it next week">
        <div className="max-w-prose space-y-5 text-lead">
          <p>
            Forecasting tools grew up around warehouses. If you order too many boxes of screws, they
            wait on a shelf. A croissant does not, so the same mistake costs more, and it costs it
            every single day.
          </p>
          <p>
            {site.name} is a small team working on that one problem: short shelf lives, small
            numbers and a decision that has to be made before tomorrow morning. We make it an API,
            so it can sit inside the tools a shop already uses.
          </p>
        </div>
      </Section>

      <Section tone="mist" title="How we decide what to build">
        <CardGrid items={principles} />
      </Section>

      <CTA />
    </>
  );
}
