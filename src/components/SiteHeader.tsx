"use client";

import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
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
          className={`relative min-h-12 cursor-pointer rounded-full px-2.5 text-base font-medium min-[22.5rem]:px-3 transition-colors duration-200 sm:px-4 ${
            language === id ? "text-ink" : "text-ink-soft hover:text-ink"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

/** The 404 page is English only, so it has no language switch. */
export function PageHeader({ showLanguages }: { showLanguages: boolean }) {
  const { atTop, hidden } = useScrollHeader();

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[translate,background-color] duration-300 ease-out has-[:focus-visible]:translate-y-0 ${
        hidden ? "-translate-y-full" : "translate-y-0"
      } ${atTop ? "bg-transparent" : "bg-paper"}`}
    >
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-x-3 px-4 py-2 sm:px-8 sm:py-4 lg:px-12">
        <Link
          href="/"
          className="inline-flex min-h-12 items-center gap-2.5 rounded-lg font-display text-[1.375rem] leading-none whitespace-nowrap text-ink transition-colors duration-200 hover:text-primary sm:gap-3 sm:text-2xl"
        >
          <BrandMark className="h-7 shrink-0 sm:h-8" />
          {/* Small phones show only the hands, so the language switch fits beside them. */}
          <span className="max-[27.5rem]:sr-only">AbotKamay</span>
        </Link>
        {showLanguages && <LanguageToggle />}
      </div>
    </header>
  );
}

export function SiteHeader() {
  return <PageHeader showLanguages={isTranslatedPath(usePathname())} />;
}
