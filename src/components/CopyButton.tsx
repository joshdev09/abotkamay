"use client";

import { useEffect, useState } from "react";
import { PROGRAM_PAGE_COPY } from "@/data/program-page-copy";
import { useLanguage } from "@/lib/language";

interface CopyButtonProps {
  textToCopy: string;
  label: string;
  /** Return false to stop the copy, such as when a form still has mistakes. */
  canCopy?: () => boolean;
  /** Fills the width on phones, to match the buttons stacked with it. */
  stretch?: boolean;
}

function copyWithSelection(text: string): boolean {
  const focused = document.activeElement;
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    textarea.remove();
    if (focused instanceof HTMLElement) {
      focused.focus({ preventScroll: true });
    }
  }
}

export function CopyButton({ textToCopy, label, canCopy, stretch }: CopyButtonProps) {
  const copy = PROGRAM_PAGE_COPY[useLanguage()];
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  useEffect(() => {
    if (status === "idle") {
      return;
    }

    const timer = window.setTimeout(() => {
      setStatus("idle");
    }, 2400);

    return () => window.clearTimeout(timer);
  }, [status]);

  const handleCopy = async () => {
    if (canCopy && !canCopy()) {
      return;
    }
    try {
      await navigator.clipboard.writeText(textToCopy);
      setStatus("copied");
    } catch {
      // In-app browsers often block the clipboard, so try the older way too.
      setStatus(copyWithSelection(textToCopy) ? "copied" : "error");
    }
  };

  return (
    <div
      className={
        stretch ? "col-span-2 flex w-full items-center sm:inline-flex sm:w-auto" : "inline-flex items-center gap-2"
      }
    >
      <button
        type="button"
        onClick={handleCopy}
        className={`inline-flex min-h-12 min-w-12 ${stretch ? "w-full sm:w-auto" : ""} items-center justify-center gap-2 cursor-pointer rounded-full border px-5 py-2.5 text-base font-medium transition-colors duration-200 ${
          status === "copied"
            ? "border-primary bg-primary text-white"
            : "border-primary bg-white text-primary hover:bg-primary-tint"
        }`}
      >
        {status === "copied" ? (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4 shrink-0"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        ) : (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4 shrink-0"
          >
            <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
            <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
          </svg>
        )}
        <span>
          {status === "copied"
            ? copy.copied
            : status === "error"
              ? copy.copyFailed
              : label}
        </span>
      </button>
      <span className="sr-only" aria-live="polite">
        {status === "copied"
          ? copy.copiedAnnouncement
          : status === "error"
            ? copy.copyFailedAnnouncement
            : ""}
      </span>
    </div>
  );
}
