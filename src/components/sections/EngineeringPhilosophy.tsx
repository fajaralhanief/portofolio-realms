"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { ENGINEERING_PILLARS } from "@/data/portfolio";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText);
}

const ROMAN_NUMERALS = ["I", "II", "III", "IV", "V"] as const;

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

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (!prefersReduced) {
        gsap.from(".philosophy-pillar-card", {
          y: 18,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".philosophy-pillars-grid",
            start: "top 84%",
            once: true,
          },
        });
      }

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
      className="relative border-t border-[#E5E2D9] bg-[#F6F5F0] py-24 text-[#0B0C10] sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        {/* Clean Editorial Eyebrow (No Icon, No // Prefix) */}
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="h-px w-6 bg-[#E02B20]" />
          <p className="font-serif text-[11px] font-semibold tracking-[0.34em] text-[#E02B20] uppercase">
            ENGINEERING PHILOSOPHY
          </p>
        </div>

        {/* Scroll-Scrubbed SplitText Statement */}
        <h2
          ref={statementRef}
          className="mt-6 max-w-5xl text-balance font-display text-4xl font-extrabold leading-[0.98] tracking-[-0.015em] text-[#0B0C10] uppercase sm:text-5xl lg:text-[3.75rem]"
        >
          ENTERPRISE SOFTWARE SHOULD FEEL AS EFFORTLESS AS A PAINTED WORLD — YET
          HOLD FIRM UNDER EVERY BILLING RULE, QUERY JOIN, AND PRODUCTION LOAD.
        </h2>

        {/* Asymmetric Editorial Composition: Anchored Thesis + Numbered Hairline Columns */}
        <div className="mt-14 grid grid-cols-1 gap-12 border-t border-[#0B0C10]/14 pt-10 lg:mt-16 lg:grid-cols-12 lg:gap-12 lg:pt-14">
          {/* Left Editorial Anchor Column */}
          <div className="lg:col-span-4 lg:pr-6">
            <p className="text-pretty max-w-[38ch] text-[15px] leading-[1.75] text-[#374151]">
              Over four years shipping maritime billing engines, modular HRIS &amp; CMS
              ecosystems, and FMCG distribution cores, my discipline has centered on
              turning intricate domain rules into clean, maintainable, and fast fullstack
              architecture.
            </p>

            <div className="mt-8 border-t border-[#0B0C10]/10 pt-5">
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#6B7280] uppercase">
                THREE OPERATING TENETS
              </p>
              <p className="mt-1.5 font-serif text-xs tracking-[0.08em] text-[#0B0C10]/75">
                Precision in domain logic, clarity in system boundaries, longevity in code.
              </p>
            </div>
          </div>

          {/* Right Numbered Roman / Numeric Hairline Ledger */}
          <div className="philosophy-pillars-grid divide-y divide-[#0B0C10]/12 border-b border-[#0B0C10]/12 lg:col-span-8">
            {ENGINEERING_PILLARS.map((pillar, idx) => {
              const roman = ROMAN_NUMERALS[idx] ?? pillar.index;

              return (
                <article
                  key={pillar.index}
                  className="philosophy-pillar-card group grid grid-cols-1 gap-4 py-8 first:pt-0 sm:grid-cols-[5.5rem_1fr] sm:gap-8 sm:py-9"
                >
                  {/* Roman + Tabular Numeral Gutter */}
                  <div className="flex items-baseline gap-3 sm:flex-col sm:gap-1.5">
                    <span className="font-serif text-3xl font-medium leading-none tracking-[0.04em] text-[#0B0C10] transition-colors duration-200 group-hover:text-[#E02B20]">
                      {roman}
                    </span>
                    <span className="font-mono text-[11px] font-medium tabular-nums tracking-[0.18em] text-[#6B7280]">
                      {pillar.index}
                    </span>
                  </div>

                  {/* Editorial Tenet Content */}
                  <div>
                    <h3 className="text-balance font-display text-2xl font-bold leading-[1.04] tracking-[-0.01em] text-[#0B0C10] uppercase sm:text-[1.75rem]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 font-serif text-[11px] font-semibold tracking-[0.2em] text-[#0F766E] uppercase">
                      {pillar.subtitle}
                    </p>
                    <p className="text-pretty mt-3.5 max-w-[60ch] text-[15px] leading-[1.72] text-[#374151]">
                      {pillar.description}
                    </p>
                    <p className="mt-4 font-mono text-[11px] font-medium tracking-[0.06em] text-[#525866]">
                      {pillar.anchorDomain}
                    </p>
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
