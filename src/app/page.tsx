import { ProgramDirectory } from "@/components/ProgramDirectory";
import { PROGRAMS } from "@/data/programs";

export default function HomePage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-10"
    >
      <section aria-labelledby="hero-heading" className="mb-8 space-y-3">
        <h1
          id="hero-heading"
          className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-4xl"
        >
          Find Tax-Funded Medical Assistance Without the Guesswork
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-[#334155] sm:text-lg">
          Browse national healthcare programs and Senate, Congressional, and
          Executive Guarantee Letter offices—complete with verified emails,
          Viber numbers, and document checklists to prevent{" "}
          <span className="italic">pabalik-balik</span> trips.
        </p>
      </section>

      <ProgramDirectory programs={PROGRAMS} />
    </main>
  );
}
