import type { PatientDetails } from "@/lib/patient-details";

type FieldKey = keyof PatientDetails;

/** "invalid" means something is typed, but it can't be right. */
export type FieldError = "required" | "invalid" | "future";
export type FieldErrors = Partial<Record<FieldKey, FieldError>>;

/** Letters in any language, so ñ and é work. Commas allow "Dela Cruz, Juan Jr." */
const NAME = /^[\p{L}\p{M} .,'’-]+$/u;
const HAS_LETTER = /\p{L}/u;
const PH_MOBILE = /^09\d{9}$/;
const EMAIL =
  /^[a-z0-9_%+-]+(?:\.[a-z0-9_%+-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i;
const OLDEST_AGE = 125;

function isName(value: string): boolean {
  return NAME.test(value) && HAS_LETTER.test(value);
}

/** Today on this device, as yyyy-mm-dd like the date field. */
export function getToday(): string {
  const today = new Date();
  return [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");
}

function checkBirthday(value: string): FieldError | undefined {
  const year = parseInt(value, 10);
  const today = getToday();
  const thisYear = parseInt(today, 10);
  // Years past 9999 have more digits, so compare the year first.
  if (year > thisYear || value > today) {
    return "future";
  }
  return year < thisYear - OLDEST_AGE ? "invalid" : undefined;
}

function checkFormat(key: FieldKey, value: string): FieldError | undefined {
  switch (key) {
    case "patientName":
    case "requesterName":
      if (!isName(value)) {
        return "invalid";
      }
      // One letter is a start, not a full name, so ask for the full name.
      return (value.match(/\p{L}/gu) ?? []).length < 2 ? "required" : undefined;
    case "relationship":
      return isName(value) ? undefined : "invalid";
    case "birthday":
      return checkBirthday(value);
    case "amount":
      return Number(value.replaceAll(",", "")) > 0 ? undefined : "invalid";
    case "mobile":
      return PH_MOBILE.test(value.replaceAll("-", "")) ? undefined : "invalid";
    case "email":
      return EMAIL.test(value) ? undefined : "invalid";
    default:
      return HAS_LETTER.test(value) ? undefined : "invalid";
  }
}

/** Checks only the fields on the form. Optional ones may be blank, but not wrong. */
export function validateDetails(
  details: PatientDetails,
  fields: FieldKey[],
  isEmailOptional: boolean
): FieldErrors {
  const errors: FieldErrors = {};
  for (const key of fields) {
    const value = details[key].trim();
    if (value) {
      const error = checkFormat(key, value);
      if (error) {
        errors[key] = error;
      }
      continue;
    }
    // A patient asking for themselves leaves both of these blank.
    const isOptional =
      (key === "email" && isEmailOptional) ||
      (key === "requesterName" && !details.relationship.trim()) ||
      (key === "relationship" && !details.requesterName.trim());
    if (!isOptional) {
      errors[key] = "required";
    }
  }
  return errors;
}

/**
 * True when typing more can't fix the value, such as a number in a name. These
 * errors show at once. The rest wait until the visitor leaves the field.
 */
export function isAlreadyWrong(
  key: FieldKey,
  value: string,
  error: FieldError
): boolean {
  switch (key) {
    case "patientName":
    case "requesterName":
    case "relationship":
      return error === "invalid" && !NAME.test(value.trim());
    case "birthday":
      return error === "future";
    case "mobile":
      return error === "invalid" && !/^(?:\+?6?|0|09.*)$/.test(value);
    default:
      return false;
  }
}
