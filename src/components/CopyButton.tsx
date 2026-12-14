"use client";

import { useEffect, useState } from "react";

interface CopyButtonProps {
  textToCopy: string;
  label: string;
  copiedLabel?: string;
  onCopied?: () => void;
}

export function CopyButton({
  textToCopy,
  label,
  copiedLabel = "Copied!",
  onCopied,
}: CopyButtonProps) {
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
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(textToCopy);
        setStatus("copied");
        onCopied?.();
        return;
      }

      const textarea = document.createElement("textarea");
      textarea.value = textToCopy;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      const succeeded = document.execCommand("copy");
      document.body.removeChild(textarea);
      setStatus(succeeded ? "copied" : "error");
      if (succeeded) onCopied?.();
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={handleCopy}
        className={`inline-flex min-h-12 min-w-12 items-center justify-center gap-2 rounded-xl border-2 px-4 py-2.5 text-sm font-semibold transition-colors sm:text-base ${
          status === "copied"
            ? "border-brand bg-brand text-white"
            : "border-brand bg-white text-brand-ink hover:bg-brand-tint"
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
            ? copiedLabel
            : status === "error"
              ? "Select & Copy Text"
              : label}
        </span>
      </button>
      <span className="sr-only" aria-live="polite">
        {status === "copied"
          ? `${copiedLabel} Copied to clipboard.`
          : status === "error"
            ? "Could not copy automatically. Please copy manually."
            : ""}
      </span>
    </div>
  );
}
