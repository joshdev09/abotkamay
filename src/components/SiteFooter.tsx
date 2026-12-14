"use client";

import { usePathname } from "next/navigation";
import { BrandMark } from "@/components/BrandMark";
import { LANDING_COPY } from "@/data/landing-copy";
import { isTranslatedPath } from "@/data/program-groups";
import { useLanguage, type Language } from "@/lib/language";

const TEAM = ["Charles Viray", "Enosh Sagmit", "Prince Tan", "Shua Halili"];

function FooterContent({ language }: { language: Language }) {
  const copy = LANDING_COPY[language];

  return (
    <div className="grid gap-10 text-base leading-relaxed text-ink-soft sm:grid-cols-2 md:grid-cols-[minmax(0,5fr)_minmax(0,3fr)_minmax(0,5fr)] md:gap-12">
      <div className="sm:col-span-2 md:col-span-1">
        <div className="flex items-center gap-4">
          <BrandMark className="h-16 w-16 shrink-0" />
          <p className="font-display text-2xl leading-none text-ink">
            AbotKamay
          </p>
        </div>
        <p className="mt-5 max-w-[36ch]">{copy.footerAbout}</p>
      </div>

      <div>
        <h2 className="font-medium text-ink">{copy.footerTeam}</h2>
        <ul className="mt-3 space-y-2">
          {TEAM.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>

      <div>
        <h2 className="font-medium text-ink">{copy.footerCheckHeading}</h2>
        <p className="mt-3 max-w-[44ch]">{copy.footerCheck}</p>
      </div>
    </div>
  );
}

/** Footer for program pages and the 404 page, which are English only. */
export function StandardFooter() {
  return (
    <footer className="mt-12 border-t border-ink/15 bg-white">
      <div className="mx-auto w-full max-w-4xl px-4 py-12 sm:px-6">
        <FooterContent language="en" />
      </div>
    </footer>
  );
}

function LandingFooter() {
  const language = useLanguage();

  return (
    <footer className="bg-paper">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-8 sm:py-16 lg:px-12">
        <FooterContent language={language} />
      </div>
    </footer>
  );
}

export function SiteFooter() {
  return isTranslatedPath(usePathname()) ? <LandingFooter /> : <StandardFooter />;
}
