import Link from "next/link";
import { Spectrogram } from "@/components/spectrogram";
import { useCases } from "@/content/use-cases";

/** Linked use cases, each with the spectrogram of a typical recording. */
export function UseCaseList({ headingLevel: Heading }: { headingLevel: "h2" | "h3" }) {
  return (
    <ul className="grid grid-cols-1 gap-x-6 gap-y-12 lg:grid-cols-3">
      {useCases.map((useCase) => (
        <li key={useCase.slug}>
          <Link href={`/use-cases/${useCase.slug}`} className="group block">
            <Spectrogram
              sound={useCase.sound}
              columns={120}
              rows={96}
              className="h-64 w-full lg:h-80"
            />
            <Heading className="mt-6 text-heading font-light underline-offset-4 group-hover:underline">
              {useCase.name} <span aria-hidden="true">→</span>
            </Heading>
            <p className="mt-2 max-w-prose text-muted">{useCase.description}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
