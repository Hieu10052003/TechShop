import { Container } from "@/components/shared";

export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Skeleton Header */}
      <div className="sticky top-0 z-50 bg-background border-b border-zinc-100">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="h-8 w-32 rounded-lg bg-zinc-100 animate-pulse" />
          <div className="hidden md:block flex-1 max-w-2xl mx-4">
            <div className="h-12 rounded-2xl bg-zinc-100 animate-pulse" />
          </div>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-10 w-10 rounded-xl bg-zinc-100 animate-pulse"
              />
            ))}
          </div>
        </div>
      </div>

      <Container className="py-8 md:py-12 flex-1">
        {/* Hero skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
          <div className="lg:col-span-2 h-[400px] rounded-2xl bg-zinc-100 animate-pulse" />
          <div className="hidden lg:flex flex-col gap-4">
            <div className="flex-1 rounded-2xl bg-zinc-100 animate-pulse" />
            <div className="flex-1 rounded-2xl bg-zinc-100 animate-pulse" />
          </div>
        </div>

        {/* Trust badges skeleton */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-8">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="h-20 rounded-2xl bg-zinc-100 animate-pulse"
            />
          ))}
        </div>

        {/* Product grid skeleton */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div
              key={i}
              className="rounded-2xl bg-white border border-zinc-100 overflow-hidden"
            >
              <div className="aspect-square bg-zinc-100 animate-pulse" />
              <div className="p-3 space-y-2">
                <div className="h-3 w-1/3 bg-zinc-100 rounded animate-pulse" />
                <div className="h-4 w-full bg-zinc-100 rounded animate-pulse" />
                <div className="h-4 w-2/3 bg-zinc-100 rounded animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}