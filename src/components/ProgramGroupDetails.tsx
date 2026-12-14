"use client";

import Link from "next/link";
import { ArrowIcon } from "@/components/ArrowIcon";
import { ChannelBadge } from "@/components/ChannelBadge";
import { getProgramText } from "@/data/landing-copy";
import {
  GROUP_PAGE_COPY,
  getGroupBySlug,
  getGroupPrograms,
} from "@/data/program-groups";
import type { AssistanceProgram, ProgramGroup } from "@/data/programs";
import { useDocumentLanguage, type Language } from "@/lib/language";

function ProgramGroupIcon({ group }: { group: ProgramGroup }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-ink ${
        group === "national" ? "bg-sky" : "bg-sun"
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
      >
        {group === "national" ? (
          <>
            <path d="M5 21V5a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v16" />
            <path d="M3 21h18" />
            <path d="M12 7.5v5M9.5 10h5" />
            <path d="M10 21v-4h4v4" />
          </>
        ) : (
          <>
            <path d="M14 3H7a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7z" />
            <path d="M14 3v4h4" />
            <path d="m9 14 2 2 4-4" />
          </>
        )}
      </svg>
    </span>
  );
}

function ProgramRequirements({
  program,
  language,
}: {
  program: AssistanceProgram;
  language: Language;
}) {
  const copy = GROUP_PAGE_COPY[language];
  const text = getProgramText(program, language);

  return (
    <article
      aria-labelledby={`${program.slug}-title`}
      className="grid grid-cols-1 gap-x-12 gap-y-6 rounded-3xl bg-white p-5 sm:p-8 lg:grid-cols-2"
    >
      <div className="flex flex-col items-start">
        <h2
          id={`${program.slug}-title`}
          className="text-xl leading-snug font-semibold text-balance text-ink sm:text-2xl"
        >
          {text.title}
        </h2>
        <p className="mt-1 text-base font-medium text-primary">
          {program.agencyName}
        </p>
        <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-ink-soft">
          {text.summary}
        </p>

        <h3 className="mt-6 text-base font-semibold text-ink">
          {copy.howToSubmit}
        </h3>
        <div className="mt-2">
          <ChannelBadge channel={program.channel} />
        </div>
        <p
          lang="en"
          className="mt-2 max-w-[60ch] text-base leading-relaxed [overflow-wrap:anywhere] text-ink-soft"
        >
          {program.channelSummary}
        </p>
      </div>

      <div className="flex flex-col items-start">
        <h3 className="text-base font-semibold text-ink">{copy.documents}</h3>
        <ul lang="en" className="mt-2 w-full divide-y divide-ink/10">
          {program.requirements.map((requirement) => (
            <li
              key={requirement.id}
              className="flex gap-3 py-3 text-base leading-snug text-ink"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5 shrink-0 text-primary"
              >
                <path d="M14 3H7a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7z" />
                <path d="M14 3v4h4" />
              </svg>
              <span className="min-w-0">{requirement.title}</span>
            </li>
          ))}
        </ul>
        <Link
          href={`/programs/${program.slug}`}
          aria-describedby={`${program.slug}-title`}
          className="mt-4 inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 py-3 text-base font-medium text-white transition-colors duration-200 hover:bg-primary-deep lg:mt-auto"
        >
          {copy.openProgram}
        </Link>
      </div>
    </article>
  );
}

export function ProgramGroupDetails({ slug }: { slug: string }) {
  const language = useDocumentLanguage();
  const info = getGroupBySlug(slug);
  if (!info) {
    return null;
  }

  const copy = GROUP_PAGE_COPY[language];
  const text = info.text[language];

  return (
    <div className="bg-paper text-ink">
      <header className="mx-auto w-full max-w-7xl px-4 pt-24 max-[21rem]:pt-32 pb-12 sm:px-8 sm:pt-32 sm:pb-16 lg:px-12">
        <Link
          href="/"
          className="group inline-flex min-h-12 items-center gap-2 rounded-lg text-base font-medium text-primary transition-colors duration-200 hover:text-primary-deep"
        >
          <ArrowIcon direction="left" />
          {copy.back}
        </Link>

        <div className="mt-4 flex items-start justify-between gap-6 sm:mt-6">
          <h1 className="max-w-[20ch] font-display text-[clamp(min(2.25rem,11vw),5vw,4rem)] leading-[1.08] tracking-[-0.015em] text-balance">
            {text.title}
          </h1>
          <span
            aria-hidden="true"
            className="hidden font-display text-8xl leading-none text-ink/45 sm:block"
          >
            {info.number}
          </span>
        </div>
        <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-ink-soft sm:text-xl sm:leading-relaxed">
          {text.explanation}
        </p>

        <div className="mt-8 flex max-w-3xl items-center gap-4">
          <ProgramGroupIcon group={info.group} />
          <p className="text-base leading-relaxed sm:text-lg">
            <span className="font-semibold">{copy.checkFirst}:</span>{" "}
            {text.checkFirst}
          </p>
        </div>
      </header>

      <div className={info.group === "national" ? "bg-sky" : "bg-sun"}>
        <div className="mx-auto w-full max-w-7xl space-y-5 px-4 py-10 sm:px-8 sm:py-16 lg:px-12">
          {copy.languageNote && (
            <p className="max-w-[60ch] text-base text-ink-soft">{copy.languageNote}</p>
          )}
          {getGroupPrograms(info.group).map((program) => (
            <ProgramRequirements
              key={program.slug}
              program={program}
              language={language}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
