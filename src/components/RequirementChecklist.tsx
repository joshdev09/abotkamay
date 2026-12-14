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

/** Marks one checklist item as ready (used by the request letter generator). */
export function markChecklistItem(programSlug: string, itemId: string): void {
  const storageKey = `abotkamay:checklist:${programSlug}`;
  const ids = parseIds(readSnapshot(storageKey));
  if (!ids.includes(itemId)) {
    writeSnapshot(storageKey, [...ids, itemId]);
  }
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

  const percent = totalCount === 0 ? 0 : Math.round((checkedCount / totalCount) * 100);

  return (
    <div className="space-y-4">
      <div
        className={`rounded-2xl p-4 ring-1 transition-colors sm:p-5 ${
          allReady ? "bg-brand text-white ring-brand" : "bg-canvas ring-line"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div role="status" aria-live="polite" className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                allReady ? "bg-white text-brand" : "bg-white text-brand ring-2 ring-brand"
              }`}
            >
              {allReady ? (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              ) : (
                `${checkedCount}/${totalCount}`
              )}
            </span>
            <p className={`text-base font-bold ${allReady ? "text-white" : "text-ink"}`}>
              {allReady
                ? `All ${totalCount} documents ready for submission`
                : `${checkedCount} of ${totalCount} documents checked`}
            </p>
          </div>

          {checkedCount > 0 && (
            <button
              type="button"
              onClick={resetChecklist}
              className={`inline-flex min-h-12 items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold ${
                allReady
                  ? "bg-white/15 text-white ring-1 ring-white/40 hover:bg-white/25"
                  : "bg-white text-ink ring-1 ring-line-strong hover:bg-slate-100"
              }`}
            >
              Reset checklist
            </button>
          )}
        </div>

        <div
          aria-hidden="true"
          className={`mt-4 h-2.5 overflow-hidden rounded-full ${allReady ? "bg-white/25" : "bg-slate-200"}`}
        >
          <div
            className={`h-full rounded-full transition-[width] duration-300 ${allReady ? "bg-white" : "bg-brand"}`}
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

      <ul className="space-y-2.5">
        {requirements.map((item) => {
          const isChecked = checkedIds.has(item.id);
          return (
            <li key={item.id}>
              <label
                className={`flex min-h-12 cursor-pointer items-start gap-4 rounded-2xl border-2 p-4 transition-colors ${
                  isChecked
                    ? "border-brand/50 bg-brand-tint"
                    : "border-line bg-white hover:border-brand/50"
                }`}
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleItem(item.id)}
                  className="mt-0.5 h-6 w-6 shrink-0 cursor-pointer rounded accent-brand"
                />
                <span className="flex-1 space-y-1">
                  <span className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`text-base font-semibold ${
                        isChecked ? "text-brand-ink line-through decoration-2" : "text-ink"
                      }`}
                    >
                      {item.title}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        isChecked ? "bg-brand text-white" : "bg-slate-100 text-body"
                      }`}
                    >
                      {isChecked ? "✓ Ready" : "To prepare"}
                    </span>
                  </span>
                  <span className="block text-sm leading-relaxed text-body">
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
