import type { SubmissionChannel } from "@/data/programs";
import type { Language } from "@/lib/language";
import type { MessageKind, PatientDetails } from "@/lib/patient-details";

interface ProgramPageCopy {
  back: string;
  checkFirst: string;
  howToSubmit: string;
  newTab: string;

  checklistHeading: string;
  checklistIntro: string;
  documentLanguageNote: string | null;
  allReady: (total: number) => string;
  someReady: (checked: number, total: number) => string;
  nextDetails: string;
  clearTicks: string;

  detailsHeading: string;
  detailsPrivacy: string;
  patientLegend: string;
  contactLegend: string;
  optional: string;
  fields: Record<
    keyof PatientDetails,
    { label: string; hint?: string; required: string; invalid: string }
  >;
  futureBirthday: string;
  remember: string;
  rememberHint: string;
  clearDetails: string;
  messages: Record<
    MessageKind,
    { intro: string; title: string; help: string; copyLabel: string }
  >;
  noBlanks: string;
  blanks: (count: number) => string;
  toFix: (count: number) => string;
  fixFirst: string;
  fixInGmail: string;
  subject: string;
  openGmail: string;
  openEmail: string;
  addressedTo: (email: string) => string;
  copySubject: string;

  contactHeadings: Record<SubmissionChannel, string>;
  contactIntro: string;
  openWebsite: string;
  copied: string;
  copiedAnnouncement: string;
  copyFailed: string;
  copyFailedAnnouncement: string;

  stepsHeading: string;
  stepsIntro: (count: number) => string;
  stepLabel: (step: number) => string;
  seeAll: string;
}

export const PROGRAM_PAGE_COPY: Record<Language, ProgramPageCopy> = {
  en: {
    back: "Back to all programs",
    checkFirst: "Check first",
    howToSubmit: "How to submit",
    newTab: "(opens in a new tab)",

    checklistHeading: "Checklist",
    checklistIntro:
      "Have every document ready before you apply, so you avoid repeat trips. Your ticks are saved on this device.",
    documentLanguageNote: null,
    allReady: (total) => `All ${total} documents ready`,
    someReady: (checked, total) => `${checked} of ${total} documents ready`,
    nextDetails: "Next: fill in the patient details",
    clearTicks: "Clear all ticks",

    detailsHeading: "Fill in the patient details",
    detailsPrivacy:
      "Your details stay on this device. This site does not send or upload them.",
    patientLegend: "About the patient",
    contactLegend: "Contact and who is asking",
    optional: "(optional)",
    fields: {
      patientName: {
        label: "Patient’s full name",
        required: "Enter the patient’s full name.",
        invalid: "Use letters only, with no numbers or symbols.",
      },
      birthday: {
        label: "Patient’s birthday",
        required: "Enter the full birthday: month, day, and year.",
        invalid: "Check the year of birth.",
      },
      amount: {
        label: "Amount needed in pesos",
        hint: "Remaining bill or quotation total",
        required: "Enter the amount needed.",
        invalid: "Enter an amount higher than 0.",
      },
      address: {
        label: "Complete home address",
        hint: "House no., street, barangay, city or municipality, province",
        required: "Enter the complete home address.",
        invalid: "Enter the address in words, not only numbers.",
      },
      diagnosis: {
        label: "Diagnosis or medical need",
        hint: "Example: dialysis, chemotherapy, hospital confinement",
        required: "Enter the diagnosis or medical need.",
        invalid: "Describe the need in words, not only numbers.",
      },
      hospital: {
        label: "Hospital or clinic name",
        required: "Enter the hospital or clinic name.",
        invalid: "Enter the name in words, not only numbers.",
      },
      mobile: {
        label: "Mobile number",
        hint: "Numbers only. Example: 0917-123-4567",
        required: "Enter a mobile number.",
        invalid: "Enter an 11-digit Philippine mobile number that starts with 09.",
      },
      email: {
        label: "Email address",
        required: "Enter an email address.",
        invalid: "Enter a complete email address, like juan@example.com.",
      },
      requesterName: {
        label: "Your full name, if you are a relative",
        hint: "Leave blank if you are the patient",
        required: "Enter your full name too.",
        invalid: "Use letters only, with no numbers or symbols.",
      },
      relationship: {
        label: "The patient is your…",
        hint: "Example: mother, father, spouse, child",
        required: "Enter how the patient is related to you.",
        invalid: "Use letters only, with no numbers or symbols.",
      },
    },
    futureBirthday: "The birthday can’t be in the future.",
    remember: "Remember my details on this device",
    rememberHint: "Leave this off if you share this phone or computer.",
    clearDetails: "Clear all details",
    messages: {
      email: {
        intro: "Type them once. We put them in an email this office can act on.",
        title: "Your email",
        help: "Attach clear photos or PDF scans of your documents before you send it.",
        copyLabel: "Copy message",
      },
      viber: {
        intro: "Type them once. We put them in the message this office asks for.",
        title: "Your Viber message",
        help: "Paste it into Viber, then send photos of your documents in the same chat.",
        copyLabel: "Copy message",
      },
      summary: {
        intro: "Type them once, and have them ready when you need them.",
        title: "Patient Details Summary",
        help: "Use it to fill out forms, or show it at the desk so you don’t have to remember everything.",
        copyLabel: "Copy details",
      },
    },
    noBlanks: "All details are filled in.",
    blanks: (count) => `${count} ${count === 1 ? "detail" : "details"} still blank`,
    toFix: (count) => `${count} ${count === 1 ? "detail needs" : "details need"} fixing`,
    fixFirst: "Complete the details marked in the form first.",
    fixInGmail:
      "Some details are still blank or need fixing. Fill them in the Gmail draft before you send it.",
    subject: "Subject:",
    openGmail: "Open in Gmail",
    openEmail: "Use another email app",
    addressedTo: (email) => `, addressed to ${email}`,
    copySubject: "Copy subject",

    contactHeadings: {
      "Online Portal": "Where to apply",
      "Walk-In": "Where to go",
      Email: "Where to send it",
      Viber: "Where to send it",
      "Courier / LBC": "Where to send it",
    },
    contactIntro:
      "Use only these official details. Copy them to avoid typing mistakes.",
    openWebsite: "Open website",
    copied: "Copied!",
    copiedAnnouncement: "Copied to clipboard.",
    copyFailed: "Copy it by hand",
    copyFailedAnnouncement: "Could not copy automatically. Please copy manually.",

    stepsHeading: "How to apply",
    stepsIntro: (count) => `Follow these ${count} steps in order.`,
    stepLabel: (step) => `Step ${step}:`,
    seeAll: "See all programs",
  },
  fil: {
    back: "Bumalik sa lahat ng programa",
    checkFirst: "Alamin muna",
    howToSubmit: "Paano magsumite",
    newTab: "(magbubukas sa bagong tab)",

    checklistHeading: "Checklist",
    checklistIntro:
      "Ihanda ang lahat ng dokumento bago mag-apply para hindi ka pabalik-balik. Naka-save sa device na ito ang mga naka-check.",
    documentLanguageNote:
      "Nasa Ingles ang pangalan ng mga dokumento dahil ganito ang hinihingi ng mga opisina.",
    allReady: (total) => `Handa na ang lahat ng ${total} dokumento`,
    someReady: (checked, total) => `${checked} sa ${total} dokumento ang handa na`,
    nextDetails: "Susunod: ilagay ang detalye ng pasyente",
    clearTicks: "Alisin ang lahat ng check",

    detailsHeading: "Ilagay ang detalye ng pasyente",
    detailsPrivacy:
      "Mananatili sa device na ito ang mga detalye mo. Hindi ito ipinapadala o ina-upload ng site na ito.",
    patientLegend: "Tungkol sa pasyente",
    contactLegend: "Contact at kung sino ang humihiling",
    optional: "(hindi kailangan)",
    fields: {
      patientName: {
        label: "Buong pangalan ng pasyente",
        required: "Ilagay ang buong pangalan ng pasyente.",
        invalid: "Mga letra lang, walang numero o simbolo.",
      },
      birthday: {
        label: "Petsa ng kapanganakan ng pasyente",
        required: "Ilagay ang buong petsa: buwan, araw, at taon.",
        invalid: "Pakitingnan ang taon ng kapanganakan.",
      },
      amount: {
        label: "Kailangang halaga sa piso",
        hint: "Natitirang bayarin o kabuuan ng quotation",
        required: "Ilagay ang kailangang halaga.",
        invalid: "Maglagay ng halagang mas mataas sa 0.",
      },
      address: {
        label: "Kumpletong tirahan",
        hint: "Numero ng bahay, kalye, barangay, lungsod o bayan, probinsya",
        required: "Ilagay ang kumpletong tirahan.",
        invalid: "Isulat ang tirahan nang may salita, hindi puro numero.",
      },
      diagnosis: {
        label: "Diagnosis o kailangang gamutan",
        hint: "Halimbawa: dialysis, chemotherapy, pagkaka-ospital",
        required: "Ilagay ang diagnosis o kailangang gamutan.",
        invalid: "Ilarawan ito gamit ang salita, hindi puro numero.",
      },
      hospital: {
        label: "Pangalan ng ospital o klinika",
        required: "Ilagay ang pangalan ng ospital o klinika.",
        invalid: "Isulat ang pangalan nang may salita, hindi puro numero.",
      },
      mobile: {
        label: "Numero ng cellphone",
        hint: "Numero lang. Halimbawa: 0917-123-4567",
        required: "Ilagay ang numero ng cellphone.",
        invalid: "Maglagay ng 11-digit na numero ng cellphone sa Pilipinas na nagsisimula sa 09.",
      },
      email: {
        label: "Email address",
        required: "Ilagay ang email address.",
        invalid: "Maglagay ng kumpletong email address, tulad ng juan@example.com.",
      },
      requesterName: {
        label: "Buong pangalan mo, kung kamag-anak ka",
        hint: "Iwanang blangko kung ikaw ang pasyente",
        required: "Ilagay din ang buong pangalan mo.",
        invalid: "Mga letra lang, walang numero o simbolo.",
      },
      relationship: {
        label: "Kaano-ano mo ang pasyente?",
        hint: "Halimbawa: nanay, tatay, asawa, anak",
        required: "Ilagay kung kaano-ano mo ang pasyente.",
        invalid: "Mga letra lang, walang numero o simbolo.",
      },
    },
    futureBirthday: "Hindi puwedeng sa hinaharap ang petsa ng kapanganakan.",
    remember: "Tandaan ang mga detalye ko sa device na ito",
    rememberHint: "Huwag itong i-check kung may kahati ka sa telepono o computer.",
    clearDetails: "Burahin ang lahat ng detalye",
    messages: {
      email: {
        intro:
          "Isang beses mo lang ita-type. Ilalagay namin ito sa email na handa nang ipadala sa opisina. Nasa Ingles ang email.",
        title: "Ang email mo",
        help: "Mag-attach ng malinaw na litrato o PDF scan ng mga dokumento bago ito ipadala.",
        copyLabel: "Kopyahin ang mensahe",
      },
      viber: {
        intro:
          "Isang beses mo lang ita-type. Ilalagay namin ito sa mensaheng hinihingi ng opisina. Nasa Ingles ang mensahe.",
        title: "Ang mensahe mo sa Viber",
        help: "I-paste ito sa Viber, saka ipadala ang litrato ng mga dokumento sa parehong chat.",
        copyLabel: "Kopyahin ang mensahe",
      },
      summary: {
        intro: "Isang beses mo lang ita-type para handa na kapag kailangan mo.",
        title: "Buod ng Detalye ng Pasyente",
        help: "Gamitin ito sa pagsagot ng mga form, o ipakita sa desk para hindi mo na kailangang tandaan ang lahat.",
        copyLabel: "Kopyahin ang detalye",
      },
    },
    noBlanks: "Kumpleto na ang lahat ng detalye.",
    blanks: (count) => `${count} detalye pa ang blangko`,
    toFix: (count) => `${count} detalye ang kailangang itama`,
    fixFirst: "Kumpletuhin muna ang mga detalyeng may marka sa form.",
    fixInGmail:
      "May detalye pang blangko o kailangang itama. Ayusin ito sa Gmail draft bago mo ipadala.",
    subject: "Subject:",
    openGmail: "Buksan sa Gmail",
    openEmail: "Gumamit ng ibang email app",
    addressedTo: (email) => `, para sa ${email}`,
    copySubject: "Kopyahin ang subject",

    contactHeadings: {
      "Online Portal": "Saan mag-a-apply",
      "Walk-In": "Saan pupunta",
      Email: "Saan ipapadala",
      Viber: "Saan ipapadala",
      "Courier / LBC": "Saan ipapadala",
    },
    contactIntro:
      "Ang mga opisyal na detalyeng ito lang ang gamitin. Kopyahin para iwas-mali sa pag-type.",
    openWebsite: "Buksan ang website",
    copied: "Nakopya!",
    copiedAnnouncement: "Nakopya na sa clipboard.",
    copyFailed: "Kopyahin nang mano-mano",
    copyFailedAnnouncement:
      "Hindi awtomatikong nakopya. Pakikopya nang mano-mano.",

    stepsHeading: "Paano mag-apply",
    stepsIntro: (count) => `Sundin ang ${count} hakbang na ito ayon sa pagkakasunod.`,
    stepLabel: (step) => `Hakbang ${step}:`,
    seeAll: "Tingnan ang lahat ng programa",
  },
};
