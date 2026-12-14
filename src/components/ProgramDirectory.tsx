"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ChannelBadge } from "@/components/ChannelBadge";
import {
  QUICK_FILTERS,
  type AssistanceProgram,
  type QuickFilterId,
} from "@/data/programs";

interface ProgramDirectoryProps {
  programs: AssistanceProgram[];
}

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

function ProgramCardGrid({ programs }: { programs: AssistanceProgram[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {programs.map((program) => (
        <article
          key={program.slug}
          className="flex rounded-2xl border border-slate-200 bg-white shadow-sm transition-colors hover:border-[#0F766E]"
        >
          <Link
            href={`/programs/${program.slug}`}
            className="group flex min-h-12 w-full flex-col justify-between gap-4 rounded-2xl p-5 sm:p-6"
          >
            <div className="space-y-2">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-bold leading-snug text-[#0F172A] group-hover:text-[#0F766E] sm:text-xl">
                  {program.plainTitle}
                </h3>
                <span
                  aria-hidden="true"
                  className="mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-50 text-[#0F766E] transition-transform group-hover:translate-x-0.5"
                >
                  &rarr;
                </span>
              </div>

              <p className="text-sm font-semibold tracking-wide text-[#0F766E]">
                {program.agencyName}
              </p>

              <p className="text-base leading-relaxed text-[#334155]">
                {program.oneLineSummary}
              </p>
            </div>

            <div className="pt-1">
              <ChannelBadge channel={program.channel} />
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}

export function ProgramDirectory({ programs }: ProgramDirectoryProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState<QuickFilterId>("all");

  const filteredPrograms = useMemo(() => {
    return programs.filter(
      (program) =>
        matchesFilter(program, selectedFilter) &&
        matchesSearch(program, searchQuery)
    );
  }, [programs, searchQuery, selectedFilter]);

  const nationalPrograms = useMemo(
    () => filteredPrograms.filter((program) => program.group === "national"),
    [filteredPrograms]
  );

  const guaranteeLetterPrograms = useMemo(
    () =>
      filteredPrograms.filter(
        (program) => program.group === "guarantee-letter"
      ),
    [filteredPrograms]
  );

  const trimmedQuery = searchQuery.trim();
  const countLabel =
    filteredPrograms.length === 1
      ? "1 medical assistance program"
      : `${filteredPrograms.length} medical assistance programs`;

  const liveAnnouncement = trimmedQuery
    ? `Showing ${countLabel} matching "${trimmedQuery}"`
    : `Showing ${countLabel}`;

  const handleReset = () => {
    setSearchQuery("");
    setSelectedFilter("all");
  };

  return (
    <div className="space-y-8">
      <section aria-labelledby="search-section-heading">
        <h2 id="search-section-heading" className="sr-only">
          Search and filter medical assistance programs
        </h2>

        <form
          role="search"
          onSubmit={(event) => event.preventDefault()}
          className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6"
        >
          <label
            htmlFor="program-search"
            className="block text-base font-semibold text-[#0F172A]"
          >
            Search by medical need, agency, or submission channel
          </label>
          <p id="search-hint" className="mt-1 text-sm text-[#334155]">
            Try keywords like <span className="font-medium">lab test</span>,{" "}
            <span className="font-medium">hospital bill</span>,{" "}
            <span className="font-medium">PCSO</span>,{" "}
            <span className="font-medium">Viber</span>,{" "}
            <span className="font-medium">email</span>,{" "}
            <span className="font-medium">LBC</span>,{" "}
            <span className="font-medium">Bong Go</span>, or{" "}
            <span className="font-medium">Tulfo</span>.
          </p>

          <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-stretch">
            <div className="relative flex-1">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-[#334155]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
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
                placeholder='Search "hospital bill", "Viber", "PCSO", "LBC", or office name'
                className="min-h-12 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] py-3 pr-4 pl-11 text-base text-[#0F172A] placeholder:text-slate-500 focus:border-[#0F766E] focus:bg-white"
              />
            </div>

            {searchQuery.length > 0 && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="inline-flex min-h-12 min-w-12 items-center justify-center rounded-xl border border-slate-300 bg-white px-4 text-base font-semibold text-[#0F172A] hover:bg-slate-100"
              >
                Clear
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Filter programs by group or submission channel"
            className="mt-4 flex flex-wrap gap-2.5"
          >
            {QUICK_FILTERS.map((filter) => {
              const isSelected = selectedFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedFilter(filter.id)}
                  className={`inline-flex min-h-12 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors sm:text-base ${
                    isSelected
                      ? "border-[#0F766E] bg-[#0F766E] text-white"
                      : "border-slate-300 bg-[#F8FAFC] text-[#0F172A] hover:border-[#0F766E] hover:bg-teal-50"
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
                </button>
              );
            })}
          </div>
        </form>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
        <p
          role="status"
          aria-live="polite"
          className="text-base font-semibold text-[#0F172A]"
        >
          {liveAnnouncement}
        </p>

        {(trimmedQuery.length > 0 || selectedFilter !== "all") && (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-12 items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#0F172A] hover:bg-slate-100"
          >
            Reset Filters
          </button>
        )}
      </div>

      {filteredPrograms.length === 0 ? (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
          <h2 className="text-lg font-bold text-[#0F172A]">
            No matching assistance programs found
          </h2>
          <p className="mt-2 text-base text-[#334155]">
            Try another keyword like &ldquo;hospital bill&rdquo;, &ldquo;Viber&rdquo;,
            &ldquo;email&rdquo;, or &ldquo;LBC&rdquo;, or show all 12 programs.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-4 inline-flex min-h-12 items-center justify-center rounded-xl bg-[#0F766E] px-5 py-3 text-base font-semibold text-white hover:bg-[#115E59]"
          >
            Show All Programs
          </button>
        </section>
      ) : (
        <div className="space-y-10">
          {nationalPrograms.length > 0 && (
            <section aria-labelledby="national-heading" className="space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2
                  id="national-heading"
                  className="text-xl font-bold text-[#0F172A] sm:text-2xl"
                >
                  National Healthcare Programs
                </h2>
                <span className="text-sm font-medium text-[#334155]">
                  {nationalPrograms.length}{" "}
                  {nationalPrograms.length === 1 ? "program" : "programs"}
                </span>
              </div>
              <ProgramCardGrid programs={nationalPrograms} />
            </section>
          )}

          {guaranteeLetterPrograms.length > 0 && (
            <section aria-labelledby="gl-heading" className="space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2
                  id="gl-heading"
                  className="text-xl font-bold text-[#0F172A] sm:text-2xl"
                >
                  Senate &amp; Congressional Guarantee Letters
                </h2>
                <span className="text-sm font-medium text-[#334155]">
                  {guaranteeLetterPrograms.length}{" "}
                  {guaranteeLetterPrograms.length === 1 ? "office" : "offices"}
                </span>
              </div>
              <ProgramCardGrid programs={guaranteeLetterPrograms} />
            </section>
          )}
        </div>
      )}
    </div>
  );
}
