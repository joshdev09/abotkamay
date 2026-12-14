export type ProgramCategory =
  | "lab-tests"
  | "hospital-bills"
  | "medicines-dialysis";

export type ApplicationChannel =
  | "Walk-In"
  | "Online Portal"
  | "Email / Courier";

export interface RequirementItem {
  id: string;
  title: string;
  plainMeaning: string;
}

export interface ApplicationStep {
  stepNumber: 1 | 2 | 3 | 4;
  title: string;
  description: string;
}

export interface AssistanceProgram {
  slug: string;
  plainTitle: string;
  officialName: string;
  officialFullName: string;
  oneLineSummary: string;
  overviewSummary: string;
  qualificationSummary: string;
  channel: ApplicationChannel;
  channelDetails: string;
  categories: ProgramCategory[];
  searchKeywords: string[];
  publicHospitalGuidance: string;
  privateHospitalGuidance: string;
  officialPortal: {
    label: string;
    url: string;
    note: string;
  };
  requirements: RequirementItem[];
  steps: ApplicationStep[];
}

export const CATEGORY_OPTIONS: ReadonlyArray<{
  id: "all" | ProgramCategory;
  label: string;
}> = [
  { id: "all", label: "All Programs" },
  { id: "lab-tests", label: "Lab Tests & Scans" },
  { id: "hospital-bills", label: "Hospital Bills" },
  { id: "medicines-dialysis", label: "Medicines & Dialysis" },
];

export const PROGRAMS: AssistanceProgram[] = [
  {
    slug: "doh-maifip",
    plainTitle: "Hospital Bills, Lab Tests & Medicines",
    officialName: "DOH MAIFIP",
    officialFullName:
      "Medical Assistance to Indigent and Financially Incapacitated Patients (Malasakit Center)",
    oneLineSummary:
      "Helps pay remaining hospital bills, laboratory tests, surgeries, and medicines after PhilHealth.",
    overviewSummary:
      "DOH MAIFIP pays for hospital confinement bills, diagnostic scans, surgeries, dialysis, and medicines that PhilHealth does not fully cover. Assistance is issued as a Guarantee Letter or hospital credit applied directly to your bill.",
    qualificationSummary:
      "Open to indigent or financially struggling Filipino patients—including senior citizens, PWDs, and working families facing heavy medical costs—whose expenses exceed what they can pay out of pocket.",
    channel: "Walk-In",
    channelDetails:
      "Apply in person at the Malasakit Center or Medical Social Service desk inside a DOH or partner hospital.",
    categories: ["hospital-bills", "lab-tests", "medicines-dialysis"],
    searchKeywords: [
      "doh",
      "maifip",
      "malasakit center",
      "hospital bill",
      "lab test",
      "scan",
      "x-ray",
      "ct scan",
      "mri",
      "surgery",
      "dialysis",
      "chemotherapy",
      "medicines",
      "public hospital",
      "private hospital",
      "indigent",
      "guarantee letter",
    ],
    publicHospitalGuidance:
      "Go directly to the hospital's Malasakit Center or Medical Social Service Office. DOH-retained and government hospitals accept MAIFIP Guarantee Letters and process endorsements on-site before you are discharged.",
    privateHospitalGuidance:
      "Ask the private hospital's Billing or Social Service desk first if they have an active DOH MAIFIP partnership. If they accept DOH Guarantee Letters, request the itemized bill and apply through a DOH Center for Health Development (regional office) or a participating Malasakit Center.",
    officialPortal: {
      label: "Department of Health Official Website (doh.gov.ph)",
      url: "https://doh.gov.ph",
      note: "Check official DOH announcements, MAIFIP guidelines, and regional Center for Health Development directories.",
    },
    requirements: [
      {
        id: "clinical-abstract",
        title: "Medical Certificate or Clinical Abstract",
        plainMeaning:
          "A short written summary from your attending doctor explaining your diagnosis and treatment, signed with the doctor's PRC license number.",
      },
      {
        id: "soa-quotation",
        title: "Statement of Account (SOA) or Official Cost Quotation",
        plainMeaning:
          "The itemized hospital bill showing your remaining balance after PhilHealth deductions, or a price quote from the lab or pharmacy.",
      },
      {
        id: "valid-id",
        title: "Valid Government-Issued ID",
        plainMeaning:
          "One photocopy and original ID of the patient, plus the ID of the family caregiver (bantay) submitting the papers.",
      },
      {
        id: "indigency-proof",
        title: "Barangay Certificate of Indigency or 4Ps ID",
        plainMeaning:
          "A free paper from your Barangay Hall stating that the patient needs financial assistance for medical care (or your 4Ps ID if enrolled).",
      },
      {
        id: "prescription-lab-request",
        title: "Doctor's Prescription or Laboratory Request (if outpatient)",
        plainMeaning:
          "Needed only if you are claiming help for medicines, blood tests, or scans outside an inpatient room.",
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Gather your medical and ID papers first",
        description:
          "Ask your doctor for a signed Clinical Abstract with their PRC license number, get an updated Statement of Account (SOA) from billing, and secure a Barangay Certificate of Indigency.",
      },
      {
        stepNumber: 2,
        title: "Visit the Malasakit Center or Medical Social Service desk",
        description:
          "Bring your folder of documents to the Malasakit Center inside your government hospital (or ask your private hospital billing desk if they accept DOH MAIFIP Guarantee Letters).",
      },
      {
        stepNumber: 3,
        title: "Complete the social worker interview",
        description:
          "A licensed medical social worker will review your household income, family size, and remaining bill to determine the approved MAIFIP coverage amount.",
      },
      {
        stepNumber: 4,
        title: "Present the Guarantee Letter at the hospital cashier",
        description:
          "Once approved, your Guarantee Letter or endorsement is deducted directly from your hospital bill or pharmacy charge—no cash passes through your hands.",
      },
    ],
  },
  {
    slug: "pcso-map",
    plainTitle: "Confinement, Dialysis & Cancer Treatment Aid",
    officialName: "PCSO MAP",
    officialFullName:
      "Philippine Charity Sweepstakes Office — Medical Access Program",
    oneLineSummary:
      "Issues Guarantee Letters for hospital confinement, dialysis, chemotherapy, and specialty medicines.",
    overviewSummary:
      "PCSO MAP provides financial help through a Guarantee Letter sent to partner public and private hospitals, dialysis clinics, and medicine providers. It covers hospital confinement balances, cancer treatments, dialysis, and specialized procedures.",
    qualificationSummary:
      "Available to all Filipino patients needing medical financial assistance—whether confined in a government or accredited private hospital—who submit complete clinical and billing documents.",
    channel: "Online Portal",
    channelDetails:
      "Submit PDF scans online via the PCSO Online MAP Application portal, or apply in person at PCSO Branch Offices and Malasakit Centers.",
    categories: ["hospital-bills", "lab-tests", "medicines-dialysis"],
    searchKeywords: [
      "pcso",
      "map",
      "imap",
      "guarantee letter",
      "hospital bill",
      "confinement",
      "dialysis",
      "chemotherapy",
      "cancer",
      "medicines",
      "lab test",
      "private hospital",
      "public hospital",
      "online portal",
    ],
    publicHospitalGuidance:
      "Government hospitals accept PCSO MAP Guarantee Letters. You can submit documents online via PCSO E-Services or walk in at the hospital's Malasakit Center PCSO desk.",
    privateHospitalGuidance:
      "Many private hospitals and private dialysis or pharmacy partners accept PCSO Guarantee Letters. Confirm with your hospital's Billing Office that they are a PCSO Partner Health Facility before uploading your documents online.",
    officialPortal: {
      label: "PCSO Official Website & Online MAP Portal (pcso.gov.ph)",
      url: "https://www.pcso.gov.ph",
      note: "Select E-Services > Online MAP Application. Prepare PDF files under 2MB each before starting.",
    },
    requirements: [
      {
        id: "map-form",
        title: "Accomplished PCSO MAP Application Form",
        plainMeaning:
          "The official request form available for free on pcso.gov.ph or at any PCSO branch and Malasakit Center.",
      },
      {
        id: "clinical-abstract-pcso",
        title: "Original or Certified Clinical Abstract / Discharge Summary",
        plainMeaning:
          "Your doctor's signed medical summary showing the patient's diagnosis, attending physician's full name, and PRC license number.",
      },
      {
        id: "billing-statement-pcso",
        title: "Original Statement of Account (SOA) or Official Quotation",
        plainMeaning:
          "A signed hospital bill showing your unpaid balance, or a price quotation from a PCSO-accredited pharmacy or dialysis center.",
      },
      {
        id: "patient-representative-ids",
        title: "Valid ID of the Patient and Family Representative",
        plainMeaning:
          "Government ID, Senior Citizen ID, or Birth Certificate (for young children) of the patient, plus valid ID of the caregiver applying.",
      },
      {
        id: "promissory-note-if-discharged",
        title: "Notarized Promissory Note (only if already discharged)",
        plainMeaning:
          "Required only when the patient has already left the hospital with an unpaid balance and needs PCSO to settle the remaining amount.",
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Confirm partner status and scan documents as PDFs",
        description:
          "Verify that your hospital, lab, or pharmacy accepts PCSO Guarantee Letters, then scan each requirement into clear PDF files (under 2MB per file if applying online).",
      },
      {
        stepNumber: 2,
        title: "Apply via the PCSO Online MAP Portal or branch desk",
        description:
          "Go to pcso.gov.ph (E-Services > Online MAP Application) to register with an email OTP and get a queue number, or submit your folder at a PCSO branch or Malasakit Center.",
      },
      {
        stepNumber: 3,
        title: "Wait for evaluation and Guarantee Letter approval",
        description:
          "PCSO staff verify your medical documents and issue an approved Guarantee Letter (GL) sent to your portal dashboard or email notification.",
      },
      {
        stepNumber: 4,
        title: "Submit the Guarantee Letter to hospital billing",
        description:
          "Print or present the official PCSO Guarantee Letter at the hospital billing or partner pharmacy counter so the approved amount is credited to your account.",
      },
    ],
  },
  {
    slug: "dswd-aics",
    plainTitle: "Emergency Medical, Lab & Medicine Assistance",
    officialName: "DSWD AICS",
    officialFullName:
      "Department of Social Welfare and Development — Assistance to Individuals in Crisis Situation",
    oneLineSummary:
      "Provides Guarantee Letters or cash aid for urgent hospital bills, lab tests, and medicines.",
    overviewSummary:
      "DSWD AICS supports Filipino individuals and families facing sudden medical crises by paying for medicines, laboratory tests, dialysis, chemotherapy, or hospital bills. Aid is released either as a Guarantee Letter to the provider or direct cash assistance for smaller urgent needs.",
    qualificationSummary:
      "Open to indigent, vulnerable, or crisis-affected Filipinos—including low-income earners, solo parents, senior citizens, and PWDs—assessed by a DSWD social worker.",
    channel: "Walk-In",
    channelDetails:
      "Apply at a DSWD Crisis Intervention Unit (CIU), DSWD Field/SWAD Office, or the DSWD desk in a Malasakit Center.",
    categories: ["hospital-bills", "lab-tests", "medicines-dialysis"],
    searchKeywords: [
      "dswd",
      "aics",
      "crisis",
      "cash assistance",
      "guarantee letter",
      "lab test",
      "hospital bill",
      "medicines",
      "dialysis",
      "chemo",
      "indigency",
      "public hospital",
      "private hospital",
      "walk-in",
    ],
    publicHospitalGuidance:
      "Public hospitals accept DSWD AICS Guarantee Letters, and many have a DSWD desk inside their Malasakit Center so you do not need to travel to a separate office.",
    privateHospitalGuidance:
      "Private hospitals often accept DSWD Guarantee Letters, especially for emergency or large hospital bills. Ask your private hospital billing office if they accept DSWD GLs before lining up at a DSWD Crisis Intervention Unit.",
    officialPortal: {
      label: "DSWD Official Website (dswd.gov.ph)",
      url: "https://www.dswd.gov.ph",
      note: "Find the nearest DSWD Field Office, Satellite Office, or Crisis Intervention Unit schedule in your region.",
    },
    requirements: [
      {
        id: "medical-cert-dswd",
        title: "Recent Medical Certificate or Clinical Abstract",
        plainMeaning:
          "Issued within the last 3 to 6 months, signed by your doctor with their PRC license or PTR number clearly written.",
      },
      {
        id: "prescription-or-soa-dswd",
        title: "Hospital Bill (SOA), Prescription, or Lab Request with Cost",
        plainMeaning:
          "An updated hospital billing statement for admitted patients, or a doctor's prescription/lab request with a price quote from the pharmacy or clinic.",
      },
      {
        id: "valid-id-dswd",
        title: "Valid Government ID of Claimant / Representative",
        plainMeaning:
          "Any official ID (National ID, Senior Citizen ID, Voter's ID, Postal ID, or Driver's License) of the person claiming the aid.",
      },
      {
        id: "barangay-indigency-dswd",
        title: "Barangay Certificate of Indigency or Residency",
        plainMeaning:
          "A certificate from your Barangay Hall confirming where you live and that your household needs help with medical costs.",
      },
      {
        id: "social-case-study",
        title: "Social Case Study Report (if requested for large bills)",
        plainMeaning:
          "A short background report prepared by your City or Municipal Social Welfare Office (CSWDO/MSWDO), usually needed only for higher hospital bill amounts.",
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Prepare recent medical and barangay papers",
        description:
          "Make sure your Medical Abstract is dated within 3–6 months with the doctor's license number, and attach your Barangay Indigency Certificate and ID copies.",
      },
      {
        stepNumber: 2,
        title: "Visit the DSWD Crisis Intervention Unit or Malasakit desk",
        description:
          "Go early to your nearest DSWD Field Office, Satellite/SWAD Office, or hospital Malasakit Center to get a queue number and submit your folder for screening.",
      },
      {
        stepNumber: 3,
        title: "Speak with the DSWD social worker",
        description:
          "Answer brief questions about your patient's condition and household situation so the social worker can assess the assistance amount.",
      },
      {
        stepNumber: 4,
        title: "Claim your Guarantee Letter or cash assistance",
        description:
          "Receive your Guarantee Letter to hand over to the hospital cashier, pharmacy, or laboratory—or collect approved cash aid at the DSWD disbursing counter.",
      },
    ],
  },
  {
    slug: "philhealth-konsulta",
    plainTitle: "Free Outpatient Checkups, Labs & Basic Medicines",
    officialName: "PhilHealth Konsulta",
    officialFullName:
      "PhilHealth Konsultasyong Sulit at Tama (Primary Care Benefit Package)",
    oneLineSummary:
      "Covers outpatient doctor consultations, 13 common lab tests, and basic medicines before hospitalization.",
    overviewSummary:
      "PhilHealth Konsulta gives all PhilHealth members and their dependents free primary checkups, targeted laboratory tests, and essential outpatient medicines at an accredited clinic. Using Konsulta early helps you catch illnesses before they turn into expensive hospital stays.",
    qualificationSummary:
      "Every registered Filipino PhilHealth member—employed, self-paying, indigent, senior citizen, or dependent—is eligible once you choose and register with an accredited Konsulta provider.",
    channel: "Online Portal",
    channelDetails:
      "Choose your clinic online through the PhilHealth Member Portal (or at a PhilHealth Local Health Insurance Office), then visit your chosen clinic.",
    categories: ["lab-tests", "medicines-dialysis"],
    searchKeywords: [
      "philhealth",
      "konsulta",
      "checkup",
      "outpatient",
      "lab test",
      "blood test",
      "urinalysis",
      "x-ray",
      "ecg",
      "medicines",
      "maintenance medicine",
      "rural health unit",
      "rhu",
      "clinic",
      "private clinic",
    ],
    publicHospitalGuidance:
      "Many Rural Health Units (RHUs), city health centers, and government hospital outpatient departments are accredited Konsulta providers. Once registered to that facility, present your PhilHealth ID and Authorization Transaction Code (ATC) at the outpatient window.",
    privateHospitalGuidance:
      "Accredited private clinics and private hospital outpatient clinics also participate in PhilHealth Konsulta (Guarantee Letters are not needed here—PhilHealth pays the clinic directly for covered checkups, lab tests, and basic medicines).",
    officialPortal: {
      label: "PhilHealth Official Website & Member Portal (philhealth.gov.ph)",
      url: "https://www.philhealth.gov.ph",
      note: "Log in under Online Services > Member Portal, open the Konsulta module, and pick your preferred accredited clinic.",
    },
    requirements: [
      {
        id: "philhealth-pin",
        title: "PhilHealth Identification Number (PIN)",
        plainMeaning:
          "Your 12-digit PhilHealth member number (found on your PhilHealth ID, Member Data Record, or Member Portal).",
      },
      {
        id: "konsulta-registration",
        title: "Chosen Accredited Konsulta Provider Registration",
        plainMeaning:
          "You must select one clinic or Rural Health Unit in the PhilHealth Member Portal before your first visit so they can look up your record.",
      },
      {
        id: "atc-code",
        title: "Authorization Transaction Code (ATC)",
        plainMeaning:
          "A one-time visit code generated from the PhilHealth Member Portal or with help from the clinic desk before your checkup.",
      },
      {
        id: "valid-id-philhealth",
        title: "Valid Government ID or PhilHealth ID",
        plainMeaning:
          "Proof of identity shown at the clinic reception desk during your consultation, laboratory test, or medicine pickup.",
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Log in to the PhilHealth Member Portal",
        description:
          "Visit philhealth.gov.ph, open Online Services > Member Portal, and sign in with your PhilHealth Identification Number (or register at your nearest PhilHealth office).",
      },
      {
        stepNumber: 2,
        title: "Select your preferred Konsulta clinic",
        description:
          "Open the Konsulta module, filter by your province and city/municipality, and pick a nearby accredited Rural Health Unit, government clinic, or private clinic.",
      },
      {
        stepNumber: 3,
        title: "Generate your Authorization Transaction Code (ATC)",
        description:
          "Create your visit code inside the Member Portal (or ask your chosen Konsulta clinic staff to assist you on-site before consultation).",
      },
      {
        stepNumber: 4,
        title: "Visit your clinic for free checkups, labs, and medicines",
        description:
          "Show your valid ID and ATC at the clinic reception desk to receive your doctor checkup, doctor-ordered lab tests, and covered basic outpatient medicines.",
      },
    ],
  },
  {
    slug: "guarantee-letters",
    plainTitle: "Guarantee Letters for Heavy Hospital & Procedure Bills",
    officialName: "Government Guarantee Letters",
    officialFullName:
      "Office of the President / Senate / Congressional Medical Assistance",
    oneLineSummary:
      "Formal payment letters from national or district offices for large hospital bills, implants, or procedures.",
    overviewSummary:
      "Guarantee Letters (GLs) from the Senate Public Assistance Office, Congressional District Offices, or the Office of the President commit government funds toward high medical bills. They can be combined with DOH, PCSO, or DSWD assistance when one agency alone cannot cover the full hospital balance.",
    qualificationSummary:
      "Available to Filipino patients facing major confinement bills, surgeries, dialysis, chemotherapy, or diagnostic scans who provide a written request and complete billing documents.",
    channel: "Email / Courier",
    channelDetails:
      "Submit requirements via the Senate Assist online portal, email/courier to national public assistance offices, or drop off at your Congressional District Office.",
    categories: ["hospital-bills", "lab-tests", "medicines-dialysis"],
    searchKeywords: [
      "guarantee letter",
      "gl",
      "senate",
      "senate assist",
      "congress",
      "congressman",
      "representative",
      "office of the president",
      "pace",
      "hospital bill",
      "surgery",
      "implant",
      "dialysis",
      "chemo",
      "private hospital",
      "public hospital",
      "email",
      "courier",
    ],
    publicHospitalGuidance:
      "Government specialty and regional hospitals routinely honor Guarantee Letters from the Senate, House of Representatives, and Office of the President. Check with the hospital Billing Office for the exact payee name required on the letter.",
    privateHospitalGuidance:
      "Many private hospitals accept Guarantee Letters only if they have an existing memorandum or credit arrangement with the issuing office or DOH MAIFIP. Always ask the private hospital's Billing Desk first whether they accept a Guarantee Letter from your chosen office before submitting.",
    officialPortal: {
      label: "Senate of the Philippines Public Assistance Portal (assist.senate.gov.ph)",
      url: "https://assist.senate.gov.ph",
      note: "Submit medical assistance requests online and track status through the official Senate Assist Request Tracker.",
    },
    requirements: [
      {
        id: "request-letter-gl",
        title: "Signed Personal Request Letter",
        plainMeaning:
          "A brief one-page letter addressed to the Senator, District Representative, or Public Assistance Office stating the patient's name, illness, hospital, and the help requested.",
      },
      {
        id: "clinical-abstract-gl",
        title: "Recent Medical Certificate or Clinical Abstract",
        plainMeaning:
          "Issued within the last 3 months and signed by the attending doctor with their PRC license number.",
      },
      {
        id: "itemized-soa-gl",
        title: "Itemized Statement of Account (SOA) or Procedure Quotation",
        plainMeaning:
          "The official hospital bill breakdown showing PhilHealth deductions and exact hospital payee name, or a signed lab/medicine quotation.",
      },
      {
        id: "valid-ids-gl",
        title: "Valid IDs of Patient and Caregiver",
        plainMeaning:
          "Clear copies of government-issued IDs for both the patient and the family member filing the request.",
      },
      {
        id: "indigency-scsr-gl",
        title: "Barangay Certificate of Indigency or Social Case Study",
        plainMeaning:
          "Proof from your Barangay Hall or local social welfare office (CSWDO/MSWDO) showing your household needs financial support.",
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Confirm Guarantee Letter acceptance and exact payee name",
        description:
          "Ask the hospital Billing Desk if they accept Guarantee Letters from the Senate, your District Representative, or the Office of the President, and write down the exact hospital payee name.",
      },
      {
        stepNumber: 2,
        title: "Prepare your request letter and medical packet",
        description:
          "Write a short signed request letter explaining your medical need and attach your recent Clinical Abstract, itemized SOA or quote, valid IDs, and Barangay Indigency Certificate.",
      },
      {
        stepNumber: 3,
        title: "Submit via Senate Assist, email/courier, or District Office",
        description:
          "Upload your files on assist.senate.gov.ph, send your packet via the office's official email/courier channel, or submit directly at your Congressional District Office.",
      },
      {
        stepNumber: 4,
        title: "Bring the issued Guarantee Letter to hospital billing",
        description:
          "Once approved, forward or hand-carry the official Guarantee Letter to the hospital billing or cashier desk so it is credited against your balance.",
      },
    ],
  },
];

export function getProgramBySlug(slug: string): AssistanceProgram | undefined {
  return PROGRAMS.find((program) => program.slug === slug);
}
