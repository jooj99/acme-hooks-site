import { CardGrid } from "@/components/card-grid";
import { CTA } from "@/components/cta";
import { Section } from "@/components/section";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About",
  description: `Why we are building ${site.name}, and how we decide what goes into it.`,
  path: "/about",
});

const principles = [
  {
    title: "Always give a timestamp",
    body: "An answer you cannot check is a rumor. Everything we return points to a moment you can play.",
  },
  {
    title: "Say when it is unclear",
    body: "Some recordings are bad and some sounds are faint. We would rather report a maybe than round it up.",
  },
  {
    title: "Fit the agent you have",
    body: "You already have a place to ask questions. We add hearing to it, and stay out of the way.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Section as="h1" title="Most of the world makes a sound">
        <div className="max-w-prose space-y-5 text-lead">
          <p>
            Agents got good at reading, and then at looking. Listening mostly stopped at
            transcription, which helps if your audio is a person speaking clearly and not much
            otherwise.
          </p>
          <p>
            Pumps, phone calls and forests all produce hours of recordings that nobody has time to
            play. The answer is usually in there, somewhere around hour thirty.
          </p>
          <p>
            {site.name} is a small team building the missing part: storage, search, training and
            compute for sound, in a form an agent can use by itself.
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
