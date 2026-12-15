"use client";

import Link from "next/link";
import { useMemo, useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import { ProgramDirectory } from "@/components/ProgramDirectory";
import { ReachSection } from "@/components/ReachSection";
import { LANDING_COPY, getProgramText } from "@/data/landing-copy";
import type { AssistanceProgram, QuickFilterId } from "@/data/programs";
import { useDocumentLanguage } from "@/lib/language";
import { searchPrograms } from "@/lib/search";

const PREVIEW_LIMIT = 3;

function delay(milliseconds: number): CSSProperties {
  return { animationDelay: `${milliseconds}ms` };
}

/** Two soft shapes that meet like cupped palms beneath the search field. */
function CuppedPalms() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[42%] overflow-hidden sm:h-[56%]"
    >
      <svg
        viewBox="0 0 1440 480"
        preserveAspectRatio="none"
        className="palm-right absolute inset-y-0 -left-[5%] h-full w-[110%] max-w-none text-sun"
      >
        <path
          fill="currentColor"
          d="M1440 20C1330 50 1270 210 1090 300C900 394 640 410 420 480H1440Z"
        />
      </svg>
      <svg
        viewBox="0 0 1440 480"
        preserveAspectRatio="none"
        className="palm-left absolute inset-y-0 -left-[5%] h-full w-[110%] max-w-none text-sky"
      >
        <path
          fill="currentColor"
          d="M0 130C110 150 190 290 400 360C680 452 1060 420 1440 396V481H0Z"
        />
      </svg>
    </div>
  );
}

export function LandingExperience({
  programs,
}: {
  programs: AssistanceProgram[];
}) {
  const language = useDocumentLanguage();
  const copy = LANDING_COPY[language];
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<QuickFilterId>("all");
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const trimmedQuery = query.trim();
  const matches = useMemo(
    () => searchPrograms(programs, query),
    [programs, query]
  );

  // A new search always looks through every program, whatever filter was on.
  const updateQuery = (nextQuery: string) => {
    setQuery(nextQuery);
    setFilter("all");
  };

  const clearSearch = () => {
    updateQuery("");
    inputRef.current?.focus();
  };

  const showResults = () => {
    resultsRef.current?.focus({ preventScroll: true });
    resultsRef.current?.scrollIntoView({ block: "start" });
  };

  const browse = (nextFilter: QuickFilterId) => {
    // Render the new cards first so focus and scrolling land on them.
    flushSync(() => {
      setQuery("");
      setFilter(nextFilter);
    });
    showResults();
  };

  return (
    <div className="bg-paper text-ink">
      <section
        aria-labelledby="hero-heading"
        className="relative isolate min-h-svh overflow-hidden"
      >
        <CuppedPalms />

        <div className="mx-auto w-full max-w-7xl px-4 pt-[clamp(7rem,19svh,13rem)] pb-40 sm:px-8 sm:pb-56 lg:px-12">
          <h1
            key={language}
            id="hero-heading"
            className="mx-auto max-w-[21ch] text-center font-display text-[clamp(2.25rem,10vw,3.5rem)] leading-[1.06] tracking-[-0.02em] text-balance sm:text-[clamp(3.25rem,6.2vw,5.25rem)]"
          >
            {copy.headline.split(" ").map((word, index) => (
              <span key={index}>
                <span className="reveal inline-block" style={delay(index * 55)}>
                  {word}
                </span>{" "}
              </span>
            ))}
          </h1>

          <p
            className="reveal mx-auto mt-5 max-w-[50ch] text-center text-lg leading-relaxed text-balance text-ink-soft sm:mt-7 sm:text-xl sm:leading-relaxed"
            style={delay(380)}
          >
            {copy.support}
          </p>

          <div
            className="reveal mx-auto mt-10 w-full max-w-2xl sm:mt-16"
            style={delay(520)}
          >
            <form
              role="search"
              onSubmit={(event) => {
                event.preventDefault();
                if (trimmedQuery) {
                  showResults();
                }
              }}
              className="search-field relative flex min-h-16 items-center rounded-full border border-ink/50 bg-white sm:min-h-[4.5rem]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                className="search-icon pointer-events-none absolute left-5 h-6 w-6 text-ink sm:left-7"
              >
                <circle cx="10.5" cy="10.5" r="7" />
                <path d="m20.5 20.5-5-5" />
              </svg>
              {/* The label doubles as the placeholder. It shrinks to keep the full question on one line. */}
              <label
                htmlFor="program-search"
                className={`search-placeholder pointer-events-none absolute right-5 left-14 leading-snug whitespace-nowrap text-ink-soft sm:left-[4.25rem] ${
                  query ? "opacity-0" : ""
                }`}
              >
                {copy.searchLabel}
              </label>
              <input
                ref={inputRef}
                id="program-search"
                name="q"
                type="search"
                enterKeyHint="search"
                autoComplete="off"
                value={query}
                onChange={(event) => updateQuery(event.target.value)}
                className="min-h-16 w-full min-w-0 rounded-full bg-transparent pr-4 pl-14 text-base text-ink sm:min-h-[4.5rem] sm:pl-[4.25rem] sm:text-lg"
              />
              {query && (
                <button
                  type="button"
                  onClick={clearSearch}
                  className="mr-2 min-h-12 shrink-0 cursor-pointer rounded-full px-4 text-base font-medium text-primary transition-colors duration-200 hover:bg-primary-tint sm:mr-3"
                >
                  {copy.clear}
                </button>
              )}
            </form>

            {trimmedQuery && matches.length > 0 ? (
              <div className="settle mt-3 overflow-hidden rounded-3xl border border-ink/10 bg-white">
                <ul aria-label={copy.matchesLabel}>
                  {matches.slice(0, PREVIEW_LIMIT).map((program) => (
                    <li key={program.slug} className="border-b border-ink/10">
                      <Link
                        href={`/programs/${program.slug}`}
                        className="block px-5 py-3.5 -outline-offset-4 transition-colors duration-200 hover:bg-primary-tint sm:px-7"
                      >
                        <span className="block font-medium text-ink">
                          {getProgramText(program, language).title}
                        </span>
                        <span className="block text-ink-soft">
                          {program.agencyName}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={showResults}
                  className="min-h-14 w-full cursor-pointer px-5 text-left font-medium text-primary -outline-offset-4 transition-colors duration-200 hover:bg-primary-tint sm:px-7"
                >
                  {copy.seeAll(matches.length)}
                </button>
              </div>
            ) : (
              trimmedQuery && (
                <p className="mt-5 px-2 text-center text-balance sm:mt-6">
                  <span className="font-medium">
                    {copy.noMatch(trimmedQuery)}
                  </span>{" "}
                  {copy.noMatchHint}
                </p>
              )
            )}
          </div>
        </div>
      </section>

      <ReachSection
        programs={programs}
        language={language}
        onSelect={browse}
      />

      <div className="bg-sky">
        <div className="mx-auto w-full max-w-7xl px-4 pt-20 pb-16 sm:px-8 sm:pt-24 sm:pb-24 lg:px-12">
          <ProgramDirectory
            programs={matches}
            language={language}
            query={trimmedQuery}
            filter={filter}
            onShowAll={() => browse("all")}
            resultsRef={resultsRef}
          />
        </div>
      </div>
    </div>
  );
}
