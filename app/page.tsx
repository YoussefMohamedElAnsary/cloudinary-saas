import Link from "next/link";
import {
  ArrowRight,
  Clapperboard,
  Image as ImageIcon,
  Sparkles,
} from "lucide-react";

export default function Home() {
  return (
    <main className="landing-glow flex min-h-screen flex-col overflow-hidden">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 sm:px-10">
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
        <Link
          href="/sign-in"
          className="btn btn-ghost rounded-xl text-base-content/75 hover:text-base-content"
        >
          Sign in
        </Link>
      </header>

      <section className="landing-entrance mx-auto grid w-full max-w-7xl flex-1 items-center gap-16 px-6 pb-20 pt-10 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:pb-28 lg:pt-16">
        <div className="max-w-2xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/[0.08] px-4 py-2 text-sm text-primary">
            <span className="size-1.5 rounded-full bg-secondary" />
            A calmer home for your media
          </div>
          <h1 className="text-5xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
            Your media, made{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              effortless.
            </span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-base-content/60">
            Keep your videos organized, preview them instantly, and create
            ready-to-share images from one focused workspace.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/sign-up"
              className="btn btn-primary rounded-xl px-6 shadow-lg shadow-primary/15"
            >
              Get started <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/sign-in"
              className="btn btn-ghost rounded-xl border border-base-300 px-6 hover:bg-white/[0.04]"
            >
              I already have an account
            </Link>
          </div>
          <p className="mt-5 text-sm text-base-content/40">
            A simple workspace for your creative workflow.
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute -inset-8 rounded-[3rem] bg-primary/10 blur-3xl" />
          <div className="soft-panel relative overflow-hidden rounded-3xl p-5 sm:p-7">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Your workspace</p>
                <p className="mt-1 text-xs text-base-content/45">
                  Everything in one place
                </p>
              </div>
              <span className="rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 py-1.5 text-xs text-base-content/55">
                Frameflow
              </span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 flex aspect-[1.8] items-end overflow-hidden rounded-2xl border border-white/[0.08] bg-[radial-gradient(ellipse_at_68%_30%,rgba(94,234,212,0.27),transparent_32%),linear-gradient(135deg,#242039,#141722_60%,#10131b)] p-5">
                <div>
                  <span className="mb-2 inline-flex items-center gap-2 rounded-full bg-black/25 px-3 py-1 text-xs text-white/70">
                    <Clapperboard className="size-3.5" /> Video library
                  </span>
                  <p className="text-lg font-medium text-white">
                    Your next story starts here
                  </p>
                </div>
              </div>
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
                <span className="mb-4 grid size-9 place-items-center rounded-xl bg-primary/15 text-primary">
                  <Clapperboard className="size-4" />
                </span>
                <p className="text-sm font-medium">Video previews</p>
                <p className="mt-1 text-xs leading-5 text-base-content/45">
                  Browse your uploads at a glance
                </p>
              </div>
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
                <span className="mb-4 grid size-9 place-items-center rounded-xl bg-secondary/10 text-secondary">
                  <ImageIcon className="size-4" />
                </span>
                <p className="text-sm font-medium">Social formats</p>
                <p className="mt-1 text-xs leading-5 text-base-content/45">
                  Prepare images for every channel
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
