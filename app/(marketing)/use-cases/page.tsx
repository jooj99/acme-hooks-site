import { CTA } from "@/components/cta";
import { Section } from "@/components/section";
import { UseCaseList } from "@/components/use-case-list";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Use cases",
  description: `How teams use ${site.name} on machines, support calls and field recordings.`,
  path: "/use-cases",
});

export default function UseCasesPage() {
  return (
    <>
      <Section
        as="h1"
        title="Too much audio, not enough ears"
        intro="Three kinds of recordings that pile up faster than anyone can play them."
      >
        <UseCaseList headingLevel="h2" />
      </Section>

      <CTA />
    </>
  );
}
