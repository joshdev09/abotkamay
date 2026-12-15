"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { PRECHECK_COPY } from "@/data/precheck-copy";
import type { PreCheckRule } from "@/data/programs";
import {
  checkDocument,
  DOCUMENTS,
  getStatus,
  type CheckResult,
  type CheckStatus,
  type DateFinding,
  type ExpiryFinding,
  type Flag,
  type QuestionId,
} from "@/lib/document-check";
import { useLanguage, type Language } from "@/lib/language";
import { ReadError, readDocument, type ReadErrorCode } from "@/lib/read-document";

type Job =
  | { phase: "idle" }
  | { phase: "reading"; progress: number }
  | {
      phase: "done";
      result: CheckResult;
      answers: Partial<Record<QuestionId, boolean>>;
    }
  /** The photo is kept only so it can be tried again. */
  | { phase: "error"; code: ReadErrorCode; file: File };

const PRIMARY_BUTTON =
  "min-h-12 cursor-pointer items-center justify-center rounded-full bg-primary px-5 py-2.5 text-base font-medium text-white transition-colors duration-200 hover:bg-primary-deep";
const SECONDARY_BUTTON =
  "min-h-12 cursor-pointer items-center justify-center rounded-full border border-primary bg-white px-5 py-2.5 text-base font-medium text-primary transition-colors duration-200 hover:bg-primary-tint";

const STATUS_STYLES: Record<CheckStatus, { card: string; icon: string; path: string }> =
  {
    clear: {
      card: "border-primary",
      icon: "bg-primary text-white",
      path: "M20 6 9 17l-5-5",
    },
    review: {
      card: "border-ink/50",
      icon: "bg-sky text-ink",
      path: "M9 9a3 3 0 1 1 4.5 2.6c-.9.5-1.5 1.2-1.5 2.4M12 18h.01",
    },
    issue: {
      card: "border-ink ring-1 ring-ink",
      icon: "bg-ink text-white",
      path: "M12 6v8M12 18h.01",
    },
  };

function ResultRow({
  label,
  value,
  note,
}: {
  label: string;
  value: ReactNode;
  note?: string;
}) {
  return (
    <div className="py-4">
      <dt className="text-base text-ink-soft">{label}</dt>
      <dd className="mt-1 text-lg leading-snug font-medium text-ink">{value}</dd>
      {note && (
        <dd className="mt-1 max-w-[60ch] text-base leading-relaxed text-ink">
          {note}
        </dd>
      )}
    </div>
  );
}

type Copy = (typeof PRECHECK_COPY)[Language];

function formatDate(date: Date, copy: Copy) {
  return date.toLocaleDateString(copy.locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function describeDate(
  finding: DateFinding,
  copy: Copy,
  maxAgeDays: number
): { value: string; note: string } {
  const format = (date: Date) => formatDate(date, copy);

  if (finding.state === "missing") {
    return { value: copy.noDate, note: copy.noDateNote };
  }
  if (finding.state === "unclear") {
    return {
      value: copy.severalDates(finding.dates.map(format)),
      note: copy.severalDatesNote,
    };
  }

  const value = format(finding.date);
  switch (finding.age) {
    case "within":
      return { value, note: copy.withinLimit(maxAgeDays, format(finding.usableUntil)) };
    case "over-limit":
      return { value, note: copy.overLimit(maxAgeDays) };
    case "future":
      return { value, note: copy.future };
    case "ambiguous":
      return {
        value,
        note: copy.ambiguous(finding.alternative ? format(finding.alternative) : ""),
      };
  }
}

function describeExpiry(finding: ExpiryFinding, copy: Copy) {
  if (finding.state === "missing") {
    return { value: copy.noDate, note: copy.expiryMissingNote };
  }
  return {
    value: finding.dates.map((date) => formatDate(date, copy)).join("; "),
    note: finding.unsure
      ? copy.expiryUnsure
      : finding.expired
        ? copy.expiryExpired
        : copy.expiryValid,
  };
}

function describeFlag(flag: Flag, result: CheckResult, copy: Copy) {
  switch (flag.id) {
    case "too-old": {
      const kind = result.kind === "letter" ? "medical" : result.kind;
      const days = DOCUMENTS[result.kind].dates;
      return {
        name: copy.flags.tooOld[kind],
        note: copy.flags.tooOldNote[kind](typeof days === "number" ? days : 0),
      };
    }
    case "low-resolution":
      return {
        name: copy.flags.lowResolution,
        note: copy.flags.lowResolutionNote(flag.width),
      };
    case "too-large":
      return {
        name: copy.flags.tooLarge,
        note: copy.flags.tooLargeNote(
          flag.megabytes.toLocaleString(copy.locale, { maximumFractionDigits: 1 })
        ),
      };
  }
}

/** One Yes / No question. A "No" is a red flag and says what to do. */
function Question({
  name,
  question,
  answer,
  onAnswer,
  copy,
}: {
  name: string;
  question: string;
  answer: boolean | undefined;
  onAnswer: (value: boolean) => void;
  copy: Copy;
}) {
  return (
    <fieldset className="py-4">
      <legend className="float-left w-full max-w-[60ch] text-lg leading-snug text-ink">
        {question}
      </legend>
      <div className="clear-both flex flex-wrap gap-3 pt-3">
        {[true, false].map((value) => {
          const isChosen = answer === value;
          return (
            <label key={String(value)} className="cursor-pointer">
              <input
                type="radio"
                name={name}
                checked={isChosen}
                onChange={() => onAnswer(value)}
                className="peer sr-only"
              />
              <span
                className={`inline-flex min-h-12 min-w-20 items-center justify-center rounded-full border px-5 text-base font-medium transition-colors duration-200 peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary ${
                  isChosen
                    ? value
                      ? "border-primary bg-primary text-white"
                      : "border-ink bg-ink text-white"
                    : "border-primary bg-white text-primary hover:bg-primary-tint"
                }`}
              >
                {value ? copy.yes : copy.no}
              </span>
            </label>
          );
        })}
      </div>
      {answer === false && (
        <p className="mt-3 max-w-[60ch] text-base leading-relaxed font-medium text-ink">
          {copy.noNote}
        </p>
      )}
    </fieldset>
  );
}

/** The feedback card. An early check only, never a promise of acceptance. */
function ResultCard({
  id,
  result,
  answers,
  onAnswer,
  language,
}: {
  id: string;
  result: CheckResult;
  answers: Partial<Record<QuestionId, boolean>>;
  onAnswer: (question: QuestionId, value: boolean) => void;
  language: Language;
}) {
  const copy = PRECHECK_COPY[language];
  const status = getStatus(result, answers);
  const style = STATUS_STYLES[status];
  const maxAgeDays = DOCUMENTS[result.kind].dates;
  const date =
    result.date && typeof maxAgeDays === "number"
      ? describeDate(result.date, copy, maxAgeDays)
      : null;
  const expiry = result.expiry ? describeExpiry(result.expiry, copy) : null;
  const hasRows = result.readable && (date || expiry || result.details.length > 0);

  return (
    <div className={`rounded-2xl border bg-white p-5 sm:p-6 ${style.card}`}>
      <p className="flex items-center gap-3 font-display text-2xl leading-tight text-ink">
        <span
          aria-hidden="true"
          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${style.icon}`}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5"
          >
            <path d={style.path} />
          </svg>
        </span>
        {copy.statuses[status]}
      </p>

      {result.flags.length > 0 && (
        <ul className="mt-4 space-y-3">
          {result.flags.map((flag) => {
            const { name, note } = describeFlag(flag, result, copy);
            return (
              <li key={flag.id} className="border-l-4 border-ink pl-4">
                <p className="text-lg leading-snug font-medium text-ink">{name}</p>
                <p className="mt-1 max-w-[60ch] text-base leading-relaxed text-ink">
                  {note}
                </p>
              </li>
            );
          })}
        </ul>
      )}

      {!(result.readable && result.recognized) && (
        <p className="mt-3 max-w-[60ch] text-lg leading-relaxed text-ink">
          {result.readable ? copy.unrecognized : copy.unreadable}
        </p>
      )}

      {hasRows && (
        <dl className="mt-3 divide-y divide-ink/15 border-y border-ink/15">
          {date && <ResultRow label={copy.issueDate} value={date.value} note={date.note} />}
          {expiry && (
            <ResultRow label={copy.expiryDate} value={expiry.value} note={expiry.note} />
          )}
          {result.details.map(({ id: detail, found }) => (
            <ResultRow
              key={detail}
              label={copy.details[detail]}
              value={found ? copy.found : copy.notFound}
            />
          ))}
        </dl>
      )}

      <div className="mt-6">
        <p className="text-lg font-medium text-ink">{copy.byHand}</p>
        <div className="mt-1 divide-y divide-ink/15 border-b border-ink/15">
          {result.questions.map((question) => (
            <Question
              key={question}
              name={`${id}-${question}`}
              question={copy.questions[question]}
              answer={answers[question]}
              onAnswer={(value) => onAnswer(question, value)}
              copy={copy}
            />
          ))}
        </div>
      </div>

      <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-ink-soft">
        {copy.disclaimer}
      </p>
    </div>
  );
}

/**
 * The "Pre-Check Photo" button and its panel for one checklist item. Place it
 * as a direct child of the item's grid: the panel spans the full width below.
 */
export function DocumentPreCheck({
  id,
  titleId,
  rule,
}: {
  id: string;
  /** Element with the document's name, so each button says what it checks. */
  titleId: string;
  rule: PreCheckRule;
}) {
  const language = useLanguage();
  const copy = PRECHECK_COPY[language];
  const [isOpen, setIsOpen] = useState(false);
  const [job, setJob] = useState<Job>({ phase: "idle" });
  const panelRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLInputElement>(null);
  const uploadRef = useRef<HTMLInputElement>(null);
  const controllerRef = useRef<AbortController | null>(null);

  // Stop reading when the visitor leaves the page.
  useEffect(() => () => controllerRef.current?.abort(), []);

  const check = async (file: File) => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;
    setJob({ phase: "reading", progress: 0 });
    // The button just used is about to disappear.
    panelRef.current?.focus({ preventScroll: true });

    try {
      const { text, clearWords, width } = await readDocument(file, {
        signal: controller.signal,
        onProgress: (progress) => {
          if (!controller.signal.aborted) {
            setJob({ phase: "reading", progress });
          }
        },
      });
      setJob({
        phase: "done",
        result: checkDocument(
          text,
          clearWords,
          rule,
          { width, bytes: file.size },
          new Date()
        ),
        answers: {},
      });
    } catch (error) {
      // After a cancel, a newer check may already be running.
      if (controllerRef.current !== controller) {
        return;
      }
      setJob(
        controller.signal.aborted
          ? { phase: "idle" }
          : {
              phase: "error",
              code: error instanceof ReadError ? error.code : "reader-failed",
              file,
            }
      );
    }
  };

  const cancel = () => {
    controllerRef.current?.abort();
    panelRef.current?.focus({ preventScroll: true });
  };

  const toggle = () => {
    if (isOpen) {
      controllerRef.current?.abort();
      setJob({ phase: "idle" });
    }
    setIsOpen(!isOpen);
  };

  const fileInput = (
    ref: typeof cameraRef,
    capture: "environment" | undefined
  ) => (
    <input
      ref={ref}
      type="file"
      accept="image/*"
      capture={capture}
      hidden
      onChange={(event) => {
        const file = event.target.files?.[0];
        // Lets the same photo be chosen again.
        event.target.value = "";
        if (file) {
          void check(file);
        }
      }}
    />
  );

  const announcement =
    job.phase === "reading"
      ? copy.reading
      : job.phase === "error"
        ? `${copy.errorHeading}. ${copy.errors[job.code]}`
        : job.phase === "done"
          ? copy.statuses[getStatus(job.result, job.answers)]
          : "";

  return (
    <>
      <div
        lang={language}
        className="pr-5 pb-5 pl-[min(4rem,20vw)] sm:pr-8 sm:pb-6 sm:pl-20 xl:self-center xl:pb-0 xl:pl-0"
      >
        <button
          id={`${id}-trigger`}
          type="button"
          aria-expanded={isOpen}
          aria-controls={`${id}-panel`}
          aria-describedby={titleId}
          onClick={toggle}
          className={`inline-flex xl:whitespace-nowrap ${SECONDARY_BUTTON}`}
        >
          {copy.trigger}
        </button>
      </div>

      <div
        ref={panelRef}
        id={`${id}-panel`}
        role="group"
        aria-label={copy.panelLabel}
        aria-describedby={titleId}
        tabIndex={-1}
        hidden={!isOpen}
        lang={language}
        className="px-5 pb-6 focus-visible:outline-none! sm:px-8 sm:pb-8 xl:col-span-full"
      >
        <p role="status" className="sr-only">
          {announcement}
        </p>

        {job.phase === "reading" && (
          <div className="border-t border-ink/15 pt-5">
            <p className="text-lg font-medium text-ink">{copy.reading}</p>
            <p className="mt-1 text-base text-ink-soft">{copy.readingMore}</p>
            {/* Without a value the bar shows that the reading tool is loading. */}
            <progress
              aria-label={copy.reading}
              max={1}
              value={job.progress > 0 ? job.progress : undefined}
              className="mt-4 block h-3 w-full accent-primary"
            />
            <button
              type="button"
              onClick={cancel}
              className={`mt-5 inline-flex ${SECONDARY_BUTTON}`}
            >
              {copy.cancel}
            </button>
          </div>
        )}

        {job.phase === "done" && (
          <ResultCard
            id={id}
            result={job.result}
            answers={job.answers}
            onAnswer={(question, value) =>
              setJob((current) =>
                current.phase === "done"
                  ? { ...current, answers: { ...current.answers, [question]: value } }
                  : current
              )
            }
            language={language}
          />
        )}

        {job.phase === "error" && (
          <div className="rounded-2xl border border-ink/50 bg-white p-5 sm:p-6">
            <p className="font-display text-2xl leading-tight text-ink">
              {copy.errorHeading}
            </p>
            <p className="mt-3 max-w-[60ch] text-lg leading-relaxed text-ink">
              {copy.errors[job.code]}
            </p>
            {job.code === "reader-failed" && (
              <button
                type="button"
                onClick={() => void check(job.file)}
                className={`mt-5 inline-flex ${PRIMARY_BUTTON}`}
              >
                {copy.retry}
              </button>
            )}
          </div>
        )}

        {job.phase !== "reading" && (
          <div
            className={
              job.phase === "idle" ? "border-t border-ink/15 pt-5" : "mt-5"
            }
          >
            {job.phase === "idle" && (
              <>
                <p className="max-w-[60ch] text-base leading-relaxed text-ink-soft">
                  <span className="font-medium text-ink">{copy.privacy}</span>{" "}
                  {copy.privacyMore}
                </p>
                <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-ink">
                  {copy.tip}
                </p>
              </>
            )}
            {job.phase === "done" && (
              <p className="text-base font-medium text-ink">{copy.checkAnother}</p>
            )}
            <div className="mt-4 flex flex-wrap gap-3">
              {/* Only touch devices open the camera; others would show a file picker twice. */}
              <button
                type="button"
                onClick={() => cameraRef.current?.click()}
                className={`hidden pointer-coarse:inline-flex ${PRIMARY_BUTTON}`}
              >
                {copy.takePhoto}
              </button>
              <button
                type="button"
                onClick={() => uploadRef.current?.click()}
                className={`inline-flex ${SECONDARY_BUTTON}`}
              >
                {copy.choosePhoto}
              </button>
            </div>
          </div>
        )}

        {fileInput(cameraRef, "environment")}
        {fileInput(uploadRef, undefined)}
      </div>
    </>
  );
}
