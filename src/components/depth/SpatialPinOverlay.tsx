"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import type { SpatialPin } from "@/data/portfolio";
import { useSound } from "@/components/providers/SoundProvider";
import { cn } from "@/lib/utils";

interface SpatialPinOverlayProps {
  pins: SpatialPin[];
  className?: string;
  pinsContainerClassName?: string;
  calloutClassName?: string;
}

const ACCENT_STYLES: Record<
  SpatialPin["accent"],
  { dot: string; ring: string; rule: string; numeral: string }
> = {
  crimson: {
    dot: "bg-[#E02B20]",
    ring: "border-[#E02B20]/80",
    rule: "bg-[#E02B20]",
    numeral: "text-[#E02B20]",
  },
  teal: {
    dot: "bg-[#0D9488]",
    ring: "border-[#0D9488]/80",
    rule: "bg-[#0D9488]",
    numeral: "text-[#0D9488]",
  },
  gold: {
    dot: "bg-[#E02B20]",
    ring: "border-[#E02B20]/80",
    rule: "bg-[#E02B20]",
    numeral: "text-[#E02B20]",
  },
  emerald: {
    dot: "bg-[#0D9488]",
    ring: "border-[#0D9488]/80",
    rule: "bg-[#0D9488]",
    numeral: "text-[#0D9488]",
  },
  cobalt: {
    dot: "bg-[#E02B20]",
    ring: "border-[#E02B20]/80",
    rule: "bg-[#E02B20]",
    numeral: "text-[#E02B20]",
  },
};

export function SpatialPinOverlay({
  pins,
  className = "",
  pinsContainerClassName,
  calloutClassName,
}: SpatialPinOverlayProps) {
  const [selectedPinId, setSelectedPinId] = useState<string | null>(pins[0]?.id ?? null);
  const { playPinPluck } = useSound();

  const activeIndex = pins.findIndex((p) => p.id === selectedPinId);
  const activePin = activeIndex >= 0 ? pins[activeIndex] : null;
  const activeNumeral = activeIndex >= 0 ? String(activeIndex + 1).padStart(2, "0") : "";

  return (
    <div className={cn("pointer-events-none absolute inset-0 z-20", className)}>
      {/* Interactive ArenaNet Diamond Pins */}
      <div className={cn("pointer-events-none", pinsContainerClassName ?? "absolute inset-0")}>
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
              aria-label={`Inspect blueprint node ${String(idx + 1).padStart(2, "0")}: ${pin.label}`}
              aria-pressed={isSelected}
              className="pointer-events-auto group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E02B20]"
            >
              {/* Refined diamond node */}
              <span
                className={cn(
                  "relative flex h-7 w-7 items-center justify-center rounded-full border bg-white/92 transition-all duration-200",
                  styles.ring,
                  isSelected ? "scale-110 shadow-sm" : "group-hover:scale-110"
                )}
              >
                <span
                  className={cn(
                    "h-2 w-2 rotate-45 transition-transform",
                    styles.dot,
                    isSelected && "scale-110"
                  )}
                />
                {!isSelected && (
                  <span
                    className={cn(
                      "absolute inset-0 animate-ping rounded-full border opacity-25",
                      styles.ring
                    )}
                  />
                )}
              </span>

              {/* Floating non-truncated label tag on hover/selection (desktop) */}
              <span
                className={cn(
                  "pointer-events-none absolute left-1/2 top-full mt-1.5 hidden w-max max-w-[220px] -translate-x-1/2 bg-[#0B0C10]/92 px-2.5 py-1 text-center font-mono text-[10px] font-medium leading-snug tracking-[0.04em] text-white transition-opacity sm:block",
                  isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                )}
              >
                {pin.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Editorial Architectural Annotation Callout (bottom-left of artwork frame, zero truncation) */}
      <AnimatePresence mode="wait">
        {activePin && (
          <motion.div
            key={activePin.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.2 }}
            className={cn(
              "pointer-events-auto absolute bottom-3 left-3 right-3 z-30 border border-neutral-200/90 bg-white/95 px-4 py-3.5 shadow-[0_10px_28px_-14px_rgba(11,12,16,0.16)] backdrop-blur-sm sm:right-auto sm:w-[348px]",
              calloutClassName
            )}
          >
            <div className="flex items-stretch gap-3">
              {/* Crisp vertical crimson/teal accent rule */}
              <span
                aria-hidden="true"
                className={cn("w-[2px] shrink-0", ACCENT_STYLES[activePin.accent].rule)}
              />

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "font-mono text-[11px] font-semibold tabular-nums tracking-[0.14em]",
                        ACCENT_STYLES[activePin.accent].numeral
                      )}
                    >
                      {activeNumeral}
                    </span>
                    <span aria-hidden="true" className="text-neutral-300">
                      ·
                    </span>
                    <span className="font-serif text-[10px] font-medium tracking-[0.18em] text-neutral-500 uppercase">
                      {activePin.category}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedPinId(null)}
                    aria-label="Close spatial pin detail"
                    className="cursor-pointer p-0.5 text-neutral-400 transition-colors hover:text-[#0B0C10]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>

                <h4 className="mt-1.5 font-display text-[17px] font-bold leading-snug tracking-[0.02em] text-[#0B0C10] uppercase">
                  {activePin.label}
                </h4>

                <p className="mt-1 text-xs leading-relaxed text-neutral-600 text-pretty">
                  {activePin.detail}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
