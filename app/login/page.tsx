import Link from "next/link";
import { logInToDemo } from "@/app/login/actions";
import { Button } from "@/components/button";
import { Logo } from "@/components/logo";
import { Spectrogram } from "@/components/spectrogram";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Log in",
  description: "Open the Wako Labs demo workspace. No account needed.",
  path: "/login",
});

export default function LoginPage() {
  return (
    <main
      id="main"
      className="flex flex-1 flex-col items-center justify-center gap-8 relative isolate bg-ink px-gutter py-section"
    >
      <Spectrogram sound="dawn-chorus" className="absolute inset-0 -z-10 size-full" />
      <Link href="/" className="bg-ink px-4 py-2 text-paper">
        <Logo />
      </Link>
      <div className="w-full max-w-md bg-paper p-6 sm:p-10">
        <h1 className="text-title font-light">Have a listen</h1>
        <p className="mt-4 text-muted">
          This opens a demo workspace with sample recordings. You do not need an account or a
          password.
        </p>
        <form action={logInToDemo} className="mt-8">
          <Button type="submit" className="w-full">
            Log in to the demo
          </Button>
        </form>
      </div>
      <Link href="/" className="bg-ink px-4 py-2 text-small text-paper underline underline-offset-4">
        Back to the site
      </Link>
    </main>
  );
}
