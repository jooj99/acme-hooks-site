import { CTA } from "@/components/cta";
import { Frame } from "@/components/frame";
import { PageHeader } from "@/components/section";
import { UseCaseList } from "@/components/use-case-list";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Use cases",
  description: `How bakeries, groups of shops and point-of-sale software use ${site.name}.`,
  path: "/use-cases",
});

export default function UseCasesPage() {
  return (
    <>
      <PageHeader
        title="If it goes stale, forecast it"
        intro="Three teams that have to decide today what will sell tomorrow."
      />

      <Frame className="py-section">
        <UseCaseList headingLevel="h2" />
      </Frame>

      <CTA />
    </>
  );
}
