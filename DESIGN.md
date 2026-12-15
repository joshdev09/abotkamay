# DESIGN.md

**STRICT INSTRUCTION FOR AI CODING AGENTS:**
This document defines the **visual design, typography, color system, layout, and accessibility rules** for **AbotKamay PH**. Follow it literally. **Do not invent** unapproved colors, gradients, extra photos, illustrations, heavy drop shadows, pop-up modals, or extra UI sections.

**Do not use green anywhere in the interface.** This includes teal, sage, mint, and emerald, and it applies to success states and checkmarks too.

If another document in this repository disagrees with this one about visual design (for example, the teal accent in `instructions.md`), this document wins.

---

## 1. Visual Guardrails (Mandatory)

1. *Approved Colors Only:* Use the tokens in *Section 3*. Never use green, default Tailwind blues (blue-500), pure black (#000000), neon accents, or gradients.
2. *No Imagery or Decorative Clutter:* Do *not* add more photos, medical illustrations, Lottie animations, or background patterns. The only exceptions are the soft sky and sun shapes at the bottom of the landing hero and the reaching hand photo in Zone 4.
3. *Flat Surfaces:* Rely on white surfaces over tinted sections and 1px hairline borders, not shadows.
4. *No Extra UI Components:* Do *not* add sidebars, floating chat widgets, notification toasts, cookie banners, dark-mode switches, or footer sitemaps.
5. *No Heavy UI Frameworks:* Build with semantic HTML5 and Tailwind CSS only. Do *not* install Material UI, Chakra UI, Ant Design, or Framer Motion.

---

## 2. Design Philosophy: Calm, Hopeful & Editorial

* *Theme:* Health and Wellbeing of the Filipino People.
* *Emotional Goal:* Users are often stressed patients or tired family caregivers (bantay) reading on mobile phones in bright hospital hallways. The interface must feel **warm, calm, breathable, and reassuring**: soft sky blue and sunlight yellow, deep navy text, and plenty of space.

---

## 3. Color Palette Tokens (globals.css)

**Sun and sky:** the blue and yellow of the Philippine flag, softened until they feel calm.

Use the Tailwind names in components, not raw hex values.

| Tailwind name | CSS variable | Hex | Use |
| --- | --- | --- | --- |
| `paper` | `--paper` | `#FBFDFF` | Landing hero and group page header background |
| `sky` | `--sky` | `#D9E8F8` | Directory section, National Programs accents, selected language |
| `sun` | `--sun` | `#FDE9B5` | Guarantee Letter accents, Walk-In badge |
| `ink` | `--ink` | `#14294D` | Headings, body text, logo |
| `ink-soft` | `--ink-soft` | `#43536F` | Supporting text, captions, counts |
| `primary` | `--accent` | `#1D56A8` | Links, main buttons, focus rings, checkboxes |
| `primary-deep` | `--accent-hover` | `#154283` | Hover state of primary |
| `primary-tint` | `--accent-tint` | `#EDF5FD` | Gentle hover, checked rows, Online Portal badge |
| `background` | `--background` | `#F3F8FE` | Page background behind the sections |
| `white` | | `#FFFFFF` | Zone 4 background, search field, cards, and panels |

### Color Usage Rules
* **Group colors:** National Healthcare Programs use sky. Guarantee Letters use sun. Keep this pairing everywhere.
* **Contrast:** `ink`, `ink-soft`, `primary`, and `primary-deep` all pass 4.5:1 on white, `paper`, `sky`, `sun`, and `primary-tint`. The lowest pair is `primary` on `sky` at 5.71:1. Never use sky or sun as a text color on a light background.
* **Hairlines:** `ink` at 10–15% opacity. The search field uses a 1px border of `ink` at 50%.
* **Checked checklist rows:** `primary-tint` background with a `primary` checkbox. The text keeps its color and is never struck through.
* **Channel badges:** each channel has its own tint in `ChannelBadge.tsx` (Email indigo, Viber purple, Courier plain white). Indigo and purple are the only colors allowed outside the table. The Online Portal badge is text only; the others have an icon.

---

## 4. Typography (next/font/google)

1. **Display: Hedvig Letters Serif (`font-display`).** Wordmark, page headlines, the Zone 4 heading, the Zone 5 subhead, the group page numbers, and the program page's section headings, step numbers, and checklist count. Regular weight only.
   * *Landing headline (<h1>):* centered, line-height 1.06, letter-spacing -0.02em, 36px–56px on mobile and 52px–84px on larger screens.
   * *Group, program, and 404 page headline (<h1>):* left-aligned, line-height 1.08, 36px–64px.
   * *Zone 4 heading and program page section headings (<h2>):* 32px on mobile, 44px on larger screens.
2. **Interface: Geist (`font-sans`).** Everything else.
   * *Landing subheadline:* centered, `ink-soft`, 18px on mobile and 20px on larger screens, max-width 50ch.
   * *Program titles:* medium or semibold, 20px–24px.
   * *Body text:* 16px–18px, line-height about 1.6. Never drop body text below 16px on any page. This includes the channel badge and the language switch. Never set a fixed pixel size on `html`, so text follows the size people choose in their browser. Keep paragraphs to about 60 characters a line.
3. Do not add small uppercase labels above headings, and do not highlight single words in a headline.

---

## 5. Landing Page (/)

Content sits in a centered container (`max-w-7xl px-4 sm:px-8 lg:px-12`).

### Zone 1: Auto-Hiding Navigation Bar (SiteHeader.tsx)
* *Left:* **AbotKamay** wordmark in the display serif.
* *Right:* **English | Filipino** switcher. A sky pill slides behind the selected language.
* *At the top of the page:* transparent background.
* *Scrolling down:* slides up out of view over 300ms.
* *Scrolling up, or when a link or button inside has keyboard focus:* slides back with a solid `paper` background.

### Zone 2: Centered Hero
* Full-height section on `paper`, with the headline and subheadline **centered**. Do *not* left-align the hero text.
* Two soft shapes, sky and sun, meet like cupped palms along the bottom edge.

### Zone 3: Centered Pill Search Bar
* Centered under the subheadline (`max-w-2xl`), white, fully rounded, at least 64px tall.
* Magnifying glass on the left, with no vertical divider. A **Clear** button appears on the right while there is text.
* The label sits inside the field as the placeholder and always shows the full question on one line. Below 480px its text shrinks to fit the bar (`.search-placeholder` in globals.css), so it is the one exception to the 16px minimum.
* Typing shows up to 3 matching programs under the field, then a "See all" button that moves to the results.
* Do *not* add need shortcut buttons (Hospital bill, Lab test, Medicines, Dialysis, Chemotherapy). People find these by typing them, so search must keep supporting those words.

### Zone 4: Reaching Hand (ReachSection.tsx)
Directly after the hero, on plain white, close to a full screen tall on larger screens.

* *Left:* the hand photo (`src/assets/reaching-hand.webp`) touches the left edge of the screen so it reaches into the page. Its background is white, so keep this section white.
* *Right:* a short serif heading ("Help is closer than you think.") and one short paragraph in `ink-soft` that invites the visitor to choose a category. Left-align the text, do not justify it.
* *Category subheads (<h3>):* below the paragraph, four rows between hairlines: **National Agencies**, **Senate & Congressional GLs**, **Online / Email / Viber**, and **Walk-In / Courier**. Each has one plain sentence, its program count set well apart from the sentence, and a bold arrow (3px stroke, `primary`).
* *Choosing a row:* the whole row is one button. A click, tap, or Enter moves down to Zone 5, which then shows only that category. Rows do not expand.
* *Hand motion:* the hand slides in from the left edge as the visitor scrolls to it. From 768px, it then moves up or down to point at the row being hovered or focused.
* *Mobile:* hand on top, still touching the left edge, with the text below.

### Zone 5: Program Cards (ProgramDirectory.tsx, ProgramIcon.tsx)
Sky section.

1. *No controls above the cards:* no filter pills, visible result count, reset button, or compare link. The Zone 4 rows choose the category. The result count is announced to screen readers only.
2. *Visible subhead (<h2>):* the selected category's name in the display serif (28px on mobile, 36px on larger screens) with no sentence under it, since Zone 4 already explains each category. During a search it reads "Matching programs".
3. *One grid:* show **all programs together**, national programs first. Do *not* split them into separate groups or sections. Three columns from 1024px, two from 640px, one below that.
4. *Program card:* white, `rounded-2xl`, no shadow, border turns `primary` on hover. The whole card is one link to `/programs/[slug]`. From top to bottom:
   * outline icon in a 48px rounded square (sky for national programs, sun for Guarantee Letters), with the channel badge at top right
   * open space
   * title, agency in `primary`, one-sentence summary
   * "See requirements" with the same bold arrow as Zone 4 (`ArrowIcon.tsx`), aligned to the bottom of the card
5. *Show all programs:* one white pill button below the cards, only while a category or search is active. It is the way back to all programs.
6. *No results:* say so plainly and offer a button that shows all programs.

### Logo (BrandMark.tsx)

Two hands reaching for each other, in `ink` on a clear background (`src/assets/logo-hands.png`). It appears beside the AbotKamay wordmark in the header (28px high, 32px from 640px) and footer (48px). Below 440px the header shows only the hands, with the name kept for screen readers, so the language switch fits on the same line.

The browser tab and home screen icons (`src/app/favicon.ico`, `icon.png`, `apple-icon.png`) show the hands in white on an `ink` square, with the arms running off the edges, so they stay visible on light and dark tabs.

### Footer (SiteFooter.tsx)
The same content on every page. Three columns from 768px, stacked on phones. No link lists.

1. *Brand:* the logo beside the wordmark in the display serif, with a one-sentence description.
2. *Our team:* the members' full names, one per line and never wrapped.
3. *Before you go:* the reminder to confirm documents with the hospital or agency.

---

## 6. Group Details Page (/assistance/[group])

One page for each group (ProgramGroupDetails.tsx), in both languages: `/assistance/national-programs` and `/assistance/guarantee-letters`. Not linked from the landing page at the moment; open them by address.

1. *Header on `paper`:* "Back to search" link, headline, group number on larger screens, a plain-language explanation, and one "Check first" tip. The Guarantee Letters page must explain what a Guarantee Letter is.
2. *Program list:* sky section for National Programs, sun for Guarantee Letters. One white `rounded-3xl` panel per program, with two columns from 1024px:
   * *Left:* title, agency, summary, and how to submit, with the channel badge.
   * *Right:* documents to prepare, then a "See the checklist and steps" button to `/programs/[slug]`.
3. Requirements and contacts always come from `src/data/programs.ts`. Never invent or retype them.

---

## 7. Single-Program Page (/programs/[slug])

The same header, footer, container, type, and flat full-width sections as the landing page. The page follows the English and Filipino switch in the header. No nested boxes, no shadows, and no repeated status pills.

The sections follow the order people need them: check the hospital, prepare the documents, fill in the patient details, find where to send them, then follow the steps. From 768px, the checklist, contacts, and steps put the heading on the left and the content on the right.

1. *Header on `paper`:* "Back to all programs" link with the same bold arrow pointing left (`ArrowIcon.tsx`), title (<h1>), agency in `primary`, official name, and overview. Beside it from 1024px, between hairlines: **Check first** (hospital notes) and **How to submit** (with the channel badge).
2. *Checklist (RequirementChecklist.tsx):* the heading is simply "Checklist". It is the main part of the page, on sky for National Programs or sun for Guarantee Letters. One white `rounded-3xl` panel with hairlines between the rows.
   * The whole row is the tap target, with a 28px checkbox. Ticks are saved on the device.
   * "x of y documents ready" is in the display serif, is announced to screen readers, and stays in view beside the list from 768px.
   * Once every document is ready, a button leads to the patient details. "Clear all ticks" appears once something is ticked and returns keyboard focus to the first row.
   * **Photo pre-check (DocumentPreCheck.tsx):** a "Pre-Check Photo" button on medical certificates and abstracts, hospital bills, certificates of indigency, request letters, and IDs of the patient and representative. It sits under the text, and to the right from 1280px. It never ticks the row.
   * *Private by design:* Tesseract.js reads the photo in the browser, using files copied to `public/ocr` by `scripts/copy-ocr-files.mjs`. Never load them from a CDN, upload the photo, or store its text.
   * *Reading:* the photo is turned grey and its light evened out first, so shadows and the table behind the page fade away. A photo counts as readable by how many real words it reads clearly, never by an average, because the background adds made-up words.
   * *Result card:* opens below the row. Exactly three statuses, always in words beside the icon: No Issues Detected (`primary`), Needs Manual Review (`sky`), Potential Issue Detected (`ink`). Never green, and always with the note that the office decides.
   * *Automatic red flags (`document-check.ts`):* shown first, with a dark left rule. Medical documents and certificates of indigency over 90 days old, hospital bills over 30 days old, and IDs past their labeled expiry date. Any photo under 600px wide is low resolution. A request letter over 5 MB is too large to email. Any flag makes the result Potential Issue Detected.
   * *Guided checks:* three Yes / No questions per document, under "Check these yourself". Yes fills `primary`, No fills `ink` and adds a line on fixing it. Any No makes the result Potential Issue Detected.
   * Its text follows the saved English or Filipino choice (`precheck-copy.ts`).
3. *Patient details on `paper` (PatientDetailsForm.tsx):* a form on the left and the finished message on the right from 1024px, stacked below that.
   * The message is an email, a Viber message, or a summary for the desk, depending on the office. It updates while the visitor types.
   * Blanks are marked with `sun` and counted in words. This is the only use of sun outside Guarantee Letters and channel badges.
   * The form asks only for details the office's message uses. Fields are 56px high with 18px labels above them, never placeholder text as a label.
   * The mobile field keeps only numbers and adds dashes (0917-123-4567). The amount field has a ₱ sign, keeps only numbers, and adds commas (45,230.50).
   * Name and relationship fields drop numbers and symbols as they are typed, and say why until the next letter. The birthday calendar stops at today.
   * **Validation (`validate-details.ts`):** every field is required unless marked optional. Your name and relationship are both blank or both filled. Mobile accepts only Philippine numbers (09 or +63).
   * *Errors:* below the field, in both languages, as medium `ink` text with an outline icon and a solid `ink` border. Never red or green, and never color alone. Mistakes that typing can't fix show at once; the rest show when the visitor leaves the field, then clear as soon as it is right.
   * Email offices get **Open in Gmail** (on Android and iPhone the Gmail app, falling back to Gmail's website after 2 seconds if the app doesn't open; on computers Gmail's compose page in a new tab, filled in; `src/lib/open-gmail.ts`) as the main button and **Other email** (a mailto link) beside it. On phones these two sit side by side at equal width, with Copy message full width below. Open in Gmail always opens, even with blanks: the form still marks what is missing and a note says to finish it in the draft. A patient applying alone signs the letter with their own name.
   * The copy buttons and Other email act as submit. They stay enabled, but with mistakes left they show every error and move focus to the first wrong field.
   * Messages list one detail per line, with no dashes or bullets. Emails and Viber messages stay in English. The desk summary follows the chosen language.
   * Details stay on the device. They are kept for the visit, carried between programs, and saved only if the visitor ticks "Remember my details on this device". Never send them anywhere.
4. *Contacts on white:* titled "Where to apply", "Where to go", or "Where to send it", depending on the channel. Rows between hairlines, each with its own copy button. Email and web addresses are also links.
5. *Steps on white (<ol>):* "How to apply", with large serif numbers in `primary` and no boxes, then a "See all programs" button.
6. Requirements, contacts, steps, and office messages always come from `src/data/programs.ts`. Never invent or retype them.
7. Filipino explanations live in `programs-fil.ts` and page labels in `program-page-copy.ts`. Document names, official names, and contact details stay exactly as in `programs.ts`. When a program's English text changes, update its Filipino text too.
8. Every `id` on this page starts with the program's slug, because Next.js keeps earlier program pages hidden in the document.

The 404 page (`not-found.tsx`) uses the same header, headline, and button on `paper`. It is English only, so its header has no language switch.

---

## 8. Motion

* One entrance on the landing page: headline words, subheadline, search, and hero shapes settle in once.
* After that, motion only responds to the visitor (hover, focus, language switch, navigation bar).
* The only scroll-linked motion is the hand in Zone 4. It follows the scroll position, and is simply in place in browsers without scroll timelines. No other scroll-triggered entrances.
* All animation and transitions turn off under `prefers-reduced-motion`.

---

## 9. W3C HTML5 & WCAG 2.2 Level AA UI Standards

* *Semantic Landmarks:* Use <header>, <nav>, <main id="main-content">, <section>, <article>, and <footer>. Keep the "Skip to main content" link at the top of layout.tsx that becomes visible on :focus.
* *Heading Hierarchy:* Exactly one <h1> per page; sequential <h2> and <h3> elements without skipped levels.
* *Language:* Set the document language to match the switcher, and mark English-only passages with `lang="en"` on Filipino pages.
* *Touch Targets (WCAG 2.5.8):* Every button, link, copy button, and checklist row must have a minimum clickable height of 48px (`min-h-12`).
* *Keyboard Focus Rings (WCAG 2.4.7):* Apply a global high-contrast focus indicator on all interactive elements:

```css
:focus-visible {
  outline: 3px solid var(--accent); /* #1D56A8 */
  outline-offset: 2px;
}
```

* *Responsive Floor:* Every layout must render cleanly with zero horizontal overflow from **280px** to **2560px** wide, and on a phone with the text size doubled (about the same as 200px wide).
