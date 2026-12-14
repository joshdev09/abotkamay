import Link from "next/link";

export default function NotFound() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto w-full max-w-2xl px-4 py-12 sm:px-6"
    >
      <section className="rounded-3xl border border-line bg-white p-6 text-center shadow-card sm:p-10">
        <h1 className="text-2xl font-bold text-ink sm:text-3xl">
          Assistance Program Not Found
        </h1>
        <p className="mt-3 text-base leading-relaxed text-body">
          The medical assistance page you requested is unavailable. Return to
          the directory to browse all verified government programs.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex min-h-12 items-center justify-center rounded-xl bg-brand px-5 py-3 text-base font-semibold text-white hover:bg-brand-hover"
        >
          &larr; Back to All Assistance Programs
        </Link>
      </section>
    </main>
  );
}
