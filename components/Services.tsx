"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import { SERVICES } from "@/data/services";
import { StudioSectionHeader } from "@/components/StudioSectionHeader";
import { scrollToTarget } from "@/components/SmoothScrollProvider";
import { CINEMA_EASE, ensureGsapRegistered, prefersReducedMotion } from "@/lib/animations";

export function Services() {
  const containerRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState<number>(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const container = containerRef.current;
    if (!container) return;

    const { gsap } = ensureGsapRegistered();
    const rows = container.querySelectorAll("[data-service-row]");

    const ctx = gsap.context(() => {
      gsap.fromTo(
        rows,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.05,
          ease: "power3.out",
          scrollTrigger: {
            trigger: container,
            start: "top 75%",
            once: true,
          },
        }
      );
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={containerRef}
      className="relative bg-transparent py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <StudioSectionHeader
          label="What We Make"
          fileLeft="A_CAM_012.MXF"
          fileRight="MASTER_EDIT.PRPROJ"
          title={"Built Around the\nEntire Post Process."}
          description="End-to-end editorial, animation, and color pipelines engineered for agencies, film directors, and global brands."
        />

        {/* Videofolio Bracketed [001]–[008] Expandable Showcase Cards */}
        <div className="space-y-3">
          {SERVICES.map((service, index) => {
            const isOpen = activeIdx === index;
            const code = `[0${service.number}]`;
            return (
              <div
                key={service.number}
                data-service-row
                onMouseEnter={() => setActiveIdx(index)}
                className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                  isOpen
                    ? "border-[#9999FF]/55 bg-[#13161C]"
                    : "border-white/10 bg-[#101318] hover:border-white/25"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIdx(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                  className="flex w-full flex-col gap-2.5 px-5 py-4 text-left sm:flex-row sm:items-center sm:justify-between sm:px-7 sm:py-5"
                >
                  <div className="flex items-baseline gap-4 sm:gap-5">
                    <span
                      className={`font-mono text-[11px] tracking-[0.16em] ${
                        isOpen ? "text-[#9999FF]" : "text-[#999999]"
                      }`}
                    >
                      {code}
                    </span>
                    <h3
                      className={`font-display text-lg sm:text-xl font-semibold tracking-tight transition-colors ${
                        isOpen ? "text-[#9999FF]" : "text-white"
                      }`}
                    >
                      {service.title}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#999999]">
                      {service.subtitle}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isOpen
                          ? "border-[#9999FF] bg-[#9999FF] text-[#0B0D10]"
                          : "border-white/15 bg-[#0B0D10] text-white"
                      }`}
                    >
                      {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: CINEMA_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-5 border-t border-white/10 px-5 pb-5 pt-4 sm:px-7 sm:pl-16 lg:grid-cols-12 lg:items-center">
                        <p className="lg:col-span-6 text-xs sm:text-sm leading-relaxed text-white/80">
                          {service.description}
                        </p>

                        <div className="lg:col-span-6 flex flex-wrap items-center gap-2 lg:justify-end">
                          {service.deliverables.map((item) => (
                            <span
                              key={item}
                              className="rounded-full border border-white/12 bg-[#0B0D10] px-3.5 py-1.5 font-mono text-[11px] text-white/85"
                            >
                              {item}
                            </span>
                          ))}
                          <button
                            type="button"
                            onClick={() => scrollToTarget("#contact")}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#9999FF] px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#0B0D10] hover:bg-white"
                          >
                            Book Service
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
