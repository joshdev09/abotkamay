import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProgramDetails } from "@/components/ProgramDetails";
import { PROGRAMS, getProgramBySlug } from "@/data/programs";

export function generateStaticParams() {
  return PROGRAMS.map((program) => ({
    slug: program.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/programs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const program = getProgramBySlug(slug);

  if (!program) {
    return {
      title: "Program Not Found",
    };
  }

  return {
    title: `${program.plainTitle} (${program.agencyName})`,
    description: program.oneLineSummary,
  };
}

async function ProgramContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!getProgramBySlug(slug)) {
    notFound();
  }

  return (
    <main id="main-content" tabIndex={-1} className="bg-paper text-ink">
      <ProgramDetails slug={slug} />
    </main>
  );
}

export default function ProgramDetailPage({
  params,
}: PageProps<"/programs/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-svh" />}>
      <ProgramContent params={params} />
    </Suspense>
  );
}
