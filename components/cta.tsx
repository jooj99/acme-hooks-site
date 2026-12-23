import { Button } from "@/components/button";
import { Frame } from "@/components/frame";
import { PastryIcon } from "@/components/pastry-icon";
import { demoHref } from "@/content/site";

/** Closing call to action for pages that do not have the demo form. */
export function CTA() {
  return (
    <section className="bg-butter">
      <Frame className="flex items-center justify-between gap-12 py-section">
        <div>
          <h2 className="font-display text-title text-balance text-cobalt">
            See tomorrow’s bake for your shop
          </h2>
          <p className="mt-4 mb-8 max-w-prose text-lead">
            Bring a few weeks of sales. We will go through a plan together in twenty minutes.
          </p>
          <Button href={demoHref}>Request a demo</Button>
        </div>
        <PastryIcon pastry="sourdough" className="hidden size-56 shrink-0 md:block" />
      </Frame>
    </section>
  );
}
