import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ChannelBadge } from "@/components/ChannelBadge";
import { CopyButton } from "@/components/CopyButton";
import { RequirementChecklist } from "@/components/RequirementChecklist";
import { PROGRAMS, getProgramBySlug } from "@/data/programs";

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

function ProgramDetailFallback() {
  return (
    <div
      role="status"
      aria-label="Loading program details"
      className="space-y-8"
    >
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="h-5 w-32 rounded bg-slate-200" />
        <div className="mt-4 h-8 w-3/4 rounded bg-slate-200" />
        <div className="mt-2 h-5 w-1/2 rounded bg-slate-100" />
        <div className="mt-5 space-y-2">
          <div className="h-4 w-full rounded bg-slate-100" />
          <div className="h-4 w-5/6 rounded bg-slate-100" />
        </div>
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="h-7 w-56 rounded bg-slate-200" />
        <div className="mt-4 space-y-3">
          <div className="h-24 rounded-xl bg-slate-100" />
          <div className="h-24 rounded-xl bg-slate-100" />
        </div>
      </div>
      <span className="sr-only">
        Loading program requirements and guide...
      </span>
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

  const groupLabel =
    program.group === "national"
      ? "National Healthcare Program"
      : "Guarantee Letter (GL) Office";

  return (
    <article className="space-y-8">
      <section
        aria-labelledby="program-title"
        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#334155]">
              {groupLabel}
            </p>
            <p className="text-base font-bold text-[#0F766E]">
              {program.agencyName}
            </p>
          </div>
          <ChannelBadge channel={program.channel} />
        </div>

        <h1
          id="program-title"
          className="mt-3 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
        >
          {program.plainTitle}
        </h1>

        <p className="mt-1 text-base font-medium text-[#334155]">
          {program.officialFullName}
        </p>

        <p className="mt-4 text-base leading-relaxed text-[#0F172A] sm:text-lg">
          {program.overviewSummary}
        </p>

        <div className="mt-5 rounded-xl border border-teal-800/20 bg-teal-50/60 p-4">
          <h2 className="text-base font-bold text-[#0F172A]">
            Hospital Eligibility Notes
          </h2>
          <p className="mt-1 text-base leading-relaxed text-[#334155]">
            {program.hospitalEligibilityNote}
          </p>
        </div>

        <div className="mt-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
          <h2 className="text-base font-bold text-[#0F172A]">
            Submission Method ({program.channel})
          </h2>
          <p className="mt-1 text-base leading-relaxed text-[#334155]">
            {program.channelSummary}
          </p>
        </div>
      </section>

      <section
        aria-labelledby="inquire-heading"
        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
      >
        <h2
          id="inquire-heading"
          className="text-xl font-bold text-[#0F172A] sm:text-2xl"
        >
          Where &amp; How to Inquire
        </h2>
        <p className="mt-1 text-base text-[#334155]">
          Direct verified submission details for {program.agencyName}. Tap a
          copy button to save details straight to your phone clipboard.
        </p>

        <div className="mt-5 space-y-4">
          {program.contacts.map((contact) => (
            <div
              key={contact.id}
              className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 sm:flex-row sm:items-center"
            >
              <div className="min-w-0 space-y-1">
                <h3 className="text-sm font-bold uppercase tracking-wide text-[#0F766E]">
                  {contact.label}
                </h3>
                <p className="break-words text-base font-semibold text-[#0F172A] sm:text-lg">
                  {contact.value}
                </p>
                {contact.helperText && (
                  <p className="text-sm leading-relaxed text-[#334155]">
                    {contact.helperText}
                  </p>
                )}
              </div>

              <div className="shrink-0">
                <CopyButton
                  textToCopy={contact.value}
                  label={contact.copyLabel}
                />
              </div>
            </div>
          ))}
        </div>

        {program.messageTemplate && (
          <div className="mt-5 rounded-xl border border-teal-800/20 bg-teal-50/40 p-4 sm:p-5">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div className="space-y-1">
                <h3 className="text-base font-bold text-[#0F172A]">
                  {program.messageTemplate.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#334155]">
                  {program.messageTemplate.description}
                </p>
              </div>
              <div className="shrink-0">
                <CopyButton
                  textToCopy={program.messageTemplate.text}
                  label="Copy Email / Details"
                />
              </div>
            </div>
            <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-lg border border-slate-200 bg-white p-3.5 font-sans text-sm leading-relaxed text-[#0F172A]">
              {program.messageTemplate.text}
            </pre>
          </div>
        )}

        {program.officialLinks.length > 0 && (
          <div className="mt-5 space-y-3">
            {program.officialLinks.map((officialLink) => (
              <div
                key={officialLink.url}
                className="rounded-xl border border-slate-200 bg-white p-4"
              >
                <h3 className="text-base font-bold text-[#0F172A]">
                  {officialLink.label}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#334155]">
                  {officialLink.note}
                </p>
                <a
                  href={officialLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2.5 text-base font-semibold text-white hover:bg-[#115E59]"
                >
                  <span>Visit Official Website</span>
                  <span aria-hidden="true">&#8599;</span>
                </a>
              </div>
            ))}
          </div>
        )}
      </section>

      <section
        aria-labelledby="checklist-heading"
        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
      >
        <h2
          id="checklist-heading"
          className="text-xl font-bold text-[#0F172A] sm:text-2xl"
        >
          &ldquo;Zero Pabalik-Balik&rdquo; Requirements Checklist
        </h2>
        <p className="mt-1 mb-5 text-base text-[#334155]">
          Tap each requirement once you have it ready. Your checklist progress
          is saved automatically on this device.
        </p>

        <RequirementChecklist
          programSlug={program.slug}
          requirements={program.requirements}
        />
      </section>

      <section
        aria-labelledby="steps-heading"
        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
      >
        <h2
          id="steps-heading"
          className="text-xl font-bold text-[#0F172A] sm:text-2xl"
        >
          Step-by-Step Application Guide
        </h2>
        <p className="mt-1 text-base text-[#334155]">
          Follow these five steps in order from preparing your documents to
          presenting your Guarantee Letter or endorsement at the billing desk.
        </p>

        <ol className="mt-5 space-y-4">
          {program.steps.map((step) => (
            <li
              key={step.stepNumber}
              className="flex items-start gap-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0F766E] text-base font-bold text-white"
              >
                {step.stepNumber}
              </span>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-[#0F172A]">
                  <span className="sr-only">Step {step.stepNumber}: </span>
                  {step.title}
                </h3>
                <p className="text-base leading-relaxed text-[#334155]">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </article>
  );
}

export default function ProgramDetailPage({
  params,
}: PageProps<"/programs/[slug]">) {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto w-full max-w-3xl px-4 py-6 sm:px-6 sm:py-10"
    >
      <nav aria-label="Back navigation" className="mb-6">
        <Link
          href="/"
          className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base font-semibold text-[#0F172A] hover:border-[#0F766E] hover:text-[#0F766E]"
        >
          <span aria-hidden="true">&larr;</span>
          <span>Back to All Assistance Programs</span>
        </Link>
      </nav>

      <Suspense fallback={<ProgramDetailFallback />}>
        <ProgramDetailContent params={params} />
      </Suspense>
    </main>
  );
}
