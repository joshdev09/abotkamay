import { useSyncExternalStore } from "react";
import type { AssistanceProgram } from "@/data/programs";
import type { Language } from "@/lib/language";

export interface PatientDetails {
  patientName: string;
  /** yyyy-mm-dd, from the date field. */
  birthday: string;
  amount: string;
  address: string;
  diagnosis: string;
  hospital: string;
  mobile: string;
  email: string;
  requesterName: string;
  relationship: string;
}

const EMPTY_DETAILS: PatientDetails = {
  patientName: "",
  birthday: "",
  amount: "",
  address: "",
  diagnosis: "",
  hospital: "",
  mobile: "",
  email: "",
  requesterName: "",
  relationship: "",
};

/* ---------- Typing: characters that don't belong in a field are dropped ---------- */

/** 09171234567, 9171234567, and +63 917 123 4567 all become 0917-123-4567. */
function formatPhone(value: string): string {
  const digits = value
    .replace(/\D/g, "")
    .replace(/^63/, "0")
    .replace(/^0*9/, "09");
  if (digits.startsWith("09")) {
    return [digits.slice(0, 4), digits.slice(4, 7), digits.slice(7, 11)]
      .filter(Boolean)
      .join("-");
  }
  // Not a Philippine mobile number yet. The form explains what is wrong.
  const plus = value.trimStart().startsWith("+") && !digits.startsWith("0");
  return (plus ? "+" : "") + digits.slice(0, 11);
}

/** 45230.5 becomes 45,230.5, with at most two digits for centavos. */
function formatPesos(value: string): string {
  const [whole, ...rest] = value.replace(/[^\d.]/g, "").split(".");
  const pesos = whole
    .replace(/^0+(?=\d)/, "")
    .slice(0, 9)
    .replace(/\B(?=(\d{3})+$)/g, ",");
  return rest.length ? `${pesos || "0"}.${rest.join("").slice(0, 2)}` : pesos;
}

/** Juan3 becomes Juan. Keeps letters in any language and the marks names use. */
function formatName(value: string): string {
  return value.replace(/[^\p{L}\p{M} .,'’-]/gu, "");
}

export const FIELD_FORMATS: Partial<
  Record<keyof PatientDetails, (value: string) => string>
> = {
  mobile: formatPhone,
  amount: formatPesos,
  patientName: formatName,
  requesterName: formatName,
  relationship: formatName,
};

/* ---------- Storage: kept for this visit, saved only if the visitor asks ---------- */

interface DetailsState {
  details: PatientDetails;
  remember: boolean;
}

const STORAGE_KEY = "abotkamay:patient-details";
const EMPTY_STATE: DetailsState = { details: EMPTY_DETAILS, remember: false };
const listeners = new Set<() => void>();
let state: DetailsState | null = null;

function loadState(): DetailsState {
  try {
    const saved: unknown = JSON.parse(
      window.localStorage.getItem(STORAGE_KEY) ?? "null"
    );
    if (saved && typeof saved === "object") {
      const details = { ...EMPTY_DETAILS };
      for (const key of Object.keys(details) as Array<keyof PatientDetails>) {
        const value = (saved as Record<string, unknown>)[key];
        if (typeof value === "string") {
          details[key] = FIELD_FORMATS[key]?.(value) ?? value;
        }
      }
      return { details, remember: true };
    }
  } catch {
    // Storage is blocked or damaged: start with an empty form.
  }
  return EMPTY_STATE;
}

function getState(): DetailsState {
  state ??= loadState();
  return state;
}

function setState(next: DetailsState): void {
  state = next;
  try {
    if (next.remember) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next.details));
    } else {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Private mode or full storage: the details still last for this visit.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function usePatientDetails(): DetailsState {
  return useSyncExternalStore(subscribe, getState, () => EMPTY_STATE);
}

export function setPatientDetail(key: keyof PatientDetails, value: string): void {
  const current = getState();
  setState({ ...current, details: { ...current.details, [key]: value } });
}

export function setRememberDetails(remember: boolean): void {
  setState({ ...getState(), remember });
}

export function clearPatientDetails(): void {
  setState({ ...getState(), details: EMPTY_DETAILS });
}

/* ---------- Message: the office's own wording with its blanks filled in ---------- */

/** Plain text, or a blank that shows its placeholder until it has a value. */
export type MessagePart =
  | string
  | { field: keyof PatientDetails; value: string; placeholder: string };

export type MessageKind = "email" | "viber" | "summary";

/** Every [placeholder] used in programs.ts and in the summary below. */
const PLACEHOLDER_FIELDS: Record<string, keyof PatientDetails> = {
  "Patient Full Name": "patientName",
  "Full Name": "patientName",
  "Month Day, Year / Age": "birthday",
  "Month Day, Year": "birthday",
  "House No., Street, Barangay, City/Municipality, Province": "address",
  "Complete Address": "address",
  "09XX-XXX-XXXX": "mobile",
  "Your Email": "email",
  "e.g., Hospital confinement / Dialysis / Lab test / Chemotherapy": "diagnosis",
  "Patient Diagnosis": "diagnosis",
  "Full Hospital Name": "hospital",
  "PHP Amount": "amount",
  "Buong Pangalan": "patientName",
  "Buwan Araw, Taon / Edad": "birthday",
  "Numero ng Bahay, Kalye, Barangay, Lungsod/Bayan, Probinsya": "address",
  "hal., Pagkaka-ospital / Dialysis / Laboratoryo / Chemotherapy": "diagnosis",
  "Email Mo": "email",
  "Buong Pangalan ng Ospital": "hospital",
  "Halaga sa PHP": "amount",
};

function buildSummaryTemplate(
  agencyName: string,
  includeEmail: boolean,
  language: Language
): string {
  if (language === "fil") {
    return `Detalye ng pasyente para sa ${agencyName}

Buong pangalan ng pasyente: [Buong Pangalan]
Kapanganakan / edad: [Buwan Araw, Taon / Edad]
Kumpletong tirahan: [Numero ng Bahay, Kalye, Barangay, Lungsod/Bayan, Probinsya]
Numero ng cellphone: [09XX-XXX-XXXX]${includeEmail ? "\nEmail address: [Email Mo]" : ""}
Diagnosis / kailangang gamutan: [hal., Pagkaka-ospital / Dialysis / Laboratoryo / Chemotherapy]
Ospital o klinika: [Buong Pangalan ng Ospital]
Kailangang halaga / natitirang bayarin: [Halaga sa PHP]`;
  }
  return `Patient details for ${agencyName}

Patient full name: [Full Name]
Birthday / age: [Month Day, Year / Age]
Complete address: [House No., Street, Barangay, City/Municipality, Province]
Mobile number: [09XX-XXX-XXXX]${includeEmail ? "\nEmail address: [Your Email]" : ""}
Diagnosis / medical need: [e.g., Hospital confinement / Dialysis / Lab test / Chemotherapy]
Hospital or clinic: [Full Hospital Name]
Amount needed / remaining bill: [PHP Amount]`;
}

function formatBirthday(birthday: string, language: Language): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(birthday);
  if (!match) {
    return "";
  }
  const [year, month, day] = match.slice(1).map(Number);
  const text = new Date(year, month - 1, day).toLocaleDateString(language === "fil" ? "fil-PH" : "en-PH", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const today = new Date();
  const hadBirthday =
    today.getMonth() + 1 > month ||
    (today.getMonth() + 1 === month && today.getDate() >= day);
  const age = today.getFullYear() - year - (hadBirthday ? 0 : 1);

  if (age < 0) {
    return text;
  }
  if (language === "fil") {
    return age === 0
      ? `${text} (wala pang 1 taong gulang)`
      : `${text} (${age} taong gulang)`;
  }
  if (age === 0) {
    return `${text} (under 1 year old)`;
  }
  return `${text} (${age} ${age === 1 ? "year" : "years"} old)`;
}

function formatAmount(amount: string): string {
  if (!amount) {
    return "";
  }
  return `PHP ${Number(amount.replaceAll(",", "")).toLocaleString("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function formatDetail(
  key: keyof PatientDetails,
  details: PatientDetails,
  language: Language
): string {
  if (key === "birthday") {
    return formatBirthday(details.birthday, language);
  }
  if (key === "amount") {
    return formatAmount(details.amount);
  }
  return details[key].trim();
}

function fillTemplate(
  template: string,
  details: PatientDetails,
  language: Language
): MessagePart[] {
  // Splitting on a captured group puts each placeholder at an odd index.
  return template.split(/\[([^\]]+)\]/).map((text, index) => {
    if (index % 2 === 0) {
      return text;
    }
    const key = PLACEHOLDER_FIELDS[text];
    return key
      ? { field: key, value: formatDetail(key, details, language), placeholder: text }
      : `[${text}]`;
  });
}

export function getMessageKind(program: AssistanceProgram): MessageKind {
  if (!program.messageTemplate) {
    return "summary";
  }
  return program.channel === "Viber" ? "viber" : "email";
}

export function buildMessage(
  program: AssistanceProgram,
  details: PatientDetails,
  language: Language
): { subject: MessagePart[] | null; body: MessagePart[] } {
  const kind = getMessageKind(program);
  const template =
    program.messageTemplate ??
    buildSummaryTemplate(
      program.agencyName,
      details.email.trim() !== "",
      language
    );
  const [, subject, bodyTemplate] =
    /^Subject: (.+)\n\n([\s\S]+)$/.exec(template) ?? [null, null, template];
  const body = fillTemplate(bodyTemplate, details, language);

  const isFilipino = language === "fil";
  const requester = details.requesterName.trim();
  const relationship = details.relationship.trim().toLowerCase();
  if (requester || relationship) {
    body.push(
      kind === "summary"
        ? isFilipino
          ? "\nHumihiling: "
          : "\nRequested by: "
        : "\n\n",
      {
        field: "requesterName",
        value: requester,
        placeholder: isFilipino ? "Buong Pangalan Mo" : "Your Full Name",
      },
      relationship
        ? isFilipino
          ? `, para sa aking ${relationship}`
          : `, on behalf of my ${relationship}`
        : ""
    );
  } else if (kind === "email") {
    // A patient writing for themselves signs the letter with their own name.
    body.push("\n\n", {
      field: "patientName",
      value: details.patientName.trim(),
      placeholder: "Full Name",
    });
  }

  return { subject: subject ? fillTemplate(subject, details, language) : null, body };
}

export function messageToText(parts: MessagePart[]): string {
  return parts
    .map((part) =>
      typeof part === "string" ? part : part.value || `[${part.placeholder}]`
    )
    .join("");
}
