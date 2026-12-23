import { CTA } from "@/components/cta";
import { PostList } from "@/components/post-list";
import { Section } from "@/components/section";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Blog",
  description: "Practical notes on recording, labelling and searching sound.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <Section as="h1" title="Notes on listening">
        <PostList />
      </Section>

      <CTA />
    </>
  );
}
