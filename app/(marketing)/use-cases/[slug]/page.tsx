import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CardGrid } from "@/components/card-grid";
import { CTA } from "@/components/cta";
import { Section } from "@/components/section";
import { getUseCase, useCases } from "@/content/use-cases";
import { pageMetadata } from "@/lib/metadata";

type UseCasePageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return useCases.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: UseCasePageProps): Promise<Metadata> {
  const { slug } = await params;
  const useCase = getUseCase(slug);
  if (!useCase) notFound();

  return pageMetadata({
    title: `${useCase.name} webhook monitoring`,
    description: useCase.description,
    path: `/use-cases/${slug}`,
  });
}

export default async function UseCasePage({ params }: UseCasePageProps) {
  const { slug } = await params;
  const useCase = getUseCase(slug);
  if (!useCase) notFound();

  return (
    <>
      <Section as="h1" label={useCase.name} title={useCase.title} intro={useCase.description} />

      <Section flush title="What goes missing.">
        <dl>
          {useCase.events.map((event) => (
            <div
              key={event.type}
              className="grid gap-2 border-b border-line px-gutter py-6 last:border-b-0 md:grid-cols-[16rem_1fr]"
            >
              <dt className="font-mono text-small text-alert">{event.type}</dt>
              <dd>{event.ifMissed}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section flush title="What changes.">
        <CardGrid items={useCase.benefits} />
      </Section>

      <CTA />
    </>
  );
}
