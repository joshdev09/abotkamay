import type { Metadata } from "next";
import { Geist, Hedvig_Letters_Serif } from "next/font/google";
import { Suspense } from "react";
import { PageFooter, SiteFooter } from "@/components/SiteFooter";
import { PageHeader, SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const displaySerif = Hedvig_Letters_Serif({
  variable: "--font-hedvig",
  subsets: ["latin"],
  axes: ["opsz"],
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
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${displaySerif.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-background text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:inline-flex focus:min-h-12 focus:items-center focus:rounded-lg focus:bg-primary focus:px-5 focus:py-3 focus:text-base focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>

        <Suspense fallback={<PageHeader showLanguages={false} />}>
          <SiteHeader />
        </Suspense>

        <div className="flex-1">{children}</div>

        <Suspense fallback={<PageFooter language="en" />}>
          <SiteFooter />
        </Suspense>
      </body>
    </html>
  );
}
