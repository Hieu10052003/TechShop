import { Suspense } from "react";
import PolicyDetailClient from "./PolicyClient";

export default async function PolicyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <Suspense fallback={<div className="min-h-screen bg-zinc-50/50" />}>
      <PolicyDetailClient slug={slug} />
    </Suspense>
  );
}