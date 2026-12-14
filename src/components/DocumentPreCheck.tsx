"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { PRECHECK_COPY } from "@/data/precheck-copy";
import type { PreCheckRule } from "@/data/programs";
import {
  ASK_ABOUT_AGE_MONTHS,
  checkDocument,
  type CheckResult,
  type CheckStatus,
  type DateFinding,
} from "@/lib/document-check";
import { useLanguage, type Language } from "@/lib/language";
import { ReadError, readDocument, type ReadErrorCode } from "@/lib/read-document";

type Job =
  | { phase: "idle" }
  | { phase: "reading"; progress: number }
  | { phase: "done"; result: CheckResult }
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

function describeDate(
  finding: DateFinding,
  language: Language,
  maxAgeMonths: number | undefined
): { value: string; note: string } {
  const copy = PRECHECK_COPY[language];
  const format = (date: Date) =>
    date.toLocaleDateString(copy.locale, {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  if (finding.state === "missing") {
    return { value: copy.noDate, note: copy.noDateNote };
  }
  if (finding.state === "unclear") {
    return {
      value: copy.severalDates(finding.dates.map(format)),
      note: copy.severalDatesNote,
    };
  }

  const months = maxAgeMonths ?? ASK_ABOUT_AGE_MONTHS;
  const value = format(finding.date);
  switch (finding.age) {
    case "within":
      return {
        value,
        note: finding.usableUntil
          ? copy.withinLimit(months, format(finding.usableUntil))
          : copy.withinNoLimit(months),
      };
    case "over-limit":
      return { value, note: copy.overLimit(months) };
    case "old":
      return { value, note: copy.oldNoLimit(months) };
    case "future":
      return { value, note: copy.future };
    case "ambiguous":
      return {
        value,
        note: copy.ambiguous(finding.alternative ? format(finding.alternative) : ""),
      };
  }
}

/** The feedback card. An early check only, never a promise of acceptance. */
function ResultCard({
  result,
  language,
  maxAgeMonths,
}: {
  result: CheckResult;
  language: Language;
  maxAgeMonths: number | undefined;
}) {
  const copy = PRECHECK_COPY[language];
  const style = STATUS_STYLES[result.status];
  const date = describeDate(result.date, language, maxAgeMonths);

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
        {copy.statuses[result.status]}
      </p>

      {!(result.readable && result.recognized) && (
        <p className="mt-3 max-w-[60ch] text-lg leading-relaxed text-ink">
          {result.readable ? copy.unrecognized : copy.unreadable}
        </p>
      )}

      {result.readable && (
        <dl className="mt-3 divide-y divide-ink/15 border-y border-ink/15">
          <ResultRow label={copy.issueDate} value={date.value} note={date.note} />
          {result.details.map(({ id, found }) => (
            <ResultRow
              key={id}
              label={copy.details[id]}
              value={found ? copy.found : copy.notFound}
            />
          ))}
          <ResultRow
            label={copy.byHand}
            value={
              <ul className="list-disc space-y-1 pl-5">
                {result.handChecks.map((id) => (
                  <li key={id}>
                    {id === "signature" ? copy.byHandSignature : copy.byHandNames}
                  </li>
                ))}
              </ul>
            }
          />
        </dl>
      )}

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
      const { text, confidence } = await readDocument(file, {
        signal: controller.signal,
        onProgress: (progress) => {
          if (!controller.signal.aborted) {
            setJob({ phase: "reading", progress });
          }
        },
      });
      setJob({
        phase: "done",
        result: checkDocument(text, confidence, rule, new Date()),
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
          ? copy.statuses[job.result.status]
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
            result={job.result}
            language={language}
            maxAgeMonths={rule.maxAgeMonths}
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
