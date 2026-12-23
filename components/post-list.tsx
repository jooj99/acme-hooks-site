import Link from "next/link";
import { formatDate, posts } from "@/lib/posts";

/** Blog posts, newest first. Set `headingLevel` to fit the surrounding page. */
export function PostList({ headingLevel: Heading }: { headingLevel: "h2" | "h3" }) {
  return (
    <ul className="grid md:grid-cols-2">
      {posts.map((post) => (
        <li
          key={post.slug}
          className="border-b border-line last:border-b-0 md:border-b-0 md:not-last:border-r"
        >
          <Link
            href={`/blog/${post.slug}`}
            className="group flex h-full flex-col px-gutter py-stack hover:bg-panel"
          >
            <time dateTime={post.date} className="font-mono text-label text-muted">
              {formatDate(post.date)}
            </time>
            <Heading className="mt-10 max-w-[16ch] font-serif text-title text-balance md:mt-20">
              {post.title}
            </Heading>
            <p className="mt-4 mb-8 max-w-prose text-muted">{post.description}</p>
            <span className="mt-auto text-small text-primary underline-offset-4 group-hover:underline">
              Read the post <span aria-hidden="true">→</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
