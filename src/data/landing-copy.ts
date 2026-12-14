import type { AssistanceProgram, QuickFilterId } from "@/data/programs";
import type { Language } from "@/lib/language";

interface LandingCopy {
  headline: string;
  support: string;
  searchLabel: string;
  clear: string;
  matchesLabel: string;
  seeAll: (count: number) => string;
  noMatch: (query: string) => string;
  noMatchHint: string;
  /** \u2060 keeps “abot-kamay” on one line. */
  reachHeading: string;
  reachBody: string;
  seeRequirements: string;
  filters: Record<QuickFilterId, string>;
  /** One plain sentence under each filter name. */
  filterDetails: Record<QuickFilterId, string>;
  programCount: (count: number) => string;
  showing: (count: number, query: string) => string;
  detailLanguageNote: string | null;
  emptyHeading: string;
  emptyBody: string;
  showAll: string;
  footerAbout: string;
  footerTeam: string;
  footerCheckHeading: string;
  footerCheck: string;
}

export const LANDING_COPY: Record<Language, LandingCopy> = {
  en: {
    headline: "Finding medical assistance shouldn’t be difficult.",
    support:
      "Discover government healthcare assistance, understand what you need, and find where to start. All in one place.",
    searchLabel: "What medical assistance are you looking for?",
    clear: "Clear",
    matchesLabel: "Matching programs",
    seeAll: (count) =>
      count === 1 ? "See the matching program" : `See all ${count} matches`,
    noMatch: (query) => `No program matches “${query}”.`,
    noMatchHint: 
      "Try “hospital bill”, “medicines”, “dialysis”, or an agency name like PCSO.",
    reachHeading: "Help is closer than you think.",
    reachBody:
      "The government can help with medical costs, but the rules are spread across many offices. Choose a category to see the programs and what to prepare before you line up.",
    seeRequirements: "See requirements",
    filters: {
      all: "All Programs",
      national: "National Agencies",
      "guarantee-letter": "Senate & Congressional GLs",
      "online-email-viber": "Online / Email / Viber",
      "walk-in-courier": "Walk-In / Courier",
    },
    filterDetails: {
      all: "Every national program and Guarantee Letter office in this guide.",
      national:
        "DOH, PCSO, DSWD, and PhilHealth help with hospital bills, lab tests, medicines, and checkups.",
      "guarantee-letter":
        "Letters from public offices telling the hospital they will help pay part of the bill.",
      "online-email-viber":
        "Send your documents from your phone or computer.",
      "walk-in-courier":
        "Bring your documents to an office, or send them by courier.",
    },
    programCount: (count) => (count === 1 ? "1 program" : `${count} programs`),
    showing: (count, query) => {
      const programs =
        count === 1
          ? "1 medical assistance program"
          : `${count} medical assistance programs`;
      return query
        ? `Showing ${programs} matching “${query}”`
        : `Showing ${programs}`;
    },
    detailLanguageNote: null,
    emptyHeading: "No matching assistance programs found",
    emptyBody:
      "Try another keyword like “hospital bill”, “Viber”, “email”, or “LBC”, or show every program.",
    showAll: "Show all programs",
    footerAbout:
      "Plain-language public guide to tax-funded Philippine government medical assistance. No login required.",
    footerTeam: "Our team",
    footerCheckHeading: "Before you go",
    footerCheck:
      "Always confirm final document rules at the hospital social service desk or official .gov.ph agency portal.",
  },
  fil: {
    headline: "Hindi dapat mahirap humanap ng tulong medikal.",
    support:
      "Tuklasin ang tulong medikal mula sa gobyerno, alamin ang mga kailangan mo, at kung saan magsisimula. Lahat sa iisang lugar.",
    searchLabel: "Anong tulong medikal ang hinahanap mo?",
    clear: "Burahin",
    matchesLabel: "Mga tugmang programa",
    seeAll: (count) =>
      count === 1
        ? "Tingnan ang tugmang programa"
        : `Tingnan ang lahat ng ${count} tugma`,
    noMatch: (query) => `Walang programang tugma sa “${query}”.`,
    noMatchHint:
      "Subukan ang “bayarin sa ospital”, “gamot”, “dialysis”, o ang pangalan ng ahensya tulad ng PCSO.",
    reachHeading: "Mas malapit ang tulong kaysa sa inaakala mo.",
    reachBody:
      "May tulong ang gobyerno para sa gastusing medikal, pero nakakalat sa maraming opisina ang mga patakaran. Pumili ng kategorya para makita ang mga programa at kung ano ang ihahanda bago pumila.",
    seeRequirements: "Tingnan ang mga kailangan",
    filters: {
      all: "Lahat ng Programa",
      national: "Pambansang Ahensya",
      "guarantee-letter": "GL ng Senado at Kongreso",
      "online-email-viber": "Online / Email / Viber",
      "walk-in-courier": "Walk-In / Courier",
    },
    filterDetails: {
      all: "Lahat ng pambansang programa at opisinang nagbibigay ng Guarantee Letter sa gabay na ito.",
      national:
        "Tumutulong ang DOH, PCSO, DSWD, at PhilHealth sa bayarin sa ospital, laboratoryo, gamot, at checkup.",
      "guarantee-letter":
        "Mga liham mula sa opisina ng gobyerno na nagsasabi sa ospital na tutulong silang magbayad ng bahagi ng bayarin.",
      "online-email-viber":
        "Ipadala ang mga dokumento gamit ang iyong telepono o computer.",
      "walk-in-courier":
        "Dalhin ang mga dokumento sa opisina, o ipadala sa courier.",
    },
    programCount: (count) => `${count} programa`,
    showing: (count, query) =>
      query
        ? `${count} programa ng tulong medikal ang tugma sa “${query}”`
        : `${count} programa ng tulong medikal`,
    detailLanguageNote: "Nasa Ingles pa ang buong detalye ng bawat programa.",
    emptyHeading: "Walang nahanap na tugmang programa",
    emptyBody:
      "Sumubok ng ibang salita tulad ng “ospital”, “Viber”, “email”, o “LBC”, o ipakita ang lahat ng programa.",
    showAll: "Ipakita ang lahat ng programa",
    footerAbout:
      "Gabay ng publiko sa tulong medikal ng gobyerno ng Pilipinas na pinopondohan ng buwis. Hindi kailangang mag-login.",
    footerTeam: "Ang aming koponan",
    footerCheckHeading: "Bago ka pumunta",
    footerCheck:
      "Laging kumpirmahin ang mga kailangang dokumento sa social service desk ng ospital o sa opisyal na .gov.ph portal ng ahensya.",
  },
};

/** Filipino card text. Contact details and official names always come from programs.ts. */
const FILIPINO_PROGRAM_TEXT: Record<
  string,
  { title: string; summary: string }
> = {
  "doh-maifip": {
    title: "Bayarin sa Ospital, Laboratoryo, at Gamot",
    summary:
      "Sinasagot ang bayarin sa ospital, laboratoryo, procedure, at gamot sa mga Malasakit Center at partner na ospital ng DOH.",
  },
  "pcso-map": {
    title: "Tulong sa Pagkaka-ospital, Dialysis, at Gamutan sa Cancer",
    summary:
      "Nagbibigay ng Guarantee Letter para sa pagkaka-ospital, dialysis, chemotherapy, at laboratoryo sa online portal.",
  },
  "dswd-aics": {
    title: "Agarang Tulong Medikal, Laboratoryo, at Gamot",
    summary:
      "Nag-aalok ng Guarantee Letter o tulong-pinansyal para sa agarang bayarin sa ospital, laboratoryo, at gamot.",
  },
  "philhealth-konsulta": {
    title: "Libreng Checkup, Laboratoryo, at Pangunahing Gamot",
    summary:
      "Libreng konsultasyon, piling laboratoryo, at pangunahing gamot sa mga accredited na klinika.",
  },
  "sen-joel-villanueva": {
    title: "Guarantee Letter sa Bayarin sa Ospital sa Viber",
    summary:
      "Nagbibigay ng Guarantee Letter kapag ipinadala sa Viber ang detalye ng pasyente at litrato ng mga dokumento.",
  },
  "sen-bong-go": {
    title: "Guarantee Letter sa Ospital at Gamutan (Email o Courier)",
    summary:
      "Nagbibigay ng Guarantee Letter sa email, courier (LBC/JRS/J&T), o Senate PAC Dropbox.",
  },
  "cong-carlos-bolilia": {
    title: "Guarantee Letter mula sa Inyong Distrito",
    summary:
      "Walk-in na pagkuha ng Guarantee Letter sa opisina ng inyong kongresista sa distrito.",
  },
  "sen-chiz-escudero": {
    title: "Guarantee Letter sa Ospital at Procedure sa Email",
    summary: "Tumatanggap ng karaniwang hiling para sa Guarantee Letter sa email.",
  },
  "sen-raffy-tulfo": {
    title: "Guarantee Letter sa Ospital at Gamutan sa Email",
    summary:
      "Nagpoproseso ng karaniwang hiling para sa Guarantee Letter na ipinadala sa email.",
  },
  "sen-tito-sotto": {
    title: "Guarantee Letter para sa Tulong Medikal sa Email",
    summary:
      "Tumatanggap ng karaniwang hiling para sa Guarantee Letter sa email nito para sa tulong.",
  },
  "sen-win-gatchalian": {
    title: "Guarantee Letter sa Gamutan at Ospital sa Email",
    summary:
      "Nagpoproseso ng karaniwang hiling para sa Guarantee Letter na ipinadala sa email.",
  },
  "office-of-the-president": {
    title: "Guarantee Letter mula sa Pangulo sa Koreo o Courier",
    summary:
      "Tumatanggap ng mga dokumento para sa Guarantee Letter sa koreo o courier (LBC) sa Malacañang Complex.",
  },
};

export function getProgramText(
  program: AssistanceProgram,
  language: Language
): { title: string; summary: string } {
  const filipino =
    language === "fil" ? FILIPINO_PROGRAM_TEXT[program.slug] : undefined;
  return (
    filipino ?? { title: program.plainTitle, summary: program.oneLineSummary }
  );
}
