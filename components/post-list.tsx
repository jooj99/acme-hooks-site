import Link from "next/link";
import { PastryIcon } from "@/components/pastry-icon";
import { formatDate, posts } from "@/lib/posts";

/** Blog posts, newest first. */
export function PostList() {
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link
            href={`/blog/${post.slug}`}
            className="group flex h-full flex-col rounded-card bg-pink-soft p-7 sm:p-9"
          >
            <PastryIcon pastry={post.pastry} className="size-32" />
            <h2 className="mt-10 font-display text-title text-balance text-cobalt underline-offset-4 group-hover:underline group-hover:decoration-2">
              {post.title}
            </h2>
            <p className="mt-4 mb-8 max-w-prose">{post.description}</p>
            <time dateTime={post.date} className="mt-auto text-small text-muted">
              {formatDate(post.date)}
            </time>
          </Link>
        </li>
      ))}
    </ul>
  );
}
