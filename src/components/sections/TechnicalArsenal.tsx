"use client";

import React, { useState } from "react";
import { Layers, Building2 } from "lucide-react";
import {
  ARSENAL_CATEGORIES,
  TECHNICAL_ARSENAL,
  type ArsenalCategory,
  type ArsenalSkill,
} from "@/data/portfolio";
import { useSound } from "@/components/providers/SoundProvider";
import { cn } from "@/lib/utils";

const ACCENT_WASH: Record<ArsenalSkill["accent"], string> = {
  crimson: "rgba(224, 43, 32, 0.10)",
  teal: "rgba(13, 148, 136, 0.11)",
  emerald: "rgba(5, 150, 105, 0.11)",
  gold: "rgba(217, 119, 6, 0.12)",
  cobalt: "rgba(29, 78, 216, 0.10)",
};

const ACCENT_BAR: Record<ArsenalSkill["accent"], string> = {
  crimson: "bg-[#E02B20]",
  teal: "bg-[#0D9488]",
  emerald: "bg-[#059669]",
  gold: "bg-[#D97706]",
  cobalt: "bg-[#1D4ED8]",
};

function InkWashSkillCard({ skill }: { skill: ArsenalSkill }) {
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  return (
    <article
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setSpot({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100,
          active: true,
        });
      }}
      onPointerLeave={() => setSpot((prev) => ({ ...prev, active: false }))}
      className="relative flex flex-col justify-between overflow-hidden border border-[#0B0C10]/12 bg-[#FFFFFF] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0B0C10]/35 hover:shadow-[0_14px_30px_-18px_rgba(11,12,16,0.22)]"
    >
      {/* Dynamic Watercolor Ink-Wash Cursor Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(240px circle at ${spot.x}% ${spot.y}%, ${ACCENT_WASH[skill.accent]}, transparent 72%)`,
        }}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className={cn("h-2.5 w-2.5 rotate-45", ACCENT_BAR[skill.accent])} />
            <h3 className="font-display text-2xl font-extrabold tracking-tight text-[#0B0C10] uppercase">
              {skill.name}
            </h3>
          </div>
          <span className="border border-[#E5E2D9] bg-[#F6F5F0] px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#4B5563]">
            {skill.category}
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#374151]">{skill.focus}</p>
      </div>

      {/* Authentic Organization Cross-References (zero truncation) */}
      <div className="relative z-10 mt-5 border-t border-[#E5E2D9] pt-3.5">
        <div className="mb-2 flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#6B7280]">
          <Building2 className="h-3 w-3 text-[#0B0C10]" />
          <span>DEPLOYED AT</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {skill.organizations.map((org) => (
            <span
              key={org}
              className="border border-[#0B0C10]/12 bg-[#F6F5F0] px-2.5 py-1 text-[11px] font-medium leading-snug text-[#1F2937]"
            >
              {org}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export function TechnicalArsenal() {
  const [selectedCategory, setSelectedCategory] = useState<ArsenalCategory>("All");
  const { playPinPluck } = useSound();

  const filteredSkills =
    selectedCategory === "All"
      ? TECHNICAL_ARSENAL
      : TECHNICAL_ARSENAL.filter((s) => s.category === selectedCategory);

  return (
    <section
      id="arsenal"
      className="relative bg-[#FFFFFF] py-20 text-[#0B0C10] sm:py-28"
    >
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-2.5">
              <Layers className="h-4 w-4 text-[#E02B20]" />
              <p className="font-serif text-xs font-semibold tracking-[0.32em] text-[#E02B20] uppercase">
                SANCTUM 02 // TECHNICAL ARSENAL
              </p>
            </div>
            <h2 className="mt-3 font-display text-4xl font-extrabold leading-[0.98] tracking-tight text-[#0B0C10] uppercase sm:text-5xl">
              PRODUCTION-PROVEN STACK, MAPPED TO REAL SYSTEMS.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#4B5563]">
            Every technology below is tied directly to real enterprise deployments across
            maritime shipping, HRIS/CMS platforms, FMCG distribution, and software
            engineering foundations.
          </p>
        </div>

        {/* Interactive Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter technical arsenal by category"
          className="mt-9 flex flex-wrap gap-2 border-b border-[#E5E2D9] pb-5"
        >
          {ARSENAL_CATEGORIES.map((category, idx) => {
            const isActive = selectedCategory === category;
            const count =
              category === "All"
                ? TECHNICAL_ARSENAL.length
                : TECHNICAL_ARSENAL.filter((s) => s.category === category).length;

            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => {
                  playPinPluck(idx);
                  setSelectedCategory(category);
                }}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-2 border px-4 py-2 font-serif text-xs font-bold tracking-[0.14em] uppercase transition-all",
                  isActive
                    ? "border-[#0B0C10] bg-[#0B0C10] text-white shadow-sm"
                    : "border-[#E5E2D9] bg-[#F6F5F0] text-[#374151] hover:border-[#0B0C10]/40 hover:text-[#0B0C10]"
                )}
              >
                <span>{category}</span>
                <span
                  className={cn(
                    "font-mono text-[10px]",
                    isActive ? "text-[#E02B20]" : "text-[#6B7280]"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Ink-Wash Skill Cards Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredSkills.map((skill) => (
            <InkWashSkillCard key={skill.name} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  );
}
