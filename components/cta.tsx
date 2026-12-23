import { Button } from "@/components/button";
import { Frame } from "@/components/frame";
import { demoHref } from "@/content/site";

type CTAProps = {
  title?: string;
  body?: string;
};

/** Closing call to action for pages that do not have the demo form. */
export function CTA({
  title = "See what your webhooks are doing.",
  body = "Request a demo and bring your least reliable endpoint.",
}: CTAProps) {
  return (
    <section className="bg-primary text-paper">
      <Frame
        inverse
        className="flex flex-col items-start gap-8 px-gutter py-section md:flex-row md:items-end md:justify-between"
      >
        <div>
          <h2 className="max-w-[18ch] font-serif text-title text-balance">{title}</h2>
          <p className="mt-5 max-w-prose text-lead text-inverse-muted">{body}</p>
        </div>
        <Button href={demoHref} variant="inverse" className="shrink-0">
          Request a demo
        </Button>
      </Frame>
    </section>
  );
}
