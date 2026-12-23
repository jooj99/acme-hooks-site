import Link from "next/link";
import { formatDate, posts } from "@/lib/posts";

/** Blog posts, newest first. */
export function PostList() {
  return (
    <ul className="border-t border-ink">
      {posts.map((post) => (
        <li key={post.slug} className="border-b border-line">
          <Link
            href={`/blog/${post.slug}`}
            className="group grid gap-3 py-10 lg:grid-cols-[12rem_1fr_1fr] lg:gap-8"
          >
            <time dateTime={post.date} className="font-mono text-label text-muted lg:pt-3">
              {formatDate(post.date)}
            </time>
            <h2 className="max-w-[18ch] text-title font-light text-balance underline-offset-4 group-hover:underline group-hover:decoration-1">
              {post.title}
            </h2>
            <p className="max-w-prose text-muted lg:pt-2">{post.description}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
