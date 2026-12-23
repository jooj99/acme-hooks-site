import { CTA } from "@/components/cta";
import { Frame } from "@/components/frame";
import { PostList } from "@/components/post-list";
import { PageHeader } from "@/components/section";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Blog",
  description: "Practical arithmetic for people who bake for a living.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <PageHeader
        title="Notes from the counter"
        intro="Practical arithmetic for people who bake for a living."
      />

      <Frame className="pt-12 pb-section">
        <PostList />
      </Frame>

      <CTA />
    </>
  );
}
