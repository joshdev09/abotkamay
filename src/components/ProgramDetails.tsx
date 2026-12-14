"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowIcon } from "@/components/ArrowIcon";
import { ChannelBadge } from "@/components/ChannelBadge";
import { CopyButton } from "@/components/CopyButton";
import { PatientDetailsForm } from "@/components/PatientDetailsForm";
import { RequirementChecklist } from "@/components/RequirementChecklist";
import { PROGRAM_PAGE_COPY } from "@/data/program-page-copy";
import { getProgramBySlug, type AssistanceProgram } from "@/data/programs";
import { getLocalizedProgram } from "@/data/programs-fil";
import { useDocumentLanguage } from "@/lib/language";

const CONTAINER = "mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-12";
const SECTION_GRID =
  "grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-12 lg:gap-16";
const SECTION_HEADING =
  "font-display text-[2rem] leading-[1.1] tracking-[-0.01em] text-balance text-ink sm:text-[2.75rem]";

interface SectionProps {
  program: AssistanceProgram;
  copy: (typeof PROGRAM_PAGE_COPY)["en"];
}

/** A verified email or web address opens directly; everything else is plain text. */
function ContactValue({ value, newTab }: { value: string; newTab: string }) {
  const isWebsite = value.startsWith("https://");
  const isEmail = /^\S+@\S+\.\S+$/.test(value);
  const className =
    "mt-1 text-xl leading-snug font-medium [overflow-wrap:anywhere]";

  if (!isWebsite && !isEmail) {
    return (
      <p lang="en" className={`${className} text-ink`}>
        {value}
      </p>
    );
  }

  return (
    <p className={className}>
      <a
        href={isEmail ? `mailto:${value}` : value}
        {...(isWebsite && { target: "_blank", rel: "noopener noreferrer" })}
        className="inline-flex min-h-12 items-center text-primary underline underline-offset-4 transition-colors duration-200 hover:text-primary-deep"
      >
        <span>
          {value}
          {isWebsite && <span className="sr-only"> {newTab}</span>}
        </span>
      </a>
    </p>
  );
}

function ContactRow({
  children,
  action,
}: {
  children: ReactNode;
  action: ReactNode;
}) {
  return (
    <li className="flex flex-col items-start gap-4 py-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
      <div className="max-w-full min-w-0">{children}</div>
      <div className="shrink-0">{action}</div>
    </li>
  );
}

function ContactSection({ program, copy }: SectionProps) {
  const { contacts } = program;
  // A portal that is already listed as a contact does not need a second row.
  const links = program.officialLinks.filter(
    ({ url }) => !contacts.some(({ value }) => value === url)
  );

  return (
    <section aria-labelledby={`${program.slug}-contact-heading`} className="bg-white">
      <div className={`${CONTAINER} ${SECTION_GRID} py-14 sm:py-20`}>
        <div>
          <h2 id={`${program.slug}-contact-heading`} className={SECTION_HEADING}>
            {copy.contactHeadings[program.channel]}
          </h2>
          <p className="mt-4 max-w-[40ch] text-lg leading-relaxed text-ink-soft">
            {copy.contactIntro}
          </p>
        </div>

        <div>
          <ul className="divide-y divide-ink/15 border-y border-ink/15">
            {contacts.map((contact) => (
              <ContactRow
                key={contact.id}
                action={
                  <CopyButton
                    textToCopy={contact.value}
                    label={contact.copyLabel}
                  />
                }
              >
                <h3 className="text-base text-ink-soft">{contact.label}</h3>
                <ContactValue value={contact.value} newTab={copy.newTab} />
                {contact.helperText && (
                  <p className="mt-2 max-w-[56ch] text-base leading-relaxed text-ink-soft">
                    {contact.helperText}
                  </p>
                )}
              </ContactRow>
            ))}

            {links.map((link) => (
              <ContactRow
                key={link.url}
                action={
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center rounded-full border border-primary bg-white px-5 text-base font-medium text-primary transition-colors duration-200 hover:bg-primary-tint"
                  >
                    {copy.openWebsite}
                    <span className="sr-only">
                      : {link.label} {copy.newTab}
                    </span>
                  </a>
                }
              >
                <h3 className="text-xl leading-snug font-medium text-ink">
                  {link.label}
                </h3>
                <p className="mt-2 max-w-[56ch] text-base leading-relaxed text-ink-soft">
                  {link.note}
                </p>
              </ContactRow>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function StepsSection({ program, copy }: SectionProps) {
  return (
    <section aria-labelledby={`${program.slug}-steps-heading`} className="bg-white">
      <div className={`${CONTAINER} pb-16 sm:pb-24`}>
        <div className={`${SECTION_GRID} border-t border-ink/15 pt-14 sm:pt-20`}>
          <div>
            <h2 id={`${program.slug}-steps-heading`} className={SECTION_HEADING}>
              {copy.stepsHeading}
            </h2>
            <p className="mt-4 max-w-[40ch] text-lg leading-relaxed text-ink-soft">
              {copy.stepsIntro(program.steps.length)}
            </p>
          </div>

          <div>
            <ol className="space-y-9">
              {program.steps.map((step) => (
                <li
                  key={step.stepNumber}
                  className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-3 sm:grid-cols-[3.5rem_minmax(0,1fr)] sm:gap-x-5"
                >
                  <span
                    aria-hidden="true"
                    className="font-display text-4xl leading-[0.8] text-primary sm:text-5xl sm:leading-[0.7]"
                  >
                    {step.stepNumber}
                  </span>
                  <div>
                    <h3 className="text-xl leading-snug font-medium [overflow-wrap:anywhere] text-ink">
                      <span className="sr-only">{copy.stepLabel(step.stepNumber)} </span>
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-[60ch] text-lg leading-relaxed [overflow-wrap:anywhere] text-ink-soft">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <Link
              href="/#programs"
              className="mt-12 inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 py-3 text-base font-medium text-white transition-colors duration-200 hover:bg-primary-deep"
            >
              {copy.seeAll}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// Next.js keeps earlier program pages in the document, hidden, so every id includes the slug.
export function ProgramDetails({ slug }: { slug: string }) {
  const language = useDocumentLanguage();
  const englishProgram = getProgramBySlug(slug);
  if (!englishProgram) {
    return null;
  }

  const copy = PROGRAM_PAGE_COPY[language];
  const program = getLocalizedProgram(englishProgram, language);

  return (
    <>
      <nav
        aria-label={copy.back}
        className={`${CONTAINER} pt-24 pb-4 max-[21rem]:pt-32 sm:pt-32 sm:pb-6`}
      >
        <Link
          href="/#programs"
          className="group inline-flex min-h-12 items-center gap-2 rounded-lg text-base font-medium text-primary transition-colors duration-200 hover:text-primary-deep"
        >
          <ArrowIcon direction="left" />
          {copy.back}
        </Link>
      </nav>

      <article aria-labelledby={`${program.slug}-program-title`}>
        <header className={`${CONTAINER} pb-14 sm:pb-20`}>
          <div className="grid grid-cols-1 gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <div>
              <h1
                id={`${program.slug}-program-title`}
                className="max-w-[18ch] font-display text-[clamp(min(2.25rem,13vw),5vw,4rem)] leading-[1.08] tracking-[-0.015em] text-balance"
              >
                {program.plainTitle}
              </h1>
              <p className="mt-5 text-xl font-medium text-primary">
                {program.agencyName}
              </p>
              <p
                lang="en"
                className="mt-1 max-w-[60ch] text-base leading-relaxed text-ink-soft"
              >
                {program.officialFullName}
              </p>
              <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-ink">
                {program.overviewSummary}
              </p>
            </div>

            <div className="divide-y divide-ink/15 border-y border-ink/15 lg:self-end">
              <section aria-labelledby={`${program.slug}-check-first-heading`} className="py-6">
                <h2
                  id={`${program.slug}-check-first-heading`}
                  className="text-xl font-medium text-ink"
                >
                  {copy.checkFirst}
                </h2>
                <p className="mt-2 max-w-[60ch] text-lg leading-relaxed text-ink-soft">
                  {program.hospitalEligibilityNote}
                </p>
              </section>
              <section aria-labelledby={`${program.slug}-submit-heading`} className="py-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 id={`${program.slug}-submit-heading`} className="text-xl font-medium text-ink">
                    {copy.howToSubmit}
                  </h2>
                  <ChannelBadge channel={program.channel} />
                </div>
                <p className="mt-2 max-w-[60ch] text-lg leading-relaxed [overflow-wrap:anywhere] text-ink-soft">
                  {program.channelSummary}
                </p>
              </section>
            </div>
          </div>
        </header>

        <section
          aria-labelledby={`${program.slug}-checklist-heading`}
          className={program.group === "national" ? "bg-sky" : "bg-sun"}
        >
          <div className={`${CONTAINER} py-14 sm:py-20`}>
            <RequirementChecklist
              programSlug={program.slug}
              requirements={program.requirements}
              className={SECTION_GRID}
              headingClassName={SECTION_HEADING}
            />
          </div>
        </section>

        <section
          id={`${program.slug}-details`}
          aria-labelledby={`${program.slug}-details-heading`}
          className="scroll-mt-4 border-b border-ink/15"
        >
          <div className={`${CONTAINER} py-14 sm:py-20`}>
            <PatientDetailsForm
              program={program}
              headingClassName={SECTION_HEADING}
            />
          </div>
        </section>

        <ContactSection program={program} copy={copy} />
        <StepsSection program={program} copy={copy} />
      </article>
    </>
  );
}
