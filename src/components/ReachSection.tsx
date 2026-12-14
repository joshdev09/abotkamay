import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import reachingHand from "@/assets/reaching-hand.webp";
import { ArrowIcon } from "@/components/ArrowIcon";
import { LANDING_COPY } from "@/data/landing-copy";
import {
  QUICK_FILTERS,
  type AssistanceProgram,
  type QuickFilterId,
} from "@/data/programs";
import type { Language } from "@/lib/language";
import { matchesFilter } from "@/lib/search";

const CATEGORIES = QUICK_FILTERS.filter(({ id }) => id !== "all");

/**
 * The four ways into the directory. Choosing a row goes to its program cards.
 * The hand reaches in as the visitor scrolls, then points at the row in use.
 */
export function ReachSection({
  programs,
  language,
  onSelect,
}: {
  programs: AssistanceProgram[];
  language: Language;
  onSelect: (filter: QuickFilterId) => void;
}) {
  const copy = LANDING_COPY[language];
  const handRef = useRef<HTMLDivElement>(null);
  const [handOffset, setHandOffset] = useState(0);

  // Both offsets are measured from the section, so the hand's own movement does not count.
  const pointAt = (row: HTMLElement) => {
    const hand = handRef.current;
    if (hand) {
      const rowCenter = row.offsetTop + row.offsetHeight / 2;
      const handCenter = hand.offsetTop + hand.offsetHeight / 2;
      setHandOffset(Math.round(rowCenter - handCenter));
    }
  };

  return (
    <section
      aria-labelledby="reach-heading"
      className="relative grid grid-cols-1 content-start items-start gap-10 overflow-x-clip bg-white py-16 md:min-h-[min(100svh,56rem)] md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-12 md:py-24 lg:gap-16"
    >
      <div
        ref={handRef}
        className="reach-hand w-4/5 max-w-[40rem] md:mt-64 md:w-full"
      >
        <Image
          src={reachingHand}
          alt=""
          sizes="(min-width: 768px) 40vw, 80vw"
          style={{ "--hand-offset": `${handOffset}px` } as CSSProperties}
          className="h-auto w-full transition-transform duration-500 ease-out md:motion-safe:translate-y-(--hand-offset)"
        />
      </div>

      <div className="px-4 sm:px-8 md:pl-0 lg:pr-12">
        <h2
          id="reach-heading"
          className="max-w-[18ch] font-display text-[2rem] leading-[1.1] tracking-[-0.01em] text-balance text-ink sm:text-[2.75rem]"
        >
          {copy.reachHeading}
        </h2>
        <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-ink-soft">
          {copy.reachBody}
        </p>

        <ul className="mt-8 max-w-2xl divide-y divide-ink/15 border-y border-ink/15">
          {CATEGORIES.map(({ id }) => (
            <li
              key={id}
              onPointerEnter={(event) => pointAt(event.currentTarget)}
              onFocus={(event) => pointAt(event.currentTarget)}
            >
              {/* The positioned row is inside the list item so the button can cover all of it. */}
              <div className="group relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-3 py-5 sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:gap-x-5">
                <div className="sm:pr-10 md:pr-4 lg:pr-12">
                  <h3 className="text-xl leading-snug font-medium text-ink">
                    <button
                      type="button"
                      onClick={() => onSelect(id)}
                      className="cursor-pointer text-left transition-colors duration-200 group-hover:text-primary after:absolute after:inset-0"
                    >
                      {copy.filters[id]}
                    </button>
                  </h3>
                  <p className="mt-1 text-base leading-relaxed text-ink-soft">
                    {copy.filterDetails[id]}
                  </p>
                </div>
                <span className="row-start-2 text-base font-medium whitespace-nowrap text-ink-soft sm:row-start-auto sm:font-normal">
                  {copy.programCount(
                    programs.filter((program) => matchesFilter(program, id))
                      .length
                  )}
                </span>
                <ArrowIcon />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
