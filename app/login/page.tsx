import Link from "next/link";
import { logInToDemo } from "@/app/login/actions";
import { Button } from "@/components/button";
import { Logo } from "@/components/logo";
import { PastryIcon } from "@/components/pastry-icon";
import { products } from "@/content/products";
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
      className="flex flex-1 flex-col items-center justify-center gap-8 bg-pink px-gutter py-section text-cobalt"
    >
      <Link href="/">
        <Logo />
      </Link>
      <div className="w-full max-w-lg rounded-card bg-paper p-7 sm:p-10">
        <h1 className="font-display text-title text-balance">Come in, we’re open</h1>
        <p className="mt-5 text-muted">
          This opens a demo shop with sample data. You do not need an account or a password.
        </p>
        <form action={logInToDemo} className="mt-8">
          <Button type="submit" className="w-full">
            Log in to the demo
          </Button>
        </form>
      </div>
      <div className="flex gap-3 sm:gap-5">
        {products.map((product) => (
          <PastryIcon key={product.id} pastry={product.id} className="size-10 sm:size-16" />
        ))}
      </div>
      <Link href="/" className="text-small font-semibold underline underline-offset-4">
        Back to the site
      </Link>
    </main>
  );
}
