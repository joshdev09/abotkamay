"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CHANNEL_STYLES, ChannelBadge, ChannelIcon } from "@/components/ChannelBadge";
import {
  QUICK_FILTERS,
  type AssistanceProgram,
  type QuickFilterId,
} from "@/data/programs";

interface ProgramDirectoryProps {
  programs: AssistanceProgram[];
}

const SUGGESTIONS = ["hospital bill", "lab test", "PCSO", "Viber", "email", "LBC"];

function matchesSearch(program: AssistanceProgram, query: string): boolean {
  if (!query) {
    return true;
  }

  const normalized = query.toLowerCase().trim();
  const searchableFields = [
    program.plainTitle,
    program.agencyName,
    program.officialFullName,
    program.oneLineSummary,
    program.channel,
    program.channelSummary,
    ...program.contacts.map((contact) => `${contact.label} ${contact.value}`),
    ...program.searchKeywords,
  ];

  return searchableFields.some((field) =>
    field.toLowerCase().includes(normalized)
  );
}

function matchesFilter(
  program: AssistanceProgram,
  filterId: QuickFilterId
): boolean {
  switch (filterId) {
    case "all":
      return true;
    case "national":
      return program.group === "national";
    case "guarantee-letter":
      return program.group === "guarantee-letter";
    case "online-email-viber":
      return program.filterChannels.includes("online-email-viber");
    case "walk-in-courier":
      return program.filterChannels.includes("walk-in-courier");
  }
}

function ProgramCard({ program }: { program: AssistanceProgram }) {
  return (
    <li className="flex">
      <article className="group relative flex w-full flex-col rounded-2xl border border-line bg-white p-5 shadow-card transition duration-200 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-lift sm:p-6">
        <div className="flex items-start gap-4">
          <span
            aria-hidden="true"
            className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset ${CHANNEL_STYLES[program.channel]}`}
          >
            <ChannelIcon channel={program.channel} className="h-6 w-6" />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-brand">{program.agencyName}</p>
            <h3 className="mt-0.5 text-lg leading-snug font-bold text-ink sm:text-xl">
              <Link
                href={`/programs/${program.slug}`}
                className="rounded-md after:absolute after:inset-0 after:rounded-2xl after:content-[''] group-hover:text-brand-hover"
              >
                {program.plainTitle}
              </Link>
            </h3>
          </div>
        </div>

        <p className="mt-3 flex-1 text-base leading-relaxed text-body">
          {program.oneLineSummary}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          <ChannelBadge channel={program.channel} />
          <span
            aria-hidden="true"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand"
          >
            View guide
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
            >
              <path d="M5 12h14" />
              <path d="m13 6 6 6-6 6" />
            </svg>
          </span>
        </div>
      </article>
    </li>
  );
}

function ProgramSection({
  id,
  eyebrow,
  title,
  countLabel,
  programs,
}: {
  id: string;
  eyebrow: string;
  title: string;
  countLabel: string;
  programs: AssistanceProgram[];
}) {
  return (
    <section aria-labelledby={id}>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-sm font-bold tracking-wider text-brand uppercase">{eyebrow}</p>
          <h2 id={id} className="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {title}
          </h2>
        </div>
        <span className="rounded-full bg-white px-3 py-1 text-sm font-semibold text-body ring-1 ring-line">
          {countLabel}
        </span>
      </div>
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6">
        {programs.map((program) => (
          <ProgramCard key={program.slug} program={program} />
        ))}
      </ul>
    </section>
  );
}

export function ProgramDirectory({ programs }: ProgramDirectoryProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState<QuickFilterId>("all");

  const searchMatches = useMemo(
    () => programs.filter((program) => matchesSearch(program, searchQuery)),
    [programs, searchQuery]
  );

  const filteredPrograms = useMemo(
    () => searchMatches.filter((program) => matchesFilter(program, selectedFilter)),
    [searchMatches, selectedFilter]
  );

  const nationalPrograms = filteredPrograms.filter((p) => p.group === "national");
  const guaranteeLetterPrograms = filteredPrograms.filter(
    (p) => p.group === "guarantee-letter"
  );

  const trimmedQuery = searchQuery.trim();
  const countLabel =
    filteredPrograms.length === 1
      ? "1 medical assistance program"
      : `${filteredPrograms.length} medical assistance programs`;

  const liveAnnouncement = trimmedQuery
    ? `Showing ${countLabel} matching "${trimmedQuery}"`
    : `Showing ${countLabel}`;

  const isFiltered = trimmedQuery.length > 0 || selectedFilter !== "all";

  const handleReset = () => {
    setSearchQuery("");
    setSelectedFilter("all");
  };

  return (
    <div className="space-y-12">
      <section
        aria-labelledby="search-section-heading"
        className="relative rounded-3xl border border-line bg-white p-5 shadow-lift sm:p-7"
      >
        <h2 id="search-section-heading" className="sr-only">
          Search and filter medical assistance programs
        </h2>

        <form role="search" onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="program-search" className="block text-lg font-bold text-ink">
            What do you need help with?
          </label>
          <p id="search-hint" className="mt-0.5 text-sm text-subtle">
            Search by medical need, agency or office name, or how you want to submit.
          </p>

          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-stretch">
            <div className="relative flex-1">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-brand"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
              </span>
              <input
                id="program-search"
                name="q"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                aria-describedby="search-hint"
                placeholder='e.g. "hospital bill", "PCSO", "Tulfo"'
                className="min-h-14 w-full rounded-2xl border-2 border-line-strong bg-canvas py-3 pr-4 pl-12 text-lg text-ink placeholder:text-slate-500 focus:border-brand focus:bg-white focus-visible:outline-offset-0"
              />
            </div>

            {searchQuery.length > 0 && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="inline-flex min-h-12 min-w-12 items-center justify-center rounded-2xl border-2 border-line-strong bg-white px-5 text-base font-semibold text-ink hover:bg-slate-100"
              >
                Clear
              </button>
            )}
          </div>

          {!trimmedQuery && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="text-sm font-medium text-subtle">Popular:</span>
              {SUGGESTIONS.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setSearchQuery(term)}
                  className="inline-flex min-h-12 items-center rounded-full px-3 text-sm font-semibold text-brand-ink underline decoration-brand/40 underline-offset-4 hover:bg-brand-tint hover:decoration-brand"
                >
                  {term}
                </button>
              ))}
            </div>
          )}

          <div
            role="group"
            aria-label="Filter programs by group or submission channel"
            className="mt-4 flex flex-wrap gap-2.5 border-t border-line pt-5"
          >
            {QUICK_FILTERS.map((filter) => {
              const isSelected = selectedFilter === filter.id;
              const count = searchMatches.filter((p) => matchesFilter(p, filter.id)).length;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedFilter(filter.id)}
                  className={`inline-flex min-h-12 items-center gap-2 rounded-full border-2 px-4 py-2 text-sm font-semibold transition-colors sm:text-base ${
                    isSelected
                      ? "border-brand bg-brand text-white shadow-[0_6px_14px_-6px_rgb(15_118_110/0.8)]"
                      : "border-line-strong bg-white text-ink hover:border-brand hover:bg-brand-tint"
                  }`}
                >
                  {isSelected && (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4 shrink-0"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  )}
                  <span>{filter.label}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                      isSelected ? "bg-white/20 text-white" : "bg-slate-100 text-body"
                    }`}
                  >
                    {count}
                    <span className="sr-only"> programs</span>
                  </span>
                </button>
              );
            })}
          </div>
        </form>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p role="status" aria-live="polite" className="text-base font-semibold text-body">
          {liveAnnouncement}
        </p>

        {isFiltered && (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-brand-ink hover:bg-brand-tint"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            Reset filters
          </button>
        )}
      </div>

      {filteredPrograms.length === 0 ? (
        <section className="rounded-3xl border-2 border-dashed border-line-strong bg-white p-8 text-center">
          <h2 className="text-xl font-bold text-ink">No matching programs found</h2>
          <p className="mx-auto mt-2 max-w-md text-base text-body">
            Try another keyword like &ldquo;hospital bill&rdquo;, &ldquo;Viber&rdquo;,
            &ldquo;email&rdquo;, or &ldquo;LBC&rdquo;, or show all {programs.length} programs.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-5 inline-flex min-h-12 items-center justify-center rounded-xl bg-brand px-5 py-3 text-base font-semibold text-white hover:bg-brand-hover"
          >
            Show all programs
          </button>
        </section>
      ) : (
        <div className="space-y-14">
          {nationalPrograms.length > 0 && (
            <ProgramSection
              id="national-heading"
              eyebrow="Government agencies"
              title="National Healthcare Programs"
              countLabel={`${nationalPrograms.length} ${nationalPrograms.length === 1 ? "program" : "programs"}`}
              programs={nationalPrograms}
            />
          )}

          {guaranteeLetterPrograms.length > 0 && (
            <ProgramSection
              id="gl-heading"
              eyebrow="Guarantee Letters (GL)"
              title="Senate, Congressional & Executive Offices"
              countLabel={`${guaranteeLetterPrograms.length} ${guaranteeLetterPrograms.length === 1 ? "office" : "offices"}`}
              programs={guaranteeLetterPrograms}
            />
          )}
        </div>
      )}
    </div>
  );
}
