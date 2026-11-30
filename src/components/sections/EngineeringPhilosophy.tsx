"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { Compass } from "lucide-react";
import { ENGINEERING_PILLARS } from "@/data/portfolio";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText);
}

export function EngineeringPhilosophy() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const statementRef = useRef<HTMLHeadingElement | null>(null);

  useGSAP(
    () => {
      let splitInstance: SplitText | null = null;
      let cancelled = false;

      const initSplit = async () => {
        if (typeof document !== "undefined" && document.fonts?.ready) {
          await document.fonts.ready;
        }
        if (cancelled || !statementRef.current) return;

        const prefersReduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
        if (prefersReduced) return;

        splitInstance = SplitText.create(statementRef.current, {
          type: "lines,words",
          mask: "lines",
          autoSplit: true,
          onSplit(self) {
            return gsap.from(self.words, {
              yPercent: 105,
              opacity: 0.15,
              stagger: 0.035,
              ease: "power2.out",
              scrollTrigger: {
                trigger: statementRef.current,
                start: "top 84%",
                end: "bottom 58%",
                scrub: 0.65,
              },
            });
          },
        });
      };

      initSplit();

      // Pillar cards gentle staggered rise
      gsap.from(".philosophy-pillar-card", {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".philosophy-pillars-grid",
          start: "top 84%",
          once: true,
        },
      });

      return () => {
        cancelled = true;
        splitInstance?.revert();
      };
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="relative bg-[#F6F5F0] py-20 text-[#0B0C10] sm:py-28"
    >
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        {/* Eyebrow */}
        <div className="flex items-center gap-2.5">
          <Compass className="h-4 w-4 text-[#E02B20]" />
          <p className="font-serif text-xs font-semibold tracking-[0.32em] text-[#E02B20] uppercase">
            SANCTUM 01 // ENGINEERING PHILOSOPHY
          </p>
        </div>

        {/* Scroll-Scrubbed SplitText Statement */}
        <h2
          ref={statementRef}
          className="mt-5 max-w-5xl font-display text-4xl font-extrabold leading-[1.02] tracking-tight text-[#0B0C10] uppercase sm:text-5xl lg:text-6xl"
        >
          ENTERPRISE SOFTWARE SHOULD FEEL AS EFFORTLESS AS A PAINTED WORLD — YET
          HOLD FIRM UNDER EVERY BILLING RULE, QUERY JOIN, AND PRODUCTION LOAD.
        </h2>

        <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#374151]">
          Over four years shipping maritime billing engines, modular HRIS &amp; CMS
          ecosystems, and FMCG distribution cores, my discipline has centered on
          turning intricate domain rules into clean, maintainable, and fast fullstack
          architecture.
        </p>

        {/* Three ArenaNet Studio Craft Pillars */}
        <div className="philosophy-pillars-grid mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ENGINEERING_PILLARS.map((pillar) => (
            <article
              key={pillar.index}
              className="philosophy-pillar-card group relative flex flex-col justify-between border border-[#0B0C10]/12 bg-[#FFFFFF] p-7 shadow-[0_12px_30px_-18px_rgba(11,12,16,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-[#E02B20]/60"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#E5E2D9] pb-4">
                  <span className="font-mono text-2xl font-bold text-[#E02B20]">
                    {pillar.index}
                  </span>
                  <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#6B7280] uppercase">
                    CRAFT PILLAR
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-[#0B0C10] uppercase">
                  {pillar.title}
                </h3>
                <p className="mt-1 font-serif text-[11px] font-semibold tracking-[0.16em] text-[#0D9488]">
                  {pillar.subtitle}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#374151]">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-6 border-t border-[#E5E2D9] pt-4 font-mono text-[11px] font-medium text-[#4B5563]">
                {pillar.anchorDomain}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
