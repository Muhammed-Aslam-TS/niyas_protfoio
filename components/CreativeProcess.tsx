"use client";

import { useEffect, useRef } from "react";
import { PROCESS_STEPS } from "@/data/services";
import { SplitText } from "@/components/SplitText";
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
      className="relative border-t border-white/10 bg-[#080808] py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.24em] text-[#C6FF00]">
              05 // Creative Workflow
            </p>
            <SplitText
              text={"FROM RAW DAILIES\nTO FINAL MASTER."}
              as="h2"
              className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase leading-[0.95] tracking-tight text-white"
            />
          </div>
          <p className="lg:col-span-5 text-sm leading-relaxed text-[#999999]">
            A transparent, milestone-driven post-production architecture designed so
            directors and brand teams always see the story lock into place.
          </p>
        </div>

        {/* Scroll-Animated Vertical Timeline */}
        <div className="relative pl-8 sm:pl-14">
          {/* Background track */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-3 top-0 w-[1px] bg-white/15 sm:left-5"
          />
          {/* Animated lime progress spine */}
          <div
            ref={lineRef}
            aria-hidden="true"
            style={{ transform: "scaleY(1)" }}
            className="absolute bottom-0 left-3 top-0 w-[2px] origin-top bg-[#C6FF00] sm:left-5"
          />

          <div className="space-y-8 sm:space-y-10">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                data-process-step
                className="group relative border border-white/10 bg-[#111111] p-6 sm:p-8 transition-colors duration-300 hover:border-[#C6FF00]/50"
              >
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] top-8 flex h-4 w-4 items-center justify-center rounded-full border border-[#C6FF00] bg-[#080808] sm:-left-[41px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C6FF00]" />
                </span>

                <div className="grid gap-4 md:grid-cols-12 md:items-center">
                  <div className="md:col-span-5">
                    <div className="mb-2 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em]">
                      <span className="text-[#C6FF00]">{item.step}</span>
                      <span className="text-white/30">—</span>
                      <span className="text-[#999999]">{item.duration}</span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-white">
                      {item.step} — {item.title}
                    </h3>
                  </div>

                  <p className="md:col-span-5 text-sm leading-relaxed text-[#999999]">
                    {item.description}
                  </p>

                  <div className="md:col-span-2 flex md:justify-end">
                    <span className="inline-block border border-white/15 bg-[#080808] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/90">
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
