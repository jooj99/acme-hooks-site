import Link from "next/link";
import { posts } from "@/lib/posts";

/** Slim bar above the header that points to the newest blog post. */
export function Announcement() {
  const [latest] = posts;

  return (
    <aside aria-label="Announcement" className="bg-ink text-paper">
      <p className="mx-auto max-w-page px-gutter py-2.5 text-center text-small">
        <span className="hidden text-inverse-muted sm:inline">New on the blog: </span>
        <Link
          href={`/blog/${latest.slug}`}
          className="underline underline-offset-4 hover:no-underline"
        >
          {latest.title} <span aria-hidden="true">→</span>
        </Link>
      </p>
    </aside>
  );
}
