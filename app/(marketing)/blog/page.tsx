import { CTA } from "@/components/cta";
import { Frame } from "@/components/frame";
import { PostList } from "@/components/post-list";
import { PageHeader } from "@/components/section";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Blog",
  description: "Practical math for people who sell things that go stale.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <PageHeader
        title="Notes on forecasting"
        intro="Practical math for people who sell things that go stale."
      />

      <Frame className="py-section">
        <PostList />
      </Frame>

      <CTA />
    </>
  );
}
