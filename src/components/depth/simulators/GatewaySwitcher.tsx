"use client";

import React, { useState } from "react";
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
  }
> = {
  graphql: {
    label: "GraphQL",
    routeLabel: "POST /graphql → Typed Schema Resolver",
    bridgeHighlight: "HRIS + CMS unified typed graph query",
    nodes: ["React / TypeScript", "GraphQL Resolver", "HRIS & CMS Core"],
    snippet: `query EmployeePortal($orgId: ID!) {
  hrisProfile(orgId: $orgId) { name role attendanceStatus }
  cmsHighlights(limit: 3) { slug title publishedAt }
}`,
  },
  rest: {
    label: "REST API",
    routeLabel: "GET /api/v1/platforms/content → JSON Contract",
    bridgeHighlight: "Predictable RESTful resource communication",
    nodes: ["Company Platforms", "REST Controller", "Validated DTO Layer"],
    snippet: `GET /api/v1/cms/sections?site=corporate
200 OK · Content-Type: application/json
{ "status": "published", "reusableBlocks": 12 }`,
  },
  nestjs: {
    label: "NestJS",
    routeLabel: "@Injectable() Modular Domain Architecture",
    bridgeHighlight: "Dependency-injected services & design patterns",
    nodes: ["API Gateway", "NestJS Module DI", "Maintainable Domain"],
    snippet: `@Injectable()
export class HrisWorkflowService {
  constructor(private readonly repo: EmployeeRepository) {}
  async syncDivision(dto: UpdateDivisionDto) { return this.repo.save(dto); }
}`,
  },
};

export function GatewaySwitcher() {
  const [mode, setMode] = useState<GatewayMode>("graphql");
  const { playPinPluck } = useSound();
  const active = MODES[mode];

  return (
    <div className="border-y border-neutral-200 py-3.5">
      {/* Specification Header + Minimal Underline Protocol Tabs */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-neutral-200 pb-2">
        <span className="font-serif text-[10px] font-semibold tracking-[0.22em] text-[#0B0C10] uppercase">
          Citadel Gateway Protocol
        </span>

        <div className="-mb-[9px] flex items-center gap-4" role="tablist" aria-label="Gateway protocol">
          {(["graphql", "rest", "nestjs"] as const).map((key, idx) => {
            const isActive = mode === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  playPinPluck(idx);
                  setMode(key);
                }}
                className={cn(
                  "cursor-pointer border-b-2 pb-2 font-mono text-[11px] font-semibold tracking-[0.06em] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E02B20]",
                  isActive
                    ? "border-[#E02B20] text-[#0B0C10]"
                    : "border-transparent text-neutral-400 hover:text-[#0B0C10]"
                )}
              >
                {MODES[key].label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Open Architecture Flow Trace */}
      <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px]">
        {active.nodes.map((node, idx) => (
          <React.Fragment key={node}>
            {idx > 0 && (
              <span aria-hidden="true" className="text-neutral-300">
                →
              </span>
            )}
            <span className="inline-flex items-baseline gap-1.5">
              <span className="text-[10px] tabular-nums text-[#E02B20]">
                0{idx + 1}
              </span>
              <span className="font-medium text-[#0B0C10]">{node}</span>
            </span>
          </React.Fragment>
        ))}
      </div>

      {/* Open Contract Specification Block */}
      <div className="mt-3 border-t border-neutral-200 pt-2.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-[10px]">
          <span className="font-semibold text-[#0B0C10]">{active.routeLabel}</span>
          <span className="text-neutral-500">{active.bridgeHighlight}</span>
        </div>
        <pre className="mt-2 overflow-x-auto border-l border-neutral-300 pl-3 font-mono text-[11px] leading-relaxed text-neutral-700">
          <code>{active.snippet}</code>
        </pre>
      </div>
    </div>
  );
}
