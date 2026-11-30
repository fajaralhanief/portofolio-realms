"use client";

import React, { useState } from "react";
import { Workflow, CheckCircle2, ArrowRight } from "lucide-react";
import { useSound } from "@/components/providers/SoundProvider";
import { cn } from "@/lib/utils";

interface CycleStage {
  id: string;
  label: string;
  shortRole: string;
  description: string;
  telemetry: string;
  postmanCheck: string;
  accent: string;
}

const STAGES: CycleStage[] = [
  {
    id: "p2p",
    label: "Procure-to-Pay",
    shortRole: "PRINCIPAL REPLENISHMENT",
    description:
      "Coordinates FMCG principal purchase orders, stock intake approvals, and supplier settlement accuracy across distribution depots.",
    telemetry: "SQL Ledger Sync · Multi-Depot Inventory Integrity",
    postmanCheck: "POST /bosnet/p2p/receipts · 200 Verified via Postman",
    accent: "border-[#E02B20] bg-[#FEF2F2] text-[#991B1B]",
  },
  {
    id: "dotnet",
    label: ".NET Core Engine",
    shortRole: "C# ENTERPRISE MODULES",
    description:
      "Refactored and maintained core .NET & C# domain services governing pricing rules, validation pipelines, and relational SQL execution.",
    telemetry: "C# / .NET Service Layer · Git Peer-Reviewed Refactor",
    postmanCheck: "GET /bosnet/core/health · Latency & Stability Checked",
    accent: "border-[#1D4ED8] bg-[#EFF6FF] text-[#1E40AF]",
  },
  {
    id: "o2c",
    label: "Order-to-Cash",
    shortRole: "ARCHIPELAGO FULFILLMENT",
    description:
      "Drives end-to-end distributor sales orders, dispatch tracking, invoicing, and collections across high-volume FMCG channels.",
    telemetry: "Order Dispatch -> Invoice -> Receivable Reconciliation",
    postmanCheck: "POST /bosnet/o2c/settlement · Schema Documented",
    accent: "border-[#D97706] bg-[#FFFBEB] text-[#92400E]",
  },
];

export function SupplyChainTrigger() {
  const [stageIdx, setStageIdx] = useState<number>(1);
  const { playSliderTick } = useSound();
  const active = STAGES[stageIdx];

  return (
    <div className="border border-[#0B0C10]/15 bg-white/95 p-4 shadow-[0_12px_32px_-12px_rgba(11,12,16,0.18)] backdrop-blur-md">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E2D9] pb-2.5">
        <div className="flex items-center gap-2">
          <Workflow className="h-4 w-4 text-[#1D4ED8]" />
          <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#0B0C10] uppercase">
            SUPPLY-CHAIN CYCLE TRIGGER
          </span>
        </div>
        <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#4B5563]">
          CLICK STAGE TO TRACE FLOW
        </span>
      </div>

      {/* Interactive 3-Stage Cycle Selector */}
      <div className="mt-3 flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
        {STAGES.map((stage, idx) => {
          const isCurrent = idx === stageIdx;
          return (
            <React.Fragment key={stage.id}>
              <button
                type="button"
                onClick={() => {
                  setStageIdx(idx);
                  playSliderTick((idx + 1) / STAGES.length);
                }}
                className={cn(
                  "flex-1 cursor-pointer border px-3 py-2 text-left transition-all",
                  isCurrent
                    ? "border-[#0B0C10] bg-[#0B0C10] text-white shadow-sm"
                    : "border-[#E5E2D9] bg-[#F6F5F0] text-[#374151] hover:border-[#0B0C10]/40"
                )}
              >
                <div
                  className={cn(
                    "font-mono text-[9px] font-semibold tracking-[0.16em]",
                    isCurrent ? "text-[#F59E0B]" : "text-[#6B7280]"
                  )}
                >
                  STAGE 0{idx + 1}
                </div>
                <div className="mt-0.5 font-serif text-xs font-bold">
                  {stage.label}
                </div>
              </button>
              {idx < STAGES.length - 1 && (
                <ArrowRight className="hidden h-4 w-4 shrink-0 text-[#0B0C10] sm:block" />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Active Stage Architectural Telemetry */}
      <div className="mt-3 border border-[#E5E2D9] bg-[#F6F5F0]/80 p-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={cn(
              "border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.14em]",
              active.accent
            )}
          >
            {active.shortRole}
          </span>
          <span className="font-mono text-[10px] text-[#4B5563]">
            {active.telemetry}
          </span>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-[#1F2937]">
          {active.description}
        </p>
        <div className="mt-2.5 flex items-center gap-2 bg-[#0B0C10] px-2.5 py-1.5 font-mono text-[10px] text-emerald-400">
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
          <span>{active.postmanCheck}</span>
        </div>
      </div>
    </div>
  );
}
