import {
  PROGRAMS,
  getProgramBySlug,
  type AssistanceProgram,
  type ProgramGroup,
} from "@/data/programs";
import type { Language } from "@/lib/language";

interface GroupText {
  title: string;
  /** One sentence for search engines and link previews. */
  summary: string;
  /** Plain-language explanation at the top of the group page. */
  explanation: string;
  /** The one thing to check before preparing documents. */
  checkFirst: string;
}

export interface ProgramGroupInfo {
  slug: string;
  group: ProgramGroup;
  number: string;
  text: Record<Language, GroupText>;
}

export const PROGRAM_GROUPS: readonly ProgramGroupInfo[] = [
  {
    slug: "national-programs",
    group: "national",
    number: "01",
    text: {
      en: {
        title: "National Healthcare Programs",
        summary:
          "Help with hospital bills, lab tests, medicines, and checkups from DOH, PCSO, DSWD, and PhilHealth.",
        explanation:
          "These programs are run by national government agencies and funded by taxes. Each one has its own documents and its own way to apply, so compare them here before you line up.",
        checkFirst:
          "Ask your hospital or clinic if it is a partner of the program you choose.",
      },
      fil: {
        title: "Mga Pambansang Programang Pangkalusugan",
        summary:
          "Tulong sa bayarin sa ospital, laboratoryo, gamot, at checkup mula sa DOH, PCSO, DSWD, at PhilHealth.",
        explanation:
          "Pinapatakbo ng mga pambansang ahensya ng gobyerno ang mga programang ito at pinopondohan ng buwis. May sariling dokumento at paraan ng pag-apply ang bawat isa, kaya ihambing muna dito bago pumila.",
        checkFirst:
          "Itanong sa ospital o klinika kung partner ito ng programang pipiliin mo.",
      },
    },
  },
  {
    slug: "guarantee-letters",
    group: "guarantee-letter",
    number: "02",
    text: {
      en: {
        title: "Senate & Congressional Guarantee Letters",
        summary:
          "Letters from public offices that help pay a hospital bill, requested by email, Viber, courier, or in person.",
        explanation:
          "A Guarantee Letter (GL) is a letter from a public office telling the hospital it will help pay part of the bill. You do not receive cash. You present the letter at the hospital billing desk.",
        checkFirst:
          "Ask the hospital billing or social service desk if it accepts a Guarantee Letter from the office you choose.",
      },
      fil: {
        title: "Guarantee Letter mula sa Senado at Kongreso",
        summary:
          "Mga liham mula sa mga opisina ng gobyerno na tumutulong magbayad sa ospital. Puwedeng hilingin sa email, Viber, courier, o nang personal.",
        explanation:
          "Ang Guarantee Letter (GL) ay liham mula sa opisina ng gobyerno na nagsasabi sa ospital na tutulong itong magbayad ng bahagi ng bayarin. Hindi ito cash. Ipapakita mo ang liham sa billing desk ng ospital.",
        checkFirst:
          "Itanong sa billing o social service desk ng ospital kung tumatanggap ito ng Guarantee Letter mula sa opisinang pipiliin mo.",
      },
    },
  },
];

export const GROUP_PAGE_COPY: Record<
  Language,
  {
    back: string;
    checkFirst: string;
    howToSubmit: string;
    documents: string;
    openProgram: string;
    languageNote: string | null;
  }
> = {
  en: {
    back: "Back to search",
    checkFirst: "Check first",
    howToSubmit: "How to submit",
    documents: "Documents to prepare",
    openProgram: "See the checklist and steps",
    languageNote: null,
  },
  fil: {
    back: "Bumalik sa paghahanap",
    checkFirst: "Alamin muna",
    howToSubmit: "Paano magsumite",
    documents: "Mga dokumentong ihahanda",
    openProgram: "Tingnan ang checklist at mga hakbang",
    languageNote:
      "Nasa Ingles ang pangalan ng mga dokumento dahil ganito ang hinihingi ng mga opisina.",
  },
};

export function getGroupPath(info: ProgramGroupInfo): string {
  return `/assistance/${info.slug}`;
}

/** Every page except the 404 page follows the language toggle. */
export function isTranslatedPath(pathname: string): boolean {
  const programSlug = /^\/programs\/([^/]+)$/.exec(pathname)?.[1];
  return (
    pathname === "/" ||
    (programSlug !== undefined && getProgramBySlug(programSlug) !== undefined) ||
    PROGRAM_GROUPS.some((info) => getGroupPath(info) === pathname)
  );
}

export function getGroupBySlug(slug: string): ProgramGroupInfo | undefined {
  return PROGRAM_GROUPS.find((info) => info.slug === slug);
}

export function getGroupPrograms(group: ProgramGroup): AssistanceProgram[] {
  return PROGRAMS.filter((program) => program.group === group);
}
