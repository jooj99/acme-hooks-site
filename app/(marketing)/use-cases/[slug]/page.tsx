import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CardGrid } from "@/components/card-grid";
import { CTA } from "@/components/cta";
import { Section } from "@/components/section";
import { Spectrogram } from "@/components/spectrogram";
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
      <Section as="h1" title={useCase.title} intro={useCase.description}>
        <Spectrogram sound={useCase.sound} className="h-56 w-full md:h-80" />
      </Section>

      <Section title="Things to ask your agent">
        <ul className="border-t border-ink">
          {useCase.requests.map((request) => (
            <li key={request} className="border-b border-line py-5 text-lead font-light">
              {request}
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
