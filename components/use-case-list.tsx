import Link from "next/link";
import { SampleSheet } from "@/components/sample-sheet";
import { useCases } from "@/content/use-cases";

/** Linked use cases, each with a sample of what the shop would get. */
export function UseCaseList({ headingLevel: Heading }: { headingLevel: "h2" | "h3" }) {
  return (
    <ul className="grid gap-x-6 gap-y-12 lg:grid-cols-3">
      {useCases.map((useCase) => (
        <li key={useCase.slug}>
          <Link href={`/use-cases/${useCase.slug}`} className="group block">
            <div className="rounded-card bg-mist p-6 sm:p-8">
              <SampleSheet sheet={useCase.sheet} />
            </div>
            <Heading className="mt-6 text-heading font-semibold underline-offset-4 group-hover:underline">
              {useCase.name} <span aria-hidden="true">→</span>
            </Heading>
            <p className="mt-2 max-w-prose text-muted">{useCase.description}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
