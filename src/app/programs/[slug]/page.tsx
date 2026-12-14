import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { ChannelBadge } from "@/components/ChannelBadge";
import { CopyButton } from "@/components/CopyButton";
import { RequirementChecklist } from "@/components/RequirementChecklist";
import {
  PROGRAMS,
  getProgramBySlug,
  type AssistanceProgram,
  type SubmissionChannel,
} from "@/data/programs";

const CONTACT_HEADINGS: Record<SubmissionChannel, string> = {
  "Online Portal": "Where to apply",
  "Walk-In": "Where to go",
  Email: "Where to send it",
  Viber: "Where to send it",
  "Courier / LBC": "Where to send it",
};

const CONTAINER = "mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-12";
const SECTION_GRID =
  "grid gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-12 lg:gap-16";
const SECTION_HEADING =
  "font-display text-[2rem] leading-[1.1] tracking-[-0.01em] text-balance text-ink sm:text-[2.75rem]";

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

/** A verified email or web address opens directly; everything else is plain text. */
function ContactValue({ value }: { value: string }) {
  const isWebsite = value.startsWith("https://");
  const isEmail = /^\S+@\S+\.\S+$/.test(value);
  const className =
    "mt-1 text-xl leading-snug font-medium [overflow-wrap:anywhere]";

  if (!isWebsite && !isEmail) {
    return <p className={`${className} text-ink`}>{value}</p>;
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
          {isWebsite && <span className="sr-only"> (opens in a new tab)</span>}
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
      <div className="min-w-0">{children}</div>
      <div className="shrink-0">{action}</div>
    </li>
  );
}

function ContactSection({ program }: { program: AssistanceProgram }) {
  const { contacts, messageTemplate } = program;
  // A portal that is already listed as a contact does not need a second row.
  const links = program.officialLinks.filter(
    ({ url }) => !contacts.some(({ value }) => value === url)
  );

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-4 bg-white"
    >
      <div className={`${CONTAINER} ${SECTION_GRID} py-14 sm:py-20`}>
        <div>
          <h2 id="contact-heading" className={SECTION_HEADING}>
            {CONTACT_HEADINGS[program.channel]}
          </h2>
          <p className="mt-4 max-w-[40ch] text-lg leading-relaxed text-ink-soft">
            Use only these official details. Copy them to avoid typing mistakes.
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
                <ContactValue value={contact.value} />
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
                    Open website
                    <span className="sr-only">
                      : {link.label} (opens in a new tab)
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

          {messageTemplate && (
            <div className="mt-10 rounded-3xl bg-primary-tint p-5 sm:p-8">
              <h3 className="text-xl leading-snug font-medium text-ink">
                {messageTemplate.title}
              </h3>
              <p className="mt-2 max-w-[56ch] text-base leading-relaxed text-ink-soft">
                {messageTemplate.description}
              </p>
              <p className="mt-6 text-base leading-relaxed whitespace-pre-wrap [overflow-wrap:anywhere] text-ink">
                {messageTemplate.text}
              </p>
              <div className="mt-6">
                <CopyButton
                  textToCopy={messageTemplate.text}
                  label="Copy Message Template"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function StepsSection({ program }: { program: AssistanceProgram }) {
  return (
    <section aria-labelledby="steps-heading" className="bg-white">
      <div className={`${CONTAINER} pb-16 sm:pb-24`}>
        <div className={`${SECTION_GRID} border-t border-ink/15 pt-14 sm:pt-20`}>
          <div>
            <h2 id="steps-heading" className={SECTION_HEADING}>
              How to apply
            </h2>
            <p className="mt-4 max-w-[40ch] text-lg leading-relaxed text-ink-soft">
              Follow these {program.steps.length} steps in order.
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
                      <span className="sr-only">Step {step.stepNumber}: </span>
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
              See all programs
            </Link>
          </div>
        </div>
      </div>
    </section>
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

  return (
    <article aria-labelledby="program-title">
      <header className={`${CONTAINER} pb-14 sm:pb-20`}>
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div>
            <h1
              id="program-title"
              className="max-w-[18ch] font-display text-[clamp(2.25rem,5vw,4rem)] leading-[1.08] tracking-[-0.015em] text-balance"
            >
              {program.plainTitle}
            </h1>
            <p className="mt-5 text-xl font-medium text-primary">
              {program.agencyName}
            </p>
            <p className="mt-1 max-w-[60ch] text-base leading-relaxed text-ink-soft">
              {program.officialFullName}
            </p>
            <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-ink">
              {program.overviewSummary}
            </p>
          </div>

          <div className="divide-y divide-ink/15 border-y border-ink/15 lg:self-end">
            <section aria-labelledby="check-first-heading" className="py-6">
              <h2
                id="check-first-heading"
                className="text-xl font-medium text-ink"
              >
                Check first
              </h2>
              <p className="mt-2 max-w-[60ch] text-lg leading-relaxed text-ink-soft">
                {program.hospitalEligibilityNote}
              </p>
            </section>
            <section aria-labelledby="submit-heading" className="py-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 id="submit-heading" className="text-xl font-medium text-ink">
                  How to submit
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
        aria-labelledby="checklist-heading"
        className={program.group === "national" ? "bg-sky" : "bg-sun"}
      >
        <div className={`${CONTAINER} py-14 sm:py-20`}>
          <RequirementChecklist
            programSlug={program.slug}
            requirements={program.requirements}
            nextStepLabel={CONTACT_HEADINGS[program.channel]}
            className={SECTION_GRID}
            headingClassName={SECTION_HEADING}
          />
        </div>
      </section>

      <ContactSection program={program} />
      <StepsSection program={program} />
    </article>
  );
}

export default function ProgramDetailPage({
  params,
}: PageProps<"/programs/[slug]">) {
  return (
    <main id="main-content" tabIndex={-1} className="bg-paper text-ink">
      <nav
        aria-label="Back to programs"
        className={`${CONTAINER} pt-24 pb-4 sm:pt-32 sm:pb-6`}
      >
        <Link
          href="/#programs"
          className="inline-flex min-h-12 items-center gap-2 rounded-lg text-base font-medium text-primary transition-colors duration-200 hover:text-primary-deep"
        >
          <span aria-hidden="true">&larr;</span>
          Back to all programs
        </Link>
      </nav>

      <Suspense
        fallback={
          <p
            role="status"
            className={`${CONTAINER} min-h-svh text-lg text-ink-soft`}
          >
            Loading program details…
          </p>
        }
      >
        <ProgramDetailContent params={params} />
      </Suspense>
    </main>
  );
}
