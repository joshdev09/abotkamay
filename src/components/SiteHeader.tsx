"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { isTranslatedPath } from "@/data/program-groups";
import { setLanguage, useLanguage, type Language } from "@/lib/language";

const LANGUAGES: ReadonlyArray<{ id: Language; label: string }> = [
  { id: "en", label: "English" },
  { id: "fil", label: "Filipino" },
];

/** Ignore tiny scroll jitters (touch bounce, momentum) before hiding or revealing. */
const SCROLL_THRESHOLD = 8;
const TOP_ZONE = 24;

function useScrollHeader() {
  const [atTop, setAtTop] = useState(true);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = Math.max(0, window.scrollY);
      setAtTop(y < TOP_ZONE);
      if (y < TOP_ZONE) {
        setHidden(false);
        lastY = y;
      } else if (Math.abs(y - lastY) > SCROLL_THRESHOLD) {
        setHidden(y > lastY);
        lastY = y;
      }
    };
    const handleScroll = () => {
      if (!frame) {
        frame = requestAnimationFrame(update);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return { atTop, hidden };
}

function LanguageToggle() {
  const language = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language / Wika"
      className="relative grid grid-cols-2 rounded-full"
    >
      <span
        aria-hidden="true"
        className={`absolute inset-y-1 left-0 w-1/2 rounded-full bg-sky transition-transform duration-300 ease-out ${
          language === "fil" ? "translate-x-full" : ""
        }`}
      />
      {LANGUAGES.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          lang={id}
          aria-pressed={language === id}
          onClick={() => setLanguage(id)}
          className={`relative min-h-12 cursor-pointer rounded-full px-3 text-[0.9375rem] font-medium transition-colors duration-200 sm:px-4 ${
            language === id ? "text-ink" : "text-ink-soft hover:text-ink"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

function LandingHeader() {
  const { atTop, hidden } = useScrollHeader();

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[translate,background-color] duration-300 ease-out has-[:focus-visible]:translate-y-0 ${
        hidden ? "-translate-y-full" : "translate-y-0"
      } ${atTop ? "bg-transparent" : "bg-paper"}`}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-8 sm:py-4 lg:px-12">
        <Link
          href="/"
          className="inline-flex min-h-12 items-center rounded-lg font-display text-[1.375rem] leading-none whitespace-nowrap text-ink transition-colors duration-200 hover:text-primary sm:text-2xl"
        >
          AbotKamay 
        </Link>
        <LanguageToggle />
      </div>
    </header>
  );
}

/** Header for program pages and the 404 page, which are English only. */
export function StandardHeader() {
  return (
    <header className="border-b border-ink/15 bg-white">
      <div className="mx-auto flex w-full max-w-4xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="inline-flex min-h-12 items-center gap-2.5 rounded-lg px-2 py-1 text-lg font-bold tracking-tight text-ink hover:text-primary sm:text-xl"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-white"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <path d="M12 5v14" />
              <path d="M5 12h14" />
            </svg>
          </span>
          <span>AbotKamay PH</span>
        </Link>

        <div
          aria-label="Current language: English"
          className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-ink/25 bg-background px-3.5 py-1.5 text-sm font-medium text-ink-soft"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4 text-primary"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
            <path d="M2 12h20" />
          </svg>
          <span>English</span>
        </div>
      </div>
    </header>
  );
}

export function SiteHeader() {
  return isTranslatedPath(usePathname()) ? <LandingHeader /> : <StandardHeader />;
}
