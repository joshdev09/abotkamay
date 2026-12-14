import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | AbotKamay PH",
    default: "AbotKamay PH — Plain-Language Guide to Philippine Medical Assistance",
  },
  description:
    "Find tax-funded Philippine government medical assistance programs—DOH MAIFIP, PCSO MAP, DSWD AICS, PhilHealth Konsulta, and Guarantee Letters—with clear requirements checklists.",
};

function LogoMark() {
  return (
    <span
      aria-hidden="true"
      className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand text-white shadow-[0_6px_16px_-6px_rgb(15_118_110/0.7)]"
    >
      {/* Open hand cradling a medical cross */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
      >
        <path d="M12 3.5v7" />
        <path d="M8.5 7h7" />
        <path d="M3 15.5c1.5 0 3 .3 4.2 1.1l1.6 1.1c.6.4 1.3.6 2 .6H15a1.5 1.5 0 0 0 0-3h-3" />
        <path d="M14.8 15.3 19 13.4a1.6 1.6 0 0 1 2 2.2c-.2.4-.5.7-.9.9L13.3 20a4 4 0 0 1-3 .2L3 18" />
      </svg>
    </span>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${geistSans.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-canvas text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:inline-flex focus:min-h-12 focus:items-center focus:rounded-lg focus:bg-brand focus:px-5 focus:py-3 focus:text-base focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>

        <header className="sticky top-0 z-40 border-b border-line/80 bg-white/90 backdrop-blur-md supports-[backdrop-filter]:bg-white/75">
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
            <Link
              href="/"
              className="inline-flex min-h-12 items-center gap-3 rounded-xl pr-2 text-ink"
            >
              <LogoMark />
              <span className="flex flex-col leading-tight">
                <span className="text-lg font-bold tracking-tight sm:text-xl">
                  AbotKamay <span className="text-brand">PH</span>
                </span>
                <span className="hidden text-xs font-medium text-subtle sm:block">
                  Medical assistance, made plain
                </span>
              </span>
            </Link>

            <div
              aria-label="Current language: English"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line-strong bg-white px-3.5 py-1.5 text-sm font-semibold text-body"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 text-brand"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                <path d="M2 12h20" />
              </svg>
              <span>English</span>
            </div>
          </div>
        </header>

        <div className="flex-1">{children}</div>

        <footer className="mt-16 bg-ink text-slate-300">
          <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 sm:grid-cols-[1.4fr_1fr] sm:px-6">
            <div>
              <p className="flex items-center gap-2 text-lg font-bold text-white">
                AbotKamay <span className="text-brand-soft">PH</span>
              </p>
              <p className="mt-2 max-w-md text-sm leading-relaxed">
                A free, plain-language public guide to tax-funded Philippine government
                medical assistance. No login, no fees, no data collected.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-relaxed">
              <p className="font-semibold text-white">Before you go</p>
              <p className="mt-1">
                Always confirm final document rules at the hospital social service desk or the
                official <span className="font-semibold text-white">.gov.ph</span> agency portal.
                Requirements can change without notice.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
