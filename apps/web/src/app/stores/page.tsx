"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Clock,
  Navigation,
  Search,
} from "lucide-react";
import { Container } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { StoreLocatorMap } from "@/components/stores/StoreLocatorMap";
import type { Store as MapStore } from "@/components/stores/StoreLocatorMap";
import { cn } from "@/utils";

interface Store {
  id: string;
  name: string;
  address: string;
  district: string;
  city: string;
  phone: string;
  hours: string;
  lat: number;
  lng: number;
  type: "flagship" | "standard";
}

const STORES: Store[] = [
  // TP.HCM
  { id: "1", name: "TechShop Nguyễn Huệ", address: "12 Nguyễn Huệ", district: "Quận 1", city: "TP.HCM", phone: "028 3822 9999", hours: "8:00 - 22:00", lat: 10.7721, lng: 106.7011, type: "flagship" },
  { id: "2", name: "TechShop Bitexco", address: "Tầng 3, Bitexco Financial Tower, 2 Hải Triều", district: "Quận 1", city: "TP.HCM", phone: "028 3520 6868", hours: "9:00 - 22:00", lat: 10.7718, lng: 106.7049, type: "flagship" },
  { id: "3", name: "TechShop Vincom Đồng Khởi", address: "Tầng 4, Vincom Center Đồng Khởi, 72 Lê Thánh Tôn", district: "Quận 1", city: "TP.HCM", phone: "028 3999 8888", hours: "10:00 - 22:00", lat: 10.7748, lng: 106.7006, type: "standard" },
  { id: "4", name: "TechShop Crescent Mall", address: "Tầng 1, Crescent Mall, 101 Tôn Dật Tiên", district: "Quận 7", city: "TP.HCM", phone: "028 5413 6868", hours: "10:00 - 22:00", lat: 10.7289, lng: 106.7196, type: "standard" },
  { id: "5", name: "TechShop Giga Mall", address: "Tầng 3, Giga Mall Phạm Văn Đồng, 240-242 Phạm Văn Đồng", district: "Thủ Đức", city: "TP.HCM", phone: "028 6280 6868", hours: "10:00 - 22:00", lat: 10.8389, lng: 106.7339, type: "standard" },
  // Hà Nội
  { id: "6", name: "TechShop Tràng Tiền", address: "Số 1 Tràng Tiền", district: "Hoàn Kiếm", city: "Hà Nội", phone: "024 3938 6868", hours: "9:00 - 22:00", lat: 21.0245, lng: 105.8525, type: "flagship" },
  { id: "7", name: "TechShop Royal City", address: "Tầng B2, Royal City, 72A Nguyễn Trãi", district: "Thanh Xuân", city: "Hà Nội", phone: "024 6666 6868", hours: "10:00 - 22:00", lat: 21.0028, lng: 105.7925, type: "standard" },
  { id: "8", name: "TechShop Times City", address: "Tầng B1, Times City, 458 Minh Khai", district: "Hai Bà Trưng", city: "Hà Nội", phone: "024 3636 6868", hours: "10:00 - 22:00", lat: 20.9952, lng: 105.8645, type: "standard" },
  // Đà Nẵng
  { id: "9", name: "TechShop Vincom Đà Nẵng", address: "Tầng 3, Vincom Plaza, 169 Trần Hưng Đạo", district: "Hải Châu", city: "Đà Nẵng", phone: "023 6368 6868", hours: "9:30 - 22:00", lat: 16.0683, lng: 108.2105, type: "standard" },
  // Cần Thơ
  { id: "10", name: "TechShop Sense City Cần Thơ", address: "Tầng 2, Sense City, 1 Đại lộ Hòa Bình", district: "Ninh Kiều", city: "Cần Thơ", phone: "029 2368 6868", hours: "9:30 - 22:00", lat: 10.0341, lng: 105.7841, type: "standard" },
];

const CITIES = ["Tất cả", "TP.HCM", "Hà Nội", "Đà Nẵng", "Cần Thơ"];

// Vietnam bounding box: lat 8-23, lng 102-110
// Map to viewBox 0-100
const VIETNAM_BOUNDS = { minLat: 8, maxLat: 23, minLng: 102, maxLng: 110 };

function toMapX(lng: number) {
  return ((lng - VIETNAM_BOUNDS.minLng) / (VIETNAM_BOUNDS.maxLng - VIETNAM_BOUNDS.minLng)) * 100;
}
function toMapY(lat: number) {
  // Note: y is inverted (lat increases upward, SVG y increases downward)
  return 100 - ((lat - VIETNAM_BOUNDS.minLat) / (VIETNAM_BOUNDS.maxLat - VIETNAM_BOUNDS.minLat)) * 100;
}

export default function StoresPage() {
  const [search, setSearch] = React.useState("");
  const [city, setCity] = React.useState("Tất cả");
  const [selectedId, setSelectedId] = React.useState(STORES[0].id);

  const filtered = React.useMemo(() => {
    return STORES.filter((s) => {
      const matchCity = city === "Tất cả" || s.city === city;
      const matchSearch =
        !search ||
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.address.toLowerCase().includes(search.toLowerCase()) ||
        s.district.toLowerCase().includes(search.toLowerCase());
      return matchCity && matchSearch;
    });
  }, [search, city]);

  const selected = STORES.find((s) => s.id === selectedId) ?? STORES[0];

  // Map data with normalized coordinates
  const mapStores: MapStore[] = filtered.map((s) => ({
    id: s.id,
    name: s.name,
    address: s.address,
    city: s.city,
    district: s.district,
    phone: s.phone,
    hours: s.hours,
    x: toMapX(s.lng),
    y: toMapY(s.lat),
    isFlagship: s.type === "flagship",
  }));

  return (
    <div className="bg-zinc-50/50 min-h-screen">
      <Container className="py-8 md:py-10">
        {/* Header */}
        <div className="text-center mb-8 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-3">
            <MapPin className="h-3 w-3" />
            {STORES.length} cửa hàng trên toàn quốc
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-zinc-900 tracking-tight">
            Hệ thống cửa hàng
          </h1>
          <p className="text-sm text-zinc-500 mt-2">
            Tìm cửa hàng TechShop gần bạn nhất
          </p>
        </div>

        {/* Overview map */}
        <div className="mb-6">
          <StoreLocatorMap
            stores={mapStores}
            activeId={selectedId}
            onStoreSelect={(s) => setSelectedId(s.id)}
          />
        </div>

        {/* Search + city filter */}
        <div className="rounded-2xl bg-white border border-zinc-100 p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-3">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 pointer-events-none" />
              <input
                type="search"
                placeholder="Tìm theo tên cửa hàng, địa chỉ..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full h-11 pl-11 pr-4 rounded-xl bg-zinc-50 border border-transparent focus:border-primary focus:bg-white focus:outline-none text-sm"
                aria-label="Tìm cửa hàng"
              />
            </div>
            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide">
              {CITIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setCity(c)}
                  className={cn(
                    "shrink-0 h-9 px-4 rounded-full text-xs font-bold transition-colors",
                    city === c
                      ? "bg-primary text-primary-foreground"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Layout: List + Map */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Store list */}
          <div className="lg:col-span-2">
            <p className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-3">
              {filtered.length} cửa hàng
            </p>
            <div className="space-y-2 max-h-[600px] overflow-y-auto pr-2">
              {filtered.length === 0 ? (
                <div className="rounded-2xl bg-white border border-zinc-100 p-8 text-center">
                  <p className="text-sm font-bold text-zinc-900">
                    Không tìm thấy cửa hàng
                  </p>
                </div>
              ) : (
                filtered.map((store, i) => {
                  const isActive = store.id === selectedId;
                  return (
                    <motion.button
                      key={store.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.03 }}
                      onClick={() => setSelectedId(store.id)}
                      className={cn(
                        "w-full text-left rounded-2xl bg-white border p-4 transition-all",
                        isActive
                          ? "border-primary shadow-md shadow-primary/10"
                          : "border-zinc-100 hover:border-primary/40"
                      )}
                    >
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <p className="text-sm font-black text-zinc-900">
                          {store.name}
                        </p>
                        {store.type === "flagship" && (
                          <span className="shrink-0 px-1.5 py-0.5 rounded-md bg-primary text-primary-foreground text-[9px] font-black uppercase tracking-wider">
                            Flagship
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-zinc-600 leading-relaxed line-clamp-2">
                        {store.address}, {store.district}, {store.city}
                      </p>
                      <div className="flex items-center gap-3 mt-2 text-[11px] text-zinc-500">
                        <span className="inline-flex items-center gap-1">
                          <Phone className="h-3 w-3" />
                          {store.phone}
                        </span>
                      </div>
                    </motion.button>
                  );
                })
              )}
            </div>
          </div>

          {/* Map + selected detail */}
          <div className="lg:col-span-3 space-y-4">
            <div className="rounded-2xl overflow-hidden border border-zinc-100 bg-white">
              <iframe
                key={selected.id}
                src={`https://www.openstreetmap.org/export/embed.html?bbox=${selected.lng - 0.02},${selected.lat - 0.02},${selected.lng + 0.02},${selected.lat + 0.02}&layer=mapnik&marker=${selected.lat},${selected.lng}`}
                className="w-full aspect-[4/3]"
                style={{ border: 0 }}
                loading="lazy"
                title={`Bản đồ ${selected.name}`}
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Selected store detail */}
            <div className="rounded-2xl bg-white border border-zinc-100 p-5">
              <div className="flex items-start justify-between gap-2 mb-3">
                <div>
                  <p className="text-xs font-black uppercase tracking-wider text-primary">
                    {selected.type === "flagship" ? "Cửa hàng chính" : "Cửa hàng"}
                  </p>
                  <h3 className="text-lg font-black text-zinc-900 mt-0.5">
                    {selected.name}
                  </h3>
                </div>
              </div>

              <div className="space-y-2.5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-zinc-400 shrink-0 mt-0.5" />
                  <span className="text-zinc-700">
                    {selected.address}, {selected.district}, {selected.city}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-zinc-400 shrink-0" />
                  <a
                    href={`tel:${selected.phone}`}
                    className="text-zinc-700 hover:text-primary font-semibold"
                  >
                    {selected.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-4 w-4 text-zinc-400 shrink-0" />
                  <span className="text-zinc-700">{selected.hours}</span>
                </div>
              </div>

              <Button
                asChild
                className="w-full mt-4 rounded-xl font-bold"
              >
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${selected.lat},${selected.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Navigation className="h-4 w-4 mr-2" />
                  Chỉ đường
                </a>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}