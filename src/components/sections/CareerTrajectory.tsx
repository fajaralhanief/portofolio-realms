"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CAREER_TIMELINE } from "@/data/portfolio";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function CareerTrajectory() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const brushLineRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (!prefersReduced && brushLineRef.current) {
        gsap.fromTo(
          brushLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".trajectory-list",
              start: "top 78%",
              end: "bottom 72%",
              scrub: 0.6,
            },
          }
        );

        gsap.from(".trajectory-milestone", {
          y: 18,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".trajectory-list",
            start: "top 82%",
            once: true,
          },
        });
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="trajectory"
      ref={sectionRef}
      className="relative border-t border-[#E5E2D9] bg-[#F6F5F0] py-24 text-[#0B0C10] sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        {/* Asymmetric Section Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-6 bg-[#E02B20]" />
              <p className="font-serif text-[11px] font-semibold tracking-[0.34em] text-[#E02B20] uppercase">
                CAREER &amp; EDUCATION TRAJECTORY
              </p>
            </div>
            <h2 className="mt-4 text-balance font-display text-4xl font-extrabold leading-[0.98] tracking-[-0.015em] text-[#0B0C10] uppercase sm:text-5xl">
              FIVE MILESTONES OF ENTERPRISE CRAFT.
            </h2>
          </div>

          <p className="text-pretty max-w-[46ch] text-[15px] leading-[1.7] text-[#4B5563] lg:col-span-5 lg:justify-self-end">
            A verified chronological record from Telkom University Informatics and PT
            Biofarma through FMCG distribution, fullstack business ecosystems, and
            international maritime billing systems.
          </p>
        </div>

        {/* Vertical Editorial Chronology with Scroll-Drawn Studio Ink Spine */}
        <div className="trajectory-list relative mt-16 pl-8 sm:pl-12">
          {/* Background static hairline rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-3 left-3 top-3 w-[2px] bg-[#DDD8CD] sm:left-4"
          />
          {/* Scroll-drawn crimson -> umber -> ocean-teal ink stroke */}
          <div
            ref={brushLineRef}
            aria-hidden="true"
            className="absolute bottom-3 left-3 top-3 w-[2px] origin-top sm:left-4"
            style={{
              background:
                "linear-gradient(180deg, #E02B20 0%, #9A3412 50%, #0F766E 100%)",
            }}
          />

          <div className="divide-y divide-[#0B0C10]/12 border-t border-[#0B0C10]/14">
            {CAREER_TIMELINE.map((item, idx) => {
              const isEducation = item.type === "education";
              const isInternship = item.type === "internship";

              return (
                <article
                  key={item.id}
                  className="trajectory-milestone relative grid grid-cols-1 gap-6 py-10 last:pb-2 sm:py-12 lg:grid-cols-12 lg:gap-10"
                >
                  {/* Cartographic Diamond Node on the Ink Spine */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -left-[24px] top-[2.95rem] h-2.5 w-2.5 rotate-45 ring-4 ring-[#F6F5F0] sm:-left-[36px] sm:top-[3.45rem]",
                      idx === 0
                        ? "bg-[#E02B20]"
                        : isEducation
                        ? "bg-[#0F766E]"
                        : "bg-[#0B0C10]"
                    )}
                  />

                  {/* Left Chronology Metadata Column */}
                  <div className="lg:col-span-4 lg:pr-4">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[11px] font-medium tabular-nums tracking-[0.16em] text-[#6B7280]">
                        {String(idx + 1).padStart(2, "0")} /{" "}
                        {String(CAREER_TIMELINE.length).padStart(2, "0")}
                      </span>
                      <span className="font-mono text-xs font-semibold tracking-[0.12em] text-[#E02B20] uppercase">
                        {item.period}
                      </span>
                    </div>

                    <p className="mt-3 text-[15px] font-semibold leading-snug text-[#1F2937]">
                      {item.organization}
                    </p>

                    {item.badge && (
                      <p
                        className={cn(
                          "mt-2 font-serif text-[10px] font-semibold tracking-[0.22em] uppercase",
                          isEducation
                            ? "text-[#0F766E]"
                            : isInternship
                            ? "text-[#9A3412]"
                            : "text-[#B91C1C]"
                        )}
                      >
                        {item.badge}
                      </p>
                    )}
                  </div>

                  {/* Right Narrative & Engineering Deliverables Column */}
                  <div className="lg:col-span-8">
                    <h3 className="text-balance font-display text-[1.9rem] font-bold leading-[1.02] tracking-[-0.01em] text-[#0B0C10] uppercase sm:text-[2.25rem]">
                      {item.role}
                    </h3>

                    <p className="text-pretty mt-3.5 max-w-[64ch] text-[15px] leading-[1.72] text-[#1F2937]">
                      {item.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {item.highlights.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-3.5 text-[14.5px] leading-[1.68] text-[#374151]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[0.72rem] h-px w-3 shrink-0 bg-[#0B0C10]/35"
                          />
                          <span className="text-pretty max-w-[62ch]">{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Inline Typographic Stack Ledger (Zero Pill Clutter) */}
                    <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-[#0B0C10]/10 pt-4 font-mono text-[11.5px] font-medium text-[#4B5563]">
                      {item.stack.map((tech, tIdx) => (
                        <React.Fragment key={tech}>
                          <span className="text-[#1F2937]">{tech}</span>
                          {tIdx < item.stack.length - 1 && (
                            <span aria-hidden="true" className="text-[#0B0C10]/25">
                              ·
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
