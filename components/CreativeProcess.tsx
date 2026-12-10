"use client";

import { useEffect, useRef } from "react";
import { PROCESS_STEPS } from "@/data/services";
import { StudioSectionHeader } from "@/components/StudioSectionHeader";
import { ensureGsapRegistered, prefersReducedMotion } from "@/lib/animations";

export function CreativeProcess() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const section = sectionRef.current;
    const line = lineRef.current;
    if (!section || !line) return;

    const { gsap } = ensureGsapRegistered();
    const cards = section.querySelectorAll("[data-process-step]");

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 65%",
            end: "bottom 75%",
            scrub: 0.4,
          },
        }
      );

      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, x: 24 },
          {
            opacity: 1,
            x: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 82%",
              once: true,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative bg-transparent py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <StudioSectionHeader
          label="Creative Process"
          fileLeft="TIMELINE_V04.PRPROJ"
          fileRight="MIX_FINAL.WAV"
          title={"From Raw Dailies\nto Final Master."}
          description="A structured, milestone-driven post-production workflow so directors and brand teams always know what stage the cut is in."
        />

        {/* Scroll-Animated Vertical Timeline */}
        <div className="relative pl-8 sm:pl-14">
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-3 top-0 w-[1px] bg-white/15 sm:left-5"
          />
          <div
            ref={lineRef}
            aria-hidden="true"
            style={{ transform: "scaleY(1)" }}
            className="absolute bottom-0 left-3 top-0 w-[2px] origin-top bg-[#9999FF] sm:left-5"
          />

          <div className="space-y-4 sm:space-y-5">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                data-process-step
                className="group relative rounded-2xl border border-white/10 bg-[#13161C]/90 p-6 backdrop-blur-sm sm:p-8 transition-colors duration-300 hover:border-[#9999FF]/50"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] top-8 flex h-3.5 w-3.5 rotate-45 items-center justify-center border border-[#9999FF] bg-[#0B0D10] sm:-left-[40px]"
                >
                  <span className="h-1.5 w-1.5 bg-[#9999FF]" />
                </span>

                <div className="grid gap-4 md:grid-cols-12 md:items-center">
                  <div className="md:col-span-5">
                    <div className="mb-2 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em]">
                      <span className="text-[#9999FF]">[{item.step}]</span>
                      <span className="text-[#999999]">{item.duration}</span>
                    </div>
                    <h3 className="font-display text-base sm:text-lg font-semibold tracking-tight text-white">
                      {item.step} — {item.title}
                    </h3>
                  </div>

                  <p className="md:col-span-5 text-xs sm:text-sm leading-relaxed text-[#999999]">
                    {item.description}
                  </p>

                  <div className="md:col-span-2 flex md:justify-end">
                    <span className="inline-block rounded-full border border-white/12 bg-[#0B0D10] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/90">
                      {item.output}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
