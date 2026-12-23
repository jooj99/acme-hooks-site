import type { MDXContent } from "mdx/types";
import * as croissants from "@/content/blog/how-many-croissants-should-you-bake.mdx";
import * as sellingOut from "@/content/blog/selling-out-hides-your-best-days.mdx";
import type { Pastry } from "@/content/products";

export type PostMetadata = {
  title: string;
  description: string;
  /** Publication date, YYYY-MM-DD. */
  date: string;
  /** Pastry drawn next to the post. */
  pastry: Pastry;
};

export type Post = PostMetadata & {
  slug: string;
  Content: MDXContent;
};

/** All blog posts, newest first. Import a new .mdx file above and list it here. */
export const posts: Post[] = [
  {
    slug: "how-many-croissants-should-you-bake",
    ...croissants.metadata,
    Content: croissants.default,
  },
  {
    slug: "selling-out-hides-your-best-days",
    ...sellingOut.metadata,
    Content: sellingOut.default,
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
