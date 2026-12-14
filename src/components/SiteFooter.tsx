"use client";

import { usePathname } from "next/navigation";
import { BrandMark } from "@/components/BrandMark";
import { LANDING_COPY } from "@/data/landing-copy";
import { isTranslatedPath } from "@/data/program-groups";
import { useLanguage, type Language } from "@/lib/language";

const TEAM = [
  "Joshua Emmanuel M. Halili",
  "Enosh G. Sagmit",
  "Prince William M. Tan",
  "Charles Dwayne R. Viray",
];

function FooterContent({ language }: { language: Language }) {
  const copy = LANDING_COPY[language];

  return (
    <div className="grid grid-cols-1 gap-10 text-base leading-relaxed text-ink-soft sm:grid-cols-2 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-12">
      <div className="sm:col-span-2 md:col-span-1">
        <div className="flex flex-wrap items-center gap-4">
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
            <li key={name} className="md:whitespace-nowrap">{name}</li>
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

export function PageFooter({ language }: { language: Language }) {
  return (
    <footer className="bg-paper">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-8 sm:py-16 lg:px-12">
        <FooterContent language={language} />
      </div>
    </footer>
  );
}

/** The 404 page is English only, so its footer is too. */
export function SiteFooter() {
  const language = useLanguage();
  return (
    <PageFooter language={isTranslatedPath(usePathname()) ? language : "en"} />
  );
}
