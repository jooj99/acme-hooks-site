import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CardGrid } from "@/components/card-grid";
import { CTA } from "@/components/cta";
import { PastryIcon } from "@/components/pastry-icon";
import { PageHeader, Section } from "@/components/section";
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
    title: useCase.name,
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
      <PageHeader
        title={useCase.title}
        intro={useCase.description}
        art={<PastryIcon pastry={useCase.pastry} className="size-80" />}
      />

      <Section title="What it settles">
        <ul className="grid gap-4">
          {useCase.questions.map((question) => (
            <li key={question} className="rounded-card bg-cobalt-soft px-7 py-6 text-heading">
              {question}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Why it helps">
        <CardGrid items={useCase.benefits} />
      </Section>

      <CTA />
    </>
  );
}
