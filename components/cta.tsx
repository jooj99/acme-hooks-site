import { Button } from "@/components/button";
import { Frame } from "@/components/frame";
import { demoHref } from "@/content/site";

/** Closing call to action for pages that do not have the demo form. */
export function CTA() {
  return (
    <section className="bg-mist">
      <Frame className="flex flex-col items-start gap-8 py-section md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-title font-medium text-balance">See tomorrow’s bake for your shop</h2>
          <p className="mt-4 max-w-prose text-lead text-muted">
            Bring a few weeks of sales. We will go through a plan together in twenty minutes.
          </p>
        </div>
        <Button href={demoHref} className="shrink-0">
          Request a demo
        </Button>
      </Frame>
    </section>
  );
}
