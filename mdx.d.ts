// Every post exports `metadata` next to its content.
declare module "*.mdx" {
  export const metadata: import("@/lib/posts").PostMetadata;
}
