# AGENTS.md — AbotKamay PH

## 1. Project Mission, Theme & Problem Statement
**AbotKamay PH** is a human-centered, plain-language web application built around the theme **Health and Wellbeing of the Filipino People**. It bridges the information and accessibility gap between Filipino citizens and tax-funded government medical assistance programs—including national agencies (**DOH MAIFIP**, **PCSO MAP**, **DSWD AICS**, **PhilHealth Konsulta**) and **Guarantee Letter (GL)** offices (Senate, Congressional, and Executive medical assistance desks).

### Final Problem Statement
> Millions of everyday Filipino patients and family caregivers miss out on tax-funded government medical assistance such as DOH MAIFIP, PCSO MAP, DSWD AICS, and Guarantee Letters because eligibility rules, partner hospitals, and document requirements are scattered across confusing agency jargon, word-of-mouth, and fragmented social media posts.

### Core Context & Pain Points Addressed
* **Underutilized Tax-Funded Benefits:** Government agencies and public offices offer substantial tax-funded medical assistance, yet poor awareness and scattered information leave vital healthcare funds unaccessed by everyday citizens.
* **Lack of Process Clarity & Qualification Guidance:** Patients and families often do not know which agency or office fits their hospital, how to submit (Online Portal, Email, Viber, Courier, or Walk-In), or which documents to prepare beforehand.
* **Time-Wasting *"Pabalik-Balik"* Cycles:** Families in medical distress lose critical time and money going back and forth between barangays, hospitals, and offices due to missing signatures, unverified hospital accreditation, or incomplete requirements.

### Target Users
* **Primary Beneficiaries:** The Filipino people—specifically everyday beneficiaries eligible for government tax-funded medical assistance, including patients and family caregivers (*bantay*) seeking financial coverage for laboratory tests, hospital confinement bills, dialysis, chemotherapy, or medicines.
* **Accessibility Focus:** Designed for low- to middle-income households, senior citizens, persons with disabilities (PWDs), and everyday Filipinos who lack specialized knowledge of government bureaucracy or feel overwhelmed by fragmented online posts.

---

## 2. Tech Stack & Project Structure
* **Framework:** Next.js (App Router) with TypeScript
* **Rendering Strategy:** Static Site Generation (`generateStaticParams`) for fast, low-bandwidth loading on weak mobile data inside hospitals and public offices.
* **Styling:** Tailwind CSS (or clean CSS Modules) enforcing high-contrast, mobile-first layouts.
* **Data Layer:** Local structured TypeScript data (`src/data/programs.ts`)—no login walls, external databases, or authentication friction.
* **Client State:** Browser `localStorage` for persisting checked items on each program's document checklist.

```text
src/
├── app/
│   ├── layout.tsx                 # Sets <html lang="en">, skip-to-content link, and global theme
│   ├── page.tsx                   # Landing Page: Hero, Search Bar, Category/Channel Filters, Agency Cards
│   └── programs/
│       └── [slug]/
│           └── page.tsx           # Single-Program Page (e.g., /programs/doh-maifip, /programs/pcso-map)
├── components/
│   ├── ProgramDirectory.tsx       # Client search bar + quick filter pills
│   └── RequirementChecklist.tsx   # Interactive document checklist persisted in localStorage
└── data/
    └── programs.ts                # Verified data for all National Agencies & Senate/Congressional GL offices
```

---

## 3. Core Architecture & User Flow (Strict)
To eliminate confusion and prevent *"pabalik-balik"* return trips, **AbotKamay PH** enforces a strict **two-level architecture**:

### Level 1: Search-First Landing Page (`/`)
1. **Minimal Header:** Displays **AbotKamay PH** on the left and a subtle language indicator/toggle (`English` default) on the right.
2. **Hero & Search Bar:**
   * Plain-English headline explaining how Filipinos can discover and claim tax-funded medical assistance.
   * Prominent search input (`<form role="search">`) that filters agencies and programs in real time by medical need, agency name, or submission channel (e.g., `"lab test"`, `"hospital bill"`, `"PCSO"`, `"Viber"`, `"email"`, `"LBC"`, `"Bong Go"`, `"Tulfo"`).
   * Quick-filter pills below the search bar: `All Programs`, `National Agencies`, `Senate & Congressional GLs`, `Online / Email / Viber`, and `Walk-In / Courier`.
3. **Organized Agency & Assistance Cards:**
   * Group or badge clearly between **National Healthcare Programs** and **Senate & Congressional Guarantee Letters**.
   * Display **plain-English benefit title first**, official agency/office name second.
   * Show only four scannable details per card: Plain Title, Agency / Office Name, What It Covers (1 line), and Submission Channel (`Online Portal`, `Email`, `Viber`, `Courier / LBC`, or `Walk-In`).
   * Each card links directly to `/programs/[slug]`.

### Level 2: Distraction-Free Single-Program Page (`/programs/[slug]`)
When a user selects a specific agency or program (for example, **DOH MAIFIP**, **PCSO MAP**, or **Sen. Bong Go**), render **only** information on how to inquire and acquire that chosen assistance—no sidebars, no clutter, and no competing program links.
1. **Back Navigation:** Clear `← Back to All Assistance Programs` link at the top.
2. **Program Overview & Channel Badge:** Official agency/office name, a plain-English 2-sentence summary of what it covers, hospital eligibility notes (e.g., checking the DOH hospital directory), and the exact submission method.
3. **Where & How to Inquire (Direct Contact & Submission Details):**
   * Exact email address, Viber number, online portal URL, courier drop-off address, or walk-in desk location.
   * Copy-to-clipboard button for email addresses, Viber numbers, or patient detail templates so caregivers can submit quickly from their phone.
4. **Interactive "Zero Pabalik-Balik" Requirements Checklist:**
   * Tap-to-check list of exact documents to prepare beforehand (such as *Photocopy of Valid ID of Relative with 3 Signatures*, *Social Case Study*, *Certificate of Indigency*, *Medical Abstract*, or *Under-2MB PDF scans*) saved in `localStorage`.
5. **Step-by-Step Application Guide:**
   * Numbered steps (`1` to `5`) walking the user from preparing documents to receiving and presenting their Guarantee Letter (GL) or endorsement at the hospital billing/cashier desk.

---

## 4. UI/UX & Copywriting Guidelines
* **Default Language:** **English** (`<html lang="en">`) across all routes, headings, buttons, and checklists.
* **Plain-Language First:** Never assume users understand government jargon. Translate terms like *Guarantee Letter (GL)*, *Clinical Abstract*, *Statement of Account (SOA)*, *Social Case Study*, and *Certificate of Indigency* into clear, everyday English.
* **Calm Healthcare Aesthetic:**
  * Background: Soft off-white (`#F8FAFC`) to minimize glare during stressful hospital visits.
  * Primary Text: Deep slate (`#0F172A`) for high readability.
  * Primary Accent: Calming deep teal (`#0F766E`) for primary actions and focus indicators.
  * Typography: Clean sans-serif with at least `16px–18px` base body font size and comfortable line height (`1.6`).

---

## 5. W3C & WCAG 2.2 Level AA Standards (Mandatory)
Every generated page and component must pass W3C HTML5 validation and conform to **WCAG 2.2 Level AA**:

* **Semantic Landmarks:** Use `<header>`, `<nav>`, `<main id="main-content">`, `<section>`, `<article>`, and `<footer>`. Include a visually hidden "Skip to main content" link at the top of `layout.tsx`.
* **Heading Hierarchy:** Enforce exactly one `<h1>` per page, followed by sequential `<h2>` and `<h3>` headings without skipping levels.
* **Accessible Search & Live Filtering:**
  * Wrap the landing page search bar in `<form role="search">` with a visible `<label htmlFor="program-search">`.
  * Include an `aria-live="polite"` status region announcing filtered result counts (e.g., `"Showing 12 medical assistance programs"`).
* **Touch Target Size (WCAG 2.5.8):** All interactive links, filter pills, copy buttons, and checklist rows must have a minimum clickable area of `48px × 48px` with adequate spacing.
* **Color Contrast & Non-Color Indicators (WCAG 1.4.1, 1.4.3):** Maintain at least a `4.5:1` text contrast ratio. Pair status badges with both an icon and descriptive text—never rely on color alone.
* **Keyboard Focus (WCAG 2.4.7):** Preserve visible `:focus-visible` outlines on all interactive elements; never remove focus rings without a high-contrast replacement.
* **Native Controls:** Use native `<input type="checkbox">` wrapped in `<label>` elements for the document checklist and `<ol>` for sequential steps.

---

## 6. Seeded Agencies & Verified Data (`src/data/programs.ts`)
Populate `src/data/programs.ts` with both **National Healthcare Programs** and the **Senate, Congressional & Executive Guarantee Letter Offices** below:

### A. National Healthcare Assistance Programs
1. **`doh-maifip` — DOH MAIFIP (Medical Assistance to Indigent and Financially Incapacitated Patients / Malasakit Center)**
   * **Channel:** Walk-In at Hospital Malasakit Center, Medical Social Service (MSS) Desk, or Provincial DOH Office (PDOHO)
   * **Hospital Check:** Verify accredited facilities via `https://doh.gov.ph/doh-hospitals-directory`
   * **Requirements:** Medical Certificate / Clinical Abstract, Official Quotation or Hospital Bill (SOA), Valid Government ID (patient & representative), Barangay Certificate of Indigency.
2. **`pcso-map` — PCSO Medical Access Program (MAP)**
   * **Channel:** Online Portal (`https://www.onlinemap.pcso.gov.ph` or `pcso.gov.ph` under *E-Services > Online MAP Application*)
   * **Step-by-Step Online Process:**
     1. Open the PCSO Online MAP Application System and create an account.
     2. Verify your email address and log in using the One-Time Password (OTP) sent to your email or mobile number.
     3. Fill out the online application form and select your partner healthcare facility and nature of request.
     4. Upload scanned copies of required documents in **PDF format (under 2 MB each)**.
   * **Requirements:** Duly accomplished MAP Application Form; Valid proof of patient identity (Government-issued ID or Birth Certificate); Medical documents based on need (Medical Abstract, Hospital Billing Statement, Prescriptions, or Laboratory Quotations).
3. **`dswd-aics` — DSWD AICS (Assistance to Individuals in Crisis Situation)**
   * **Channel:** Walk-In at DSWD Crisis Intervention Unit (CIU) or Hospital Malasakit Center
   * **Requirements:** Medical Certificate / Clinical Abstract, Hospital Bill or Laboratory/Medicine Quotation, Valid ID of Patient & Representative, Barangay Certificate of Indigency.
4. **`philhealth-konsulta` — PhilHealth Konsulta**
   * **Channel:** Walk-In at Accredited Konsulta Clinic or Rural Health Unit (RHU) (`https://www.philhealth.gov.ph`)
   * **Coverage:** Free outpatient consultations, targeted laboratory tests, and basic medicines.

### B. Senate, Congressional & Executive Guarantee Letter (GL) Offices
5. **`sen-joel-villanueva` — Office of Sen. Joel Villanueva**
   * **Channel:** Via Viber (`0917-874-7362`)
   * **Required Patient Details in Message:** Full name, birthday, address, cellphone number, email, diagnosis, and hospital bill amount.
   * **Attached Requirements:** Hospital Bill; Medical Certificate; Social Case Study; Photocopy of Valid ID of Patient; Photocopy of Valid ID of Relative with **3 signatures**.
6. **`sen-bong-go` — Office of Sen. Bong Go**
   * **Channel:**
     * Email: `malasakit@senatorbonggo.ph` (For concerns: `senbgconcerns@gmail.com`)
     * Courier / Dropbox: Submit clear copy via **LBC / JRS / J&T** or **Senate PAC Dropbox** to *Constituency Services Unit – Office of Senator Bong Go, 5th Floor, GSIS Financial Center, Diokno Blvd., Pasay City* (`(632) 8552-6601 Loc 5581`)
   * **Hospital Check:** Confirm hospital listing at `https://doh.gov.ph/doh-hospitals-directory`
   * **Requirements:** (1) Request Letter addressed to Senator Bong Go with original signature, address, and mobile number; (2) Medical Abstract; (3) Hospital Bill; (4) Certificate of Indigency; (5) Patient's ID and Representative's ID.
7. **`cong-carlos-bolilia` — Congressional District Office (Example: Cong. Carlos Bolilia)**
   * **Channel:** Walk-In (District Office — e.g., Near Jollibee Bayan, Rosario, Batangas; note that district offices vary by patient's registered municipality/district)
   * **Requirements:** Hospital Bill (preferably Final Billing); Medical Certificate; Social Case Study; Photocopy of Valid ID of Patient; Photocopy of Valid ID of Relative with **3 signatures**.
8. **`sen-chiz-escudero` — Office of Sen. Chiz Escudero**
   * **Channel:** Via Email (`sen.escudero@gmail.com`)
   * **Standard GL Requirements:** Request Letter, Medical Abstract/Certificate, Hospital Bill/Quotation, Certificate of Indigency, Valid IDs of Patient & Representative.
9. **`sen-raffy-tulfo` — Office of Sen. Raffy Tulfo**
   * **Channel:** Via Email (`medical.assistance@teamtulfo.com`)
   * **Standard GL Requirements:** Request Letter, Medical Abstract/Certificate, Hospital Bill/Quotation, Certificate of Indigency, Valid IDs of Patient & Representative.
10. **`sen-tito-sotto` — Office of Sen. Tito Sotto**
    * **Channel:** Via Email (`spao.sottomaip@gmail.com`)
    * **Standard GL Requirements:** Request Letter, Medical Abstract/Certificate, Hospital Bill/Quotation, Certificate of Indigency, Valid IDs of Patient & Representative.
11. **`sen-win-gatchalian` — Office of Sen. Win Gatchalian**
    * **Channel:** Via Email (`winassistancediv@gmail.com`)
    * **Standard GL Requirements:** Request Letter, Medical Abstract/Certificate, Hospital Bill/Quotation, Certificate of Indigency, Valid IDs of Patient & Representative.
12. **`office-of-the-president` — Office of the President / Presidential Action Center (PACE)**
    * **Channel:** Via Mail / Courier (LBC) to Presidential Help Desk / Presidential Action Center, Malacañang Complex, Manila
    * **Standard GL Requirements:** Request Letter, Medical Abstract/Certificate, Hospital Bill/Quotation, Certificate of Indigency, Valid IDs of Patient & Representative.

### Contact & Data Integrity Guardrail
* **Preserve Verified Contacts:** Use only the verified URLs, email addresses, Viber numbers, and office addresses listed above. Never invent or guess phone numbers or email addresses for any additional agencies.

---

## 7. Agent Do's & Don'ts
* **DO** keep components modular, strongly typed with TypeScript, and free of heavy UI libraries that slow down low-end mobile devices.
* **DO** include a one-tap **"Copy Email / Details"** helper on `/programs/[slug]` so caregivers can paste submission addresses or message templates effortlessly.
* **DO** verify responsive layout down to `360px` viewport width so checklists remain legible on any smartphone.
* **DON'T** add login walls, pop-up modals, or multi-step quizzes on the landing page.
* **DON'T** clutter `/programs/[slug]` with links to other agencies—keep each single program page focused strictly on how to inquire and acquire that selected assistance.