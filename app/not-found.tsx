import { Button } from "@/components/button";
import { MarketingShell } from "@/components/marketing-shell";
import { Section } from "@/components/section";

export default function NotFound() {
  return (
    <MarketingShell>
      <Section
        as="h1"
        lead="404"
        title="Nothing but silence"
        intro="There is no page at this address."
      >
        <Button href="/">Back to home</Button>
      </Section>
    </MarketingShell>
  );
}
