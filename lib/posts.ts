import type { MDXContent } from "mdx/types";
import * as retryPolicy from "@/content/blog/how-to-design-a-retry-policy.mdx";
import * as failSilently from "@/content/blog/why-webhooks-fail-silently.mdx";

export type PostMetadata = {
  title: string;
  description: string;
  /** Publication date, YYYY-MM-DD. */
  date: string;
};

export type Post = PostMetadata & {
  slug: string;
  Content: MDXContent;
};

/** All blog posts, newest first. Import a new .mdx file above and list it here. */
export const posts: Post[] = [
  {
    slug: "how-to-design-a-retry-policy",
    ...retryPolicy.metadata,
    Content: retryPolicy.default,
  },
  {
    slug: "why-webhooks-fail-silently",
    ...failSilently.metadata,
    Content: failSilently.default,
  },
].sort((a, b) => b.date.localeCompare(a.date));

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  });
}
