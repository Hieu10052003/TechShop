import { Suspense } from "react";
import BrandClient from "./BrandClient";

export default function BrandPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-zinc-50/50" />}>
      <BrandClient />
    </Suspense>
  );
}