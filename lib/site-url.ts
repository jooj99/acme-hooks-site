/**
 * The public origin of the site, used for canonical and Open Graph URLs.
 * Throws if NEXT_PUBLIC_SITE_URL is missing or is not an http(s) URL.
 */
export function getSiteUrl(): URL {
  const value = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  if (!value) {
    throw new Error(
      "NEXT_PUBLIC_SITE_URL is not set. Copy .env.example to .env.local, or set it in your CI or hosting environment.",
    );
  }

  if (!URL.canParse(value) || !/^https?:\/\//.test(value)) {
    throw new Error(
      `NEXT_PUBLIC_SITE_URL must be a full URL such as https://example.com. Received "${value}".`,
    );
  }

  return new URL(value);
}
