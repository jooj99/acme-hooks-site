import Link from "next/link";
import { PastryIcon } from "@/components/pastry-icon";
import { useCases } from "@/content/use-cases";

/** Linked use cases on colored cards. */
export function UseCaseList({ headingLevel: Heading }: { headingLevel: "h2" | "h3" }) {
  const colors = ["bg-pink", "bg-butter", "bg-cobalt-soft"];

  return (
    <ul className="grid gap-4 lg:grid-cols-3">
      {useCases.map((useCase, index) => (
        <li key={useCase.slug}>
          <Link
            href={`/use-cases/${useCase.slug}`}
            className={`group flex h-full flex-col justify-between gap-10 overflow-hidden rounded-card p-7 ${colors[index % colors.length]}`}
          >
            <div>
              <Heading className="font-display text-title text-cobalt underline-offset-4 group-hover:underline group-hover:decoration-2">
                {useCase.name}
              </Heading>
              <p className="mt-3">{useCase.description}</p>
            </div>
            <PastryIcon
              pastry={useCase.pastry}
              className="-mr-12 -mb-14 size-56 self-end transition-transform duration-300 group-hover:-rotate-12 motion-reduce:transition-none"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
