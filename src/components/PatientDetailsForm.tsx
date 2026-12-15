"use client";

import { useRef, useState, type HTMLInputTypeAttribute } from "react";
import { CopyButton } from "@/components/CopyButton";
import { PROGRAM_PAGE_COPY } from "@/data/program-page-copy";
import type { AssistanceProgram } from "@/data/programs";
import { useLanguage } from "@/lib/language";
import { gmailWebLink, openGmailApp } from "@/lib/open-gmail";
import {
  FIELD_FORMATS,
  buildMessage,
  clearPatientDetails,
  getMessageKind,
  messageToText,
  setPatientDetail,
  setRememberDetails,
  usePatientDetails,
  type MessagePart,
  type PatientDetails,
} from "@/lib/patient-details";
import {
  getToday,
  isAlreadyWrong,
  validateDetails,
  type FieldErrors,
} from "@/lib/validate-details";

interface FieldConfig {
  key: keyof PatientDetails;
  type?: HTMLInputTypeAttribute;
  inputMode?: "decimal";
  autoComplete?: string;
  prefix?: string;
  wide?: boolean;
}

const PATIENT_FIELDS: FieldConfig[] = [
  { key: "patientName", wide: true },
  { key: "birthday", type: "date" },
  { key: "amount", inputMode: "decimal", prefix: "₱" },
  { key: "address", wide: true },
  { key: "diagnosis" },
  { key: "hospital" },
];

const CONTACT_FIELDS: FieldConfig[] = [
  { key: "mobile", type: "tel", autoComplete: "tel" },
  { key: "email", type: "email", autoComplete: "email" },
  { key: "requesterName", autoComplete: "name" },
  { key: "relationship" },
];

/** Lets a tap on a button finish before a new error moves the page under it. */
const BLUR_DELAY = 200;

/** Drops numbers and symbols from a name, and leaves the cursor where it was. */
function formatNameInput(
  input: HTMLInputElement,
  format: (value: string) => string,
  isComposing: boolean
): string {
  // An accent on its own is half of a letter like ñ, so let the keyboard finish it.
  const clean = isComposing ? (text: string) => text.replace(/\d/g, "") : format;
  const value = clean(input.value);
  if (value !== input.value) {
    const cursor = input.selectionStart ?? input.value.length;
    const position = clean(input.value.slice(0, cursor)).length;
    input.value = value;
    input.setSelectionRange(position, position);
  }
  return value;
}

/**
 * Keeps only what belongs in a number field and adds its commas or dashes. The
 * cursor stays after the same digit, so people can fix a number in the middle.
 */
function formatNumberInput(
  input: HTMLInputElement,
  format: (value: string) => string
): string {
  const cursor = input.selectionStart ?? input.value.length;
  const atEnd = cursor === input.value.length;
  const kept = input.type === "tel" ? /[\d+]/g : /[\d.]/g;
  let keptBefore = input.value.slice(0, cursor).match(kept)?.length ?? 0;
  const value = format(input.value);
  let position = 0;
  while (position < value.length && keptBefore > 0) {
    if (value[position].match(kept)) {
      keptBefore -= 1;
    }
    position += 1;
  }
  if (atEnd) {
    position = value.length;
  }
  input.value = value;
  input.setSelectionRange(position, position);
  return value;
}

function Field({
  programSlug,
  config,
  value,
  isOptional,
  error,
  onLeave,
}: {
  programSlug: string;
  config: FieldConfig;
  value: string;
  isOptional: boolean;
  error: FieldErrors[keyof PatientDetails];
  onLeave: (key: keyof PatientDetails) => void;
}) {
  const copy = PROGRAM_PAGE_COPY[useLanguage()];
  const { label, hint, required, invalid } = copy.fields[config.key];
  // Says why a number or symbol did not appear in a name, until the next letter.
  const [hasDropped, setHasDropped] = useState(false);
  const isNumber = config.key === "mobile" || config.key === "amount";
  const shownError = hasDropped ? "invalid" : error;
  const errorText =
    shownError && { required, invalid, future: copy.futureBirthday }[shownError];
  const format = FIELD_FORMATS[config.key];
  const id = `${programSlug}-${config.key}`;

  return (
    // Label, input, and error share rows with the field beside them, so inputs line up.
    <div
      className={`row-span-3 grid grid-rows-subgrid gap-y-0 pb-6 ${
        config.wide ? "sm:col-span-2" : ""
      }`}
    >
      <div>
        <label htmlFor={id} className="block text-lg leading-snug font-medium text-ink">
          {label}
          {isOptional && (
            <span className="font-normal text-ink-soft"> {copy.optional}</span>
          )}
        </label>
        {hint && (
          <p id={`${id}-hint`} className="mt-1 max-w-[60ch] text-base leading-snug text-ink-soft">
            {hint}
          </p>
        )}
      </div>
      <div className="min-w-0 pt-2">
        <div className="relative">
          {config.prefix && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-lg text-ink-soft"
            >
              {config.prefix}
            </span>
          )}
          <input
            id={id}
            type={config.type ?? "text"}
            inputMode={config.inputMode}
            autoComplete={config.autoComplete ?? "off"}
            aria-describedby={
              [hint && `${id}-hint`, errorText && `${id}-error`]
                .filter(Boolean)
                .join(" ") || undefined
            }
            aria-invalid={Boolean(errorText)}
            value={value}
            onFocus={(event) => {
              if (config.type === "date") {
                // Set here because today's date is only known on the device.
                event.currentTarget.max = getToday();
              }
            }}
            onBlur={() => {
              window.setTimeout(() => setHasDropped(false), BLUR_DELAY);
              onLeave(config.key);
            }}
            onCompositionEnd={(event) => {
              if (format && !isNumber) {
                setPatientDetail(
                  config.key,
                  formatNameInput(event.currentTarget, format, false)
                );
              }
            }}
            onChange={(event) => {
              const input = event.currentTarget;
              if (!format) {
                setPatientDetail(config.key, input.value);
              } else if (isNumber) {
                setPatientDetail(config.key, formatNumberInput(input, format));
              } else {
                const typed = input.value;
                const isComposing =
                  (event.nativeEvent as InputEvent).isComposing ?? false;
                const value = formatNameInput(input, format, isComposing);
                setHasDropped(value !== typed);
                setPatientDetail(config.key, value);
              }
            }}
            className={`block h-14 w-full min-w-0 appearance-none rounded-xl border bg-white text-lg text-ink transition-colors duration-200 ${
              errorText
                ? "border-ink ring-1 ring-ink ring-inset"
                : "border-ink/50 hover:border-primary"
            } ${config.prefix ? "pr-4 pl-9" : "px-4"}`}
          />
        </div>
      </div>
      <div aria-live="polite" className="min-w-0">
        {errorText && (
          <p
            id={`${id}-error`}
            className="flex max-w-[60ch] gap-2 pt-2 text-base leading-snug font-medium text-ink"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5 shrink-0"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7.5v5M12 16.5h.01" />
            </svg>
            <span className="min-w-0">{errorText}</span>
          </p>
        )}
      </div>
    </div>
  );
}

function FieldGroup({
  programSlug,
  legend,
  fields,
  details,
  isEmailOptional,
  errors,
  onLeave,
}: {
  programSlug: string;
  legend: string;
  fields: FieldConfig[];
  details: PatientDetails;
  isEmailOptional: boolean;
  errors: FieldErrors;
  onLeave: (key: keyof PatientDetails) => void;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="font-display text-2xl leading-tight text-ink sm:text-[1.75rem]">
        {legend}
      </legend>
      <div className="mt-5 -mb-6 grid grid-cols-1 gap-x-5 sm:grid-cols-2">
        {fields.map((config) => (
          <Field
            key={config.key}
            programSlug={programSlug}
            config={config}
            value={details[config.key]}
            isOptional={config.key === "email" && isEmailOptional}
            error={errors[config.key]}
            onLeave={onLeave}
          />
        ))}
      </div>
    </fieldset>
  );
}

function MessageText({ parts }: { parts: MessagePart[] }) {
  return parts.map((part, index) =>
    typeof part === "string" || part.value ? (
      <span key={index}>{typeof part === "string" ? part : part.value}</span>
    ) : (
      <mark key={index} className="rounded bg-sun box-decoration-clone px-1 text-ink">
        [{part.placeholder}]
      </mark>
    )
  );
}

export function PatientDetailsForm({
  program,
  headingClassName,
}: {
  program: AssistanceProgram;
  headingClassName: string;
}) {
  const language = useLanguage();
  const { details, remember } = usePatientDetails();
  const formRef = useRef<HTMLFormElement>(null);
  const [leftFields, setLeftFields] = useState<ReadonlySet<keyof PatientDetails>>(
    new Set()
  );
  /** Set once the visitor tries to use the message, so every mistake shows. */
  const [usedAs, setUsedAs] = useState<"blocked" | "gmail" | null>(null);
  const triedToUse = usedAs !== null;

  const kind = getMessageKind(program);
  const copy = PROGRAM_PAGE_COPY[language];
  const messageCopy = copy.messages[kind];
  // Emails and Viber messages keep the office's own English wording.
  const messageLanguage = kind === "summary" ? language : "en";
  const { subject, body } = buildMessage(program, details, messageLanguage);
  const subjectText = subject ? messageToText(subject) : "";
  const bodyText = messageToText(body);
  // Ask only for what this office's message includes.
  const patientFields = PATIENT_FIELDS.filter(({ key }) =>
    body.some((part) => typeof part !== "string" && part.field === key)
  );
  const hasDetails = Object.values(details).some((value) => value !== "");
  const emailAddress =
    kind === "email"
      ? program.contacts.find(({ value }) => /^\S+@\S+\.\S+$/.test(value))?.value
      : undefined;

  const isEmailOptional = kind === "summary";
  const fieldKeys = [...patientFields, ...CONTACT_FIELDS].map(({ key }) => key);
  const errors = validateDetails(details, fieldKeys, isEmailOptional);
  const wrongFields = fieldKeys.filter((key) => errors[key]);
  const blanks = wrongFields.filter((key) => errors[key] === "required").length;
  const toFix = wrongFields.length - blanks;
  const visibleErrors: FieldErrors = {};
  for (const key of wrongFields) {
    const error = errors[key];
    if (
      error &&
      (triedToUse || leftFields.has(key) || isAlreadyWrong(key, details[key], error))
    ) {
      visibleErrors[key] = error;
    }
  }

  const handleLeave = (key: keyof PatientDetails) => {
    window.setTimeout(
      () => setLeftFields((current) => new Set(current).add(key)),
      BLUR_DELAY
    );
  };

  /** Copying or emailing is this form's submit, so mistakes stop it here. */
  const checkBeforeUse = (): boolean => {
    if (wrongFields.length === 0) {
      return true;
    }
    setUsedAs("blocked");
    const input = document.getElementById(`${program.slug}-${wrongFields[0]}`);
    input?.focus({ preventScroll: true });
    input?.scrollIntoView({ block: "center" });
    return false;
  };

  const clearAll = () => {
    clearPatientDetails();
    setLeftFields(new Set());
    setUsedAs(null);
    // The button disappears, so keyboard users continue from the first field.
    formRef.current?.querySelector("input")?.focus();
  };

  return (
    <>
      <h2 id={`${program.slug}-details-heading`} className={headingClassName}>
        {copy.detailsHeading}
      </h2>
      <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-ink-soft">
        {messageCopy.intro}{" "}
        <span className="font-medium text-ink">
          {copy.detailsPrivacy}
        </span>
      </p>

      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-16">
        <form
          ref={formRef}
          aria-labelledby={`${program.slug}-details-heading`}
          autoComplete="off"
          noValidate
          onSubmit={(event) => event.preventDefault()}
          className="min-w-0 space-y-12"
        >
          <FieldGroup
            programSlug={program.slug}
            legend={copy.patientLegend}
            fields={patientFields}
            details={details}
            isEmailOptional={isEmailOptional}
            errors={visibleErrors}
            onLeave={handleLeave}
          />
          <FieldGroup
            programSlug={program.slug}
            legend={copy.contactLegend}
            fields={CONTACT_FIELDS}
            details={details}
            isEmailOptional={isEmailOptional}
            errors={visibleErrors}
            onLeave={handleLeave}
          />

          <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-3 border-t border-ink/15 pt-6">
            <label className="flex min-h-12 cursor-pointer items-start gap-4">
              <input
                type="checkbox"
                checked={remember}
                onChange={(event) => setRememberDetails(event.target.checked)}
                aria-describedby={`${program.slug}-remember-hint`}
                className="h-7 w-7 shrink-0 cursor-pointer accent-primary"
              />
              <span>
                <span className="block text-lg leading-snug font-medium text-ink">
                  {copy.remember}
                </span>
                <span
                  id={`${program.slug}-remember-hint`}
                  className="mt-1 block text-base leading-snug text-ink-soft"
                >
                  {copy.rememberHint}
                </span>
              </span>
            </label>
            {hasDetails && (
              <button
                type="button"
                onClick={clearAll}
                className="inline-flex min-h-12 cursor-pointer items-center text-base font-medium text-ink underline underline-offset-4 hover:text-primary-deep"
              >
                {copy.clearDetails}
              </button>
            )}
          </div>
        </form>

        <section
          aria-labelledby={`${program.slug}-message-heading`}
          className="min-w-0 rounded-3xl bg-primary-tint p-5 sm:p-8 lg:sticky lg:top-24 lg:self-start"
        >
          <h3
            id={`${program.slug}-message-heading`}
            className="font-display text-2xl leading-tight text-ink sm:text-[1.75rem]"
          >
            {messageCopy.title}
          </h3>
          <p className="mt-2 max-w-[60ch] text-base leading-relaxed text-ink-soft">
            {messageCopy.help}
          </p>
          <p className="mt-4 text-base font-medium text-ink">
            {wrongFields.length === 0
              ? copy.noBlanks
              : [blanks > 0 && copy.blanks(blanks), toFix > 0 && copy.toFix(toFix)]
                  .filter(Boolean)
                  .join(", ")}
          </p>

          <div
            lang={messageLanguage}
            className="mt-5 border-t border-ink/15 pt-5 text-base leading-relaxed [overflow-wrap:anywhere] text-ink"
          >
            {subject && (
              <p className="mb-5">
                <span className="font-medium">{copy.subject} </span>
                <MessageText parts={subject} />
              </p>
            )}
            <p className="whitespace-pre-wrap">
              <MessageText parts={body} />
            </p>
          </div>

          {/* Phones: the two email buttons side by side, Copy message full width below. */}
          <div className="mt-6 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3">
            {emailAddress && (
              <>
                {/* Phones get the Gmail app. Computers get Gmail's compose page in a new tab. */}
                <a
                  href={gmailWebLink({ to: emailAddress, subject: subjectText, body: bodyText })}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(event) => {
                    // Always opens: blanks can still be filled in the Gmail draft.
                    if (wrongFields.length > 0) {
                      setUsedAs("gmail");
                    }
                    if (
                      openGmailApp({ to: emailAddress, subject: subjectText, body: bodyText })
                    ) {
                      event.preventDefault();
                    }
                  }}
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-1.5 py-2 text-center text-base leading-tight font-medium text-white transition-colors duration-200 hover:bg-primary-deep sm:px-5"
                >
                  {copy.openGmail}
                  <span className="sr-only">
                    {copy.addressedTo(emailAddress)} {copy.newTab}
                  </span>
                </a>
                <a
                  href={`mailto:${emailAddress}?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText.replaceAll("\n", "\r\n"))}`}
                  onClick={(event) => {
                    if (!checkBeforeUse()) {
                      event.preventDefault();
                    }
                  }}
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-primary bg-white px-1.5 py-2 text-center text-base leading-tight font-medium text-primary transition-colors duration-200 hover:bg-primary-tint sm:px-5"
                >
                  {copy.openEmail}
                  <span className="sr-only">{copy.addressedTo(emailAddress)}</span>
                </a>
              </>
            )}
            <CopyButton
              textToCopy={bodyText}
              label={messageCopy.copyLabel}
              canCopy={checkBeforeUse}
              stretch
            />
          </div>
          {triedToUse && wrongFields.length > 0 && (
            <p className="mt-4 text-base font-medium text-ink">
              {usedAs === "gmail" ? copy.fixInGmail : copy.fixFirst}
            </p>
          )}
        </section>
      </div>
    </>
  );
}
