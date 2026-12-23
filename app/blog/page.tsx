import Link from "next/link";
import { CTA } from "@/components/cta";
import { Section } from "@/components/section";
import { pageMetadata } from "@/lib/metadata";
import { formatDate, posts } from "@/lib/posts";

export const metadata = pageMetadata({
  title: "Blog",
  description: "Practical notes on receiving, retrying and monitoring webhooks.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <Section as="h1" title="Notes on webhooks." intro="How they break, and what to do about it.">
        <ul className="border-t border-ink">
          {posts.map((post) => (
            <li
              key={post.slug}
              className="grid gap-2 border-b border-line py-8 md:grid-cols-[12rem_1fr]"
            >
              <time dateTime={post.date} className="font-mono text-label text-muted md:pt-2">
                {formatDate(post.date)}
              </time>
              <div>
                <h2 className="font-serif text-heading">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="underline-offset-4 hover:underline"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-2 max-w-prose text-muted">{post.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <CTA />
    </>
  );
}
