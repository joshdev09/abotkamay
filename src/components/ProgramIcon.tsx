import type { ReactNode } from "react";
import type { AssistanceProgram } from "@/data/programs";

const LETTER = (
  <>
    <path d="M14 3H7a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7z" />
    <path d="M14 3v4h4" />
    <path d="m9 14 2 2 4-4" />
  </>
);

/** Programs without their own icon use the approved letter. */
const PROGRAM_ICONS: Record<string, ReactNode> = {
  // Hospital
  "doh-maifip": (
    <>
      <path d="M5 21V5a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v16" />
      <path d="M3 21h18" />
      <path d="M12 7.5v5M9.5 10h5" />
      <path d="M10 21v-4h4v4" />
    </>
  ),
  // Drop, for dialysis and treatment
  "pcso-map": (
    <>
      <path d="M12 3s6.5 6.6 6.5 11.2a6.5 6.5 0 0 1-13 0C5.500 9.600 12 3 12 3z" />
      <path d="M12 11.500v5M9.500 14h5" />
    </>
  ),
  // First aid kit
  "dswd-aics": (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
      <path d="M12 10.500v6M9 13.500h6" />
    </>
  ),
  // Stethoscope
  "philhealth-konsulta": (
    <>
      <path d="M6 3H4.500v5.500a4.500 4.500 0 0 0 9 0V3H12" />
      <path d="M9 13v2.500a5 5 0 0 0 10 0V13" />
      <circle cx="19" cy="11" r="2" />
    </>
  ),
  // Phone, for Viber
  "sen-joel-villanueva": (
    <>
      <rect x="7" y="2.500" width="10" height="19" rx="2" />
      <path d="M11 18.500h2" />
    </>
  ),
  // Parcel, for courier
  "sen-bong-go": (
    <>
      <path d="m12 3 8 4.500v9L12 21l-8-4.500v-9z" />
      <path d="m4 7.500 8 4.500 8-4.500M12 12v9M8 5.250l8 4.500" />
    </>
  ),
  // Map pin, for the home district
  "cong-carlos-bolilia": (
    <>
      <path d="M12 21s7-6.200 7-11.500a7 7 0 0 0-14 0C5 14.800 12 21 12 21z" />
      <circle cx="12" cy="9.500" r="2.500" />
    </>
  ),
  // Government building
  "office-of-the-president": (
    <>
      <path d="m12 3 8.500 5h-17z" />
      <path d="M6 11v6M10 11v6M14 11v6M18 11v6" />
      <path d="M4 20.500h16" />
    </>
  ),
};

export function ProgramIcon({ program }: { program: AssistanceProgram }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-ink ${
        program.group === "national" ? "bg-sky" : "bg-sun"
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-7 w-7"
      >
        {PROGRAM_ICONS[program.slug] ?? LETTER}
      </svg>
    </span>
  );
}
