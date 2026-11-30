"use client";

import React, { useState } from "react";
import { Network, ArrowRight } from "lucide-react";
import { useSound } from "@/components/providers/SoundProvider";
import { cn } from "@/lib/utils";

type GatewayMode = "graphql" | "rest" | "nestjs";

const MODES: Record<
  GatewayMode,
  {
    label: string;
    routeLabel: string;
    bridgeHighlight: string;
    nodes: [string, string, string];
    snippet: string;
    accentClass: string;
  }
> = {
  graphql: {
    label: "GraphQL Query",
    routeLabel: "POST /graphql → Typed Schema Resolver",
    bridgeHighlight: "HRIS + CMS unified typed graph query",
    nodes: ["React / TypeScript", "GraphQL Resolver", "HRIS & CMS Core"],
    snippet: `query EmployeePortal($orgId: ID!) {
  hrisProfile(orgId: $orgId) { name role attendanceStatus }
  cmsHighlights(limit: 3) { slug title publishedAt }
}`,
    accentClass: "border-[#059669] bg-[#ECFDF5] text-[#065F46]",
  },
  rest: {
    label: "REST API",
    routeLabel: "GET /api/v1/platforms/content → JSON Contract",
    bridgeHighlight: "Predictable RESTful resource communication",
    nodes: ["Company Platforms", "REST Controller", "Validated DTO Layer"],
    snippet: `GET /api/v1/cms/sections?site=corporate
200 OK · Content-Type: application/json
{ "status": "published", "reusableBlocks": 12 }`,
    accentClass: "border-[#D97706] bg-[#FFFBEB] text-[#92400E]",
  },
  nestjs: {
    label: "NestJS Service",
    routeLabel: "@Injectable() Modular Domain Architecture",
    bridgeHighlight: "Dependency-injected services & design patterns",
    nodes: ["API Gateway", "NestJS Module DI", "Maintainable Domain"],
    snippet: `@Injectable()
export class HrisWorkflowService {
  constructor(private readonly repo: EmployeeRepository) {}
  async syncDivision(dto: UpdateDivisionDto) { return this.repo.save(dto); }
}`,
    accentClass: "border-[#E02B20] bg-[#FEF2F2] text-[#991B1B]",
  },
};

export function GatewaySwitcher() {
  const [mode, setMode] = useState<GatewayMode>("graphql");
  const { playPinPluck } = useSound();
  const active = MODES[mode];

  return (
    <div className="border border-[#0B0C10]/15 bg-white/95 p-4 shadow-[0_12px_32px_-12px_rgba(11,12,16,0.18)] backdrop-blur-md">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E2D9] pb-2.5">
        <div className="flex items-center gap-2">
          <Network className="h-4 w-4 text-[#059669]" />
          <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#0B0C10] uppercase">
            CITADEL GATEWAY SWITCHER
          </span>
        </div>

        <div className="flex flex-wrap gap-1">
          {(["graphql", "rest", "nestjs"] as const).map((key, idx) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                playPinPluck(idx);
                setMode(key);
              }}
              className={cn(
                "cursor-pointer border px-2.5 py-1 font-mono text-[11px] font-semibold transition-all",
                mode === key
                  ? "border-[#0B0C10] bg-[#0B0C10] text-white"
                  : "border-[#E5E2D9] bg-[#F6F5F0] text-[#374151] hover:border-[#0B0C10]/40"
              )}
            >
              {MODES[key].label}
            </button>
          ))}
        </div>
      </div>

      {/* Luminous Citadel Bridge Pulse Flow */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        {active.nodes.map((node, idx) => (
          <React.Fragment key={node}>
            <div
              className={cn(
                "flex-1 border px-2.5 py-1.5 text-center font-mono text-[11px] font-semibold transition-all",
                active.accentClass
              )}
            >
              {node}
            </div>
            {idx < active.nodes.length - 1 && (
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#0B0C10]" />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Live Code Contract Preview */}
      <div className="mt-3 bg-[#0B0C10] p-3 text-white">
        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-1.5 font-mono text-[10px]">
          <span className="text-emerald-400">{active.routeLabel}</span>
          <span className="text-white/60">{active.bridgeHighlight}</span>
        </div>
        <pre className="overflow-x-auto font-mono text-[11px] leading-relaxed text-white/90">
          <code>{active.snippet}</code>
        </pre>
      </div>
    </div>
  );
}
