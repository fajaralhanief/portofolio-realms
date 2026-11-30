"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, Crosshair } from "lucide-react";
import type { SpatialPin } from "@/data/portfolio";
import { useSound } from "@/components/providers/SoundProvider";
import { cn } from "@/lib/utils";

interface SpatialPinOverlayProps {
  pins: SpatialPin[];
  className?: string;
}

const ACCENT_STYLES: Record<
  SpatialPin["accent"],
  { dot: string; ring: string; badge: string }
> = {
  crimson: {
    dot: "bg-[#E02B20]",
    ring: "border-[#E02B20]",
    badge: "text-[#B91C1C] bg-[#FEF2F2] border-[#FECACA]",
  },
  teal: {
    dot: "bg-[#0D9488]",
    ring: "border-[#0D9488]",
    badge: "text-[#0F766E] bg-[#F0FDFA] border-[#99F6E4]",
  },
  gold: {
    dot: "bg-[#D97706]",
    ring: "border-[#D97706]",
    badge: "text-[#B45309] bg-[#FFFBEB] border-[#FDE68A]",
  },
  emerald: {
    dot: "bg-[#059669]",
    ring: "border-[#059669]",
    badge: "text-[#047857] bg-[#ECFDF5] border-[#A7F3D0]",
  },
  cobalt: {
    dot: "bg-[#1D4ED8]",
    ring: "border-[#1D4ED8]",
    badge: "text-[#1E40AF] bg-[#EFF6FF] border-[#BFDBFE]",
  },
};

export function SpatialPinOverlay({ pins, className = "" }: SpatialPinOverlayProps) {
  const [selectedPinId, setSelectedPinId] = useState<string | null>(pins[0]?.id ?? null);
  const { playPinPluck } = useSound();

  const activePin = pins.find((p) => p.id === selectedPinId) ?? null;

  return (
    <div className={cn("pointer-events-none absolute inset-0 z-20", className)}>
      {/* Interactive ArenaNet Diamond Pins */}
      {pins.map((pin, idx) => {
        const isSelected = selectedPinId === pin.id;
        const styles = ACCENT_STYLES[pin.accent];
        return (
          <button
            key={pin.id}
            type="button"
            onClick={() => {
              playPinPluck(idx);
              setSelectedPinId(isSelected ? null : pin.id);
            }}
            style={{ left: `${pin.xPercent}%`, top: `${pin.yPercent}%` }}
            aria-label={`Inspect blueprint node: ${pin.label}`}
            aria-pressed={isSelected}
            className="pointer-events-auto group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus-visible:outline-none"
          >
            {/* Outer diamond halo */}
            <span
              className={cn(
                "relative flex h-8 w-8 items-center justify-center rounded-full border-2 bg-white/92 shadow-md transition-all duration-200",
                styles.ring,
                isSelected ? "scale-115 shadow-lg" : "group-hover:scale-110"
              )}
            >
              <span
                className={cn(
                  "h-2.5 w-2.5 rotate-45 transition-transform",
                  styles.dot,
                  isSelected && "scale-110"
                )}
              />
              {!isSelected && (
                <span
                  className={cn(
                    "absolute inset-0 animate-ping rounded-full border opacity-35",
                    styles.ring
                  )}
                />
              )}
            </span>

            {/* Floating non-truncated label tag on hover/selection (desktop) */}
            <span
              className={cn(
                "pointer-events-none absolute left-1/2 top-full mt-1.5 hidden w-max max-w-[210px] -translate-x-1/2 border border-[#0B0C10]/15 bg-[#0B0C10]/92 px-2.5 py-1 text-center font-mono text-[10px] font-medium leading-snug text-white shadow-md transition-opacity sm:block",
                isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100"
              )}
            >
              {pin.label}
            </span>
          </button>
        );
      })}

      {/* Non-Overlapping Architectural Callout Panel (bottom-left of artwork frame, zero truncation) */}
      <AnimatePresence mode="wait">
        {activePin && (
          <motion.div
            key={activePin.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.22 }}
            className="pointer-events-auto absolute bottom-3 left-3 right-3 z-30 border border-[#0B0C10]/15 bg-white/95 p-3.5 shadow-[0_14px_34px_-12px_rgba(11,12,16,0.28)] backdrop-blur-md sm:right-auto sm:w-[340px]"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <Crosshair className="h-3.5 w-3.5 shrink-0 text-[#E02B20]" />
                <span
                  className={cn(
                    "border px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.14em]",
                    ACCENT_STYLES[activePin.accent].badge
                  )}
                >
                  {activePin.category}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPinId(null)}
                aria-label="Close spatial pin detail"
                className="cursor-pointer p-0.5 text-[#6B7280] transition-colors hover:text-[#0B0C10]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <h4 className="mt-2 font-serif text-xs font-bold leading-snug tracking-[0.06em] text-[#0B0C10]">
              {activePin.label}
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-[#374151]">
              {activePin.detail}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
