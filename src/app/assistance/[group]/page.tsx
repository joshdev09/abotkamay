import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProgramGroupDetails } from "@/components/ProgramGroupDetails";
import { PROGRAM_GROUPS, getGroupBySlug } from "@/data/program-groups";

export function generateStaticParams() {
  return PROGRAM_GROUPS.map((info) => ({ group: info.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/assistance/[group]">): Promise<Metadata> {
  const { group } = await params;
  const info = getGroupBySlug(group);

  return info
    ? { title: info.text.en.title, description: info.text.en.summary }
    : { title: "Page Not Found" };
}

async function GroupContent({ params }: { params: Promise<{ group: string }> }) {
  const { group } = await params;
  if (!getGroupBySlug(group)) {
    notFound();
  }

  return (
    <main id="main-content" tabIndex={-1}>
      <ProgramGroupDetails slug={group} />
    </main>
  );
}

export default function ProgramGroupPage({
  params,
}: PageProps<"/assistance/[group]">) {
  return (
    <Suspense fallback={<div className="min-h-svh" />}>
      <GroupContent params={params} />
    </Suspense>
  );
}
