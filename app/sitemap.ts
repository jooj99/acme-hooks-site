import type { MetadataRoute } from "next";
import { useCases } from "@/content/use-cases";
import { posts } from "@/lib/posts";
import { getSiteUrl } from "@/lib/site-url";

const staticPaths = ["/", "/use-cases", "/docs", "/pricing", "/about", "/blog"];

/** Public marketing pages. Add new static pages to `staticPaths`. */
export default function sitemap(): MetadataRoute.Sitemap {
  const toUrl = (path: string) => new URL(path, getSiteUrl()).href;

  return [
    ...staticPaths.map((path) => ({ url: toUrl(path) })),
    ...useCases.map(({ slug }) => ({ url: toUrl(`/use-cases/${slug}`) })),
    ...posts.map(({ slug, date }) => ({ url: toUrl(`/blog/${slug}`), lastModified: date })),
  ];
}
