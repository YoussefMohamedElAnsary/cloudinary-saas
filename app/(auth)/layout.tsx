import Link from "next/link";
import { Sparkles } from "lucide-react";
import { Suspense } from "react";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="auth-glow grid min-h-screen grid-rows-[auto_1fr_auto]">
      <header className="mx-auto flex w-full max-w-7xl px-6 py-6 sm:px-10">
        <Link
          href="/"
          className="flex items-center gap-3 font-semibold tracking-tight"
        >
          <span className="grid size-10 place-items-center rounded-xl bg-primary/15 text-primary">
            <Sparkles className="size-5" />
          </span>
          <span>
            Frameflow
          </span>
        </Link>
      </header>

      <main className="grid place-items-center px-4 py-10">
        <div className="w-full max-w-md">
          <Suspense
            fallback={
              <div
                className="h-[32rem] w-full animate-pulse rounded-2xl border border-white/10 bg-white/[0.03]"
                aria-hidden="true"
              />
            }
          >
            {children}
          </Suspense>
        </div>
      </main>

      <footer className="px-6 pb-6 text-center text-xs text-base-content/35">
        Your creative workspace, all in one place.
      </footer>
    </div>
  );
}
