import { getSiteUrl } from "@/lib/site-url";

/** Address of the plain-text guide that agents read first. */
export function getConnectUrl(): string {
  return new URL("/llms.txt", getSiteUrl()).href;
}
