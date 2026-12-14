import type { AssistanceProgram, QuickFilterId } from "@/data/programs";

/** Everyday Filipino and English words mapped to the wording used in the program data. */
const ALIASES: Record<string, string> = {
  bayad: "bill",
  bayarin: "bill",
  chemo: "chemotherapy",
  dialisis: "dialysis",
  gamot: "medicine",
  kanser: "cancer",
  kemo: "chemotherapy",
  konsultasyon: "consultation",
  laboratoryo: "lab",
  laboratory: "lab",
  libre: "free",
  medikal: "medical",
  medication: "medicine",
  opera: "procedure",
  operasyon: "procedure",
  operation: "procedure",
  ospital: "hospital",
  pera: "cash",
  senador: "senator",
  surgery: "procedure",
};

const FILLER_WORDS = new Set(
  (
    "a an and are assistance at can do find for from get help how i in is looking me my need " +
    "needs of on or our pay paying please the to want we where with " +
    "ako akong ang ano at kailangan ko kong may mga na namin ng ngayon paano pang para po sa saan tulong yung"
  ).split(" ")
);

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .trim();
}

function toWords(text: string): string[] {
  return normalize(text)
    .replace(/-/g, "")
    .split(/[^a-z0-9@.]+/)
    .filter(Boolean);
}

function getSearchableFields(program: AssistanceProgram): string[] {
  return [
    program.plainTitle,
    program.agencyName,
    program.officialFullName,
    program.oneLineSummary,
    program.channel,
    program.channelSummary,
    ...program.contacts.map((contact) => `${contact.label} ${contact.value}`),
    ...program.searchKeywords,
  ];
}

function toSearchTerms(query: string): string[] {
  return toWords(query)
    .filter((word) => !FILLER_WORDS.has(word))
    .map((word) => ALIASES[word] ?? word)
    .map((word) => (word.length > 3 ? word.replace(/s$/, "") : word));
}

/**
 * Exact phrases win. When nothing contains the whole phrase (people type
 * sentences, and they type in Filipino), fall back to the programs that match
 * the most individual words.
 */
export function searchPrograms(
  programs: AssistanceProgram[],
  query: string
): AssistanceProgram[] {
  const phrase = normalize(query);
  if (!phrase) {
    return programs;
  }

  const phraseMatches = programs.filter((program) =>
    getSearchableFields(program).some((field) =>
      normalize(field).includes(phrase)
    )
  );
  if (phraseMatches.length > 0) {
    return phraseMatches;
  }

  const terms = toSearchTerms(query);
  if (terms.length === 0) {
    // Only filler such as "tulong" or "I need help": show everything.
    return toWords(query).length > 0 ? programs : [];
  }

  const scores = programs.map((program) => {
    const words = getSearchableFields(program).flatMap(toWords);
    return terms.filter((term) => words.some((word) => word.startsWith(term)))
      .length;
  });
  const best = Math.max(...scores);
  return best === 0
    ? []
    : programs.filter((_, index) => scores[index] === best);
}

export function matchesFilter(
  program: AssistanceProgram,
  filterId: QuickFilterId
): boolean {
  switch (filterId) {
    case "all":
      return true;
    case "national":
      return program.group === "national";
    case "guarantee-letter":
      return program.group === "guarantee-letter";
    case "online-email-viber":
      return program.filterChannels.includes("online-email-viber");
    case "walk-in-courier":
      return program.filterChannels.includes("walk-in-courier");
  }
}
