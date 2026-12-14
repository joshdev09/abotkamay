import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ChannelBadge } from "@/components/ChannelBadge";
import { CopyButton } from "@/components/CopyButton";
import { RequestLetterGenerator } from "@/components/RequestLetterGenerator";
import { RequirementChecklist } from "@/components/RequirementChecklist";
import { PROGRAMS, getProgramBySlug, type AssistanceProgram } from "@/data/programs";

export function generateStaticParams() {
  return PROGRAMS.map((program) => ({
    slug: program.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/programs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const program = getProgramBySlug(slug);

  if (!program) {
    return {
      title: "Program Not Found",
    };
  }

  return {
    title: `${program.plainTitle} (${program.agencyName})`,
    description: program.oneLineSummary,
  };
}

const ALL_SECTIONS = [
  { id: "inquire-heading", label: "Where to go" },
  { id: "write-heading", label: "Write request" },
  { id: "checklist-heading", label: "Documents" },
  { id: "steps-heading", label: "Steps" },
] as const;

type SectionId = (typeof ALL_SECTIONS)[number]["id"];

function LocationList({ locations }: { locations: NonNullable<AssistanceProgram["locations"]> }) {
  const total = locations.groups.reduce((sum, group) => sum + group.places.length, 0);
  return (
    <div className="mt-6 rounded-2xl border border-line p-4 sm:p-5">
      <h3 className="text-base font-bold text-ink">{locations.title}</h3>
      <p className="mt-0.5 text-sm text-subtle">
        {total} hospitals · {locations.note}
      </p>
      <div className="mt-4 space-y-2.5">
        {locations.groups.map((group, index) => (
          <details
            key={group.region}
            open={index === 0}
            className="group rounded-xl bg-canvas ring-1 ring-line open:bg-white"
          >
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 font-semibold text-ink [&::-webkit-details-marker]:hidden">
              <span>
                {group.region}{" "}
                <span className="font-medium text-subtle">({group.places.length})</span>
              </span>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5 shrink-0 text-brand transition-transform group-open:rotate-180"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </summary>
            <ul className="grid gap-x-6 gap-y-1.5 px-4 pb-4 text-sm text-body sm:grid-cols-2">
              {group.places.map((place) => (
                <li key={place} className="flex gap-2">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                  {place}
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </div>
  );
}

function SectionHeader({
  id,
  number,
  title,
  description,
}: {
  id: string;
  number: number;
  title: React.ReactNode;
  description: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <span
        aria-hidden="true"
        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-tint text-lg font-bold text-brand ring-1 ring-brand/20"
      >
        {number}
      </span>
      <div>
        <h2 id={id} className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
          {title}
        </h2>
        <p className="mt-1 text-base leading-relaxed text-body">{description}</p>
      </div>
    </div>
  );
}

function ProgramDetailFallback() {
  return (
    <div role="status" aria-label="Loading program details">
      <div className="border-b border-line bg-brand-tint">
        <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
          <div className="h-12 w-64 rounded-xl bg-white" />
          <div className="mt-8 h-5 w-40 rounded bg-brand-soft" />
          <div className="mt-3 h-10 w-3/4 rounded bg-brand-soft" />
          <div className="mt-4 h-4 w-full rounded bg-white" />
          <div className="mt-2 h-4 w-5/6 rounded bg-white" />
        </div>
      </div>
      <div className="mx-auto w-full max-w-3xl space-y-6 px-4 py-8 sm:px-6">
        <div className="h-48 rounded-3xl bg-white ring-1 ring-line" />
        <div className="h-64 rounded-3xl bg-white ring-1 ring-line" />
      </div>
      <span className="sr-only">Loading program requirements and guide...</span>
    </div>
  );
}

async function ProgramDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = getProgramBySlug(slug);

  if (!program) {
    notFound();
  }

  const sections = ALL_SECTIONS.filter(
    (section) => !(section.id === "write-heading" && program.hideRequestTool)
  );
  const sectionNumber = (id: SectionId) => sections.findIndex((s) => s.id === id) + 1;

  const groupLabel =
    program.group === "national"
      ? "National Healthcare Program"
      : "Guarantee Letter (GL) Office";

  return (
    <article>
      {/* Overview band */}
      <section
        aria-labelledby="program-title"
        className="border-b border-brand/15 bg-gradient-to-b from-brand-tint to-canvas"
      >
        <div className="mx-auto w-full max-w-3xl px-4 pt-6 pb-8 sm:px-6 sm:pt-8 sm:pb-10">
          <nav aria-label="Back navigation">
            <Link
              href="/"
              className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-base font-semibold text-ink shadow-card ring-1 ring-line hover:text-brand hover:ring-brand/40"
            >
              <span aria-hidden="true">&larr;</span>
              <span>Back to All Assistance Programs</span>
            </Link>
          </nav>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="text-sm font-bold tracking-wider text-brand uppercase">
              {groupLabel}
            </span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-line-strong" />
            <span className="text-sm font-semibold text-body">{program.agencyName}</span>
          </div>

          <h1
            id="program-title"
            className="mt-2 text-3xl leading-tight font-bold tracking-tight text-balance text-ink sm:text-4xl"
          >
            {program.plainTitle}
          </h1>
          <p className="mt-2 text-base font-medium text-subtle">{program.officialFullName}</p>

          <p className="mt-5 text-lg leading-relaxed text-ink">{program.overviewSummary}</p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-white p-4 shadow-card ring-1 ring-line">
              <h2 className="flex items-center justify-between gap-2 text-sm font-bold tracking-wide text-subtle uppercase">
                How to submit
              </h2>
              <div className="mt-2">
                <ChannelBadge channel={program.channel} />
              </div>
              <p className="mt-2 text-sm leading-relaxed text-body">{program.channelSummary}</p>
            </div>
            <div className="rounded-2xl bg-sun p-4 ring-1 ring-amber-300/60">
              <h2 className="flex items-center gap-2 text-sm font-bold tracking-wide text-sun-ink uppercase">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <path d="m21.7 18-8-14a2 2 0 0 0-3.5 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3" />
                  <path d="M12 9v4" />
                  <path d="M12 17h.01" />
                </svg>
                Check your hospital first
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-sun-ink">
                {program.hospitalEligibilityNote}
              </p>
            </div>
          </div>

          <nav aria-label="On this page" className="mt-6">
            <ul className="flex flex-wrap gap-2">
              {sections.map((section, index) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-brand-ink ring-1 ring-line hover:bg-brand-tint hover:ring-brand/40"
                  >
                    <span
                      aria-hidden="true"
                      className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand text-xs font-bold text-white"
                    >
                      {index + 1}
                    </span>
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <div className="mx-auto w-full max-w-3xl space-y-6 px-4 pt-8 sm:px-6">
        {/* 1. Where & how to inquire */}
        <section
          aria-labelledby="inquire-heading"
          className="rounded-3xl border border-line bg-white p-5 shadow-card sm:p-8"
        >
          <SectionHeader
            id="inquire-heading"
            number={sectionNumber("inquire-heading")}
            title={<>Where &amp; How to Inquire</>}
            description={`Verified submission details for ${program.agencyName}. Tap copy to save them to your phone.`}
          />

          <ul className="mt-6 space-y-3">
            {program.contacts.map((contact) => (
              <li
                key={contact.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-line bg-canvas p-4 sm:flex-row sm:items-center sm:p-5"
              >
                <div className="min-w-0 space-y-1">
                  <h3 className="text-sm font-bold tracking-wide text-brand uppercase">
                    {contact.label}
                  </h3>
                  <p className="text-lg font-bold break-words text-ink">{contact.value}</p>
                  {contact.helperText && (
                    <p className="text-sm leading-relaxed text-body">{contact.helperText}</p>
                  )}
                </div>
                <div className="shrink-0">
                  <CopyButton textToCopy={contact.value} label={contact.copyLabel} />
                </div>
              </li>
            ))}
          </ul>

          {program.locations && <LocationList locations={program.locations} />}

          {program.officialLinks.length > 0 && (
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {program.officialLinks.map((officialLink) => (
                <li
                  key={officialLink.url}
                  className="flex flex-col rounded-2xl border border-line p-4 sm:p-5"
                >
                  <h3 className="text-base font-bold text-ink">{officialLink.label}</h3>
                  <p className="mt-1 flex-1 text-sm leading-relaxed text-body">
                    {officialLink.note}
                  </p>
                  <a
                    href={officialLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-base font-semibold text-white hover:bg-brand-hover"
                  >
                    <span>Visit Official Website</span>
                    <span aria-hidden="true">&#8599;</span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* 2. Request letter & message generator */}
        {!program.hideRequestTool && (
        <section
          aria-labelledby="write-heading"
          className="rounded-3xl border-2 border-brand/30 bg-white p-5 shadow-card sm:p-8"
        >
          <SectionHeader
            id="write-heading"
            number={sectionNumber("write-heading")}
            title={
              program.requestLetter
                ? "Create Your Request Letter & Message"
                : program.channel === "Viber"
                  ? "Create Your Viber Message"
                  : "Create Your Patient Details Summary"
            }
            description={
              program.requestLetter
                ? "Type the patient's details once. We'll write the request letter and the message for you, ready to print, sign, and send."
                : "Type the patient's details once. We'll put them in the exact format this office needs, ready to copy."
            }
          />
          <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-sun px-3 py-1 text-xs font-bold tracking-wide text-sun-ink uppercase ring-1 ring-amber-300">
            New · Takes about 1 minute
          </span>
          <div className="mt-6">
            <RequestLetterGenerator program={program} />
          </div>
        </section>
        )}

        {/* 3. Checklist */}
        <section
          aria-labelledby="checklist-heading"
          className="rounded-3xl border border-line bg-white p-5 shadow-card sm:p-8"
        >
          <SectionHeader
            id="checklist-heading"
            number={sectionNumber("checklist-heading")}
            title={<>&ldquo;Zero Pabalik-Balik&rdquo; Requirements Checklist</>}
            description="Tap each document once you have it ready. Your progress is saved on this device."
          />
          <div className="mt-6">
            <RequirementChecklist
              programSlug={program.slug}
              requirements={program.requirements}
            />
          </div>
        </section>

        {/* 4. Steps */}
        <section
          aria-labelledby="steps-heading"
          className="rounded-3xl border border-line bg-white p-5 shadow-card sm:p-8"
        >
          <SectionHeader
            id="steps-heading"
            number={sectionNumber("steps-heading")}
            title="Step-by-Step Guide"
            description={`Follow these ${program.steps.length} steps in order.`}
          />

          <ol className="mt-7">
            {program.steps.map((step, index) => {
              const isLast = index === program.steps.length - 1;
              return (
                <li key={step.stepNumber} className="relative flex gap-4 pb-7 last:pb-0">
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className="absolute top-11 bottom-1 left-[1.3125rem] w-0.5 bg-brand/20"
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className={`relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-base font-bold ${
                      isLast
                        ? "bg-amber-200 text-brand-deep ring-4 ring-sun"
                        : "bg-brand text-white ring-4 ring-brand-tint"
                    }`}
                  >
                    {step.stepNumber}
                  </span>
                  <div className="pt-2">
                    <h3 className="text-base font-bold text-ink sm:text-lg">
                      <span className="sr-only">Step {step.stepNumber}: </span>
                      {step.title}
                    </h3>
                    <p className="mt-1 text-base leading-relaxed text-body">{step.description}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      </div>
    </article>
  );
}

export default function ProgramDetailPage({
  params,
}: PageProps<"/programs/[slug]">) {
  return (
    <main id="main-content" tabIndex={-1}>
      <Suspense fallback={<ProgramDetailFallback />}>
        <ProgramDetailContent params={params} />
      </Suspense>
    </main>
  );
}
