"use client";

import * as React from "react";
import { useRef, useState, useCallback } from "react";
import { RotateCw, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface Product360ViewerProps {
  /** Array of image URLs in rotation order */
  images: string[];
  /** Product name for alt text */
  productName: string;
  /** Frames per 360° rotation. Default: 36 */
  totalFrames?: number;
  /** Drag sensitivity (px per frame). Default: 8 */
  dragSensitivity?: number;
  /** ClassName for outer container */
  className?: string;
}

/**
 * 360° product viewer — drag to rotate, auto-spin on idle.
 *
 * Usage:
 *   <Product360Viewer
 *     images={product.images360}
 *     productName={product.name}
 *   />
 */
export function Product360Viewer({
  images,
  productName,
  totalFrames = images.length || 36,
  dragSensitivity = 8,
  className,
}: Product360ViewerProps) {
  const [frame, setFrame] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const startXRef = useRef<0 | number>(0);
  const startFrameRef = useRef(0);

  // Auto-rotate when not dragging
  React.useEffect(() => {
    if (!autoRotate || dragging || images.length === 0) return;
    const interval = setInterval(() => {
      setFrame((f) => (f + 1) % images.length);
    }, 100);
    return () => clearInterval(interval);
  }, [autoRotate, dragging, images.length]);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      e.currentTarget.setPointerCapture(e.pointerId);
      setDragging(true);
      setAutoRotate(false);
      startXRef.current = e.clientX;
      startFrameRef.current = frame;
    },
    [frame]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - (startXRef.current ?? 0);
      const framesDelta = Math.floor(dx / dragSensitivity);
      const next = ((startFrameRef.current + framesDelta) % images.length + images.length) % images.length;
      setFrame(next);
    },
    [dragging, dragSensitivity, images.length]
  );

  const handlePointerUp = useCallback((e: React.PointerEvent) => {
    if (!dragging) return;
    (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    setDragging(false);
  }, [dragging]);

  if (images.length === 0) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative aspect-square rounded-2xl overflow-hidden bg-zinc-50 select-none touch-none",
        dragging ? "cursor-grabbing" : "cursor-grab",
        className
      )}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      {/* Frame */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={images[frame]}
        alt={`${productName} - 360° view (frame ${frame + 1}/${images.length})`}
        className={cn(
          "absolute inset-0 w-full h-full object-contain transition-opacity",
          loaded ? "opacity-100" : "opacity-0"
        )}
        draggable={false}
        onLoad={() => setLoaded(true)}
      />

      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <Loader2 className="h-6 w-6 text-zinc-400 animate-spin" />
        </div>
      )}

      {/* Top label */}
      <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/70 text-white text-[10px] font-black uppercase tracking-wider backdrop-blur-sm">
        <RotateCw className="h-3 w-3" />
        360° View
      </div>

      {/* Bottom progress bar */}
      <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/40 to-transparent">
        <div className="h-1 rounded-full bg-white/30 overflow-hidden">
          <div
            className="h-full bg-white transition-all duration-100"
            style={{ width: `${((frame + 1) / images.length) * 100}%` }}
          />
        </div>
        <p className="text-white/80 text-[10px] font-bold mt-1.5 text-center tabular-nums">
          Kéo để xoay · Frame {frame + 1}/{images.length}
        </p>
      </div>
    </div>
  );
}
