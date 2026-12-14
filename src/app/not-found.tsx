import Link from "next/link";

export default function NotFound() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="min-h-[70svh] bg-paper text-ink"
    >
      <div className="mx-auto w-full max-w-7xl px-4 pt-32 pb-16 sm:px-8 sm:pt-44 sm:pb-24 lg:px-12">
        <h1 className="max-w-[18ch] font-display text-[clamp(min(2.25rem,13vw),5vw,4rem)] leading-[1.08] tracking-[-0.015em] text-balance">
          We can’t find that page.
        </h1>
        <p className="mt-5 max-w-[50ch] text-lg leading-relaxed text-ink-soft">
          The link may be old or mistyped. Every program in this guide is still
          on the main page.
        </p>
        <Link
          href="/#programs"
          className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 py-3 text-base font-medium text-white transition-colors duration-200 hover:bg-primary-deep"
        >
          See all programs
        </Link>
      </div>
    </main>
  );
}
