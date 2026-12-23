import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CardGrid } from "@/components/card-grid";
import { CTA } from "@/components/cta";
import { SampleSheet } from "@/components/sample-sheet";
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
        aside={<SampleSheet sheet={useCase.sheet} />}
      />

      <Section title="What it settles">
        <ul className="border-t border-line">
          {useCase.questions.map((question) => (
            <li key={question} className="border-b border-line py-5 text-heading">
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
