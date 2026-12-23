import { Button } from "@/components/button";
import { MarketingShell } from "@/components/marketing-shell";
import { PageHeader } from "@/components/section";

export default function NotFound() {
  return (
    <MarketingShell>
      <PageHeader
        title="This page is sold out"
        intro="There is nothing at this address (error 404)."
      >
        <Button href="/">Back to home</Button>
      </PageHeader>
    </MarketingShell>
  );
}
