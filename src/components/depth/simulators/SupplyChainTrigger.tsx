"use client";

import React, { useState } from "react";
import { useSound } from "@/components/providers/SoundProvider";
import { cn } from "@/lib/utils";

interface CycleStage {
  id: string;
  label: string;
  shortRole: string;
  description: string;
  telemetry: string;
  postmanCheck: string;
}

const STAGES: CycleStage[] = [
  {
    id: "p2p",
    label: "Procure-to-Pay",
    shortRole: "Principal Replenishment",
    description:
      "Coordinates FMCG principal purchase orders, stock intake approvals, and supplier settlement accuracy across distribution depots.",
    telemetry: "SQL Ledger Sync · Multi-Depot Inventory Integrity",
    postmanCheck: "POST /bosnet/p2p/receipts · 200 Verified via Postman",
  },
  {
    id: "dotnet",
    label: ".NET Core Engine",
    shortRole: "C# Enterprise Modules",
    description:
      "Refactored and maintained core .NET & C# domain services governing pricing rules, validation pipelines, and relational SQL execution.",
    telemetry: "C# / .NET Service Layer · Git Peer-Reviewed Refactor",
    postmanCheck: "GET /bosnet/core/health · Latency & Stability Checked",
  },
  {
    id: "o2c",
    label: "Order-to-Cash",
    shortRole: "Archipelago Fulfillment",
    description:
      "Drives end-to-end distributor sales orders, dispatch tracking, invoicing, and collections across high-volume FMCG channels.",
    telemetry: "Order Dispatch → Invoice → Receivable Reconciliation",
    postmanCheck: "POST /bosnet/o2c/settlement · Schema Documented",
  },
];

export function SupplyChainTrigger() {
  const [stageIdx, setStageIdx] = useState<number>(1);
  const { playSliderTick } = useSound();
  const active = STAGES[stageIdx];

  return (
    <div className="border-y border-neutral-200 py-3.5">
      {/* Specification Header */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2">
        <span className="font-serif text-[10px] font-semibold tracking-[0.22em] text-[#0B0C10] uppercase">
          Supply-Chain Cycle Trace
        </span>
        <span className="font-mono text-[9px] tracking-[0.18em] text-neutral-400 uppercase">
          Select Stage
        </span>
      </div>

      {/* Minimal Underline 3-Stage Tabs */}
      <div
        className="grid grid-cols-3 gap-3 border-y border-neutral-200"
        role="tablist"
        aria-label="Supply-chain cycle stages"
      >
        {STAGES.map((stage, idx) => {
          const isCurrent = idx === stageIdx;
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              onClick={() => {
                setStageIdx(idx);
                playSliderTick((idx + 1) / STAGES.length);
              }}
              className={cn(
                "-mb-px cursor-pointer border-b-2 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E02B20]",
                isCurrent
                  ? "border-[#E02B20]"
                  : "border-transparent hover:border-neutral-300"
              )}
            >
              <div
                className={cn(
                  "font-mono text-[10px] tabular-nums tracking-[0.14em]",
                  isCurrent ? "font-semibold text-[#E02B20]" : "text-neutral-400"
                )}
              >
                0{idx + 1}
              </div>
              <div
                className={cn(
                  "mt-0.5 font-display text-sm font-bold leading-tight tracking-[0.02em] uppercase transition-colors",
                  isCurrent ? "text-[#0B0C10]" : "text-neutral-500"
                )}
              >
                {stage.label}
              </div>
            </button>
          );
        })}
      </div>

      {/* Open Active Stage Specification */}
      <div className="mt-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="font-serif text-[10px] font-semibold tracking-[0.18em] text-[#E02B20] uppercase">
            {active.shortRole}
          </span>
          <span className="font-mono text-[10px] text-neutral-500">
            {active.telemetry}
          </span>
        </div>

        <p className="mt-1.5 text-xs leading-relaxed text-neutral-700 text-pretty">
          {active.description}
        </p>

        <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2 border-t border-neutral-200 pt-2 font-mono text-[10px]">
          <span className="text-[#0B0C10]">{active.postmanCheck}</span>
          <span className="font-semibold tracking-[0.16em] text-[#0D9488] uppercase">
            Verified
          </span>
        </div>
      </div>
    </div>
  );
}
