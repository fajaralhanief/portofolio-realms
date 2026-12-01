"use client";

import React, { useState } from "react";
import {
  ARSENAL_CATEGORIES,
  TECHNICAL_ARSENAL,
  type ArsenalCategory,
  type ArsenalSkill,
} from "@/data/portfolio";
import { useSound } from "@/components/providers/SoundProvider";
import { cn } from "@/lib/utils";

const ACCENT_INK_BAR: Record<ArsenalSkill["accent"], string> = {
  crimson: "bg-[#E02B20]",
  teal: "bg-[#0F766E]",
  emerald: "bg-[#047857]",
  gold: "bg-[#B45309]",
  cobalt: "bg-[#1D4ED8]",
};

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
      className="relative border-t border-[#E5E2D9] bg-[#FFFFFF] py-24 text-[#0B0C10] sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        {/* Asymmetric Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-6 bg-[#E02B20]" />
              <p className="font-serif text-[11px] font-semibold tracking-[0.34em] text-[#E02B20] uppercase">
                TECHNICAL ARSENAL
              </p>
            </div>
            <h2 className="mt-4 text-balance font-display text-4xl font-extrabold leading-[0.98] tracking-[-0.015em] text-[#0B0C10] uppercase sm:text-5xl">
              PRODUCTION-PROVEN STACK, MAPPED TO REAL SYSTEMS.
            </h2>
          </div>

          <p className="text-pretty max-w-[46ch] text-[15px] leading-[1.7] text-[#4B5563] lg:col-span-5 lg:justify-self-end">
            Every technology below is tied directly to real enterprise deployments across
            maritime shipping, HRIS/CMS platforms, FMCG distribution, and software
            engineering foundations.
          </p>
        </div>

        {/* Hairline Editorial Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter technical arsenal by category"
          className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[#0B0C10]/14"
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
                  "relative inline-flex cursor-pointer items-baseline gap-2 pb-3.5 pt-2 font-serif text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E02B20]",
                  isActive
                    ? "text-[#0B0C10]"
                    : "text-[#6B7280] hover:text-[#0B0C10]"
                )}
              >
                <span>{category}</span>
                <span
                  className={cn(
                    "font-mono text-[10px] tabular-nums",
                    isActive ? "text-[#E02B20]" : "text-[#9CA3AF]"
                  )}
                >
                  {String(count).padStart(2, "0")}
                </span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-px h-[2px] bg-[#E02B20]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Specification Index Column Header */}
        <div
          aria-hidden="true"
          className="mt-8 hidden grid-cols-12 gap-6 border-b border-[#0B0C10]/18 pb-3 font-mono text-[10px] font-medium tracking-[0.2em] text-[#6B7280] uppercase lg:grid"
        >
          <div className="col-span-3">TECHNOLOGY</div>
          <div className="col-span-5">ENGINEERING APPLICATION</div>
          <div className="col-span-4">PRODUCTION DEPLOYMENTS</div>
        </div>

        {/* Typographic Specification Ledger */}
        <div className="divide-y divide-[#E5E2D9] border-b border-[#0B0C10]/16">
          {filteredSkills.map((skill, index) => (
            <article
              key={skill.name}
              className="group relative -mx-3 grid grid-cols-1 gap-y-3 px-3 py-5 transition-colors duration-200 hover:bg-[#F6F5F0]/80 sm:py-6 lg:grid-cols-12 lg:items-baseline lg:gap-x-6"
            >
              {/* Understated Left Hover Ink Accent */}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute bottom-2 left-0 top-2 w-[2px] origin-center scale-y-0 transition-transform duration-200 ease-out group-hover:scale-y-100",
                  ACCENT_INK_BAR[skill.accent]
                )}
              />

              {/* Column 1: Index + Technology Name + Category */}
              <div className="flex items-baseline gap-4 lg:col-span-3">
                <span className="w-5 shrink-0 font-mono text-[11px] tabular-nums text-[#9CA3AF]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-[1.55rem] font-bold leading-none tracking-[-0.01em] text-[#0B0C10] uppercase transition-colors duration-200 group-hover:text-[#E02B20] sm:text-[1.7rem]">
                    {skill.name}
                  </h3>
                  <p className="mt-1.5 font-serif text-[10px] font-semibold tracking-[0.22em] text-[#6B7280] uppercase">
                    {skill.category}
                  </p>
                </div>
              </div>

              {/* Column 2: Engineering Focus */}
              <p className="text-pretty pl-9 text-[14.5px] leading-[1.65] text-[#2D333F] lg:col-span-5 lg:max-w-[54ch] lg:pl-0">
                {skill.focus}
              </p>

              {/* Column 3: Crisp Company Attribution Text (Zero Badge Soup) */}
              <div className="pl-9 lg:col-span-4 lg:pl-0">
                <p className="mb-1 font-mono text-[10px] font-medium tracking-[0.16em] text-[#6B7280] uppercase lg:hidden">
                  DEPLOYED AT
                </p>
                <ul className="space-y-1">
                  {skill.organizations.map((org) => (
                    <li
                      key={org}
                      className="text-[13px] font-medium leading-[1.45] text-[#1F2937]"
                    >
                      {org}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
