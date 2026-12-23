import Link from "next/link";
import { formatDate, posts } from "@/lib/posts";

/** Blog posts, newest first. */
export function PostList() {
  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link
            href={`/blog/${post.slug}`}
            className="group flex h-full flex-col rounded-card border border-line p-7 hover:border-petrol sm:p-9"
          >
            <time dateTime={post.date} className="text-small text-muted">
              {formatDate(post.date)}
            </time>
            <h2 className="mt-16 text-title font-medium text-balance underline-offset-4 group-hover:underline group-hover:decoration-1">
              {post.title}
            </h2>
            <p className="mt-4 max-w-prose text-muted">{post.description}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
