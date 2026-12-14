export type ProgramGroup = "national" | "guarantee-letter";

export type SubmissionChannel =
  | "Online Portal"
  | "Email"
  | "Viber"
  | "Courier / LBC"
  | "Walk-In";

export interface RequirementItem {
  id: string;
  title: string;
  plainMeaning: string;
}

export interface ApplicationStep {
  stepNumber: number;
  title: string;
  description: string;
}

export interface CopyableContact {
  id: string;
  label: string;
  value: string;
  helperText?: string;
  copyLabel: string;
}

export interface OfficialLink {
  label: string;
  url: string;
  note: string;
}

export interface RequestLetterConfig {
  /** Addressee as printed on the letter, e.g. "Hon. Bong Go". */
  addressee: string;
  /** Lines printed under the addressee (position and office address). */
  addressLines: string[];
  salutation: string;
  /** Checklist item to tick once the letter is generated. */
  requirementId?: string;
  /** True when the office does not list a request letter as a requirement. */
  optional?: boolean;
}

export interface LocationGroup {
  region: string;
  places: string[];
}

/** A list of places where the program can be used (e.g. accredited hospitals). */
export interface ProgramLocations {
  title: string;
  note: string;
  groups: LocationGroup[];
}

export interface AssistanceProgram {
  slug: string;
  group: ProgramGroup;
  plainTitle: string;
  agencyName: string;
  officialFullName: string;
  oneLineSummary: string;
  overviewSummary: string;
  hospitalEligibilityNote: string;
  channel: SubmissionChannel;
  channelSummary: string;
  filterChannels: Array<"online-email-viber" | "walk-in-courier">;
  searchKeywords: string[];
  contacts: CopyableContact[];
  /** Present for offices that accept a written request letter. */
  requestLetter?: RequestLetterConfig;
  /** Hide the "Create your request" tool for benefits that need no application. */
  hideRequestTool?: boolean;
  locations?: ProgramLocations;
  officialLinks: OfficialLink[];
  requirements: RequirementItem[];
  steps: ApplicationStep[];
}

export type QuickFilterId =
  | "all"
  | "national"
  | "guarantee-letter"
  | "online-email-viber"
  | "walk-in-courier";

export const QUICK_FILTERS: ReadonlyArray<{
  id: QuickFilterId;
  label: string;
}> = [
  { id: "all", label: "All Programs" },
  { id: "national", label: "National Agencies" },
  { id: "guarantee-letter", label: "Senate & Congressional GLs" },
  { id: "online-email-viber", label: "Online / Email / Viber" },
  { id: "walk-in-courier", label: "Walk-In / Courier" },
];

const STANDARD_GL_REQUIREMENTS: RequirementItem[] = [
  {
    id: "request-letter",
    title: "Signed Request Letter",
    plainMeaning:
      "A short letter addressed to the Senator or office asking for medical assistance, signed by the patient or family caregiver with your address and active mobile number.",
  },
  {
    id: "medical-abstract",
    title: "Medical Certificate or Clinical Abstract",
    plainMeaning:
      "A written medical summary signed by your attending doctor stating the diagnosis and treatment needed, including the doctor's PRC license number.",
  },
  {
    id: "hospital-bill-quotation",
    title: "Hospital Bill (SOA) or Official Cost Quotation",
    plainMeaning:
      "The hospital Statement of Account (SOA) showing your unpaid balance after PhilHealth, or a price quotation from the clinic, lab, or pharmacy.",
  },
  {
    id: "certificate-of-indigency",
    title: "Barangay Certificate of Indigency",
    plainMeaning:
      "A free certificate from your Barangay Hall stating that the patient and family need financial assistance for medical expenses.",
  },
  {
    id: "valid-ids",
    title: "Valid IDs of Patient and Representative",
    plainMeaning:
      "Clear photocopies of government-issued IDs for both the patient and the relative or caregiver submitting the request.",
  },
];

function buildEmailGlSteps(
  officeLabel: string,
  emailAddress: string
): ApplicationStep[] {
  return [
    {
      stepNumber: 1,
      title: "Confirm your hospital accepts Guarantee Letters",
      description:
        "Ask your hospital Billing or Social Service desk if they accept a Guarantee Letter (GL) from this Senate office, and note the exact hospital payee name.",
    },
    {
      stepNumber: 2,
      title: "Prepare and check all 5 documents",
      description:
        "Gather your signed Request Letter, doctor's Medical Abstract/Certificate, Hospital Bill or Quotation, Barangay Certificate of Indigency, and Valid IDs.",
    },
    {
      stepNumber: 3,
      title: "Take clear photos or PDF scans of every page",
      description:
        "Make sure all signatures, doctor PRC numbers, and hospital bill amounts are bright, uncropped, and easy to read.",
    },
    {
      stepNumber: 4,
      title: `Email your packet to ${emailAddress}`,
      description: `Use the template above to send your patient details and attached requirements to ${officeLabel} (${emailAddress}).`,
    },
    {
      stepNumber: 5,
      title: "Present your Guarantee Letter at the billing desk",
      description:
        "Monitor your email for approval, then print or forward the issued Guarantee Letter to the hospital billing or cashier desk to deduct it from your bill.",
    },
  ];
}

export const PROGRAMS: AssistanceProgram[] = [
  {
    slug: "doh-zero-balance-billing",
    group: "national",
    plainTitle: "₱0 Hospital Bill in a DOH Hospital Ward",
    agencyName: "DOH Zero Balance Billing",
    officialFullName: "Zero Balance Billing (ZBB) in DOH Hospitals — Department of Health & PhilHealth",
    oneLineSummary:
      "Pay nothing at discharge when admitted to a basic (ward) bed in a DOH hospital—no application needed.",
    overviewSummary:
      "When a patient is admitted to a basic or ward bed in a DOH hospital, PhilHealth and the DOH cover the whole bill—room, doctors' fees, laboratory tests, operating room, and medicines—so the family pays nothing at discharge. Every Filipino counts as a PhilHealth member under the Universal Health Care Law, and PhilHealth asks for no extra documents or interview.",
    hospitalEligibilityNote:
      "Applies to DOH-run hospitals, and only to basic (ward) accommodation. Choosing a private room or a room upgrade means regular charges apply. Some private hospitals also offer a limited number of no-balance-billing ward beds—ask their admitting desk.",
    channel: "Walk-In",
    channelSummary:
      "No application needed. At the admitting desk of a DOH hospital, ask for a basic (ward) bed.",
    filterChannels: ["walk-in-courier"],
    searchKeywords: [
      "zero balance billing",
      "zbb",
      "no balance billing",
      "nbb",
      "free hospital",
      "free confinement",
      "ward",
      "basic accommodation",
      "doh hospital",
      "hospital bill",
      "surgery",
      "operation",
      "philhealth",
      "walk-in",
    ],
    contacts: [
      {
        id: "zbb-where",
        label: "Where to Go",
        value: "Admitting desk of any DOH hospital — ask for a basic (ward) bed",
        helperText:
          "Examples in Metro Manila: Rizal Medical Center, Philippine Heart Center, Lung Center of the Philippines, National Kidney and Transplant Institute, and Philippine Children's Medical Center.",
        copyLabel: "Copy Where to Go",
      },
    ],
    hideRequestTool: true,
    officialLinks: [
      {
        label: "DOH Hospitals Directory",
        url: "https://doh.gov.ph/doh-hospitals-directory",
        note: "Check whether your nearest hospital is a DOH hospital.",
      },
    ],
    requirements: [
      {
        id: "zbb-ward",
        title: "Ask for a Basic (Ward) Bed",
        plainMeaning:
          "Say \"ward\" or \"basic accommodation\" at admission. Private rooms and room upgrades are not covered.",
      },
      {
        id: "zbb-philhealth",
        title: "PhilHealth ID or Number (if you have one)",
        plainMeaning:
          "Not required to qualify—every Filipino is covered—but having it ready helps the billing desk process your record.",
      },
      {
        id: "zbb-valid-id",
        title: "Patient's Valid ID",
        plainMeaning: "Any government ID so the hospital can register the patient correctly.",
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Go to a DOH hospital",
        description:
          "Check the DOH Hospitals Directory if you are unsure whether your hospital is DOH-run.",
      },
      {
        stepNumber: 2,
        title: "Ask for a basic (ward) bed at admission",
        description:
          "Tell the admitting desk you want ward or basic accommodation. This is what makes the stay free.",
      },
      {
        stepNumber: 3,
        title: "Check your bill before discharge",
        description:
          "Your Statement of Account should show a zero balance for covered services. If you are asked to pay, politely ask the billing desk about Zero Balance Billing.",
      },
    ],
  },
  {
    slug: "doh-maifip",
    group: "national",
    plainTitle: "Hospital Bills, Lab Tests & Medicines",
    agencyName: "DOH MAIFIP",
    officialFullName:
      "Medical Assistance to Indigent and Financially Incapacitated Patients (Malasakit Center)",
    oneLineSummary:
      "Covers hospital bills, lab tests, procedures, and medicines via Malasakit Centers and DOH partner hospitals.",
    overviewSummary:
      "DOH MAIFIP helps pay hospital confinement bills, diagnostic scans, surgeries, dialysis, and medicines that PhilHealth does not fully cover. Assistance is processed through hospital Malasakit Centers, Medical Social Service desks, or Provincial DOH Offices and applied directly to your bill.",
    hospitalEligibilityNote:
      "Works across DOH-retained public hospitals and accredited partner facilities. Before lining up, check whether your hospital is listed in the official DOH Hospitals Directory.",
    channel: "Walk-In",
    channelSummary:
      "Walk-In at a Hospital Malasakit Center, Medical Social Service (MSS) Desk, or Provincial DOH Office (PDOHO).",
    filterChannels: ["walk-in-courier"],
    searchKeywords: [
      "doh",
      "maifip",
      "malasakit center",
      "hospital bill",
      "lab test",
      "scan",
      "medicines",
      "dialysis",
      "mss",
      "pdoho",
      "walk-in",
      "public hospital",
      "guarantee letter",
    ],
    contacts: [
      {
        id: "doh-desk",
        label: "Where to Submit In Person",
        value:
          "Hospital Malasakit Center, Medical Social Service (MSS) Desk, or Provincial DOH Office (PDOHO)",
        helperText:
          "Go to the Malasakit Center or Medical Social Service office inside your hospital.",
        copyLabel: "Copy Desk Name",
      },
    ],
    officialLinks: [
      {
        label: "Check Accredited Facilities (DOH Hospitals Directory)",
        url: "https://doh.gov.ph/doh-hospitals-directory",
        note: "Verify if your public or partner hospital is listed under DOH.",
      },
    ],
    requirements: [
      {
        id: "doh-med-cert",
        title: "Medical Certificate or Clinical Abstract",
        plainMeaning:
          "A doctor's written summary of the patient's illness and treatment plan, signed with the doctor's PRC license number.",
      },
      {
        id: "doh-soa",
        title: "Official Quotation or Hospital Bill (SOA)",
        plainMeaning:
          "Statement of Account (SOA) showing your remaining balance after PhilHealth, or an official price quote for labs or medicines.",
      },
      {
        id: "doh-ids",
        title: "Valid Government ID (Patient & Representative)",
        plainMeaning:
          "Photocopies and originals of valid IDs for the patient and the caregiver (bantay) applying on their behalf.",
      },
      {
        id: "doh-indigency",
        title: "Barangay Certificate of Indigency",
        plainMeaning:
          "A free certificate from your Barangay Hall confirming the family needs financial assistance for medical care.",
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Verify your hospital in the DOH directory",
        description:
          "Check doh.gov.ph/doh-hospitals-directory or ask your hospital billing desk if they process DOH MAIFIP assistance.",
      },
      {
        stepNumber: 2,
        title: "Complete your four core documents",
        description:
          "Secure your signed Medical Certificate/Clinical Abstract, updated Statement of Account (SOA) or quotation, valid IDs, and Barangay Certificate of Indigency.",
      },
      {
        stepNumber: 3,
        title: "Visit the Malasakit Center or MSS Desk",
        description:
          "Walk in at the hospital Malasakit Center, Medical Social Service (MSS) Desk, or Provincial DOH Office (PDOHO) with your complete folder.",
      },
      {
        stepNumber: 4,
        title: "Complete the social worker assessment",
        description:
          "Answer the medical social worker's brief interview so they can evaluate your financial need and approve your coverage amount.",
      },
      {
        stepNumber: 5,
        title: "Present your endorsement at hospital billing",
        description:
          "Once approved, your MAIFIP Guarantee Letter or endorsement is deducted straight from your hospital bill or cashier balance.",
      },
    ],
  },
  {
    slug: "pcso-map",
    group: "national",
    plainTitle: "Confinement, Dialysis & Cancer Treatment Aid",
    agencyName: "PCSO MAP",
    officialFullName:
      "Philippine Charity Sweepstakes Office — Medical Access Program (MAP)",
    oneLineSummary:
      "Provides Guarantee Letters for confinement, dialysis, chemotherapy, and labs via the online portal.",
    overviewSummary:
      "PCSO MAP issues Guarantee Letters directly to partner hospitals, dialysis clinics, and pharmacies to cover confinement bills, cancer treatments, and procedures. Applications are filed online using PDF scans under 2 MB per file.",
    hospitalEligibilityNote:
      "Valid at PCSO Partner Health Facilities, including many government and accredited private hospitals. Confirm with your hospital Billing Desk that they accept PCSO Guarantee Letters before applying.",
    channel: "Online Portal",
    channelSummary:
      "Apply online via the PCSO Online MAP Application System (onlinemap.pcso.gov.ph or pcso.gov.ph under E-Services).",
    filterChannels: ["online-email-viber"],
    searchKeywords: [
      "pcso",
      "map",
      "online portal",
      "onlinemap",
      "otp",
      "pdf",
      "hospital bill",
      "confinement",
      "dialysis",
      "chemotherapy",
      "lab test",
      "private hospital",
      "guarantee letter",
    ],
    contacts: [
      {
        id: "pcso-portal-url",
        label: "PCSO Online MAP Application URL",
        value: "https://www.onlinemap.pcso.gov.ph",
        helperText:
          "Also reachable via pcso.gov.ph under E-Services > Online MAP Application.",
        copyLabel: "Copy Portal URL",
      },
    ],
    officialLinks: [
      {
        label: "Open PCSO Online MAP Portal",
        url: "https://www.onlinemap.pcso.gov.ph",
        note: "Official online system for uploading PDF requirements and tracking requests.",
      },
      {
        label: "PCSO Official Website (E-Services)",
        url: "https://www.pcso.gov.ph",
        note: "Main PCSO website with MAP guidelines and branch directory.",
      },
    ],
    requirements: [
      {
        id: "pcso-app-form",
        title: "Duly Accomplished MAP Application Form",
        plainMeaning:
          "The official PCSO medical request form filled out accurately (available on pcso.gov.ph).",
      },
      {
        id: "pcso-identity",
        title: "Valid Proof of Patient Identity",
        plainMeaning:
          "A government-issued ID of the patient (or Birth Certificate for infants and young children), plus the representative's valid ID.",
      },
      {
        id: "pcso-med-docs",
        title: "Medical Abstract, Billing Statement, Prescriptions, or Lab Quotes",
        plainMeaning:
          "Signed doctor's Medical Abstract and Hospital Billing Statement (SOA), or prescriptions and lab quotations depending on your treatment.",
      },
      {
        id: "pcso-pdf-limit",
        title: "Under-2MB PDF Scans of Every Document",
        plainMeaning:
          "All files must be converted into clear PDF files smaller than 2 MB each so the PCSO online portal accepts your upload.",
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Prepare PDF files under 2 MB each",
        description:
          "Scan your MAP Application Form, valid ID, Medical Abstract, and Hospital Billing Statement or quotation into clear PDF files (under 2 MB per file).",
      },
      {
        stepNumber: 2,
        title: "Open the PCSO Online MAP system and create an account",
        description:
          "Visit onlinemap.pcso.gov.ph (or pcso.gov.ph > E-Services > Online MAP Application) and register your applicant details.",
      },
      {
        stepNumber: 3,
        title: "Verify your email and log in with OTP",
        description:
          "Confirm your email address and sign in using the One-Time Password (OTP) sent to your email or mobile number.",
      },
      {
        stepNumber: 4,
        title: "Fill out the form and upload your PDFs",
        description:
          "Select your partner healthcare facility and nature of medical request, upload each under-2MB PDF requirement, and submit.",
      },
      {
        stepNumber: 5,
        title: "Present your Guarantee Letter at hospital billing",
        description:
          "Once approved, download or print the PCSO Guarantee Letter from your account/email and hand it to your hospital billing or cashier desk.",
      },
    ],
  },
  {
    slug: "dswd-aics",
    group: "national",
    plainTitle: "Emergency Medical, Lab & Medicine Assistance",
    agencyName: "DSWD AICS",
    officialFullName:
      "Department of Social Welfare and Development — Assistance to Individuals in Crisis Situation",
    oneLineSummary:
      "Offers Guarantee Letters or cash aid for urgent hospital bills, lab tests, and medicines.",
    overviewSummary:
      "DSWD AICS helps individuals and families in sudden medical crisis pay for hospital bills, laboratory exams, dialysis, chemotherapy, and prescribed medicines. Assistance is given as a Guarantee Letter to the provider or cash aid after a social worker interview.",
    hospitalEligibilityNote:
      "Accepted at government hospitals and many participating private hospitals, diagnostic clinics, and pharmacies. Confirm with your hospital Billing Desk if they accept DSWD Guarantee Letters.",
    channel: "Walk-In",
    channelSummary:
      "Walk-In at a DSWD Crisis Intervention Unit (CIU) or Hospital Malasakit Center.",
    filterChannels: ["walk-in-courier"],
    searchKeywords: [
      "dswd",
      "aics",
      "crisis",
      "ciu",
      "malasakit center",
      "cash aid",
      "guarantee letter",
      "hospital bill",
      "lab test",
      "medicines",
      "walk-in",
    ],
    contacts: [
      {
        id: "dswd-desk",
        label: "Where to Apply In Person",
        value:
          "DSWD Crisis Intervention Unit (CIU) or DSWD Desk at a Hospital Malasakit Center",
        helperText:
          "Visit your regional DSWD Field Office CIU or the DSWD counter inside a Malasakit Center.",
        copyLabel: "Copy Desk Name",
      },
    ],
    officialLinks: [
      {
        label: "DSWD Official Website (dswd.gov.ph)",
        url: "https://www.dswd.gov.ph",
        note: "Check official DSWD Field Office locations and AICS guidelines.",
      },
    ],
    requirements: [
      {
        id: "dswd-abstract",
        title: "Medical Certificate or Clinical Abstract",
        plainMeaning:
          "Recent doctor-signed medical summary showing the diagnosis and physician's PRC license number.",
      },
      {
        id: "dswd-bill-quote",
        title: "Hospital Bill (SOA) or Lab / Medicine Quotation",
        plainMeaning:
          "Itemized Statement of Account (SOA) for hospital confinement, or an official lab/pharmacy quotation for outpatient needs.",
      },
      {
        id: "dswd-ids",
        title: "Valid ID of Patient & Representative",
        plainMeaning:
          "Government-issued ID copies of both the patient and the caregiver claiming assistance.",
      },
      {
        id: "dswd-indigency",
        title: "Barangay Certificate of Indigency",
        plainMeaning:
          "Proof from your Barangay Hall confirming residence and financial need for medical assistance.",
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Prepare your medical and barangay folder",
        description:
          "Gather your Medical Certificate/Clinical Abstract, Hospital Bill or Lab/Medicine Quotation, Valid IDs, and Barangay Certificate of Indigency.",
      },
      {
        stepNumber: 2,
        title: "Confirm provider acceptance if using a private clinic",
        description:
          "Ask your private hospital, lab, or pharmacy if they honor DSWD Guarantee Letters before queuing.",
      },
      {
        stepNumber: 3,
        title: "Walk in to the DSWD CIU or Malasakit Center",
        description:
          "Line up early at your nearest DSWD Crisis Intervention Unit (CIU) or Malasakit Center DSWD desk to get a queue number.",
      },
      {
        stepNumber: 4,
        title: "Complete the social worker interview",
        description:
          "A licensed DSWD social worker will review your documents and assess the approved Guarantee Letter or cash aid amount.",
      },
      {
        stepNumber: 5,
        title: "Present your Guarantee Letter or claim aid",
        description:
          "Submit your Guarantee Letter to the hospital billing/cashier desk or pharmacy, or claim approved cash aid at the DSWD cashier.",
      },
    ],
  },
  {
    slug: "philhealth-yakap",
    group: "national",
    plainTitle: "Free Checkups, Lab Tests & Up to ₱20,000 in Medicines",
    agencyName: "PhilHealth YAKAP",
    officialFullName:
      "PhilHealth YAKAP (Yaman ng Kalusugan Program) — formerly PhilHealth Konsulta",
    oneLineSummary:
      "Free checkups, 13 lab tests, cancer screening, and up to ₱20,000 a year in medicines through your chosen clinic.",
    overviewSummary:
      "YAKAP, formerly PhilHealth Konsulta, gives registered members free primary care checkups, 13 types of laboratory and diagnostic tests, and early screening for breast, liver, lung, and colorectal cancer. Through PhilHealth GAMOT, each member and qualified dependent also gets up to ₱20,000 a year in outpatient medicines from a list of 75, at about 3,400 accredited pharmacies.",
    hospitalEligibilityNote:
      "Use the one accredited YAKAP clinic you registered with. Medicines are free only with a prescription from an accredited YAKAP doctor issued through the GAMOT app. The ₱20,000 medicine benefit resets every calendar year and does not carry over.",
    channel: "Walk-In",
    channelSummary:
      "Register with one accredited YAKAP clinic (eGovPH app, PhilHealth Member Portal, any PhilHealth office, or the clinic itself), then walk in for your visits.",
    filterChannels: ["walk-in-courier"],
    searchKeywords: [
      "philhealth",
      "yakap",
      "konsulta",
      "gamot",
      "free medicines",
      "maintenance medicines",
      "pharmacy",
      "outpatient",
      "checkup",
      "lab test",
      "cancer screening",
      "egov",
      "rhu",
      "clinic",
      "walk-in",
    ],
    contacts: [
      {
        id: "yakap-register",
        label: "Where to Register",
        value:
          "eGovPH app (YAKAP section) · PhilHealth Member Portal · any PhilHealth Local Health Insurance Office · an accredited YAKAP clinic",
        helperText: "Registration is free. In the eGovPH app, open YAKAP and tap \"Add YAKAP Clinic\".",
        copyLabel: "Copy Registration Options",
      },
    ],
    officialLinks: [
      {
        label: "PhilHealth Official Website (philhealth.gov.ph)",
        url: "https://www.philhealth.gov.ph",
        note: "Use the Member Portal to register with a YAKAP clinic or check your PhilHealth number.",
      },
    ],
    requirements: [
      {
        id: "yakap-pin",
        title: "PhilHealth Identification Number (PIN)",
        plainMeaning:
          "Your 12-digit PhilHealth member number (found on your PhilHealth ID or Member Data Record). No PIN yet? Get one at any PhilHealth office or the Member Portal.",
      },
      {
        id: "yakap-clinic",
        title: "Your Chosen YAKAP Clinic",
        plainMeaning:
          "Pick one accredited YAKAP clinic. You can switch any time before your first visit; after it, transfers are allowed only from October to December and take effect January 1.",
      },
      {
        id: "yakap-id",
        title: "Valid Government ID or PhilHealth ID",
        plainMeaning:
          "Any official ID so the clinic can verify your identity before your checkup or lab test.",
      },
      {
        id: "yakap-rx",
        title: "YAKAP Doctor's Prescription (for free medicines)",
        plainMeaning:
          "Issued by your accredited YAKAP doctor through the GAMOT app. Bring it to an accredited GAMOT pharmacy to get your medicines free.",
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Get your PhilHealth number (PIN)",
        description:
          "Find it on your PhilHealth ID or Member Data Record. If you don't have one, register at any PhilHealth office or the Member Portal.",
      },
      {
        stepNumber: 2,
        title: "Register with one YAKAP clinic",
        description:
          "Use the eGovPH app, the PhilHealth Member Portal, a PhilHealth office, or ask an accredited YAKAP clinic directly. Each family member registers separately.",
      },
      {
        stepNumber: 3,
        title: "Complete your first visit",
        description:
          "Your registration is completed at your first visit (First Patient Encounter) to the clinic you chose. Bring your ID and PIN.",
      },
      {
        stepNumber: 4,
        title: "Get your free lab tests and screenings",
        description:
          "Your YAKAP doctor orders the covered lab tests and, if you are at risk, free screening for breast, liver, lung, or colorectal cancer.",
      },
      {
        stepNumber: 5,
        title: "Claim free medicines at a GAMOT pharmacy",
        description:
          "Bring your YAKAP doctor's GAMOT prescription to an accredited pharmacy. Up to ₱20,000 worth of listed medicines per person each year is free.",
      },
    ],
  },
  {
    slug: "doh-cancer-assistance-fund",
    group: "national",
    plainTitle: "Cancer Tests, Chemotherapy, Radiation & Medicines",
    agencyName: "DOH Cancer Assistance Fund",
    officialFullName: "Cancer Assistance Fund (CAF) — Department of Health",
    oneLineSummary:
      "Up to ₱150,000 for cancer tests, chemotherapy, radiation, and medicines at 36 DOH hospitals.",
    overviewSummary:
      "The DOH Cancer Assistance Fund helps cancer patients, survivors, and people at high risk pay for diagnostic tests, chemotherapy, radiation therapy, and selected medicines—up to ₱150,000. It works on top of PhilHealth and Malasakit assistance, and is processed by the social worker at one of 36 DOH-designated hospitals.",
    hospitalEligibilityNote:
      "Covers 8 priority cancer groups: breast, childhood, gynecologic, liver, adult blood, head and neck, lung, and prostate, kidney, and urinary bladder cancers. The fund can only be used at the 36 hospitals listed on this page.",
    channel: "Walk-In",
    channelSummary:
      "Walk-In at the Medical Social Service office of one of the 36 Cancer Assistance Fund hospitals.",
    filterChannels: ["walk-in-courier"],
    searchKeywords: [
      "cancer",
      "caf",
      "cancer assistance fund",
      "chemotherapy",
      "chemo",
      "radiation",
      "oncology",
      "breast cancer",
      "leukemia",
      "lung cancer",
      "doh",
      "walk-in",
    ],
    contacts: [
      {
        id: "caf-where",
        label: "Where to Go",
        value: "Medical Social Service office of a Cancer Assistance Fund hospital",
        helperText: "A social worker assesses your request. See the full list of 36 hospitals below.",
        copyLabel: "Copy Where to Go",
      },
    ],
    locations: {
      title: "The 36 Cancer Assistance Fund hospitals",
      note: "As announced by the DOH in July 2026.",
      groups: [
        {
          region: "Metro Manila (NCR)",
          places: [
            "Philippine General Hospital",
            "National Kidney and Transplant Institute",
            "Philippine Children's Medical Center",
            "Lung Center of the Philippines",
            "National Children's Hospital",
            "Amang Rodriguez Memorial Medical Center",
            "East Avenue Medical Center",
            "Jose R. Reyes Memorial Medical Center",
            "Rizal Medical Center",
            "Tondo Medical Center",
          ],
        },
        {
          region: "Luzon",
          places: [
            "Baguio General Hospital and Medical Center",
            "Region I Medical Center",
            "Ilocos Training and Regional Medical Center",
            "Mariano Marcos Memorial Hospital and Medical Center",
            "Cagayan Valley Medical Center",
            "Region II Trauma and Medical Center",
            "Jose B. Lingad Memorial Regional Hospital",
            "Bataan General Hospital and Medical Center",
            "Dr. Paulino J. Garcia Memorial Research and Medical Center",
            "Batangas Medical Center",
            "Oriental Mindoro Provincial Hospital",
            "Bicol Medical Center",
            "Bicol Regional Hospital and Medical Center",
          ],
        },
        {
          region: "Visayas",
          places: [
            "Western Visayas Medical Center",
            "Angel Salazar Memorial General Hospital",
            "Corazon Locsin Montelibano Memorial Regional Hospital",
            "Vicente Sotto Memorial Medical Center",
            "Eastern Visayas Medical Center",
          ],
        },
        {
          region: "Mindanao",
          places: [
            "Zamboanga City Medical Center",
            "Cotabato Sanitarium and General Hospital",
            "Northern Mindanao Medical Center",
            "Amai Pakpak Medical Center",
            "Southern Philippines Medical Center",
            "Davao Regional Medical Center",
            "Cotabato Regional and Medical Center",
            "Democrito O. Plaza Memorial Provincial Hospital",
          ],
        },
      ],
    },
    officialLinks: [],
    requirements: [
      {
        id: "caf-abstract",
        title: "Medical Abstract",
        plainMeaning:
          "A written summary from your doctor of the cancer diagnosis and the treatment needed.",
      },
      {
        id: "caf-plan",
        title: "Doctor's Prescription or Treatment Plan",
        plainMeaning:
          "The prescription, chemotherapy protocol, or treatment plan from your oncologist, showing the tests, medicines, or procedures to be covered.",
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Make sure your hospital is on the list",
        description:
          "The fund can only be used at the 36 DOH-designated hospitals listed on this page.",
      },
      {
        stepNumber: 2,
        title: "Get your documents from your doctor",
        description:
          "Ask your oncologist for your Medical Abstract and your prescription or treatment plan.",
      },
      {
        stepNumber: 3,
        title: "Go to the Medical Social Service office",
        description:
          "A social worker assesses your situation and helps you fill out the request.",
      },
      {
        stepNumber: 4,
        title: "Wait for your request to be approved",
        description:
          "Your documents are evaluated before approval. The DOH has directed hospitals to process these requests quickly.",
      },
      {
        stepNumber: 5,
        title: "Use the assistance at the hospital",
        description:
          "Once approved, the fund is applied to your covered tests, chemotherapy, radiation, or medicines at that hospital.",
      },
    ],
  },
  {
    slug: "owwa-medplus",
    group: "national",
    plainTitle: "Extra Hospital Bill Help for OFWs",
    agencyName: "OWWA MEDplus",
    officialFullName:
      "Supplementary Medical Assistance (MEDplus) — Overseas Workers Welfare Administration",
    oneLineSummary:
      "Up to ₱50,000 on top of PhilHealth for OWWA members hospitalized for a serious illness.",
    overviewSummary:
      "MEDplus helps OWWA-member OFWs and their qualified dependents pay hospital bills for a serious (\"dreaded\") disease. It pays an amount equal to the PhilHealth case rate benefit, up to ₱50,000 per OFW member. Apply in person at an OWWA Regional Welfare Office—there are no fees.",
    hospitalEligibilityNote:
      "Only for OWWA members and their qualified dependents. Claim the hospital stay under PhilHealth first, because you need PhilHealth's Benefit Payment Notice to apply. For illnesses MEDplus does not cover, ask the same office about OWWA Welfare Assistance (medical).",
    channel: "Walk-In",
    channelSummary:
      "Walk-In at an OWWA Regional Welfare Office (Social Benefits Unit), Monday to Friday, 8:00 AM – 5:00 PM.",
    filterChannels: ["walk-in-courier"],
    searchKeywords: [
      "owwa",
      "medplus",
      "ofw",
      "overseas filipino worker",
      "seafarer",
      "seaman",
      "hospital bill",
      "dreaded disease",
      "welfare assistance",
      "walk-in",
    ],
    contacts: [
      {
        id: "owwa-rwo",
        label: "Where to Apply",
        value: "OWWA Regional Welfare Office (RWO) – Social Benefits Unit",
        helperText:
          "Open Monday to Friday, 8:00 AM – 5:00 PM. No fees. The assistance is released about 3 weeks after approval.",
        copyLabel: "Copy Office Name",
      },
    ],
    officialLinks: [
      {
        label: "OWWA Official Website (owwa.gov.ph)",
        url: "https://owwa.gov.ph",
        note: "Find the address of your nearest OWWA Regional Welfare Office.",
      },
    ],
    requirements: [
      {
        id: "mp-membership-record",
        title: "OFW Membership Record (MR)",
        plainMeaning:
          "Proof that the OFW is an OWWA member. The Regional Welfare Office issues this when you apply.",
      },
      {
        id: "mp-passport",
        title: "Copy of the OFW's Passport or Seaman's Book (SIRB)",
        plainMeaning: "A photocopy of the OFW member's passport, or Seaman's Identification Record Book for seafarers.",
      },
      {
        id: "mp-ids",
        title: "2 Valid IDs and One 1x1 ID Picture of the Claimant",
        plainMeaning: "Two government or company IDs and one 1x1 photo of the person filing the claim.",
      },
      {
        id: "mp-bpn",
        title: "PhilHealth Benefit Payment Notice (BPN)",
        plainMeaning:
          "PhilHealth's notice of what it paid for the hospital stay. Get this from PhilHealth after the claim is processed.",
      },
      {
        id: "mp-medcert",
        title: "Medical Certificate Showing Date(s) of Procedure",
        plainMeaning:
          "Signed by the attending doctor of the hospital or clinic, showing the dates of treatment or procedure.",
      },
      {
        id: "mp-spa",
        title: "Notarized Special Power of Attorney (only if the OFW is abroad)",
        plainMeaning:
          "Needed only when the OFW is abroad and a next-of-kin files the claim. The OFW signs it and it is notarized.",
      },
      {
        id: "mp-relationship",
        title: "Proof of Relationship to the OFW (PSA)",
        plainMeaning:
          "From PSA or the Local Civil Registry: the OFW's CENOMAR if single, the Marriage Certificate, the OFW's Birth Certificate if a parent is filing, or for the OFW's child, the child's birth certificate and the deceased spouse's death certificate.",
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Get your PhilHealth and medical papers",
        description:
          "After the hospital stay, secure PhilHealth's Benefit Payment Notice and a medical certificate with the date(s) of procedure.",
      },
      {
        stepNumber: 2,
        title: "Go to the OWWA Regional Welfare Office",
        description:
          "Visit Monday to Friday, 8:00 AM – 5:00 PM, and get a queue number.",
      },
      {
        stepNumber: 3,
        title: "Present the OFW's ID and get the application form",
        description:
          "Staff check the OFW's membership, issue the Membership Record, and give you the form and checklist if you qualify.",
      },
      {
        stepNumber: 4,
        title: "Submit the form and documents",
        description:
          "Staff review your documents (about 15 minutes) and tell you whether the claim is approved.",
      },
      {
        stepNumber: 5,
        title: "Claim your financial assistance",
        description:
          "For approved claims, the assistance is released in about 3 weeks. There are no fees.",
      },
    ],
  },
  {
    slug: "senior-pwd-discount",
    group: "national",
    plainTitle: "20% Off Medicines & Hospital Bills for Seniors and PWDs",
    agencyName: "Senior Citizen & PWD Discount",
    officialFullName:
      "20% Discount and VAT Exemption — RA 9994 (Senior Citizens) and RA 10754 (Persons with Disability)",
    oneLineSummary:
      "By law, seniors (60+) and PWDs get 20% off plus no VAT on medicines, hospital bills, and lab tests.",
    overviewSummary:
      "Senior citizens aged 60 and above and persons with disability are entitled by law to a 20% discount and exemption from the 12% VAT on medicines, hospital bills, and laboratory and diagnostic tests. There is nothing to apply for—just present your ID at the pharmacy, laboratory, or hospital billing desk.",
    hospitalEligibilityNote:
      "In hospitals, the discount must be applied before discharge and is deducted before PhilHealth benefits. A patient who is both a senior and a PWD gets only one 20% discount. Seniors refused the discount on medicines can file a complaint with their city or municipal Office for Senior Citizens Affairs (OSCA).",
    channel: "Walk-In",
    channelSummary:
      "No application needed. Present your ID at the pharmacy counter, laboratory, or hospital billing desk before paying.",
    filterChannels: ["walk-in-courier"],
    searchKeywords: [
      "senior citizen",
      "senior",
      "pwd",
      "person with disability",
      "discount",
      "20%",
      "vat",
      "osca",
      "pdao",
      "medicines",
      "pharmacy",
      "drugstore",
      "hospital bill",
      "lab test",
    ],
    contacts: [
      {
        id: "discount-ids",
        label: "Where to Get Your ID",
        value:
          "Seniors: Office for Senior Citizens Affairs (OSCA) of your city or municipality · PWDs: your city or municipal PWD Affairs Office (PDAO) or Social Welfare Office",
        copyLabel: "Copy Where to Get ID",
      },
    ],
    hideRequestTool: true,
    officialLinks: [
      {
        label: "PhilHealth: How Senior and PWD Discounts Apply to Hospital Bills",
        url: "https://www.philhealth.gov.ph/news/2023/seniorpwd_discounts.pdf",
        note: "Official explanation of the order of deductions on your hospital bill.",
      },
    ],
    requirements: [
      {
        id: "sd-senior-id",
        title: "Senior Citizen ID (for seniors 60+)",
        plainMeaning:
          "The ID from your city or municipal OSCA or barangay. Your Philippine passport or another government document showing your age is also accepted.",
      },
      {
        id: "sd-pwd-id",
        title: "PWD ID (for persons with disability)",
        plainMeaning: "Issued by your city or municipal PWD Affairs Office (PDAO) or Social Welfare Office.",
      },
      {
        id: "sd-prescription",
        title: "Doctor's Prescription (for prescription medicines only)",
        plainMeaning:
          "Needed when buying prescription medicines. Not needed for over-the-counter medicines.",
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Bring your ID (and prescription)",
        description:
          "Bring your Senior Citizen or PWD ID, plus your doctor's prescription if you are buying prescription medicines.",
      },
      {
        stepNumber: 2,
        title: "Ask for the discount before you pay",
        description:
          "Present your ID at the pharmacy, laboratory, or hospital billing desk. You should get 20% off and no 12% VAT.",
      },
      {
        stepNumber: 3,
        title: "In hospitals, check your bill before discharge",
        description:
          "The discount must appear on your Statement of Account before discharge, deducted before PhilHealth benefits.",
      },
    ],
  },
  {
    slug: "sen-joel-villanueva",
    group: "guarantee-letter",
    plainTitle: "Hospital Bill Guarantee Letter via Viber",
    agencyName: "Office of Sen. Joel Villanueva",
    officialFullName: "Senate Medical Assistance — Office of Sen. Joel Villanueva",
    oneLineSummary:
      "Issues medical Guarantee Letters by sending patient details and document photos via Viber.",
    overviewSummary:
      "The Office of Sen. Joel Villanueva accepts Guarantee Letter (GL) requests directly through Viber so families do not have to travel to Pasay City just to inquire. Send the required patient details in one message along with clear photos of your hospital and ID documents.",
    hospitalEligibilityNote:
      "Confirm with your hospital Billing or Social Service desk first that they accept Senate Guarantee Letters and ask for the exact payee name.",
    channel: "Viber",
    channelSummary:
      "Send patient details and clear document photos via Viber to 0917-874-7362.",
    filterChannels: ["online-email-viber"],
    searchKeywords: [
      "joel villanueva",
      "villanueva",
      "senator",
      "senate",
      "viber",
      "0917-874-7362",
      "guarantee letter",
      "hospital bill",
      "social case study",
      "3 signatures",
    ],
    contacts: [
      {
        id: "villanueva-viber",
        label: "Official Viber Number",
        value: "0917-874-7362",
        helperText:
          "Message on Viber with your complete patient details and attached document photos.",
        copyLabel: "Copy Viber Number",
      },
    ],
    officialLinks: [],
    requirements: [
      {
        id: "jv-bill",
        title: "Hospital Bill (Statement of Account)",
        plainMeaning:
          "Official hospital billing statement showing the patient's unpaid hospital balance.",
      },
      {
        id: "jv-med-cert",
        title: "Medical Certificate",
        plainMeaning:
          "Signed medical summary from your doctor stating the diagnosis and license number.",
      },
      {
        id: "jv-case-study",
        title: "Social Case Study",
        plainMeaning:
          "A short financial and family background report prepared by a hospital social worker or your City/Municipal Social Welfare Office (CSWDO/MSWDO).",
      },
      {
        id: "jv-patient-id",
        title: "Photocopy of Valid ID of Patient",
        plainMeaning:
          "Clear copy or photo of the patient's government-issued ID.",
      },
      {
        id: "jv-relative-id-3sig",
        title: "Photocopy of Valid ID of Relative with 3 Signatures",
        plainMeaning:
          "A photocopy of the caregiver/relative's valid ID with three (3) handwritten signatures signed right beside or below the ID copy.",
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Confirm Guarantee Letter acceptance at your hospital",
        description:
          "Ask the hospital Billing Desk if they honor Senate Guarantee Letters so you know your request can be credited before billing.",
      },
      {
        stepNumber: 2,
        title: "Prepare your 5 documents including 3 signatures",
        description:
          "Gather your Hospital Bill, Medical Certificate, Social Case Study, Patient's ID photocopy, and Relative's ID photocopy signed 3 times.",
      },
      {
        stepNumber: 3,
        title: "Copy the patient details template",
        description:
          "Tap Copy Message Template above and fill in the patient's full name, birthday, address, cellphone number, email, diagnosis, and hospital bill amount.",
      },
      {
        stepNumber: 4,
        title: "Send message and clear photos on Viber (0917-874-7362)",
        description:
          "Paste the filled-in patient details into Viber and attach clear, well-lit photos of all 5 required documents.",
      },
      {
        stepNumber: 5,
        title: "Present the Guarantee Letter at hospital billing",
        description:
          "Wait for confirmation and instructions from the office, then submit the issued Guarantee Letter to your hospital billing or cashier desk.",
      },
    ],
  },
  {
    slug: "sen-bong-go",
    group: "guarantee-letter",
    plainTitle: "Hospital & Medical Guarantee Letter (Email or Courier)",
    agencyName: "Office of Sen. Bong Go",
    officialFullName: "Constituency Services Unit — Office of Sen. Bong Go",
    oneLineSummary:
      "Issues medical Guarantee Letters via email, LBC/JRS/J&T courier, or the Senate PAC Dropbox.",
    overviewSummary:
      "The Office of Sen. Bong Go processes medical Guarantee Letters for hospital bills, diagnostics, and treatments through email or physical dropbox/courier submission. Verify that your hospital is in the DOH directory and submit all five required documents clearly.",
    hospitalEligibilityNote:
      "Confirm your hospital listing via the official DOH Hospitals Directory (doh.gov.ph/doh-hospitals-directory) and check with hospital billing that they accept Senate Guarantee Letters.",
    channel: "Email",
    channelSummary:
      "Email malasakit@senatorbonggo.ph (concerns: senbgconcerns@gmail.com) or send via LBC / JRS / J&T or Senate PAC Dropbox in Pasay City.",
    filterChannels: ["online-email-viber", "walk-in-courier"],
    searchKeywords: [
      "bong go",
      "malasakit",
      "senator",
      "senate",
      "email",
      "malasakit@senatorbonggo.ph",
      "senbgconcerns@gmail.com",
      "lbc",
      "jrs",
      "j&t",
      "courier",
      "dropbox",
      "pasay",
      "guarantee letter",
      "hospital bill",
    ],
    contacts: [
      {
        id: "bong-go-email",
        label: "Primary Medical Assistance Email",
        value: "malasakit@senatorbonggo.ph",
        helperText: "Send your scanned medical assistance requirements here.",
        copyLabel: "Copy Email",
      },
      {
        id: "bong-go-concerns",
        label: "Concerns & Follow-Up Email",
        value: "senbgconcerns@gmail.com",
        helperText: "For follow-ups or general assistance concerns.",
        copyLabel: "Copy Concerns Email",
      },
      {
        id: "bong-go-courier",
        label: "Courier (LBC / JRS / J&T) or Senate PAC Dropbox Address",
        value:
          "Constituency Services Unit – Office of Senator Bong Go, 5th Floor, GSIS Financial Center, Diokno Blvd., Pasay City",
        helperText: "Office Telephone: (632) 8552-6601 Loc 5581",
        copyLabel: "Copy Courier Address",
      },
      {
        id: "bong-go-phone",
        label: "Office Trunkline",
        value: "(632) 8552-6601 Loc 5581",
        copyLabel: "Copy Phone Number",
      },
    ],
    requestLetter: {
      addressee: "Hon. Bong Go",
      addressLines: [
        "Senator, Senate of the Philippines",
        "Constituency Services Unit – Office of Senator Bong Go",
        "5th Floor, GSIS Financial Center, Diokno Blvd., Pasay City",
      ],
      salutation: "Dear Senator Go,",
      requirementId: "bg-request-letter",
    },
    officialLinks: [
      {
        label: "Check Hospital Listing (DOH Hospitals Directory)",
        url: "https://doh.gov.ph/doh-hospitals-directory",
        note: "Verify your hospital is listed before submitting your Guarantee Letter request.",
      },
    ],
    requirements: [
      {
        id: "bg-request-letter",
        title: "Request Letter Addressed to Senator Bong Go",
        plainMeaning:
          "A signed letter requesting medical assistance, with the patient or caregiver's original handwritten signature, home address, and active mobile number.",
      },
      {
        id: "bg-med-abstract",
        title: "Medical Abstract",
        plainMeaning:
          "Signed summary from your attending doctor explaining the patient's diagnosis and treatment.",
      },
      {
        id: "bg-hospital-bill",
        title: "Hospital Bill (Statement of Account)",
        plainMeaning:
          "Updated hospital bill showing the remaining balance to be covered.",
      },
      {
        id: "bg-indigency",
        title: "Certificate of Indigency",
        plainMeaning:
          "Free certificate from your Barangay Hall confirming financial need for medical assistance.",
      },
      {
        id: "bg-ids",
        title: "Patient's ID and Representative's ID",
        plainMeaning:
          "Clear copies of valid government IDs for both the patient and the family representative.",
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Check the DOH hospital listing",
        description:
          "Confirm your hospital appears in doh.gov.ph/doh-hospitals-directory and ask hospital billing if they accept Senate Guarantee Letters.",
      },
      {
        stepNumber: 2,
        title: "Prepare all 5 documents with original signatures",
        description:
          "Write and sign the Request Letter (include your address and mobile number) and attach your Medical Abstract, Hospital Bill, Certificate of Indigency, and both IDs.",
      },
      {
        stepNumber: 3,
        title: "Choose Email or Courier / Dropbox",
        description:
          "Email clear scans to malasakit@senatorbonggo.ph, OR send a clear paper copy via LBC / JRS / J&T or the Senate PAC Dropbox in Pasay City.",
      },
      {
        stepNumber: 4,
        title: "Track or follow up if needed",
        description:
          "Keep your mobile line open for updates, or follow up via senbgconcerns@gmail.com or (632) 8552-6601 Loc 5581.",
      },
      {
        stepNumber: 5,
        title: "Present your Guarantee Letter at hospital billing",
        description:
          "Once issued, bring or forward the Guarantee Letter to the hospital billing or cashier desk so it is credited against your balance.",
      },
    ],
  },
  {
    slug: "cong-carlos-bolilia",
    group: "guarantee-letter",
    plainTitle: "Local Congressional District Medical Guarantee Letter",
    agencyName: "Cong. Carlos Bolilia (District Office)",
    officialFullName:
      "Congressional District Office — Example: Office of Rep. Carlos Bolilia",
    oneLineSummary:
      "Walk-in medical Guarantee Letters through your local Congressional District Office.",
    overviewSummary:
      "Your local Congressional District Office can issue medical Guarantee Letters for constituents facing hospital bills. District offices vary by the patient's registered municipality or legislative district—below is the verified example workflow for Cong. Carlos Bolilia's District Office.",
    hospitalEligibilityNote:
      "Confirm that your patient is a registered resident/voter of the congressional district and ask the hospital Billing Desk if they accept Congressional Guarantee Letters.",
    channel: "Walk-In",
    channelSummary:
      "Walk-In at the Congressional District Office (e.g., Near Jollibee Bayan, Rosario, Batangas; varies by patient's district).",
    filterChannels: ["walk-in-courier"],
    searchKeywords: [
      "congress",
      "congressional",
      "congressman",
      "representative",
      "carlos bolilia",
      "bolilia",
      "rosario",
      "batangas",
      "district office",
      "walk-in",
      "final billing",
      "social case study",
      "3 signatures",
      "guarantee letter",
    ],
    contacts: [
      {
        id: "bolilia-office",
        label: "District Office Location (Example)",
        value: "Near Jollibee Bayan, Rosario, Batangas",
        helperText:
          "Note: Congressional District Offices vary depending on the patient's registered municipality or legislative district.",
        copyLabel: "Copy Office Location",
      },
    ],
    requestLetter: {
      addressee: "Hon. Carlos Bolilia",
      addressLines: ["Representative, Congressional District Office", "Rosario, Batangas"],
      salutation: "Dear Congressman Bolilia,",
      optional: true,
    },
    officialLinks: [],
    requirements: [
      {
        id: "cb-final-bill",
        title: "Hospital Bill (Preferably Final Billing)",
        plainMeaning:
          "Your official Statement of Account (SOA)—preferably the final billing statement after PhilHealth and senior/PWD discounts.",
      },
      {
        id: "cb-med-cert",
        title: "Medical Certificate",
        plainMeaning:
          "Doctor-signed Medical Certificate or Clinical Abstract showing diagnosis and PRC license number.",
      },
      {
        id: "cb-case-study",
        title: "Social Case Study",
        plainMeaning:
          "A financial and household assessment prepared by your Municipal/City Social Welfare Office (MSWDO/CSWDO) or hospital social worker.",
      },
      {
        id: "cb-patient-id",
        title: "Photocopy of Valid ID of Patient",
        plainMeaning:
          "Clear photocopy of the patient's government-issued ID showing district residency.",
      },
      {
        id: "cb-relative-id-3sig",
        title: "Photocopy of Valid ID of Relative with 3 Signatures",
        plainMeaning:
          "Photocopy of the representative's valid ID signed three (3) times beside or below the ID image.",
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Confirm your registered congressional district",
        description:
          "Check which Congressional District covers your patient's registered municipality/city (for example, Rosario, Batangas for Cong. Carlos Bolilia).",
      },
      {
        stepNumber: 2,
        title: "Request Final Billing and Social Case Study",
        description:
          "Ask hospital billing for your Hospital Bill (preferably Final Billing) and secure your Medical Certificate and Social Case Study.",
      },
      {
        stepNumber: 3,
        title: "Prepare ID photocopies with 3 signatures",
        description:
          "Photocopy the patient's Valid ID and the relative's Valid ID, and have the relative sign 3 times on their ID photocopy.",
      },
      {
        stepNumber: 4,
        title: "Submit in person at the District Office",
        description:
          "Walk in at the Congressional District Office (e.g., near Jollibee Bayan, Rosario, Batangas) to submit your documents for assessment.",
      },
      {
        stepNumber: 5,
        title: "Present your Guarantee Letter at hospital billing",
        description:
          "Once released, bring the Guarantee Letter or endorsement to the hospital billing or cashier desk before discharge.",
      },
    ],
  },
  {
    slug: "sen-chiz-escudero",
    group: "guarantee-letter",
    plainTitle: "Hospital & Procedure Guarantee Letter via Email",
    agencyName: "Office of Sen. Chiz Escudero",
    officialFullName: "Senate Medical Assistance — Office of Sen. Chiz Escudero",
    oneLineSummary:
      "Accepts standard Guarantee Letter medical assistance requests directly via email.",
    overviewSummary:
      "The Office of Sen. Chiz Escudero accepts Guarantee Letter (GL) applications for hospital bills, laboratory tests, and procedures via email. Prepare all five standard Guarantee Letter requirements and send clear copies to the official assistance email.",
    hospitalEligibilityNote:
      "Ask your hospital Billing or Social Service desk first if they accept Senate Guarantee Letters and verify the exact hospital payee name.",
    channel: "Email",
    channelSummary: "Send your complete requirements via email to sen.escudero@gmail.com.",
    filterChannels: ["online-email-viber"],
    searchKeywords: [
      "chiz escudero",
      "escudero",
      "senator",
      "senate",
      "email",
      "sen.escudero@gmail.com",
      "guarantee letter",
      "hospital bill",
      "lab test",
    ],
    contacts: [
      {
        id: "escudero-email",
        label: "Official Assistance Email",
        value: "sen.escudero@gmail.com",
        helperText: "Attach clear scans or photos of all 5 standard GL requirements.",
        copyLabel: "Copy Email",
      },
    ],
    requestLetter: {
      addressee: "Hon. Chiz Escudero",
      addressLines: ["Senator", "Senate of the Philippines"],
      salutation: "Dear Senator Escudero,",
      requirementId: "request-letter",
    },
    officialLinks: [],
    requirements: STANDARD_GL_REQUIREMENTS,
    steps: buildEmailGlSteps(
      "Office of Sen. Chiz Escudero",
      "sen.escudero@gmail.com"
    ),
  },
  {
    slug: "sen-raffy-tulfo",
    group: "guarantee-letter",
    plainTitle: "Hospital & Medical Guarantee Letter via Email",
    agencyName: "Office of Sen. Raffy Tulfo",
    officialFullName: "Senate Medical Assistance — Office of Sen. Raffy Tulfo",
    oneLineSummary:
      "Processes standard medical Guarantee Letter requests sent via email.",
    overviewSummary:
      "The Office of Sen. Raffy Tulfo receives medical assistance requests for hospital confinement bills, diagnostic quotes, and procedures through a dedicated assistance email. Prepare all five standard requirements before sending your email to avoid delays.",
    hospitalEligibilityNote:
      "Confirm with your hospital Billing Desk that they accept Senate Guarantee Letters before submitting your email.",
    channel: "Email",
    channelSummary:
      "Send your complete requirements via email to medical.assistance@teamtulfo.com.",
    filterChannels: ["online-email-viber"],
    searchKeywords: [
      "raffy tulfo",
      "tulfo",
      "teamtulfo",
      "senator",
      "senate",
      "email",
      "medical.assistance@teamtulfo.com",
      "guarantee letter",
      "hospital bill",
    ],
    contacts: [
      {
        id: "tulfo-email",
        label: "Official Medical Assistance Email",
        value: "medical.assistance@teamtulfo.com",
        helperText: "Attach clear scans or photos of all 5 standard GL requirements.",
        copyLabel: "Copy Email",
      },
    ],
    requestLetter: {
      addressee: "Hon. Raffy Tulfo",
      addressLines: ["Senator", "Senate of the Philippines"],
      salutation: "Dear Senator Tulfo,",
      requirementId: "request-letter",
    },
    officialLinks: [],
    requirements: STANDARD_GL_REQUIREMENTS,
    steps: buildEmailGlSteps(
      "Office of Sen. Raffy Tulfo",
      "medical.assistance@teamtulfo.com"
    ),
  },
  {
    slug: "sen-tito-sotto",
    group: "guarantee-letter",
    plainTitle: "Medical Assistance Guarantee Letter via Email",
    agencyName: "Office of Sen. Tito Sotto",
    officialFullName: "Senate Medical Assistance — Office of Sen. Tito Sotto",
    oneLineSummary:
      "Handles standard medical Guarantee Letter requests through its assistance email.",
    overviewSummary:
      "The Office of Sen. Tito Sotto accepts Guarantee Letter (GL) requests for hospital bills, diagnostic tests, and medical procedures by email. Send clear scans or photos of all five standard documents with active contact details.",
    hospitalEligibilityNote:
      "Confirm with your hospital Billing or Social Service desk that they accept Senate Guarantee Letters.",
    channel: "Email",
    channelSummary:
      "Send your complete requirements via email to spao.sottomaip@gmail.com.",
    filterChannels: ["online-email-viber"],
    searchKeywords: [
      "tito sotto",
      "sotto",
      "spao",
      "senator",
      "senate",
      "email",
      "spao.sottomaip@gmail.com",
      "guarantee letter",
      "hospital bill",
    ],
    contacts: [
      {
        id: "sotto-email",
        label: "Official Assistance Email",
        value: "spao.sottomaip@gmail.com",
        helperText: "Attach clear scans or photos of all 5 standard GL requirements.",
        copyLabel: "Copy Email",
      },
    ],
    requestLetter: {
      addressee: "Hon. Tito Sotto",
      addressLines: ["Senator", "Senate of the Philippines"],
      salutation: "Dear Senator Sotto,",
      requirementId: "request-letter",
    },
    officialLinks: [],
    requirements: STANDARD_GL_REQUIREMENTS,
    steps: buildEmailGlSteps(
      "Office of Sen. Tito Sotto",
      "spao.sottomaip@gmail.com"
    ),
  },
  {
    slug: "sen-win-gatchalian",
    group: "guarantee-letter",
    plainTitle: "Medical & Hospital Guarantee Letter via Email",
    agencyName: "Office of Sen. Win Gatchalian",
    officialFullName: "Senate Medical Assistance — Office of Sen. Win Gatchalian",
    oneLineSummary:
      "Processes standard medical Guarantee Letter requests sent via email.",
    overviewSummary:
      "The Office of Sen. Win Gatchalian accepts medical assistance Guarantee Letter requests for hospital bills, laboratory tests, and treatment quotations via email. Check off all five standard documents before emailing your request.",
    hospitalEligibilityNote:
      "Ask your hospital Billing Desk first if they honor Senate Guarantee Letters and confirm the exact payee name.",
    channel: "Email",
    channelSummary:
      "Send your complete requirements via email to winassistancediv@gmail.com.",
    filterChannels: ["online-email-viber"],
    searchKeywords: [
      "win gatchalian",
      "gatchalian",
      "senator",
      "senate",
      "email",
      "winassistancediv@gmail.com",
      "guarantee letter",
      "hospital bill",
    ],
    contacts: [
      {
        id: "gatchalian-email",
        label: "Official Assistance Email",
        value: "winassistancediv@gmail.com",
        helperText: "Attach clear scans or photos of all 5 standard GL requirements.",
        copyLabel: "Copy Email",
      },
    ],
    requestLetter: {
      addressee: "Hon. Win Gatchalian",
      addressLines: ["Senator", "Senate of the Philippines"],
      salutation: "Dear Senator Gatchalian,",
      requirementId: "request-letter",
    },
    officialLinks: [],
    requirements: STANDARD_GL_REQUIREMENTS,
    steps: buildEmailGlSteps(
      "Office of Sen. Win Gatchalian",
      "winassistancediv@gmail.com"
    ),
  },
  {
    slug: "office-of-the-president",
    group: "guarantee-letter",
    plainTitle: "Executive Medical Guarantee Letter via Mail / Courier",
    agencyName: "Office of the President (PACE)",
    officialFullName:
      "Office of the President / Presidential Action Center (PACE)",
    oneLineSummary:
      "Receives medical Guarantee Letter packets via mail or courier (LBC) to Malacañang Complex.",
    overviewSummary:
      "The Presidential Action Center (PACE) under the Office of the President receives medical assistance requests sent via mail or courier such as LBC. Place clear copies of all five standard documents inside a sealed envelope addressed to the Presidential Help Desk.",
    hospitalEligibilityNote:
      "Accepted at government hospitals and participating private partner hospitals. Ask your hospital Billing Desk if they honor Guarantee Letters from the Office of the President / PACE.",
    channel: "Courier / LBC",
    channelSummary:
      "Send via Mail / Courier (LBC) to Presidential Help Desk / Presidential Action Center, Malacañang Complex, Manila.",
    filterChannels: ["walk-in-courier"],
    searchKeywords: [
      "office of the president",
      "president",
      "pace",
      "presidential action center",
      "malacanang",
      "malacañang",
      "manila",
      "lbc",
      "courier",
      "mail",
      "guarantee letter",
      "hospital bill",
    ],
    contacts: [
      {
        id: "pace-address",
        label: "Mail / Courier (LBC) Delivery Address",
        value:
          "Presidential Help Desk / Presidential Action Center (PACE), Malacañang Complex, Manila",
        helperText:
          "Write your active mobile number clearly inside your Request Letter so PACE can contact you.",
        copyLabel: "Copy Courier Address",
      },
    ],
    requestLetter: {
      addressee: "His Excellency, The President of the Philippines",
      addressLines: [
        "Attention: Presidential Help Desk / Presidential Action Center (PACE)",
        "Malacañang Complex, Manila",
      ],
      salutation: "Your Excellency:",
      requirementId: "request-letter",
    },
    officialLinks: [],
    requirements: STANDARD_GL_REQUIREMENTS,
    steps: [
      {
        stepNumber: 1,
        title: "Confirm hospital acceptance of PACE Guarantee Letters",
        description:
          "Check with your hospital Billing Desk that they accept Guarantee Letters from the Office of the President / PACE and note the exact payee name.",
      },
      {
        stepNumber: 2,
        title: "Assemble all 5 standard documents",
        description:
          "Prepare your signed Request Letter (with active mobile number), Medical Abstract/Certificate, Hospital Bill or Quotation, Barangay Certificate of Indigency, and Valid IDs.",
      },
      {
        stepNumber: 3,
        title: "Address your envelope clearly",
        description:
          "Label the pouch or envelope to Presidential Help Desk / Presidential Action Center, Malacañang Complex, Manila, and include your return address and mobile number.",
      },
      {
        stepNumber: 4,
        title: "Send via LBC or reliable courier and keep the receipt",
        description:
          "Ship your packet via LBC or mail and keep your courier tracking number to verify delivery to Malacañang Complex.",
      },
      {
        stepNumber: 5,
        title: "Present your Guarantee Letter at hospital billing",
        description:
          "Once approved and released, submit the Guarantee Letter to your hospital billing or cashier desk so it is applied to your bill.",
      },
    ],
  },
];

export function getProgramBySlug(slug: string): AssistanceProgram | undefined {
  return PROGRAMS.find((program) => program.slug === slug);
}
