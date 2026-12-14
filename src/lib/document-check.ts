import type { PreCheckDocument, PreCheckRule } from "@/data/programs";

/** "clear" is never a guarantee: only the office can accept a document. */
export type CheckStatus = "clear" | "review" | "issue";

export type DetailId =
  | "diagnosis"
  | "license"
  | "barangay"
  | "indigency"
  | "amount";

/** Things a photo reader cannot confirm, so people are asked to look themselves. */
export type HandCheckId = "signature" | "names";

export type DateFinding =
  | { state: "missing" }
  /** Several dates and nothing that says which one is the issue date. */
  | { state: "unclear"; dates: Date[] }
  | {
      state: "found";
      date: Date;
      /** The other reading, when the age is ambiguous. */
      alternative: Date | null;
      age:
        | "within"
        /** Older than the limit this program states. */
        | "over-limit"
        /** Older than three months, but this program states no limit. */
        | "old"
        | "future"
        /** 05/11/2026 could be May or November, and the answer depends on it. */
        | "ambiguous";
      /** Last day the document meets the program's stated limit. */
      usableUntil: Date | null;
    };

export interface CheckResult {
  status: CheckStatus;
  readable: boolean;
  /** False when nothing in the text says it is the expected kind of document. */
  recognized: boolean;
  date: DateFinding;
  details: Array<{ id: DetailId; found: boolean }>;
  handChecks: HandCheckId[];
}

/** With no stated limit, documents older than this are worth asking about. */
export const ASK_ABOUT_AGE_MONTHS = 3;

const MIN_CONFIDENCE = 55;
const MIN_LETTERS = 40;

const DOCUMENTS: Record<
  PreCheckDocument,
  {
    title: RegExp;
    details: Partial<Record<DetailId, RegExp>>;
    handChecks: HandCheckId[];
  }
> = {
  medical: {
    title: /medical\s+(certificate|abstract)|clinical\s+(abstract|summary)|medico/i,
    details: {
      diagnosis: /diagnos[ie]s|impression|assessment/i,
      license:
        /\b(prc|lic(en[sc]e)?|reg(istration)?)\b[^\n\d]{0,20}\d{5,7}\b/i,
    },
    handChecks: ["signature", "names"],
  },
  indigency: {
    title: /indigen[ct]|katibayan|sertipiko|pagpapatunay/i,
    details: {
      barangay: /\b(barangay|brgy)\b/i,
      indigency: /indigen|maralita|mahirap|kapos|low[\s-]income/i,
    },
    handChecks: ["signature", "names"],
  },
  bill: {
    title: /statement\s+of\s+account|\bsoa\b|billing|hospital\s+bill|quotation/i,
    details: {
      amount:
        /\b(total|balance|amount|due|payable)\b[^\n]{0,40}?\d[\d,]*(\.\d{2})?\b/i,
    },
    handChecks: ["names"],
  },
};

/* ---------- Dates ---------- */

const MONTH_NAMES = [
  ["january", "enero"],
  ["february", "pebrero"],
  ["march", "marso"],
  ["april", "abril"],
  ["may", "mayo"],
  ["june", "hunyo"],
  ["july", "hulyo"],
  ["august", "agosto"],
  ["september", "setyembre"],
  ["october", "oktubre"],
  ["november", "nobyembre"],
  ["december", "disyembre"],
];

/** Accepts full names and shortened ones of three letters or more. */
function parseMonth(text: string): number {
  const word = text.toLowerCase();
  if (word === "sept") {
    return 9;
  }
  return word.length < 3
    ? 0
    : MONTH_NAMES.findIndex((names) =>
        names.some((name) => name.startsWith(word))
      ) + 1;
}

function makeDate(year: number, month: number, day: number): Date | null {
  const fullYear = year < 100 ? 2000 + year : year;
  const date = new Date(fullYear, month - 1, day);
  return fullYear >= 1900 &&
    fullYear < 2100 &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
    ? date
    : null;
}

interface FoundDate {
  date: Date;
  /** The other reading of a date such as 05/11/2026. */
  alternative: Date | null;
  role: "issue" | "other" | "unlabeled";
}

// November 5, 2026
const MONTH_FIRST_DATE =
  /\b([a-z]{3,10})\.?\s+(\d{1,2})(?:st|nd|rd|th)?[\s,.]+((?:19|20)\d{2})\b/gi;
// 5 November 2026, 5th day of November, 2026, ika-5 ng Nobyembre 2026
const DAY_FIRST_DATE =
  /\b(?:ika-?\s?)?(\d{1,2})(?:st|nd|rd|th)?\s+(?:day\s+of\s+|(?:na\s+)?araw\s+ng\s+|of\s+|ng\s+)?([a-z]{3,10})\.?[\s,]+(?:taong\s+)?((?:19|20)\d{2})\b/gi;
const ISO_DATE = /\b((?:19|20)\d{2})[-/.](\d{1,2})[-/.](\d{1,2})\b/g;
const NUMBER_DATE = /\b(\d{1,2})\s?[-/.]\s?(\d{1,2})\s?[-/.]\s?((?:19|20)\d{2}|\d{2})\b/g;

/* The label nearest before a date says what the date is for. */
const DATE_LABELS: Array<{ role: "issue" | "other"; pattern: RegExp }> = [
  {
    role: "other",
    pattern:
      /birth|born|\bdob\b|kapanganakan|ipinanganak|admi(t|ssion)|discharge|confine|expir|valid\s+(until|thru)|follow[\s-]?up|cedula|community\s+tax|\bctc\b|\bo\.?r\.?\s+(no|#)|receipt|examined|consult|seen\b/gi,
  },
  {
    role: "issue",
    pattern:
      /issued|date\s+of\s+issu|given\s+this|signed\s+this|inilabas|ibinigay|ipinagkaloob|nilagdaan|statement\s+date|billing\s+date|bill\s+date|quotation\s+date|date\s+(printed|prepared)|as\s+of\b/gi,
  },
];
const LABEL_REACH = 70;
const OTHER_DATE_WORDS =
  /^(birth|due|admission|discharge|confinement|expiry|expiration|visit|consultation|surgery)$/i;

function getRole(text: string, index: number): FoundDate["role"] {
  const before = text.slice(Math.max(0, index - LABEL_REACH), index);

  // Most forms label the issue date with a plain "Date:", unlike "Due date:".
  const plainLabel = /([a-z]*)[^\S\n]*\b(?:date|petsa)\s*[:.]\s*$/i.exec(before);
  if (plainLabel && !OTHER_DATE_WORDS.test(plainLabel[1])) {
    return "issue";
  }

  let role: FoundDate["role"] = "unlabeled";
  let nearest = -1;

  for (const { role: labelRole, pattern } of DATE_LABELS) {
    for (const match of before.matchAll(pattern)) {
      if (match.index > nearest) {
        nearest = match.index;
        role = labelRole;
      }
    }
  }

  // "CTC No. 123 issued on January 5, 2026" dates the tax certificate instead.
  if (role === "issue" && /cedula|community\s+tax|\bctc\b|receipt/i.test(before)) {
    return "other";
  }
  return role;
}

export function findDates(text: string): FoundDate[] {
  const found = new Map<number, FoundDate>();
  const add = (index: number, date: Date | null, alternative: Date | null = null) => {
    if (date) {
      found.set(index, { date, alternative, role: getRole(text, index) });
    }
  };

  for (const match of text.matchAll(MONTH_FIRST_DATE)) {
    const [, month, day, year] = match;
    add(match.index, makeDate(Number(year), parseMonth(month), Number(day)));
  }
  for (const match of text.matchAll(DAY_FIRST_DATE)) {
    const [, day, month, year] = match;
    add(match.index, makeDate(Number(year), parseMonth(month), Number(day)));
  }
  for (const match of text.matchAll(ISO_DATE)) {
    add(match.index, makeDate(Number(match[1]), Number(match[2]), Number(match[3])));
  }
  for (const match of text.matchAll(NUMBER_DATE)) {
    const [first, second, year] = match.slice(1).map(Number);
    // Philippine forms mostly write the month first.
    const monthFirst = makeDate(year, first, second);
    const dayFirst = first === second ? null : makeDate(year, second, first);
    add(match.index, monthFirst ?? dayFirst, monthFirst ? dayFirst : null);
  }

  return [...found.values()];
}

/** Moves by whole months and stays in the month: 31 May minus 3 is 28 February. */
function addMonths(date: Date, months: number): Date {
  const lastDay = new Date(
    date.getFullYear(),
    date.getMonth() + months + 1,
    0
  ).getDate();
  return new Date(
    date.getFullYear(),
    date.getMonth() + months,
    Math.min(date.getDate(), lastDay)
  );
}

function checkAge(date: Date, today: Date, maxAgeMonths: number | undefined) {
  if (date > today) {
    return "future" as const;
  }
  if (today <= addMonths(date, maxAgeMonths ?? ASK_ABOUT_AGE_MONTHS)) {
    return "within" as const;
  }
  return maxAgeMonths ? ("over-limit" as const) : ("old" as const);
}

function findIssueDate(
  text: string,
  today: Date,
  maxAgeMonths: number | undefined
): DateFinding {
  const dates = findDates(text);
  const labeled = dates.filter(({ role }) => role === "issue");
  const candidates = labeled.length
    ? labeled
    : dates.filter(({ role }) => role === "unlabeled");
  const unique = [
    ...new Map(candidates.map((item) => [item.date.getTime(), item])).values(),
  ];

  if (unique.length === 0) {
    return { state: "missing" };
  }
  if (unique.length > 1) {
    return { state: "unclear", dates: unique.map(({ date }) => date) };
  }

  const [{ date, alternative }] = unique;
  const age = checkAge(date, today, maxAgeMonths);
  const isAmbiguous =
    alternative !== null && checkAge(alternative, today, maxAgeMonths) !== age;

  return {
    state: "found",
    date,
    alternative: isAmbiguous ? alternative : null,
    age: isAmbiguous ? "ambiguous" : age,
    usableUntil: maxAgeMonths ? addMonths(date, maxAgeMonths) : null,
  };
}

/* ---------- The whole check ---------- */

export function checkDocument(
  text: string,
  confidence: number,
  rule: PreCheckRule,
  now: Date
): CheckResult {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const kind = rule.documents.find((name) => DOCUMENTS[name].title.test(text));
  const { details, handChecks } = DOCUMENTS[kind ?? rule.documents[0]];
  const letters = text.match(/[a-z]/gi)?.length ?? 0;

  const readable = confidence >= MIN_CONFIDENCE && letters >= MIN_LETTERS;
  const recognized = kind !== undefined;
  const date: DateFinding = readable
    ? findIssueDate(text, today, rule.maxAgeMonths)
    : { state: "missing" };
  // Do not list missing details for a photo of something else.
  const checkedDetails =
    readable && recognized
      ? (Object.entries(details) as Array<[DetailId, RegExp]>).map(
          ([id, pattern]) => ({ id, found: pattern.test(text) })
        )
      : [];

  let status: CheckStatus = "review";
  if (readable && recognized && date.state === "found") {
    if (date.age === "over-limit") {
      status = "issue";
    } else if (
      date.age === "within" &&
      checkedDetails.every(({ found }) => found)
    ) {
      status = "clear";
    }
  }

  return { status, readable, recognized, date, details: checkedDetails, handChecks };
}
