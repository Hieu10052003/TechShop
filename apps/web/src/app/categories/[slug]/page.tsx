import { Suspense } from "react";
import CategoryClient from "./CategoryClient";

export default function CategoryPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-zinc-50/50" />}>
      <CategoryClient />
    </Suspense>
  );
}