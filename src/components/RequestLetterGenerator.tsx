"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { CopyButton } from "@/components/CopyButton";
import { markChecklistItem } from "@/components/RequirementChecklist";
import type { AssistanceProgram } from "@/data/programs";
import {
  EMPTY_DETAILS,
  buildMessage,
  buildRequestLetter,
  countMissing,
  emailAddressFor,
  messageKindFor,
  tokensToText,
  type DocumentText,
  type PatientDetails,
  type Token,
} from "@/lib/requestDocuments";

const STORAGE_KEY = "abotkamay:patient-details";

const subscribeNoop = () => () => {};

function loadSaved(): PatientDetails | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (parsed && typeof parsed === "object") {
      const result = { ...EMPTY_DETAILS };
      for (const key of Object.keys(EMPTY_DETAILS) as (keyof PatientDetails)[]) {
        const value = (parsed as Record<string, unknown>)[key];
        if (typeof value === "string") result[key] = value;
      }
      return result;
    }
  } catch {
    // Storage unavailable or malformed: start empty.
  }
  return null;
}

function save(details: PatientDetails | null): void {
  try {
    if (details) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(details));
    } else {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Private mode / quota: the form still works for this visit.
  }
}

type FieldConfig = {
  key: keyof PatientDetails;
  label: string;
  hint?: string;
  type?: "text" | "date" | "tel" | "email";
  inputMode?: "numeric" | "tel" | "email" | "text";
  autoComplete?: string;
  wide?: boolean;
};

const PATIENT_FIELDS: FieldConfig[] = [
  { key: "patientName", label: "Patient's full name", autoComplete: "off", wide: true },
  { key: "birthday", label: "Patient's birthday", type: "date" },
  {
    key: "amount",
    label: "Amount needed (PHP)",
    hint: "Remaining bill or quotation total",
    inputMode: "numeric",
  },
  {
    key: "address",
    label: "Complete home address",
    hint: "House no., street, barangay, city or municipality, province",
    autoComplete: "street-address",
    wide: true,
  },
  {
    key: "diagnosis",
    label: "Diagnosis or medical need",
    hint: "e.g. dialysis, chemotherapy, hospital confinement",
  },
  { key: "hospital", label: "Hospital or clinic name" },
];

const CONTACT_FIELDS: FieldConfig[] = [
  { key: "mobile", label: "Mobile number", type: "tel", inputMode: "tel", autoComplete: "tel" },
  { key: "email", label: "Email (optional)", type: "email", inputMode: "email", autoComplete: "email" },
  {
    key: "requesterName",
    label: "Your full name (if you are a relative)",
    hint: "Leave blank if the patient is writing",
    autoComplete: "name",
  },
  { key: "relationship", label: "The patient is your…", hint: "e.g. mother, father, spouse, child" },
];

function TokenView({ token }: { token: Token }) {
  if (typeof token === "string") return <>{token}</>;
  if (token.value) return <>{token.value}</>;
  return (
    <mark className="rounded bg-amber-100 px-1 font-sans text-[0.9em] font-semibold text-amber-900 print:bg-transparent print:px-0">
      [{token.placeholder}]
    </mark>
  );
}

function DocumentView({ doc, className = "" }: { doc: DocumentText; className?: string }) {
  return (
    <div className={`space-y-4 whitespace-pre-line ${className}`}>
      {doc.map((paragraph, i) => (
        <p key={i}>
          {paragraph.map((token, j) => (
            <TokenView key={j} token={token} />
          ))}
        </p>
      ))}
    </div>
  );
}

function MissingBadge({ count }: { count: number }) {
  return count === 0 ? (
    <span className="inline-flex items-center gap-1 rounded-full bg-brand px-2.5 py-0.5 text-xs font-bold text-white">
      ✓ All details filled
    </span>
  ) : (
    <span className="inline-flex items-center rounded-full bg-sun px-2.5 py-0.5 text-xs font-bold text-sun-ink ring-1 ring-amber-300">
      {count} {count === 1 ? "detail" : "details"} still blank
    </span>
  );
}

function Field({
  config,
  value,
  onChange,
}: {
  config: FieldConfig;
  value: string;
  onChange: (value: string) => void;
}) {
  const id = `req-${config.key}`;
  return (
    <div className={config.wide ? "sm:col-span-2" : undefined}>
      <label htmlFor={id} className="block text-sm font-semibold text-ink">
        {config.label}
      </label>
      {config.hint && (
        <p id={`${id}-hint`} className="text-xs text-subtle">
          {config.hint}
        </p>
      )}
      <input
        id={id}
        type={config.type ?? "text"}
        inputMode={config.inputMode}
        autoComplete={config.autoComplete ?? "off"}
        aria-describedby={config.hint ? `${id}-hint` : undefined}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1.5 min-h-12 w-full rounded-xl border-2 border-line-strong bg-white px-3.5 py-2.5 text-base text-ink focus:border-brand focus-visible:outline-offset-0"
      />
    </div>
  );
}

function GeneratorForm({ program }: { program: AssistanceProgram }) {
  const [details, setDetails] = useState<PatientDetails>(() => loadSaved() ?? EMPTY_DETAILS);
  const [remember, setRemember] = useState<boolean>(() => loadSaved() !== null);
  const [letterNotice, setLetterNotice] = useState("");
  const today = useMemo(() => new Date(), []);

  const letter = buildRequestLetter(program, details, today);
  const message = buildMessage(program, details, today);
  const kind = messageKindFor(program);
  const emailAddress = kind === "email" ? emailAddressFor(program) : null;

  const letterText = letter ? tokensToText(letter) : "";
  const subjectText = message.subject ? tokensToText([message.subject]) : "";
  const bodyText = tokensToText(message.body);
  const messageMissing =
    countMissing(message.body) + (message.subject ? countMissing([message.subject]) : 0);

  const update = (key: keyof PatientDetails, value: string) => {
    const next = { ...details, [key]: value };
    setDetails(next);
    if (remember) save(next);
  };

  const toggleRemember = (checked: boolean) => {
    setRemember(checked);
    save(checked ? details : null);
  };

  const clearAll = () => {
    setDetails(EMPTY_DETAILS);
    setLetterNotice("");
    if (remember) save(EMPTY_DETAILS);
  };

  const markLetterDone = () => {
    const requirementId = program.requestLetter?.requirementId;
    if (requirementId) {
      markChecklistItem(program.slug, requirementId);
      setLetterNotice(
        "Request Letter is now ticked in your checklist. Remember to sign it before submitting."
      );
    }
  };

  const printLetter = () => {
    const root = document.documentElement;
    const cleanup = () => {
      root.classList.remove("printing-letter");
      window.removeEventListener("afterprint", cleanup);
    };
    root.classList.add("printing-letter");
    window.addEventListener("afterprint", cleanup);
    window.print();
    markLetterDone();
  };

  const messageTitle =
    kind === "email"
      ? "Your email, ready to send"
      : kind === "viber"
        ? "Your Viber message, ready to send"
        : "Your patient details summary";

  const messageHelp =
    kind === "email"
      ? "Copy the subject and message, then attach clear photos or PDF scans of your documents."
      : kind === "viber"
        ? "Copy this message, paste it into Viber, then send photos of your documents in the same chat."
        : "Show this at the desk or use it to fill out forms, so you never have to remember details on the spot.";

  return (
    <div className="space-y-6">
      {/* Step A: details */}
      <form
        onSubmit={(event) => event.preventDefault()}
        className="rounded-2xl border border-line bg-canvas p-4 sm:p-5"
      >
        <p className="flex items-start gap-2.5 rounded-xl bg-white p-3 text-sm leading-relaxed text-body ring-1 ring-line">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mt-0.5 h-5 w-5 shrink-0 text-brand"
          >
            <rect width="18" height="11" x="3" y="11" rx="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          <span>
            <strong className="text-ink">Private to you.</strong> Your details stay on this
            device. Nothing is sent or uploaded anywhere.
          </span>
        </p>

        <fieldset className="mt-5">
          <legend className="text-base font-bold text-ink">About the patient</legend>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            {PATIENT_FIELDS.map((config) => (
              <Field
                key={config.key}
                config={config}
                value={details[config.key]}
                onChange={(value) => update(config.key, value)}
              />
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-6">
          <legend className="text-base font-bold text-ink">Contact &amp; who is asking</legend>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            {CONTACT_FIELDS.map((config) => (
              <Field
                key={config.key}
                config={config}
                value={details[config.key]}
                onChange={(value) => update(config.key, value)}
              />
            ))}
          </div>
        </fieldset>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          <label className="inline-flex min-h-12 cursor-pointer items-center gap-3 text-sm font-semibold text-ink">
            <input
              type="checkbox"
              checked={remember}
              onChange={(event) => toggleRemember(event.target.checked)}
              className="h-6 w-6 shrink-0 cursor-pointer accent-brand"
            />
            Remember my details on this device
          </label>
          <button
            type="button"
            onClick={clearAll}
            className="inline-flex min-h-12 items-center rounded-xl px-4 text-sm font-semibold text-brand-ink hover:bg-brand-tint"
          >
            Clear all details
          </button>
        </div>
      </form>

      {/* Step B: request letter */}
      {letter && program.requestLetter && (
        <div className="overflow-hidden rounded-2xl border border-line">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-white p-4 sm:px-5">
            <div>
              <h3 className="text-lg font-bold text-ink">Your request letter</h3>
              <p className="text-sm text-body">
                {program.requestLetter.optional
                  ? "Optional for this office, but bringing a signed letter can speed things up."
                  : "Print it, sign it, then include it with your documents."}
              </p>
            </div>
            <MissingBadge count={countMissing(letter)} />
          </div>

          <div className="bg-slate-100 p-3 sm:p-6">
            <div className="mx-auto max-w-[42rem] rounded-sm bg-white px-6 py-8 font-serif text-[0.95rem] leading-relaxed text-ink shadow-[0_2px_12px_rgb(15_23_42/0.12)] sm:px-12 sm:py-12">
              <DocumentView doc={letter} />
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 border-t border-line bg-white p-4 sm:px-5">
            <button
              type="button"
              onClick={printLetter}
              className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-base font-semibold text-white hover:bg-brand-hover"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <path d="M6 9V2h12v7" />
                <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                <rect width="12" height="8" x="6" y="14" />
              </svg>
              Print or save as PDF
            </button>
            <CopyButton textToCopy={letterText} label="Copy letter text" onCopied={markLetterDone} />
          </div>
          {letterNotice && (
            <p role="status" className="border-t border-brand/20 bg-brand-tint px-4 py-3 text-sm font-semibold text-brand-ink sm:px-5">
              ✓ {letterNotice}
            </p>
          )}
        </div>
      )}

      {/* Step C: message */}
      <div className="overflow-hidden rounded-2xl border border-brand/25">
        <div className="flex flex-wrap items-center justify-between gap-2 bg-brand-tint p-4 sm:px-5">
          <div>
            <h3 className="text-lg font-bold text-ink">{messageTitle}</h3>
            <p className="text-sm text-body">{messageHelp}</p>
          </div>
          <MissingBadge count={messageMissing} />
        </div>

        <div className="space-y-4 bg-white p-4 text-sm leading-relaxed text-ink sm:p-5">
          {message.subject && (
            <div className="flex flex-col gap-3 rounded-xl bg-canvas p-3 ring-1 ring-line sm:flex-row sm:items-center sm:justify-between">
              <p className="min-w-0">
                <span className="block text-xs font-bold tracking-wide text-subtle uppercase">
                  Subject
                </span>
                {message.subject.map((token, i) => (
                  <TokenView key={i} token={token} />
                ))}
              </p>
              <div className="shrink-0">
                <CopyButton textToCopy={subjectText} label="Copy subject" />
              </div>
            </div>
          )}
          <DocumentView doc={message.body} />
        </div>

        <div className="flex flex-wrap gap-2.5 border-t border-line bg-white p-4 sm:px-5">
          <CopyButton
            textToCopy={bodyText}
            label={kind === "summary" ? "Copy details" : "Copy message"}
          />
          {emailAddress && (
            <a
              href={`mailto:${emailAddress}?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`}
              className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-base font-semibold text-white hover:bg-brand-hover"
            >
              Open in email app
              <span className="sr-only"> (addressed to {emailAddress})</span>
            </a>
          )}
        </div>
      </div>

      {/* Print-only copy of the letter, rendered at the body root */}
      {letter &&
        createPortal(
          <div id="letter-print-root" aria-hidden="true">
            <DocumentView doc={letter} className="font-serif text-[12pt] leading-relaxed" />
          </div>,
          document.body
        )}
    </div>
  );
}

export function RequestLetterGenerator({ program }: { program: AssistanceProgram }) {
  // Render only in the browser: saved details and today's date are device-specific.
  const isClient = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );

  if (!isClient) {
    return (
      <div className="space-y-3" aria-hidden="true">
        <div className="h-64 rounded-2xl bg-canvas ring-1 ring-line" />
        <div className="h-40 rounded-2xl bg-canvas ring-1 ring-line" />
      </div>
    );
  }

  return <GeneratorForm program={program} />;
}
