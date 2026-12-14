import type { CheckStatus, DetailId } from "@/lib/document-check";
import type { Language } from "@/lib/language";
import type { ReadErrorCode } from "@/lib/read-document";

interface PreCheckCopy {
  locale: string;
  trigger: string;
  panelLabel: string;
  privacy: string;
  privacyMore: string;
  tip: string;
  takePhoto: string;
  choosePhoto: string;
  reading: string;
  readingMore: string;
  cancel: string;
  statuses: Record<CheckStatus, string>;
  unreadable: string;
  unrecognized: string;
  issueDate: string;
  noDate: string;
  severalDates: (dates: string[]) => string;
  severalDatesNote: string;
  noDateNote: string;
  withinLimit: (months: number, until: string) => string;
  withinNoLimit: (months: number) => string;
  overLimit: (months: number) => string;
  oldNoLimit: (months: number) => string;
  future: string;
  ambiguous: (other: string) => string;
  details: Record<DetailId, string>;
  found: string;
  notFound: string;
  byHand: string;
  byHandSignature: string;
  byHandNames: string;
  disclaimer: string;
  checkAnother: string;
  errorHeading: string;
  errors: Record<ReadErrorCode, string>;
  retry: string;
}

export const PRECHECK_COPY: Record<Language, PreCheckCopy> = {
  en: {
    locale: "en-PH",
    trigger: "Pre-Check Photo",
    panelLabel: "Photo pre-check",
    privacy: "Your photo stays on this device.",
    privacyMore:
      "It is read in your browser. It is never uploaded or saved. The first check downloads a reading tool of about 5 MB.",
    tip: "Lay the paper flat in bright light and fit the whole page in the photo.",
    takePhoto: "Take a photo",
    choosePhoto: "Choose a photo",
    reading: "Reading your document…",
    readingMore: "This can take up to a minute on some phones.",
    cancel: "Cancel",
    statuses: {
      clear: "No Issues Detected",
      review: "Needs Manual Review",
      issue: "Potential Issue Detected",
    },
    unreadable:
      "We could not read this photo clearly. Try again in brighter light, with the paper flat and the whole page in view.",
    unrecognized:
      "We could not tell if this is the right kind of document. Check that it matches this requirement.",
    issueDate: "Issue date",
    noDate: "Not found",
    noDateNote: "Look for the issue date on the paper itself.",
    severalDates: (dates) => dates.join("; "),
    severalDatesNote:
      "We found more than one date. Check on the paper which one is the issue date.",
    withinLimit: (months, until) =>
      `Within this program’s ${months}-month limit, which ends on ${until}.`,
    withinNoLimit: (months) =>
      `Issued within the last ${months} months. We have no stated age limit for this program.`,
    overLimit: (months) =>
      `Older than this program’s ${months}-month limit. If the date is right, get an updated copy before you go.`,
    oldNoLimit: (months) =>
      `Older than ${months} months. We have no stated age limit for this program, so ask the office if it needs a newer copy.`,
    future:
      "This date has not happened yet. The photo may have been misread, so check the paper.",
    ambiguous: (other) =>
      `This could also mean ${other}. Check on the paper which one is right.`,
    details: {
      diagnosis: "Diagnosis",
      license: "Doctor’s license number",
      barangay: "Barangay",
      indigency: "Statement of indigency",
      amount: "Amount or balance",
    },
    found: "Found",
    notFound: "Not found. Check the paper itself.",
    byHand: "Check these yourself",
    byHandSignature: "The signature is there.",
    byHandNames: "All names are complete and spelled correctly.",
    disclaimer:
      "This is only an early check and it can make mistakes. The office decides if it will accept your document.",
    checkAnother: "Check another photo",
    errorHeading: "We could not check this photo",
    errors: {
      "not-image":
        "That file is not a photo. Choose a JPG or PNG. If you have a PDF, take a photo of the page instead.",
      "too-large": "That photo is larger than 20 MB. Choose a smaller one.",
      "cannot-open":
        "This photo could not be opened. Choose a JPG or PNG, or take a new photo.",
      "reader-failed":
        "The reading tool did not load or stopped. Check your internet connection, then try again.",
    },
    retry: "Try again",
  },
  fil: {
    locale: "fil-PH",
    trigger: "Suriin ang Dokumento",
    panelLabel: "Paunang pagsusuri ng larawan",
    privacy: "Mananatili sa device na ito ang larawan mo.",
    privacyMore:
      "Sa browser mo ito babasahin. Hindi ito ia-upload o ise-save. Sa unang pagsusuri, magda-download ng pambasa na mga 5 MB.",
    tip: "Ilatag ang papel sa maliwanag na lugar at isama ang buong pahina sa larawan.",
    takePhoto: "Kumuha ng larawan",
    choosePhoto: "Pumili ng larawan",
    reading: "Binabasa ang dokumento mo…",
    readingMore: "Maaaring umabot ito ng isang minuto sa ilang telepono.",
    cancel: "Kanselahin",
    statuses: {
      clear: "Walang Nakitang Problema",
      review: "Kailangang Suriin Mo Mismo",
      issue: "May Posibleng Problema",
    },
    unreadable:
      "Hindi namin mabasa nang malinaw ang larawan. Subukan ulit sa mas maliwanag na lugar, nang nakalatag ang papel at kita ang buong pahina.",
    unrecognized:
      "Hindi namin matiyak kung ito ang tamang uri ng dokumento. Tingnan kung tugma ito sa hinihingi.",
    issueDate: "Petsa ng pagkakaloob",
    noDate: "Hindi nakita",
    noDateNote: "Hanapin ang petsa ng pagkakaloob sa mismong papel.",
    severalDates: (dates) => dates.join("; "),
    severalDatesNote:
      "Higit sa isang petsa ang nakita namin. Tingnan sa papel kung alin ang petsa ng pagkakaloob.",
    withinLimit: (months, until) =>
      `Pasok sa ${months} buwang limit ng programang ito, na matatapos sa ${until}.`,
    withinNoLimit: (months) =>
      `Ibinigay sa loob ng nakaraang ${months} buwan. Wala kaming nakitang limit sa tagal ng dokumento para sa programang ito.`,
    overLimit: (months) =>
      `Lampas na sa ${months} buwang limit ng programang ito. Kung tama ang petsa, kumuha ng bagong kopya bago pumunta.`,
    oldNoLimit: (months) =>
      `Mahigit ${months} buwan na ito. Wala kaming nakitang limit para sa programang ito, kaya itanong sa opisina kung kailangan ng mas bagong kopya.`,
    future:
      "Hindi pa dumarating ang petsang ito. Baka mali ang pagkabasa sa larawan, kaya tingnan ang papel.",
    ambiguous: (other) =>
      `Maaari ding ${other} ang ibig sabihin nito. Tingnan sa papel kung alin ang tama.`,
    details: {
      diagnosis: "Diagnosis",
      license: "Numero ng lisensya ng doktor",
      barangay: "Barangay",
      indigency: "Pahayag ng indigency",
      amount: "Halaga o balanse",
    },
    found: "Nakita",
    notFound: "Hindi nakita. Tingnan sa mismong papel.",
    byHand: "Ikaw mismo ang tumingin nito",
    byHandSignature: "May pirma.",
    byHandNames: "Kumpleto at tama ang baybay ng lahat ng pangalan.",
    disclaimer:
      "Paunang pagsusuri lang ito at maaaring magkamali. Ang opisina ang magpapasya kung tatanggapin ang dokumento mo.",
    checkAnother: "Sumuri ng ibang larawan",
    errorHeading: "Hindi namin nasuri ang larawan",
    errors: {
      "not-image":
        "Hindi larawan ang file na iyan. Pumili ng JPG o PNG. Kung PDF ang hawak mo, kunan na lang ng larawan ang pahina.",
      "too-large":
        "Mas malaki sa 20 MB ang larawan. Pumili ng mas maliit.",
      "cannot-open":
        "Hindi mabuksan ang larawan. Pumili ng JPG o PNG, o kumuha ng bagong larawan.",
      "reader-failed":
        "Hindi nag-load o tumigil ang pambasa. Tingnan ang internet mo, saka subukan ulit.",
    },
    retry: "Subukan ulit",
  },
};
