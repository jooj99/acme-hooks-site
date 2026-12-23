import { Button } from "@/components/button";
import { Frame } from "@/components/frame";
import { demoHref } from "@/content/site";

/** Closing call to action for pages that do not have the demo form. */
export function CTA() {
  return (
    <section className="border-t border-line bg-mist">
      <Frame className="flex flex-col items-start gap-8 py-section md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-title font-medium text-balance">See it on your own data</h2>
          <p className="mt-4 max-w-prose text-lead text-muted">
            Bring an export of your sales. We will run a backtest together in twenty minutes.
          </p>
        </div>
        <Button href={demoHref} className="shrink-0">
          Request a demo
        </Button>
      </Frame>
    </section>
  );
}
