import { TopNav } from "@/components/megamenu/TopNav";

export const metadata = {
  title: "Mega Menu Demo — TechShop",
  description: "Demo trang với Mega Menu hiện đại",
};

export default function MegaMenuDemoPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="mx-auto max-w-[1450px] px-4 py-6">
        <div className="mb-4">
          <h1 className="text-2xl font-black text-neutral-900">
            Mega Menu — Demo
          </h1>
          <p className="text-sm text-neutral-600 mt-1">
            Hover vào từng danh mục ở sidebar bên dưới để xem mega menu.
          </p>
        </div>

        <div className="relative rounded-2xl bg-white border border-neutral-200 p-4 shadow-sm">
          <TopNav />
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-2xl border border-neutral-200">
            <h3 className="font-bold text-neutral-900 mb-2">📱 CellphoneS Style</h3>
            <p className="text-xs text-neutral-600">
              Brand grid 3 cột, hot products, mức giá pill, trending
            </p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-neutral-200">
            <h3 className="font-bold text-neutral-900 mb-2">🍎 Apple / Xiaomi Style</h3>
            <p className="text-xs text-neutral-600">
              Min-h 680px, 1450px container, shadow 20/60, radius 20
            </p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-neutral-200">
            <h3 className="font-bold text-neutral-900 mb-2">⚡ Framer Motion</h3>
            <p className="text-xs text-neutral-600">
              Fade + slide 20px, scale 1.02 hover, spring transition
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}