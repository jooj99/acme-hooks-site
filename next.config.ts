import createMDX from "@next/mdx";
import type { NextConfig } from "next";
import { getSiteUrl } from "./lib/site-url";

// Fail early, with a clear message, if NEXT_PUBLIC_SITE_URL is missing.
getSiteUrl();

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "mdx"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
