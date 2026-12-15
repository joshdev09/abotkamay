import type { PreCheckDocument } from "@/data/programs";
import type { CheckStatus, DetailId, QuestionId } from "@/lib/document-check";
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
  withinLimit: (days: number, until: string) => string;
  overLimit: (days: number) => string;
  future: string;
  ambiguous: (other: string) => string;
  expiryDate: string;
  expiryValid: string;
  expiryExpired: string;
  expiryUnsure: string;
  expiryMissingNote: string;
  flags: {
    tooOld: Record<Exclude<PreCheckDocument, "letter">, string>;
    tooOldNote: Record<Exclude<PreCheckDocument, "letter">, (days: number) => string>;
    lowResolution: string;
    lowResolutionNote: (width: number) => string;
    tooLarge: string;
    tooLargeNote: (megabytes: string) => string;
  };
  details: Record<DetailId, string>;
  found: string;
  notFound: string;
  byHand: string;
  questions: Record<QuestionId, string>;
  yes: string;
  no: string;
  noNote: string;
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
    withinLimit: (days, until) =>
      `Within the ${days}-day limit for this document, until ${until}.`,
    overLimit: (days) => `More than ${days} days old.`,
    future:
      "This date has not happened yet. The photo may have been misread, so check the paper.",
    ambiguous: (other) =>
      `This could also mean ${other}. Check on the paper which one is right.`,
    expiryDate: "Expiry date",
    expiryValid: "Not yet expired.",
    expiryExpired: "Past its expiry date.",
    expiryUnsure: "This date can be read two ways. Check on the ID if it has expired.",
    expiryMissingNote:
      "Some IDs, like the PhilSys National ID, have no expiry date. Check the ID itself.",
    flags: {
      tooOld: {
        medical: "Expired document",
        bill: "Outdated bill",
        indigency: "Expired certificate",
        id: "Expired ID",
      },
      tooOldNote: {
        medical: (days) =>
          `Issued more than ${days} days ago. Ask your doctor for an updated copy.`,
        bill: (days) =>
          `Dated more than ${days} days ago. Assistance offices need your current balance, so ask hospital billing for an updated copy.`,
        indigency: (days) =>
          `Issued more than ${days} days ago. Get a new one from your Barangay Hall.`,
        id: () => "This ID is past its expiry date. Use another valid government ID.",
      },
      lowResolution: "Low resolution",
      lowResolutionNote: (width) =>
        `This photo is only ${width} pixels wide, under the 600 needed for small print. Take it again closer, or use the original photo instead of a screenshot.`,
      tooLarge: "File too large",
      tooLargeNote: (megabytes) =>
        `This photo is ${megabytes} MB. Files over 5 MB may be too big to email to the assistance desk, so send a smaller copy.`,
    },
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
    questions: {
      doctor:
        "Are the doctor’s full name, handwritten signature, and PRC license number clearly visible?",
      diagnosisInFull:
        "Are the diagnosis and the needed treatment or medicine written in full, with nothing cut off?",
      nameMatchesId: "Does the patient’s full name match the spelling on their valid ID?",
      unpaidBalance:
        "Does it show the remaining unpaid balance, and not a fully paid official receipt?",
      billingSigned: "Is it signed or stamped by the hospital billing officer?",
      philhealth:
        "If the patient was admitted, does it show the PhilHealth deduction or a “Non-PhilHealth” note?",
      captainSeal:
        "Does it have the Barangay Captain’s signature and the official dry seal or wet stamp?",
      medicalPurpose:
        "Does the purpose say “For Medical Assistance”? Certificates for scholarship or employment are often turned down.",
      matchesLetter: "Do the patient’s name and address match the request letter?",
      handSigned: "Is it signed by hand, and not only a typed name?",
      mobileAddress: "Does it include an active mobile number and the complete home address?",
      helpType:
        "Does it say exactly what help is needed: hospital bill, medicine, or laboratory?",
      governmentIds:
        "Are both IDs valid government-issued IDs, and not company IDs or expired school IDs?",
      noGlare: "Can you read the photo and full name on both IDs, with no glare?",
      threeSignatures:
        "Has the representative written three specimen signatures on the photocopy?",
    },
    yes: "Yes",
    no: "No",
    noNote: "Fix this before you submit, or the office may send the document back.",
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
    withinLimit: (days, until) =>
      `Pasok sa ${days} araw na limit ng dokumentong ito, hanggang ${until}.`,
    overLimit: (days) => `Lampas na sa ${days} araw.`,
    future:
      "Hindi pa dumarating ang petsang ito. Baka mali ang pagkabasa sa larawan, kaya tingnan ang papel.",
    ambiguous: (other) =>
      `Maaari ding ${other} ang ibig sabihin nito. Tingnan sa papel kung alin ang tama.`,
    expiryDate: "Petsa ng pag-expire",
    expiryValid: "Hindi pa expired.",
    expiryExpired: "Lampas na sa petsa ng pag-expire.",
    expiryUnsure:
      "Mababasa ang petsang ito sa dalawang paraan. Tingnan sa ID kung expired na ito.",
    expiryMissingNote:
      "Walang petsa ng pag-expire ang ilang ID, gaya ng PhilSys National ID. Tingnan ang mismong ID.",
    flags: {
      tooOld: {
        medical: "Expired na dokumento",
        bill: "Lumang bill",
        indigency: "Expired na sertipiko",
        id: "Expired na ID",
      },
      tooOldNote: {
        medical: (days) =>
          `Ibinigay mahigit ${days} araw na ang nakalipas. Humingi sa doktor ng bagong kopya.`,
        bill: (days) =>
          `Mahigit ${days} araw na ang petsa. Kailangan ng opisina ang kasalukuyang balanse, kaya humingi ng bagong kopya sa billing ng ospital.`,
        indigency: (days) =>
          `Ibinigay mahigit ${days} araw na ang nakalipas. Kumuha ng bago sa Barangay Hall.`,
        id: () =>
          "Lampas na sa petsa ng pag-expire ang ID na ito. Gumamit ng ibang valid na government ID.",
      },
      lowResolution: "Mababang resolution",
      lowResolutionNote: (width) =>
        `${width} pixel lang ang lapad ng larawan, kulang sa 600 na kailangan para sa maliliit na letra. Kumuha ulit nang mas malapit, o gamitin ang orihinal na larawan sa halip na screenshot.`,
      tooLarge: "Masyadong malaki ang file",
      tooLargeNote: (megabytes) =>
        `${megabytes} MB ang larawan. Baka masyadong malaki ang lampas 5 MB para i-email sa assistance desk, kaya magpadala ng mas maliit na kopya.`,
    },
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
    questions: {
      doctor:
        "Malinaw bang makikita ang buong pangalan, pirma, at PRC license number ng doktor?",
      diagnosisInFull:
        "Buo bang nakasulat ang diagnosis at ang kailangang gamutan o gamot, at walang naputol?",
      nameMatchesId: "Tugma ba ang buong pangalan ng pasyente sa baybay sa kanyang valid ID?",
      unpaidBalance:
        "Makikita ba ang natitirang balanseng hindi pa bayad, at hindi ito resibo ng buong bayad?",
      billingSigned: "May pirma o tatak ba ito ng billing officer ng ospital?",
      philhealth:
        "Kung na-admit ang pasyente, makikita ba ang bawas ng PhilHealth o ang talang “Non-PhilHealth”?",
      captainSeal:
        "May pirma ba ito ng Punong Barangay at ang opisyal na dry seal o tatak?",
      medicalPurpose:
        "Nakasaad ba sa layunin ang “For Medical Assistance”? Madalas tanggihan ang sertipikong para sa scholarship o trabaho.",
      matchesLetter: "Tugma ba ang pangalan at address ng pasyente sa request letter?",
      handSigned: "May sulat-kamay na pirma ba ito, at hindi lang naka-type na pangalan?",
      mobileAddress: "May aktibong mobile number at buong address ba ito?",
      helpType:
        "Nakasaad ba kung anong tulong ang kailangan: hospital bill, gamot, o laboratoryo?",
      governmentIds:
        "Valid na government ID ba ang dalawa, at hindi company ID o expired na school ID?",
      noGlare:
        "Malinaw bang makikita ang larawan at buong pangalan sa dalawang ID, nang walang silaw?",
      threeSignatures:
        "May tatlong specimen signature ba ng representative sa photocopy?",
    },
    yes: "Oo",
    no: "Hindi",
    noNote: "Ayusin ito bago ipasa, o baka ibalik ng opisina ang dokumento mo.",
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
