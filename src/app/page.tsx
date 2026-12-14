import { ProgramDirectory } from "@/components/ProgramDirectory";
import { PROGRAMS } from "@/data/programs";

const HOW_IT_WORKS = [
  {
    title: "Find your program",
    text: "Search by need, agency, or how you want to apply.",
  },
  {
    title: "Prepare documents",
    text: "Tick off each requirement so nothing is missing.",
  },
  {
    title: "Submit once",
    text: "Copy the exact email, Viber number, or address.",
  },
];

export default function HomePage() {
  const nationalCount = PROGRAMS.filter((p) => p.group === "national").length;
  const glCount = PROGRAMS.length - nationalCount;

  return (
    <main id="main-content" tabIndex={-1}>
      <section
        aria-labelledby="hero-heading"
        className="hero-texture on-dark text-white"
      >
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 pt-10 pb-28 sm:px-6 sm:pt-14 sm:pb-32 lg:grid-cols-[1.25fr_1fr] lg:items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-semibold text-brand-soft ring-1 ring-white/15">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-amber-300" />
              Free · No login · Verified contacts
            </p>
            <h1
              id="hero-heading"
              className="mt-5 text-3xl leading-[1.15] font-bold tracking-tight text-balance sm:text-5xl"
            >
              Get tax-funded medical help{" "}
              <span className="text-amber-200">without the guesswork.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-teal-50 sm:text-lg">
              {nationalCount} national programs and {glCount} Guarantee Letter offices in
              one place—with exact submission details and document checklists so your
              family avoids <span className="italic">pabalik-balik</span> trips.
            </p>
          </div>

          <div className="hidden rounded-3xl bg-white/[0.07] p-5 md:block ring-1 ring-white/15 backdrop-blur-sm sm:p-6">
            <h2 className="text-sm font-bold tracking-wider text-brand-soft uppercase">
              How it works
            </h2>
            <ol className="mt-4 space-y-4">
              {HOW_IT_WORKS.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-200 text-base font-bold text-brand-deep"
                  >
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-white">{step.title}</p>
                    <p className="text-sm leading-relaxed text-teal-50">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <div className="mx-auto -mt-20 w-full max-w-6xl px-4 sm:px-6">
        <ProgramDirectory programs={PROGRAMS} />
      </div>
    </main>
  );
}
