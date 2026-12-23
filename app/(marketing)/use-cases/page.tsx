import Link from "next/link";
import { CTA } from "@/components/cta";
import { Section } from "@/components/section";
import { useCases } from "@/content/use-cases";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Use cases",
  description: "How fintech and e-commerce teams use Acme Hooks to keep track of their webhooks.",
  path: "/use-cases",
});

export default function UseCasesPage() {
  return (
    <>
      <Section
        as="h1"
        flush
        title="Where a missed webhook hurts."
        intro="The failure is the same everywhere. What it costs you depends on what the event was for."
      >
        <ul className="grid md:grid-cols-2">
          {useCases.map((useCase) => (
            <li
              key={useCase.slug}
              className="border-b border-line last:border-b-0 md:border-b-0 md:not-last:border-r"
            >
              <Link
                href={`/use-cases/${useCase.slug}`}
                className="group flex h-full flex-col px-gutter py-stack hover:bg-panel"
              >
                <h2 className="font-serif text-title">{useCase.name}</h2>
                <p className="mt-4 mb-8 max-w-prose text-muted">{useCase.description}</p>
                <span className="mt-auto text-small text-primary underline-offset-4 group-hover:underline">
                  See the use case <span aria-hidden="true">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CTA />
    </>
  );
}
