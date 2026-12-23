import { formatHours, formatPrice, plans } from "@/content/pricing";
import { site } from "@/content/site";
import { useCases } from "@/content/use-cases";
import { posts } from "@/lib/posts";
import { getSiteUrl } from "@/lib/site-url";

export const dynamic = "force-static";

/** Plain-text overview of the site for AI agents. */
export function GET() {
  const link = (label: string, path: string, note: string) =>
    `- [${label}](${new URL(path, getSiteUrl()).href}): ${note}`;

  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    "Agent connections are in private preview and are not open yet. To get access, a person can request a demo from the home page.",
    "",
    "## Use cases",
    "",
    ...useCases.map((useCase) =>
      link(useCase.name, `/use-cases/${useCase.slug}`, useCase.description),
    ),
    "",
    "## Pricing",
    "",
    ...plans.map(
      (plan) =>
        `- ${plan.name}: ${formatPrice(plan.price)} per month, ${formatHours(plan.hoursPerMonth)} hours of audio`,
    ),
    link("Pricing", "/pricing", "Plans and common questions"),
    "",
    "## Writing",
    "",
    ...posts.map((post) => link(post.title, `/blog/${post.slug}`, post.description)),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
