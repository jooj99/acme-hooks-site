import { Button } from "@/components/button";
import { MarketingShell } from "@/components/marketing-shell";
import { Section } from "@/components/section";

export default function NotFound() {
  return (
    <MarketingShell>
      <Section
        as="h1"
        label="404"
        title="This page was not delivered."
        intro="We would retry it, but it does not exist."
      >
        <Button href="/">Back to home</Button>
      </Section>
    </MarketingShell>
  );
}
