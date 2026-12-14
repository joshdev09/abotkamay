import Link from "next/link";

export default function NotFound() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto w-full max-w-2xl px-4 py-12 sm:px-6"
    >
      <section className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold text-[#0F172A] sm:text-3xl">
          Assistance Program Not Found
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#334155]">
          The medical assistance page you requested is unavailable. Return to
          the directory to browse all verified government programs.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex min-h-12 items-center justify-center rounded-xl bg-[#0F766E] px-5 py-3 text-base font-semibold text-white hover:bg-[#115E59]"
        >
          &larr; Back to All Assistance Programs
        </Link>
      </section>
    </main>
  );
}
