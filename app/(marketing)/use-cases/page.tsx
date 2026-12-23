import { CTA } from "@/components/cta";
import { Frame } from "@/components/frame";
import { PageHeader } from "@/components/section";
import { UseCaseList } from "@/components/use-case-list";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Use cases",
  description: `How bakeries, cafes and small groups of shops use ${site.name}.`,
  path: "/use-cases",
});

export default function UseCasesPage() {
  return (
    <>
      <PageHeader
        title="If it goes stale, plan it"
        intro="Three kinds of shop that have to decide today what they will sell tomorrow."
      />

      <Frame className="pt-12 pb-section">
        <UseCaseList headingLevel="h2" />
      </Frame>

      <CTA />
    </>
  );
}
