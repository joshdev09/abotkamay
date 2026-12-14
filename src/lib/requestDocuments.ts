import type { AssistanceProgram } from "@/data/programs";

export interface PatientDetails {
  patientName: string;
  birthday: string; // yyyy-mm-dd from <input type="date">
  address: string;
  mobile: string;
  email: string;
  diagnosis: string;
  hospital: string;
  amount: string; // digits only
  requesterName: string;
  relationship: string;
}

export const EMPTY_DETAILS: PatientDetails = {
  patientName: "",
  birthday: "",
  address: "",
  mobile: "",
  email: "",
  diagnosis: "",
  hospital: "",
  amount: "",
  requesterName: "",
  relationship: "",
};

/** A piece of document text: literal text, or a field that may still be blank. */
export type Token = string | { value: string; placeholder: string };

/** Paragraphs of tokens; "\n" inside literal text is a line break. */
export type DocumentText = Token[][];

const field = (value: string, placeholder: string): Token => ({
  value: value.trim(),
  placeholder,
});

export function tokensToText(doc: DocumentText): string {
  return doc
    .map((paragraph) =>
      paragraph
        .map((token) =>
          typeof token === "string" ? token : token.value || `[${token.placeholder}]`
        )
        .join("")
    )
    .join("\n\n");
}

export function countMissing(doc: DocumentText): number {
  return doc.flat().filter((t) => typeof t !== "string" && !t.value).length;
}

function parseBirthday(birthday: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(birthday);
  if (!match) return null;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatLongDate(date: Date): string {
  return date.toLocaleDateString("en-PH", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function computeAge(birthday: Date, today: Date): number {
  let age = today.getFullYear() - birthday.getFullYear();
  const hadBirthday =
    today.getMonth() > birthday.getMonth() ||
    (today.getMonth() === birthday.getMonth() && today.getDate() >= birthday.getDate());
  if (!hadBirthday) age -= 1;
  return age;
}

function formatAmount(amount: string): string {
  const digits = amount.replace(/[^\d.]/g, "");
  if (!digits) return "";
  const value = Number(digits);
  if (!Number.isFinite(value)) return "";
  return `PHP ${value.toLocaleString("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function describeBirthday(details: PatientDetails, today: Date): string {
  const birthday = parseBirthday(details.birthday);
  if (!birthday) return "";
  const age = computeAge(birthday, today);
  return age >= 0 ? `${formatLongDate(birthday)} (${age} years old)` : formatLongDate(birthday);
}

/** Documents to list as attachments: everything except the letter itself. */
function attachmentTitles(program: AssistanceProgram): string[] {
  const letterId = program.requestLetter?.requirementId;
  return program.requirements.filter((r) => r.id !== letterId).map((r) => r.title);
}

export function buildRequestLetter(
  program: AssistanceProgram,
  details: PatientDetails,
  today: Date
): DocumentText | null {
  const config = program.requestLetter;
  if (!config) return null;

  const birthday = parseBirthday(details.birthday);
  const age = birthday ? computeAge(birthday, today) : null;
  const ageText = age !== null && age >= 0 ? `, ${age} years old,` : "";
  const amount = formatAmount(details.amount);
  const name = details.patientName.trim().toUpperCase();
  const requester = details.requesterName.trim();
  const relationship = details.relationship.trim().toLowerCase();
  const onBehalf = requester.length > 0;

  const intro: Token[] = onBehalf
    ? [
        "I respectfully request financial assistance through a Guarantee Letter for my ",
        field(relationship, "patient's relationship to you, e.g. mother"),
        ", ",
        field(name, "Patient full name"),
        `${ageText} residing at `,
        field(details.address, "Complete home address"),
        ".",
      ]
    : [
        "I, ",
        field(name, "Patient full name"),
        `${ageText} residing at `,
        field(details.address, "Complete home address"),
        ", respectfully request financial assistance through a Guarantee Letter for my medical treatment.",
      ];

  const attachments = attachmentTitles(program);

  return [
    [formatLongDate(today)],
    [[config.addressee.toUpperCase(), ...config.addressLines].join("\n")],
    [config.salutation],
    intro,
    [
      onBehalf ? "The patient is currently being treated for " : "I am currently being treated for ",
      field(details.diagnosis, "Diagnosis or medical need"),
      " at ",
      field(details.hospital, "Hospital or clinic name"),
      ". The remaining balance is ",
      field(amount, "Amount needed in PHP"),
      ", which our family cannot fully pay on our own.",
    ],
    [
      `Attached are the following documents for your reference:\n${attachments
        .map((title, i) => `${i + 1}. ${title}`)
        .join("\n")}`,
    ],
    [
      "Thank you very much for your kind consideration. You may reach me at ",
      field(details.mobile, "Mobile number"),
      details.email.trim() ? ` or ${details.email.trim()}` : "",
      ".",
    ],
    ["Respectfully yours,"],
    [
      "\n\n______________________________\n",
      onBehalf
        ? field(requester.toUpperCase(), "Your full name")
        : field(name, "Patient full name"),
      onBehalf ? "\nRepresentative of the patient" : "\nPatient",
      "\n",
      field(details.mobile, "Mobile number"),
    ],
  ];
}

export type MessageKind = "email" | "viber" | "summary";

export function messageKindFor(program: AssistanceProgram): MessageKind {
  if (program.channel === "Email") return "email";
  if (program.channel === "Viber") return "viber";
  return "summary";
}

export function emailAddressFor(program: AssistanceProgram): string | null {
  const contact = program.contacts.find((c) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.value));
  return contact?.value ?? null;
}

function detailLines(details: PatientDetails, today: Date): Token[] {
  const requester = details.requesterName.trim();
  const lines: Token[] = [
    "- Patient full name: ",
    field(details.patientName, "Full name"),
    "\n- Birthday / age: ",
    field(describeBirthday(details, today), "Birthday"),
    "\n- Complete address: ",
    field(details.address, "House no., street, barangay, city, province"),
    "\n- Mobile number: ",
    field(details.mobile, "09XX-XXX-XXXX"),
    details.email.trim() ? `\n- Email address: ${details.email.trim()}` : "",
    "\n- Diagnosis / medical need: ",
    field(details.diagnosis, "e.g. dialysis, confinement, lab test"),
    "\n- Hospital or clinic: ",
    field(details.hospital, "Hospital name"),
    "\n- Amount needed / remaining bill: ",
    field(formatAmount(details.amount), "PHP amount"),
  ];
  if (requester) {
    const relationship = details.relationship.trim();
    lines.push(
      `\n- Requested by: ${requester}${relationship ? `, on behalf of my ${relationship.toLowerCase()}` : ""}`
    );
  }
  return lines;
}

export function buildMessage(
  program: AssistanceProgram,
  details: PatientDetails,
  today: Date
): { subject: Token[] | null; body: DocumentText } {
  const kind = messageKindFor(program);
  const attachments = attachmentTitles(program);
  const attachedLine = `Attached are: ${attachments.join("; ")}.`;
  const signer = details.requesterName.trim() || details.patientName.trim();

  if (kind === "email") {
    const salutation = program.requestLetter?.salutation ?? "Good day,";
    return {
      subject: [
        "Request for Medical Assistance (Guarantee Letter) – ",
        field(details.patientName, "Patient full name"),
      ],
      body: [
        [salutation],
        ["I am writing to respectfully request medical assistance (Guarantee Letter) for the patient below:"],
        detailLines(details, today),
        [
          program.requestLetter
            ? `Attached are: Request Letter; ${attachments.join("; ")}.`
            : attachedLine,
        ],
        ["Thank you very much.", "\n", field(signer, "Your full name")],
      ],
    };
  }

  if (kind === "viber") {
    return {
      subject: null,
      body: [
        [`Good day! Requesting medical assistance (Guarantee Letter) from the ${program.agencyName}:`],
        detailLines(details, today),
        [attachedLine],
        ["Thank you po!"],
      ],
    };
  }

  return {
    subject: null,
    body: [[`Patient details for ${program.agencyName}`], detailLines(details, today)],
  };
}
