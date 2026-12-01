"use client";

import React, { useState } from "react";
import { useSound } from "@/components/providers/SoundProvider";
import { cn } from "@/lib/utils";

const FREETIME_DAYS = 5;

const SQL_ENTITIES = [
  { key: "BL", label: "Bill of Lading" },
  { key: "CTR", label: "Containers" },
  { key: "TRF", label: "Tariffs" },
  { key: "SCH", label: "Schedules" },
  { key: "TAX", label: "Tax Rules" },
];

export function DetentionSimulator() {
  const [daysUsed, setDaysUsed] = useState<number>(9);
  const [containerSize, setContainerSize] = useState<"20ft" | "40ft">("40ft");
  const { playSliderTick, playPinPluck } = useSound();

  const chargeableDays = Math.max(0, daysUsed - FREETIME_DAYS);
  const tier1Days = Math.min(chargeableDays, 5); // Days 6-10
  const tier2Days = Math.max(0, chargeableDays - 5); // Days 11-20

  // Illustrative progressive maritime detention calculation model
  const baseRate = containerSize === "20ft" ? 35 : 65;
  const tier2Rate = containerSize === "20ft" ? 55 : 95;
  const subtotal = tier1Days * baseRate + tier2Days * tier2Rate;
  const taxAmount = Math.round(subtotal * 0.11);
  const totalAmount = subtotal + taxAmount;

  const statusLabel =
    chargeableDays === 0
      ? "Within 5d freetime"
      : tier2Days === 0
      ? "Tier 1 detention"
      : "Tier 2 escalated";

  const activeSqlDepth =
    chargeableDays === 0 ? 2 : tier2Days === 0 ? 4 : 5;

  return (
    <div className="border-y border-neutral-200 py-3.5">
      {/* Specification Header + Minimal Underline Size Tabs */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-neutral-200 pb-2">
        <span className="font-serif text-[10px] font-semibold tracking-[0.22em] text-[#0B0C10] uppercase">
          Detention &amp; Freetime Ledger
        </span>

        <div className="-mb-[9px] flex items-center gap-4" role="group" aria-label="Container size">
          {(["20ft", "40ft"] as const).map((size) => {
            const isActive = containerSize === size;
            return (
              <button
                key={size}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  playPinPluck(size === "20ft" ? 1 : 3);
                  setContainerSize(size);
                }}
                className={cn(
                  "cursor-pointer border-b-2 pb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E02B20]",
                  isActive
                    ? "border-[#E02B20] text-[#0B0C10]"
                    : "border-transparent text-neutral-400 hover:text-[#0B0C10]"
                )}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      {/* Container Usage Duration Slider */}
      <div className="mt-3.5">
        <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-xs text-neutral-600">
            Usage Duration{" "}
            <strong className="ml-1 font-mono tabular-nums text-[#0B0C10]">
              {daysUsed}d
            </strong>{" "}
            <span className="font-mono text-[11px] text-neutral-400">
              / {FREETIME_DAYS}d free
            </span>
          </span>
          <span
            className={cn(
              "font-mono text-[10px] font-semibold tracking-[0.14em] uppercase",
              chargeableDays === 0
                ? "text-[#0D9488]"
                : tier2Days === 0
                ? "text-[#0B0C10]"
                : "text-[#E02B20]"
            )}
          >
            {statusLabel}
          </span>
        </div>

        <input
          type="range"
          min={1}
          max={20}
          value={daysUsed}
          aria-label="Container usage duration in days"
          onChange={(e) => {
            const next = Number(e.target.value);
            setDaysUsed(next);
            playSliderTick((next - 1) / 19);
          }}
          className="studio-slider w-full cursor-pointer"
        />
        <div className="mt-1.5 flex justify-between font-mono text-[10px] tabular-nums text-neutral-400">
          <span>1d</span>
          <span className="text-[#0D9488]">5d freetime</span>
          <span>10d tier 1</span>
          <span>20d</span>
        </div>
      </div>

      {/* Open Multi-Entity SQL Join Chain */}
      <div className="mt-3.5 border-t border-neutral-200 pt-2.5">
        <div className="mb-1.5 font-mono text-[9px] font-medium tracking-[0.2em] text-neutral-400 uppercase">
          SQL Join Pipeline
        </div>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px]">
          {SQL_ENTITIES.map((entity, idx) => {
            const lit = idx < activeSqlDepth;
            return (
              <React.Fragment key={entity.key}>
                {idx > 0 && (
                  <span
                    aria-hidden="true"
                    className={lit ? "text-neutral-400" : "text-neutral-200"}
                  >
                    →
                  </span>
                )}
                <span
                  className={cn(
                    "transition-colors",
                    lit
                      ? "border-b border-[#0D9488]/60 pb-px font-medium text-[#0B0C10]"
                      : "text-neutral-300"
                  )}
                >
                  {entity.label}
                </span>
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Open 3-Column Specification Ledger Output */}
      <div className="mt-3.5 grid grid-cols-1 divide-y divide-neutral-200 border-t border-neutral-200 pt-3 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="pb-2.5 sm:pb-0 sm:pr-3">
          <div className="font-mono text-[9px] font-medium tracking-[0.18em] text-neutral-400 uppercase">
            Chargeable
          </div>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="font-display text-2xl font-bold leading-none tabular-nums text-[#0B0C10]">
              {chargeableDays}d
            </span>
            <span className="font-mono text-[10px] text-neutral-500">
              {containerSize}
            </span>
          </div>
        </div>

        <div className="py-2.5 sm:px-3 sm:py-0">
          <div className="font-mono text-[9px] font-medium tracking-[0.18em] text-neutral-400 uppercase">
            Est. + 11% Tax
          </div>
          <div className="mt-1 font-display text-2xl font-bold leading-none tabular-nums text-[#0B0C10]">
            USD {totalAmount.toLocaleString()}
          </div>
        </div>

        <div className="pt-2.5 sm:pl-3 sm:pt-0">
          <div className="font-mono text-[9px] font-medium tracking-[0.18em] text-neutral-400 uppercase">
            JasperReports
          </div>
          <div
            className={cn(
              "mt-1 font-mono text-[11px] font-semibold leading-snug",
              chargeableDays > 0 ? "text-[#E02B20]" : "text-[#0D9488]"
            )}
          >
            {chargeableDays > 0 ? "Invoice + REST Sync" : "No Charge Draft"}
          </div>
        </div>
      </div>
    </div>
  );
}
