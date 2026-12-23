import { CardGrid } from "@/components/card-grid";
import { CTA } from "@/components/cta";
import { PastryIcon } from "@/components/pastry-icon";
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
    title: "The baker decides",
    body: "We suggest a number. You can change it, and we will not ask you to explain yourself.",
  },
  {
    title: "Show the math",
    body: "A forecast nobody understands gets ignored by Thursday. Every number comes with its reasons.",
  },
  {
    title: "Make it work at 4 am",
    body: "If it needs a login, a laptop or clean hands, it does not belong in the early shift.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="We hate throwing out good bread"
        art={<PastryIcon pastry="baguette" className="size-96" />}
      />

      <Section title="Big chains have forecasting teams. Your bakery has a clipboard.">
        <div className="max-w-prose space-y-5 text-lead">
          <p>
            Every evening, someone in a small bakery decides how much to make tomorrow. They do it
            tired, from memory, and usually well. But rain, holidays and a street closed for a
            market are a lot to keep in one head.
          </p>
          <p>
            Large chains solved this years ago, with software that is priced for large chains.{" "}
            {site.name} is a small team building the same thing for shops with one oven and a line out the door.
          </p>
        </div>
      </Section>

      <Section title="How we decide what to build">
        <CardGrid items={principles} />
      </Section>

      <CTA />
    </>
  );
}
