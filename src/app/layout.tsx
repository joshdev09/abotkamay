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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${geistSans.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-[#F8FAFC] text-[#0F172A]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:inline-flex focus:min-h-12 focus:items-center focus:rounded-lg focus:bg-[#0F766E] focus:px-5 focus:py-3 focus:text-base focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>

        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex w-full max-w-4xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <Link
              href="/"
              className="inline-flex min-h-12 items-center gap-2.5 rounded-lg px-2 py-1 text-lg font-bold tracking-tight text-[#0F172A] hover:text-[#0F766E] sm:text-xl"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0F766E] text-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <path d="M12 5v14" />
                  <path d="M5 12h14" />
                </svg>
              </span>
              <span>AbotKamay PH</span>
            </Link>

            <div
              aria-label="Current language: English"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-slate-300 bg-[#F8FAFC] px-3.5 py-1.5 text-sm font-medium text-[#334155]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 text-[#0F766E]"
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

        <footer className="mt-12 border-t border-slate-200 bg-white">
          <div className="mx-auto w-full max-w-4xl px-4 py-6 text-sm leading-relaxed text-[#334155] sm:px-6">
            <p className="font-semibold text-[#0F172A]">AbotKamay PH</p>
            <p className="mt-1">
              Plain-language public guide to tax-funded Philippine government medical assistance.
              Always confirm final document rules at the hospital social service desk or official{" "}
              <span className="font-medium">.gov.ph</span> agency portal. No login required.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
