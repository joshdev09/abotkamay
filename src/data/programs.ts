export type ProgramGroup = "national" | "guarantee-letter";

export type SubmissionChannel =
  | "Online Portal"
  | "Email"
  | "Viber"
  | "Courier / LBC"
  | "Walk-In";

export type PreCheckDocument = "medical" | "indigency" | "bill" | "letter" | "id";

/** Lets people check a photo of this document on their own device first. */
export interface PreCheckRule {
  /** Kinds of document this requirement accepts. Their rules are in document-check.ts. */
  documents: PreCheckDocument[];
}

export interface RequirementItem {
  id: string;
  title: string;
  plainMeaning: string;
  preCheck?: PreCheckRule;
}

export interface ApplicationStep {
  stepNumber: 1 | 2 | 3 | 4 | 5;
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
  /** The message this office expects. The patient details form fills in each [blank]. */
  messageTemplate?: string;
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
    preCheck: { documents: ["letter"] },
  },
  {
    id: "medical-abstract",
    title: "Medical Certificate or Clinical Abstract",
    plainMeaning:
      "A written medical summary signed by your attending doctor stating the diagnosis and treatment needed, including the doctor's PRC license number.",
    preCheck: { documents: ["medical"] },
  },
  {
    id: "hospital-bill-quotation",
    title: "Hospital Bill (SOA) or Official Cost Quotation",
    plainMeaning:
      "The hospital Statement of Account (SOA) showing your unpaid balance after PhilHealth, or a price quotation from the clinic, lab, or pharmacy.",
    preCheck: { documents: ["bill"] },
  },
  {
    id: "certificate-of-indigency",
    title: "Barangay Certificate of Indigency",
    plainMeaning:
      "A free certificate from your Barangay Hall stating that the patient and family need financial assistance for medical expenses.",
    preCheck: { documents: ["indigency"] },
  },
  {
    id: "valid-ids",
    title: "Valid IDs of Patient and Representative",
    plainMeaning:
      "Clear photocopies of government-issued IDs for both the patient and the relative or caregiver submitting the request.",
    preCheck: { documents: ["id"] },
  },
];

function buildEmailGlTemplate(recipientTitle: string): string {
  return `Subject: Request for Medical Assistance (Guarantee Letter) – [Patient Full Name]

Dear ${recipientTitle},

I am writing to respectfully request medical assistance for the patient below:

Patient Full Name: [Full Name]
Date of Birth / Age: [Month Day, Year / Age]
Complete Home Address: [House No., Street, Barangay, City/Municipality, Province]
Mobile Number: [09XX-XXX-XXXX]
Email Address: [Your Email]
Diagnosis / Medical Need: [e.g., Hospital confinement / Dialysis / Lab test / Chemotherapy]
Hospital or Clinic Name: [Full Hospital Name]
Total Amount Requested / Remaining Bill: [PHP Amount]

Attached are the Request Letter, Medical Abstract/Certificate, Hospital Bill/Quotation, Barangay Certificate of Indigency, and Valid IDs.

Thank you very much.`;
}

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
      description: `Use the email above to send your patient details and attached requirements to ${officeLabel} (${emailAddress}).`,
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
        preCheck: { documents: ["medical"] },
      },
      {
        id: "doh-soa",
        title: "Official Quotation or Hospital Bill (SOA)",
        plainMeaning:
          "Statement of Account (SOA) showing your remaining balance after PhilHealth, or an official price quote for labs or medicines.",
        preCheck: { documents: ["bill"] },
      },
      {
        id: "doh-ids",
        title: "Valid Government ID (Patient & Representative)",
        plainMeaning:
          "Photocopies and originals of valid IDs for the patient and the caregiver (bantay) applying on their behalf.",
        preCheck: { documents: ["id"] },
      },
      {
        id: "doh-indigency",
        title: "Barangay Certificate of Indigency",
        plainMeaning:
          "A free certificate from your Barangay Hall confirming the family needs financial assistance for medical care.",
        preCheck: { documents: ["indigency"] },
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
        preCheck: { documents: ["medical", "bill"] },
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
        preCheck: { documents: ["medical"] },
      },
      {
        id: "dswd-bill-quote",
        title: "Hospital Bill (SOA) or Lab / Medicine Quotation",
        plainMeaning:
          "Itemized Statement of Account (SOA) for hospital confinement, or an official lab/pharmacy quotation for outpatient needs.",
        preCheck: { documents: ["bill"] },
      },
      {
        id: "dswd-ids",
        title: "Valid ID of Patient & Representative",
        plainMeaning:
          "Government-issued ID copies of both the patient and the caregiver claiming assistance.",
        preCheck: { documents: ["id"] },
      },
      {
        id: "dswd-indigency",
        title: "Barangay Certificate of Indigency",
        plainMeaning:
          "Proof from your Barangay Hall confirming residence and financial need for medical assistance.",
        preCheck: { documents: ["indigency"] },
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
    slug: "philhealth-konsulta",
    group: "national",
    plainTitle: "Free Outpatient Checkups, Labs & Basic Medicines",
    agencyName: "PhilHealth Konsulta",
    officialFullName:
      "PhilHealth Konsultasyong Sulit at Tama (Primary Care Benefit Package)",
    oneLineSummary:
      "Covers free outpatient consultations, targeted laboratory tests, and basic medicines at accredited clinics.",
    overviewSummary:
      "PhilHealth Konsulta gives registered Filipinos free outpatient doctor checkups, common laboratory tests, and basic medicines before illness leads to hospital confinement. Simply register with an accredited Konsulta clinic or Rural Health Unit (RHU) and visit in person.",
    hospitalEligibilityNote:
      "Available at accredited Rural Health Units (RHUs), city health centers, and accredited public or private Konsulta clinics nationwide—no Guarantee Letter required.",
    channel: "Walk-In",
    channelSummary:
      "Walk-In at an Accredited Konsulta Clinic or Rural Health Unit (RHU) after registering your chosen provider.",
    filterChannels: ["walk-in-courier"],
    searchKeywords: [
      "philhealth",
      "konsulta",
      "outpatient",
      "checkup",
      "lab test",
      "medicines",
      "rhu",
      "rural health unit",
      "clinic",
      "walk-in",
    ],
    contacts: [
      {
        id: "philhealth-desk",
        label: "Where to Go",
        value: "Accredited PhilHealth Konsulta Clinic or Rural Health Unit (RHU)",
        helperText:
          "Register your chosen clinic via the PhilHealth Member Portal or at your local RHU desk.",
        copyLabel: "Copy Facility Type",
      },
    ],
    officialLinks: [
      {
        label: "PhilHealth Official Website (philhealth.gov.ph)",
        url: "https://www.philhealth.gov.ph",
        note: "Log in to Online Services > Member Portal to choose your accredited Konsulta provider.",
      },
    ],
    requirements: [
      {
        id: "konsulta-pin",
        title: "PhilHealth Identification Number (PIN)",
        plainMeaning:
          "Your 12-digit PhilHealth member number (found on your PhilHealth ID or Member Data Record).",
      },
      {
        id: "konsulta-provider",
        title: "Registered Accredited Konsulta Clinic or RHU",
        plainMeaning:
          "Your selected primary care clinic saved under the Konsulta module in the PhilHealth Member Portal (or registered at the RHU).",
      },
      {
        id: "konsulta-atc",
        title: "Authorization Transaction Code (ATC)",
        plainMeaning:
          "A visit code generated from the PhilHealth Member Portal or with the clinic staff's help on the day of your checkup.",
      },
      {
        id: "konsulta-id",
        title: "Valid Government ID or PhilHealth ID",
        plainMeaning:
          "Any official ID so the clinic reception desk can verify your identity before your checkup or lab exam.",
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Check your PhilHealth PIN and membership",
        description:
          "Ensure you have your 12-digit PhilHealth Identification Number ready before visiting or logging into the portal.",
      },
      {
        stepNumber: 2,
        title: "Register with a nearby Konsulta clinic or RHU",
        description:
          "Open philhealth.gov.ph (Online Services > Member Portal) to select your preferred accredited Konsulta Clinic or Rural Health Unit (RHU).",
      },
      {
        stepNumber: 3,
        title: "Generate your visit code (ATC)",
        description:
          "Get an Authorization Transaction Code (ATC) through the Member Portal, or ask the Konsulta clinic desk to assist you upon arrival.",
      },
      {
        stepNumber: 4,
        title: "Walk in for your doctor consultation",
        description:
          "Present your ID and ATC at the clinic reception desk for your free initial health screening and doctor checkup.",
      },
      {
        stepNumber: 5,
        title: "Complete covered labs and claim basic medicines",
        description:
          "Present your doctor's orders at the clinic's accredited lab or pharmacy desk so covered tests and medicines are provided free of charge.",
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
    messageTemplate: `Good day! Requesting medical assistance (Guarantee Letter) from the Office of Sen. Joel Villanueva:

Full Name of Patient: [Full Name]
Birthday: [Month Day, Year]
Address: [Complete Address]
Cellphone Number: [09XX-XXX-XXXX]
Email Address: [Your Email]
Diagnosis: [Patient Diagnosis]
Hospital Bill Amount: [PHP Amount]

Attached are the Hospital Bill, Medical Certificate, Social Case Study, Patient's Valid ID, and Relative's Valid ID with 3 signatures.`,
    officialLinks: [],
    requirements: [
      {
        id: "jv-bill",
        title: "Hospital Bill (Statement of Account)",
        plainMeaning:
          "Official hospital billing statement showing the patient's unpaid hospital balance.",
        preCheck: { documents: ["bill"] },
      },
      {
        id: "jv-med-cert",
        title: "Medical Certificate",
        plainMeaning:
          "Signed medical summary from your doctor stating the diagnosis and license number.",
        preCheck: { documents: ["medical"] },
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
        preCheck: { documents: ["id"] },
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
        title: "Fill in the patient details",
        description:
          "Fill in the patient's full name, birthday, address, cellphone number, email, diagnosis, and hospital bill amount in the form above, then tap Copy message.",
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
    messageTemplate: buildEmailGlTemplate("Senator Bong Go"),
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
        preCheck: { documents: ["letter"] },
      },
      {
        id: "bg-med-abstract",
        title: "Medical Abstract",
        plainMeaning:
          "Signed summary from your attending doctor explaining the patient's diagnosis and treatment.",
        preCheck: { documents: ["medical"] },
      },
      {
        id: "bg-hospital-bill",
        title: "Hospital Bill (Statement of Account)",
        plainMeaning:
          "Updated hospital bill showing the remaining balance to be covered.",
        preCheck: { documents: ["bill"] },
      },
      {
        id: "bg-indigency",
        title: "Certificate of Indigency",
        plainMeaning:
          "Free certificate from your Barangay Hall confirming financial need for medical assistance.",
        preCheck: { documents: ["indigency"] },
      },
      {
        id: "bg-ids",
        title: "Patient's ID and Representative's ID",
        plainMeaning:
          "Clear copies of valid government IDs for both the patient and the family representative.",
        preCheck: { documents: ["id"] },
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
    officialLinks: [],
    requirements: [
      {
        id: "cb-final-bill",
        title: "Hospital Bill (Preferably Final Billing)",
        plainMeaning:
          "Your official Statement of Account (SOA)—preferably the final billing statement after PhilHealth and senior/PWD discounts.",
        preCheck: { documents: ["bill"] },
      },
      {
        id: "cb-med-cert",
        title: "Medical Certificate",
        plainMeaning:
          "Doctor-signed Medical Certificate or Clinical Abstract showing diagnosis and PRC license number.",
        preCheck: { documents: ["medical"] },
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
        preCheck: { documents: ["id"] },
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
    messageTemplate: buildEmailGlTemplate("Senator Chiz Escudero"),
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
    messageTemplate: buildEmailGlTemplate("Senator Raffy Tulfo"),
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
    messageTemplate: buildEmailGlTemplate("Senator Tito Sotto"),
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
    messageTemplate: buildEmailGlTemplate("Senator Win Gatchalian"),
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
