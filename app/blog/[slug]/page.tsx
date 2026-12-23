import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CTA } from "@/components/cta";
import { Frame } from "@/components/frame";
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
      <article className="border-b border-line">
        <Frame className="px-gutter py-section">
          <div className="mx-auto max-w-prose">
            <Link href="/blog" className="text-small text-primary underline underline-offset-4">
              All posts
            </Link>
            <h1 className="mt-6 font-serif text-display text-balance">{post.title}</h1>
            <time dateTime={post.date} className="mt-6 block font-mono text-label text-muted">
              {formatDate(post.date)}
            </time>
            <div className="mt-stack">
              <Content />
            </div>
          </div>
        </Frame>
      </article>

      <CTA />
    </>
  );
}
