import Link from "next/link";
import { logInToDemo } from "@/app/login/actions";
import { Button } from "@/components/button";
import { Logo } from "@/components/logo";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Log in",
  description: `Open the ${site.name} demo shop. No account needed.`,
  path: "/login",
});

export default function LoginPage() {
  return (
    <main
      id="main"
      className="flex flex-1 flex-col items-center justify-center gap-8 bg-petrol px-gutter py-section text-paper"
    >
      <Link href="/">
        <Logo />
      </Link>
      <div className="w-full max-w-lg rounded-card bg-paper p-7 text-ink sm:p-10">
        <h1 className="text-title font-medium text-balance">Open the demo shop</h1>
        <p className="mt-5 text-muted">
          It has a sample plan for one Saturday. You do not need an account or a password.
        </p>
        <form action={logInToDemo} className="mt-8">
          <Button type="submit" className="w-full">
            Log in to the demo
          </Button>
        </form>
      </div>
      <Link href="/" className="text-small font-semibold underline underline-offset-4">
        Back to the site
      </Link>
    </main>
  );
}
