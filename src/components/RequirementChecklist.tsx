"use client";

import { useMemo, useRef, useSyncExternalStore } from "react";
import { DocumentPreCheck } from "@/components/DocumentPreCheck";
import { PROGRAM_PAGE_COPY } from "@/data/program-page-copy";
import type { RequirementItem } from "@/data/programs";
import { useLanguage } from "@/lib/language";

interface RequirementChecklistProps {
  programSlug: string;
  requirements: RequirementItem[];
  className: string;
  headingClassName: string;
}

const CHECKLIST_EVENT = "abotkamay-checklist-change";
const EMPTY_SNAPSHOT = "[]";
const memoryFallback = new Map<string, string>();

function readSnapshot(storageKey: string): string {
  if (typeof window === "undefined") {
    return EMPTY_SNAPSHOT;
  }

  try {
    return window.localStorage.getItem(storageKey) ?? EMPTY_SNAPSHOT;
  } catch {
    return memoryFallback.get(storageKey) ?? EMPTY_SNAPSHOT;
  }
}

function writeSnapshot(storageKey: string, ids: string[]): void {
  const serialized = JSON.stringify(ids);
  memoryFallback.set(storageKey, serialized);

  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(storageKey, serialized);
  } catch {
    // Ignore storage quota/private mode errors; memoryFallback preserves state for this session.
  }

  window.dispatchEvent(new Event(CHECKLIST_EVENT));
}

function parseIds(raw: string): string[] {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((item): item is string => typeof item === "string");
    }
  } catch {
    // Fall back to empty checklist if localStorage contains malformed data.
  }
  return [];
}

export function RequirementChecklist({
  programSlug,
  requirements,
  className,
  headingClassName,
}: RequirementChecklistProps) {
  const copy = PROGRAM_PAGE_COPY[useLanguage()];
  const storageKey = `abotkamay:checklist:${programSlug}`;
  const listRef = useRef<HTMLUListElement>(null);

  const rawSnapshot = useSyncExternalStore(
    (onStoreChange) => {
      if (typeof window === "undefined") {
        return () => {};
      }
      const handleStorage = (event: StorageEvent) => {
        if (event.key === null || event.key === storageKey) {
          onStoreChange();
        }
      };
      window.addEventListener("storage", handleStorage);
      window.addEventListener(CHECKLIST_EVENT, onStoreChange);
      return () => {
        window.removeEventListener("storage", handleStorage);
        window.removeEventListener(CHECKLIST_EVENT, onStoreChange);
      };
    },
    () => readSnapshot(storageKey),
    () => EMPTY_SNAPSHOT
  );

  const checkedIds = useMemo(() => {
    const validIds = new Set(requirements.map((item) => item.id));
    return new Set(parseIds(rawSnapshot).filter((id) => validIds.has(id)));
  }, [rawSnapshot, requirements]);

  const totalCount = requirements.length;
  const checkedCount = checkedIds.size;
  const allReady = totalCount > 0 && checkedCount === totalCount;

  const toggleItem = (id: string) => {
    const next = new Set(checkedIds);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    writeSnapshot(storageKey, Array.from(next));
  };

  const resetChecklist = () => {
    writeSnapshot(storageKey, []);
    // The button disappears, so keyboard users continue from the first document.
    listRef.current?.querySelector("input")?.focus();
  };

  return (
    <div className={className}>
      <div className="md:sticky md:top-28 md:self-start">
        <h2 id={`${programSlug}-checklist-heading`} className={headingClassName}>
          {copy.checklistHeading}
        </h2>
        <p className="mt-4 max-w-[40ch] text-lg leading-relaxed text-ink">
          {copy.checklistIntro}
        </p>
        {copy.documentLanguageNote && (
          <p className="mt-3 max-w-[44ch] text-base leading-relaxed text-ink">
            {copy.documentLanguageNote}
          </p>
        )}
        <p role="status" className="mt-6 font-display text-2xl text-ink sm:text-3xl">
          {allReady
            ? copy.allReady(totalCount)
            : copy.someReady(checkedCount, totalCount)}
        </p>
      </div>

      <div>
        <ul
          ref={listRef}
          className="divide-y divide-ink/15 overflow-hidden rounded-3xl bg-white"
        >
          {requirements.map((item) => {
            const isChecked = checkedIds.has(item.id);
            return (
              <li
                key={item.id}
                className={`grid grid-cols-1 transition-colors duration-200 xl:grid-cols-[minmax(0,1fr)_auto] ${
                  isChecked
                    ? "bg-primary-tint"
                    : "has-[label:hover]:bg-primary-tint/60"
                }`}
              >
                <label
                  className="flex cursor-pointer items-start gap-4 p-5 has-[:focus-visible]:outline-3 has-[:focus-visible]:-outline-offset-3 has-[:focus-visible]:outline-primary sm:gap-5 sm:px-8 sm:py-6"
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggleItem(item.id)}
                    aria-labelledby={`${programSlug}-${item.id}-title`}
                    aria-describedby={`${programSlug}-${item.id}-meaning`}
                    className="h-7 w-7 shrink-0 cursor-pointer accent-primary focus-visible:outline-none!"
                  />
                  <span className="min-w-0">
                    <span
                      id={`${programSlug}-${item.id}-title`}
                      lang="en"
                      className="block text-xl leading-snug font-medium text-ink"
                    >
                      {item.title}
                    </span>
                    <span
                      id={`${programSlug}-${item.id}-meaning`}
                      className="mt-1.5 block max-w-[60ch] text-lg leading-relaxed text-ink-soft"
                    >
                      {item.plainMeaning}
                    </span>
                  </span>
                </label>
                {item.preCheck && (
                  <DocumentPreCheck
                    id={`${programSlug}-${item.id}-precheck`}
                    titleId={`${programSlug}-${item.id}-title`}
                    rule={item.preCheck}
                  />
                )}
              </li>
            );
          })}
        </ul>

        {/* Always in place, so ticking a document never moves the page. */}
        <div className="mt-4 flex min-h-12 flex-wrap items-center gap-x-6 gap-y-2">
          {allReady && (
            <a
              href={`#${programSlug}-details`}
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 py-3 text-base font-medium text-white transition-colors duration-200 hover:bg-primary-deep"
            >
              {copy.nextDetails}
            </a>
          )}
          {checkedCount > 0 && (
            <button
              type="button"
              onClick={resetChecklist}
              className="inline-flex min-h-12 cursor-pointer items-center text-base font-medium text-ink underline underline-offset-4 hover:text-primary-deep"
            >
              {copy.clearTicks}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
