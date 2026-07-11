"use client";

import * as React from "react";
import { useState } from "react";
import {
  MapPin,
  Phone,
  Clock,
  Navigation,
  Building2,
  Search,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface Store {
  id: string;
  name: string;
  address: string;
  city: string;
  district: string;
  phone: string;
  hours: string;
  /** Coordinate in tile space (0-1 normalized to viewBox 0-100) */
  x: number;
  y: number;
  isFlagship?: boolean;
}

interface StoreLocatorMapProps {
  stores: Store[];
  /** Highlighted store id. Default: first store */
  activeId?: string;
  onStoreSelect?: (store: Store) => void;
  className?: string;
}

/**
 * Schematic Vietnam map for store locator.
 * Renders simplified map + interactive pins (no external map API).
 *
 * Usage:
 *   <StoreLocatorMap stores={STORES} />
 */
export function StoreLocatorMap({
  stores,
  activeId,
  onStoreSelect,
  className,
}: StoreLocatorMapProps) {
  const [internalActive, setInternalActive] = useState(
    activeId ?? stores[0]?.id ?? ""
  );
  const activeStore = stores.find((s) => s.id === internalActive) ?? stores[0];

  const handleSelect = (store: Store) => {
    setInternalActive(store.id);
    onStoreSelect?.(store);
  };

  return (
    <div className={cn("grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-4", className)}>
      {/* Map */}
      <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-blue-50 to-emerald-50 border border-zinc-200 aspect-[4/3] lg:aspect-auto lg:min-h-[500px]">
        {/* Schematic Vietnam outline (simplified path) */}
        <svg
          viewBox="0 0 100 100"
          className="absolute inset-0 w-full h-full"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <pattern
              id="grid"
              width="5"
              height="5"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 5 0 L 0 0 0 5"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.1"
                className="text-zinc-300"
              />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#grid)" />

          {/* Stylized Vietnam shape (Hà Nội → HCMC, plus island) */}
          <path
            d="M 50 12 L 55 18 L 53 25 L 58 32 L 60 40 L 58 48 L 60 55 L 56 62 L 58 70 L 60 78 L 55 85 L 50 88 L 45 85 L 42 80 L 44 75 L 42 70 L 40 62 L 42 55 L 38 48 L 36 40 L 40 32 L 44 25 L 46 18 Z"
            fill="rgb(220 252 231)"
            stroke="rgb(34 197 94)"
            strokeWidth="0.3"
            strokeDasharray="0.8 0.4"
            className="opacity-60"
          />

          {/* Pins */}
          {stores.map((store) => {
            const isActive = store.id === internalActive;
            return (
              <g
                key={store.id}
                onClick={() => handleSelect(store)}
                className="cursor-pointer transition-transform"
                style={{
                  transform: isActive ? "scale(1.4)" : "scale(1)",
                  transformOrigin: `${store.x}px ${store.y}px`,
                }}
              >
                {/* Pulse ring */}
                {isActive && (
                  <circle
                    cx={store.x}
                    cy={store.y}
                    r="2"
                    fill="hsl(var(--primary))"
                    opacity="0.3"
                    className="animate-ping"
                  />
                )}
                <circle
                  cx={store.x}
                  cy={store.y}
                  r={isActive ? 1.5 : 1}
                  fill={store.isFlagship ? "#ef4444" : "hsl(var(--primary))"}
                  stroke="white"
                  strokeWidth="0.3"
                />
              </g>
            );
          })}
        </svg>

        {/* Compass */}
        <div className="absolute top-3 right-3 h-10 w-10 rounded-full bg-white/90 backdrop-blur-sm shadow-md flex items-center justify-center">
          <Navigation className="h-4 w-4 text-primary" />
        </div>

        {/* Map legend */}
        <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm rounded-lg p-2 text-[10px] font-bold space-y-1">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-red-500" />
            Flagship store
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-primary" />
            Cửa hàng
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div className="space-y-2 max-h-[500px] overflow-y-auto">
        <div className="flex items-center gap-2 pb-2 border-b border-zinc-200">
          <Building2 className="h-4 w-4 text-primary" />
          <h3 className="text-sm font-black text-zinc-900">
            {stores.length} cửa hàng
          </h3>
        </div>
        {stores.map((store) => {
          const isActive = store.id === internalActive;
          return (
            <button
              key={store.id}
              onClick={() => handleSelect(store)}
              aria-pressed={isActive}
              className={cn(
                "w-full text-left p-3 rounded-xl border-2 transition-all",
                isActive
                  ? "border-primary bg-primary/5"
                  : "border-zinc-100 hover:border-zinc-200 bg-white"
              )}
            >
              <div className="flex items-start justify-between gap-2 mb-1">
                <p className="text-sm font-black text-zinc-900">{store.name}</p>
                {store.isFlagship && (
                  <span className="shrink-0 px-1.5 py-0.5 rounded text-[9px] font-black uppercase bg-red-500 text-white">
                    Flagship
                  </span>
                )}
              </div>
              <p className="flex items-start gap-1.5 text-xs text-zinc-600 mb-1.5">
                <MapPin className="h-3 w-3 mt-0.5 shrink-0 text-zinc-400" />
                <span>{store.address}, {store.district}, {store.city}</span>
              </p>
              <div className="flex items-center gap-3 text-[11px] text-zinc-500">
                <span className="inline-flex items-center gap-1">
                  <Phone className="h-3 w-3" />
                  {store.phone}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {store.hours}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
