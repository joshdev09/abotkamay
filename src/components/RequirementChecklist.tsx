"use client";

import { useMemo, useSyncExternalStore } from "react";
import type { RequirementItem } from "@/data/programs";

interface RequirementChecklistProps {
  programSlug: string;
  requirements: RequirementItem[];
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
}: RequirementChecklistProps) {
  const storageKey = `abotkamay:checklist:${programSlug}`;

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
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-ink/15 bg-background p-4">
        <div role="status" aria-live="polite" className="flex items-center gap-2.5">
          {allReady ? (
            <span
              aria-hidden="true"
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-white"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </span>
          ) : (
            <span
              aria-hidden="true"
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-primary text-xs font-bold text-primary"
            >
              {checkedCount}
            </span>
          )}
          <p className="text-base font-semibold text-ink">
            {allReady
              ? `All ${totalCount} documents ready for submission`
              : `${checkedCount} of ${totalCount} documents checked`}
          </p>
        </div>

        {checkedCount > 0 && (
          <button
            type="button"
            onClick={resetChecklist}
            className="inline-flex min-h-12 items-center justify-center rounded-xl border border-ink/25 bg-white px-4 py-2 text-sm font-semibold text-ink hover:bg-primary-tint"
          >
            Reset checklist
          </button>
        )}
      </div>

      <ul className="space-y-3">
        {requirements.map((item) => {
          const isChecked = checkedIds.has(item.id);
          return (
            <li key={item.id}>
              <label
                className={`flex min-h-12 cursor-pointer items-start gap-3.5 rounded-xl border p-4 transition-colors ${
                  isChecked
                    ? "border-primary bg-primary-tint/70"
                    : "border-ink/15 bg-white hover:border-primary"
                }`}
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleItem(item.id)}
                  className="mt-0.5 h-6 w-6 shrink-0 cursor-pointer rounded border-ink/50 accent-primary"
                />
                <span className="flex-1 space-y-1">
                  <span className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`text-base font-semibold ${
                        isChecked
                          ? "text-primary-deep line-through decoration-2"
                          : "text-ink"
                      }`}
                    >
                      {item.title}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        isChecked
                          ? "bg-primary text-white"
                          : "bg-primary-tint text-ink-soft"
                      }`}
                    >
                      {isChecked ? "Ready" : "To prepare"}
                    </span>
                  </span>
                  <span className="block text-sm leading-relaxed text-ink-soft">
                    {item.plainMeaning}
                  </span>
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
