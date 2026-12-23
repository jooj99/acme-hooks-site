import { CTA } from "@/components/cta";
import { PostList } from "@/components/post-list";
import { Section } from "@/components/section";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Blog",
  description: "Practical notes on receiving, retrying and monitoring webhooks.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <Section
        as="h1"
        flush
        title="Notes on webhooks."
        intro="How they break, and what to do about it."
      >
        <PostList headingLevel="h2" />
      </Section>

      <CTA />
    </>
  );
}
