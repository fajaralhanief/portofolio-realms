"use client";

import React, { useState } from "react";
import { Container, Database, FileSpreadsheet, ShieldCheck } from "lucide-react";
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
      ? "WITHIN 5D FREETIME"
      : tier2Days === 0
      ? "TIER 1 DETENTION ACTIVE"
      : "TIER 2 ESCALATED + JASPER INVOICE READY";

  const activeSqlDepth =
    chargeableDays === 0 ? 2 : tier2Days === 0 ? 4 : 5;

  return (
    <div className="border border-[#0B0C10]/15 bg-white/95 p-4 shadow-[0_12px_32px_-12px_rgba(11,12,16,0.18)] backdrop-blur-md">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E2D9] pb-2.5">
        <div className="flex items-center gap-2">
          <Container className="h-4 w-4 text-[#0D9488]" />
          <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#0B0C10] uppercase">
            LIVE DETENTION &amp; FREETIME SIMULATOR
          </span>
        </div>

        {/* 20ft / 40ft Container Toggle */}
        <div className="flex items-center border border-[#0B0C10]/15 bg-[#F6F5F0] p-0.5">
          {(["20ft", "40ft"] as const).map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => {
                playPinPluck(size === "20ft" ? 1 : 3);
                setContainerSize(size);
              }}
              className={cn(
                "cursor-pointer px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors",
                containerSize === size
                  ? "bg-[#0B0C10] text-white"
                  : "text-[#4B5563] hover:text-[#0B0C10]"
              )}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Container Days Slider */}
      <div className="mt-3.5">
        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-medium text-[#374151]">
            Container Usage Duration:{" "}
            <strong className="font-mono text-[#0B0C10]">{daysUsed} days</strong>{" "}
            <span className="text-[#6B7280]">(Freetime: {FREETIME_DAYS}d)</span>
          </span>
          <span
            className={cn(
              "border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.12em]",
              chargeableDays === 0
                ? "border-[#99F6E4] bg-[#F0FDFA] text-[#0F766E]"
                : tier2Days === 0
                ? "border-[#FDE68A] bg-[#FFFBEB] text-[#B45309]"
                : "border-[#FECACA] bg-[#FEF2F2] text-[#B91C1C]"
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
        <div className="mt-1 flex justify-between font-mono text-[10px] text-[#6B7280]">
          <span>1d</span>
          <span className="font-semibold text-[#0D9488]">5d Freetime</span>
          <span>10d Tier 1</span>
          <span>20d Escalated</span>
        </div>
      </div>

      {/* Live Multi-Entity SQL Join Chain */}
      <div className="mt-3.5 border-t border-[#E5E2D9] pt-3">
        <div className="mb-2 flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#4B5563]">
          <Database className="h-3 w-3 text-[#0D9488]" />
          <span>MULTI-ENTITY SQL JOIN PIPELINE</span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {SQL_ENTITIES.map((entity, idx) => {
            const lit = idx < activeSqlDepth;
            return (
              <span
                key={entity.key}
                className={cn(
                  "border px-2 py-0.5 font-mono text-[10px] font-medium transition-all",
                  lit
                    ? "border-[#0D9488] bg-[#0D9488]/10 text-[#0F766E]"
                    : "border-[#E5E2D9] bg-[#F6F5F0] text-[#9CA3AF]"
                )}
              >
                {entity.label}
              </span>
            );
          })}
        </div>
      </div>

      {/* Live Tariff & JasperReports Invoice Output */}
      <div className="mt-3 grid grid-cols-1 gap-2 border-t border-[#E5E2D9] pt-3 sm:grid-cols-3">
        <div className="bg-[#F6F5F0] px-2.5 py-2">
          <div className="font-mono text-[10px] text-[#6B7280]">CHARGEABLE</div>
          <div className="font-mono text-sm font-bold text-[#0B0C10]">
            {chargeableDays}d{" "}
            <span className="text-[11px] font-normal text-[#4B5563]">
              ({containerSize})
            </span>
          </div>
        </div>
        <div className="bg-[#F6F5F0] px-2.5 py-2">
          <div className="font-mono text-[10px] text-[#6B7280]">
            SIMULATED + 11% TAX
          </div>
          <div className="font-mono text-sm font-bold text-[#0B0C10]">
            USD {totalAmount.toLocaleString()}
          </div>
        </div>
        <div className="flex items-center gap-2 bg-[#0B0C10] px-2.5 py-2 text-white">
          {chargeableDays > 0 ? (
            <FileSpreadsheet className="h-4 w-4 shrink-0 text-[#F59E0B]" />
          ) : (
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#14B8A6]" />
          )}
          <div className="font-mono text-[10px] leading-tight">
            <div className="text-white/65">JASPERREPORTS</div>
            <div className="font-semibold text-white">
              {chargeableDays > 0 ? "INVOICE + REST SYNC" : "NO CHARGE DRAFT"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
