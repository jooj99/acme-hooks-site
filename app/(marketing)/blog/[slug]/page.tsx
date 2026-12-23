import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CTA } from "@/components/cta";
import { Frame } from "@/components/frame";
import { PastryIcon } from "@/components/pastry-icon";
import { PageHeader } from "@/components/section";
import { pageMetadata } from "@/lib/metadata";
import { formatDate, getPost, posts } from "@/lib/posts";

type PostPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${slug}`,
  });
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const { Content } = post;

  return (
    <>
      <article>
        <PageHeader
          title={post.title}
          intro={post.description}
          art={<PastryIcon pastry={post.pastry} className="size-72" />}
        />
        <Frame className="pt-12 pb-section">
          <div className="mx-auto max-w-prose">
            <p className="flex justify-between text-small text-muted">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <Link href="/blog" className="font-semibold text-cobalt underline underline-offset-4">
                All posts
              </Link>
            </p>
            <Content />
          </div>
        </Frame>
      </article>

      <CTA />
    </>
  );
}
