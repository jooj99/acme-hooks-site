import type { MDXContent } from "mdx/types";
import * as transcript from "@/content/blog/a-transcript-is-not-a-recording.mdx";
import * as detector from "@/content/blog/how-to-teach-a-detector-a-new-sound.mdx";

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
    slug: "a-transcript-is-not-a-recording",
    ...transcript.metadata,
    Content: transcript.default,
  },
  {
    slug: "how-to-teach-a-detector-a-new-sound",
    ...detector.metadata,
    Content: detector.default,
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
