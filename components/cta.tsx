import { Button } from "@/components/button";
import { Frame } from "@/components/frame";
import { demoHref } from "@/content/site";

type CTAProps = {
  title?: string;
  body?: string;
};

/** Closing call to action for pages that do not have the demo form. */
export function CTA({
  title = "Bring us a recording",
  body = "Tell us what you need to hear in it. We will tell you what it would take.",
}: CTAProps) {
  return (
    <section className="bg-signal text-paper">
      <Frame className="flex flex-col items-start gap-8 py-section md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-title font-light text-balance">{title}</h2>
          <p className="mt-4 max-w-prose text-lead">{body}</p>
        </div>
        <Button href={demoHref} variant="inverse" className="shrink-0">
          Request a demo
        </Button>
      </Frame>
    </section>
  );
}
