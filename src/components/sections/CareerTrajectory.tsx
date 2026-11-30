"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Briefcase, GraduationCap, Award, CheckCircle2 } from "lucide-react";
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
          x: -20,
          opacity: 0,
          duration: 0.65,
          stagger: 0.12,
          ease: "power2.out",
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
      className="relative bg-[#F6F5F0] py-20 text-[#0B0C10] sm:py-28"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2.5">
            <Briefcase className="h-4 w-4 text-[#E02B20]" />
            <p className="font-serif text-xs font-semibold tracking-[0.32em] text-[#E02B20] uppercase">
              SANCTUM 03 // CAREER &amp; EDUCATION TRAJECTORY
            </p>
          </div>
          <h2 className="font-display text-4xl font-extrabold leading-[0.98] tracking-tight text-[#0B0C10] uppercase sm:text-5xl">
            FIVE MILESTONES OF ENTERPRISE CRAFT.
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-[#4B5563]">
            A verified chronological record from Telkom University Informatics and PT
            Biofarma through FMCG distribution, fullstack business ecosystems, and
            international maritime billing systems.
          </p>
        </div>

        {/* Vertical Timeline with Scroll-Drawn Crimson-to-Teal Brush Stroke */}
        <div className="trajectory-list relative mt-14 pl-8 sm:pl-12">
          {/* Background static guide rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-[3px] bg-[#E5E2D9] sm:left-4"
          />
          {/* Scroll-drawn crimson -> amber -> ocean-teal ink brush line */}
          <div
            ref={brushLineRef}
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-[3px] origin-top sm:left-4"
            style={{
              background:
                "linear-gradient(180deg, #E02B20 0%, #D97706 48%, #0D9488 100%)",
            }}
          />

          <div className="flex flex-col gap-8">
            {CAREER_TIMELINE.map((item, idx) => {
              const isEducation = item.type === "education";
              const isInternship = item.type === "internship";

              return (
                <article
                  key={item.id}
                  className="trajectory-milestone relative border border-[#0B0C10]/12 bg-[#FFFFFF] p-6 shadow-[0_12px_30px_-18px_rgba(11,12,16,0.16)] sm:p-7"
                >
                  {/* Diamond Node on the Brush Rail */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -left-[29px] top-7 flex h-5 w-5 items-center justify-center border-2 border-white shadow-sm sm:-left-[41px]",
                      idx === 0
                        ? "bg-[#E02B20]"
                        : isEducation
                        ? "bg-[#0D9488]"
                        : "bg-[#0B0C10]"
                    )}
                    style={{ transform: "rotate(45deg)" }}
                  >
                    <span className="h-1.5 w-1.5 bg-white" />
                  </span>

                  {/* Header Row */}
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E5E2D9] pb-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[#E02B20]">
                          {item.period}
                        </span>
                        {item.badge && (
                          <span
                            className={cn(
                              "inline-flex items-center gap-1 border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.14em]",
                              isEducation
                                ? "border-[#99F6E4] bg-[#F0FDFA] text-[#0F766E]"
                                : isInternship
                                ? "border-[#FDE68A] bg-[#FFFBEB] text-[#B45309]"
                                : "border-[#FECACA] bg-[#FEF2F2] text-[#B91C1C]"
                            )}
                          >
                            {isEducation && <Award className="h-3 w-3" />}
                            {item.badge}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#0B0C10] uppercase sm:text-3xl">
                        {item.role}
                      </h3>
                      <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[#374151]">
                        {isEducation ? (
                          <GraduationCap className="h-4 w-4 text-[#0D9488]" />
                        ) : (
                          <Briefcase className="h-4 w-4 text-[#0B0C10]" />
                        )}
                        <span>{item.organization}</span>
                      </p>
                    </div>

                    <span className="font-mono text-xs font-bold text-[#9CA3AF]">
                      0{idx + 1} / 05
                    </span>
                  </div>

                  {/* Body */}
                  <p className="mt-4 text-sm leading-relaxed text-[#1F2937]">
                    {item.summary}
                  </p>

                  <ul className="mt-4 flex flex-col gap-2">
                    {item.highlights.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#374151]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech / Foundation Chips */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[#0B0C10]/14 bg-[#F6F5F0] px-2.5 py-1 font-mono text-[11px] font-medium text-[#0B0C10]"
                      >
                        {tech}
                      </span>
                    ))}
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
