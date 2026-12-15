import type { PreCheckDocument, PreCheckRule } from "@/data/programs";

/** "clear" is never a guarantee: only the office can accept a document. */
export type CheckStatus = "clear" | "review" | "issue";

export type DetailId =
  | "diagnosis"
  | "license"
  | "barangay"
  | "indigency"
  | "amount";

/** Red flags a photo reader cannot confirm, so people answer Yes or No themselves. */
export type QuestionId =
  | "doctor"
  | "diagnosisInFull"
  | "nameMatchesId"
  | "unpaidBalance"
  | "billingSigned"
  | "philhealth"
  | "captainSeal"
  | "medicalPurpose"
  | "matchesLetter"
  | "handSigned"
  | "mobileAddress"
  | "helpType"
  | "governmentIds"
  | "noGlare"
  | "threeSignatures";

/** Red flags found without asking, shown above everything else. */
export type Flag =
  | { id: "too-old" }
  | { id: "low-resolution"; width: number }
  | { id: "too-large"; megabytes: number };

/** What the program needs to know about the photo file itself. */
export interface PhotoFacts {
  width: number;
  bytes: number;
}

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
        /** Older than this kind of document may be. */
        | "over-limit"
        | "future"
        /** 05/11/2026 could be May or November, and the answer depends on it. */
        | "ambiguous";
      /** Last day the document is recent enough. */
      usableUntil: Date;
    };

/** Only labeled expiry dates count: an ID also shows a birthday and an issue date. */
export type ExpiryFinding =
  | { state: "missing" }
  | {
      state: "found";
      dates: Date[];
      expired: boolean;
      /** A date such as 05/11/2026 that is expired one way and valid the other. */
      unsure: boolean;
    };

export interface CheckResult {
  kind: PreCheckDocument;
  status: CheckStatus;
  readable: boolean;
  /** False when nothing in the text says it is the expected kind of document. */
  recognized: boolean;
  flags: Flag[];
  /** Only for documents with an age limit. */
  date: DateFinding | null;
  /** Only for IDs. */
  expiry: ExpiryFinding | null;
  details: Array<{ id: DetailId; found: boolean }>;
  questions: QuestionId[];
}

/** Narrower photos are too small for print this size. */
export const MIN_PHOTO_WIDTH = 600;

/** Clear photos of these documents give 20 or more. Blurry ones and other pictures give none. */
const MIN_CLEAR_WORDS = 8;

export const DOCUMENTS: Record<
  PreCheckDocument,
  {
    title: RegExp;
    details: Partial<Record<DetailId, RegExp>>;
    /** Days a document stays recent enough, or "expiry" for IDs. */
    dates: number | "expiry" | null;
    /** Larger files may be too big to email. */
    maxBytes?: number;
    questions: QuestionId[];
  }
> = {
  medical: {
    title: /medical\s+(certificate|abstract)|clinical\s+(abstract|summary)|medico/i,
    details: {
      diagnosis: /diagnos[ie]s|impression|assessment/i,
      license:
        /\b(prc|lic(en[sc]e)?|reg(istration)?)\b[^\n\d]{0,20}\d{5,7}\b/i,
    },
    dates: 90,
    questions: ["doctor", "diagnosisInFull", "nameMatchesId"],
  },
  bill: {
    title: /statement\s+of\s+account|\bsoa\b|billing|hospital\s+bill|quotation/i,
    details: {
      amount:
        /\b(total|balance|amount|due|payable)\b[^\n]{0,40}?\d[\d,]*(\.\d{2})?\b/i,
    },
    // Assistance offices need the current balance.
    dates: 30,
    questions: ["unpaidBalance", "billingSigned", "philhealth"],
  },
  indigency: {
    title: /indigen[ct]|katibayan|sertipiko|pagpapatunay/i,
    details: {
      barangay: /\b(barangay|brgy)\b/i,
      indigency: /indigen|maralita|mahirap|kapos|low[\s-]income/i,
    },
    dates: 90,
    questions: ["captainSeal", "medicalPurpose", "matchesLetter"],
  },
  letter: {
    title:
      /\bdear\b|senator|\bsen\.|request|assistance|humihiling|tulong|honorable|\bhon\.|kagalang-galang/i,
    details: {},
    dates: null,
    maxBytes: 5 * 1024 * 1024,
    questions: ["handSigned", "mobileAddress", "helpType"],
  },
  id: {
    title:
      /republi[ck]|identification|\bid\s*(no|number)|licen[sc]e|lisensya|philsys|\bumid\b|passport|postal|voter|\btin\b|philhealth|\bsss\b|national\s+id|senior\s+citizen|\bpwd\b/i,
    details: {},
    dates: "expiry",
    questions: ["governmentIds", "noGlare", "threeSignatures"],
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
  index: number;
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
      found.set(index, { index, date, alternative, role: getRole(text, index) });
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

function addDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

function checkAge(date: Date, today: Date, maxAgeDays: number) {
  if (date > today) {
    return "future" as const;
  }
  return today <= addDays(date, maxAgeDays)
    ? ("within" as const)
    : ("over-limit" as const);
}

function findIssueDate(text: string, today: Date, maxAgeDays: number): DateFinding {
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
  const age = checkAge(date, today, maxAgeDays);
  const isAmbiguous =
    alternative !== null && checkAge(alternative, today, maxAgeDays) !== age;

  return {
    state: "found",
    date,
    alternative: isAmbiguous ? alternative : null,
    age: isAmbiguous ? "ambiguous" : age,
    usableUntil: addDays(date, maxAgeDays),
  };
}

// "Expiry Date: 2030/01/01", or the label on one line and the date on the next.
const EXPIRY_LABEL =
  /(expir|valid\s*(until|thru|through|up\s*to)|validity|\bexp\b)[^\n]{0,30}\n?[^\n]{0,30}$/i;

function findExpiry(text: string, today: Date): ExpiryFinding {
  const labeled = findDates(text).filter(({ index }) => {
    const before = text.slice(Math.max(0, index - 70), index);
    const label = EXPIRY_LABEL.exec(before);
    return label !== null && !/birth|\bdob\b|kapanganakan/i.test(before.slice(label.index));
  });
  const unique = [
    ...new Map(labeled.map((item) => [item.date.getTime(), item])).values(),
  ];
  if (unique.length === 0) {
    return { state: "missing" };
  }

  const isExpired = (date: Date) => date < today;
  return {
    state: "found",
    dates: unique.map(({ date }) => date),
    expired: unique.some(({ date }) => isExpired(date)),
    unsure: unique.some(
      ({ date, alternative }) =>
        alternative !== null && isExpired(alternative) !== isExpired(date)
    ),
  };
}

/* ---------- The whole check ---------- */

export function checkDocument(
  text: string,
  /** Words read with confidence, from readDocument. */
  clearWords: number,
  rule: PreCheckRule,
  photo: PhotoFacts,
  now: Date
): CheckResult {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const match = rule.documents.find((name) => DOCUMENTS[name].title.test(text));
  const kind = match ?? rule.documents[0];
  const { details, dates, maxBytes, questions } = DOCUMENTS[kind];

  const readable = clearWords >= MIN_CLEAR_WORDS;
  const recognized = match !== undefined;
  const date: DateFinding | null =
    typeof dates !== "number"
      ? null
      : readable
        ? findIssueDate(text, today, dates)
        : { state: "missing" };
  const expiry: ExpiryFinding | null =
    dates !== "expiry" ? null : readable ? findExpiry(text, today) : { state: "missing" };
  // Do not list missing details for a photo of something else.
  const checkedDetails =
    readable && recognized
      ? (Object.entries(details) as Array<[DetailId, RegExp]>).map(
          ([id, pattern]) => ({ id, found: pattern.test(text) })
        )
      : [];

  const flags: Flag[] = [];
  const isTooOld =
    (date?.state === "found" && date.age === "over-limit") ||
    (expiry?.state === "found" && expiry.expired && !expiry.unsure);
  if (readable && recognized && isTooOld) {
    flags.push({ id: "too-old" });
  }
  if (photo.width < MIN_PHOTO_WIDTH) {
    flags.push({ id: "low-resolution", width: photo.width });
  }
  if (maxBytes && photo.bytes > maxBytes) {
    flags.push({ id: "too-large", megabytes: photo.bytes / (1024 * 1024) });
  }

  // IDs without an expiry date, like the PhilSys ID, can still be clear.
  const datesClear =
    (date === null || (date.state === "found" && date.age === "within")) &&
    (expiry === null || expiry.state === "missing" || !expiry.unsure);
  const status: CheckStatus =
    flags.length > 0
      ? "issue"
      : readable && recognized && datesClear && checkedDetails.every(({ found }) => found)
        ? "clear"
        : "review";

  return {
    kind,
    status,
    readable,
    recognized,
    flags,
    date,
    expiry,
    details: checkedDetails,
    questions,
  };
}

/** A "No" to any guided question is a red flag too. */
export function getStatus(
  result: CheckResult,
  answers: Partial<Record<QuestionId, boolean>>
): CheckStatus {
  return Object.values(answers).includes(false) ? "issue" : result.status;
}
