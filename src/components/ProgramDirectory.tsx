"use client";

import Link from "next/link";
import { useMemo, type RefObject } from "react";
import { ArrowIcon } from "@/components/ArrowIcon";
import { ChannelBadge } from "@/components/ChannelBadge";
import { ProgramIcon } from "@/components/ProgramIcon";
import { LANDING_COPY, getProgramText } from "@/data/landing-copy";
import type { AssistanceProgram, QuickFilterId } from "@/data/programs";
import type { Language } from "@/lib/language";
import { matchesFilter } from "@/lib/search";

interface ProgramDirectoryProps {
  /** Programs that already match the search query. */
  programs: AssistanceProgram[];
  language: Language;
  query: string;
  filter: QuickFilterId;
  onShowAll: () => void;
  /** Where the search and the category rows land: the heading above the cards. */
  resultsRef: RefObject<HTMLDivElement | null>;
}

function ProgramCardGrid({
  programs,
  language,
}: {
  programs: AssistanceProgram[];
  language: Language;
}) {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
      {programs.map((program) => {
        const text = getProgramText(program, language);
        return (
          <li key={program.slug} className="flex">
            <Link
              href={`/programs/${program.slug}`}
              className="group flex w-full flex-col rounded-2xl border border-transparent bg-white p-5 transition-colors duration-200 hover:border-primary sm:p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <ProgramIcon program={program} />
                <ChannelBadge channel={program.channel} />
              </div>

              <h3 className="mt-8 text-xl leading-snug font-medium text-balance text-ink sm:mt-14">
                {text.title}
              </h3>
              <p className="mt-1 text-base font-medium text-primary">
                {program.agencyName}
              </p>
              <p className="mt-3 text-base leading-relaxed text-ink-soft">
                {text.summary}
              </p>

              <span className="mt-auto inline-flex items-center gap-2 pt-6 text-base font-medium text-primary">
                {LANDING_COPY[language].seeRequirements}
                <ArrowIcon />
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function ProgramDirectory({
  programs,
  language,
  query,
  filter,
  onShowAll,
  resultsRef,
}: ProgramDirectoryProps) {
  const copy = LANDING_COPY[language];
  const isBrowsing = query.length === 0 && filter === "all";
  const isSearching = query.length > 0 && filter === "all";

  const filteredPrograms = useMemo(
    () => programs.filter((program) => matchesFilter(program, filter)),
    [programs, filter]
  );

  return (
    <div id="programs" className="scroll-mt-20 sm:scroll-mt-24">
      <p role="status" aria-live="polite" className="sr-only">
        {copy.showing(filteredPrograms.length, query)}
      </p>

      {filteredPrograms.length === 0 ? (
        <section
          ref={resultsRef}
          tabIndex={-1}
          className="results-anchor scroll-mt-20 sm:scroll-mt-24 rounded-3xl bg-white p-6 sm:p-10"
        >
          <h2 className="font-display text-2xl leading-tight text-ink">
            {copy.emptyHeading}
          </h2>
          <p className="mt-2 max-w-[60ch] text-base text-ink-soft">
            {copy.emptyBody}
          </p>
          <button
            type="button"
            onClick={onShowAll}
            className="mt-5 inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full bg-primary px-6 py-3 text-base font-medium text-white transition-colors duration-200 hover:bg-primary-deep"
          >
            {copy.showAll}
          </button>
        </section>
      ) : (
        <section aria-labelledby="program-list-heading">
          <div
            ref={resultsRef}
            tabIndex={-1}
            className="results-anchor mb-6 scroll-mt-20 sm:scroll-mt-24"
          >
            <h2
              id="program-list-heading"
              className="font-display text-[1.75rem] leading-tight text-balance text-ink sm:text-4xl"
            >
              {isSearching ? copy.matchesLabel : copy.filters[filter]}
            </h2>
            {copy.detailLanguageNote && (
              <p className="mt-2 text-base text-ink-soft">
                {copy.detailLanguageNote}
              </p>
            )}
          </div>
          <ProgramCardGrid programs={filteredPrograms} language={language} />
          {!isBrowsing && (
            <button
              type="button"
              onClick={onShowAll}
              className="mt-8 inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full bg-white px-6 text-base font-medium text-ink transition-colors duration-200 hover:text-primary"
            >
              {copy.showAll}
            </button>
          )}
        </section>
      )}
    </div>
  );
}
