"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { StudioSectionHeader } from "@/components/StudioSectionHeader";
import { scrollToTarget } from "@/components/SmoothScrollProvider";
import { CINEMA_EASE, ensureGsapRegistered, prefersReducedMotion } from "@/lib/animations";

export function Services() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const container = containerRef.current;
    if (!container) return;

    const { gsap } = ensureGsapRegistered();
    const cards = container.querySelectorAll("[data-service-card]");

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.06,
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

        {/* Videofolio Bracketed [001]–[008] Interactive Hover Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => {
            const code = `[0${service.number}]`;
            return (
              <motion.div
                key={service.number}
                data-service-card
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3, ease: CINEMA_EASE }}
                onClick={() => scrollToTarget("#contact")}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    scrollToTarget("#contact");
                  }
                }}
                className="group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#101318] p-6 transition-colors duration-300 hover:border-[#9999FF]/55 hover:bg-[#13161C] hover:shadow-[0_18px_40px_-15px_rgba(153,153,255,0.22)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9999FF]"
              >
                {/* Hover Top Accent Line & Ambient Glow */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#9999FF] via-[#9999FF]/60 to-transparent transition-transform duration-500 ease-out group-hover:scale-x-100" />
                <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#9999FF]/15 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

                <div>
                  {/* Card Top Row */}
                  <div className="mb-6 flex items-center justify-between">
                    <span className="font-mono text-[11px] tracking-[0.16em] text-[#999999] transition-colors duration-300 group-hover:text-[#9999FF]">
                      {code}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#0B0D10] text-white/80 transition-all duration-300 group-hover:scale-105 group-hover:border-[#9999FF] group-hover:bg-[#9999FF] group-hover:text-[#0B0D10]">
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  {/* Subtitle & Title */}
                  <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#9999FF]/85">
                    {service.subtitle}
                  </p>
                  <h3 className="mb-3 font-display text-lg sm:text-xl font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-[#9999FF]">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] leading-relaxed text-white/70">
                    {service.description}
                  </p>
                </div>

                {/* Deliverables & Book Hint */}
                <div className="mt-6 border-t border-white/10 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {service.deliverables.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/10 bg-[#0B0D10]/80 px-2.5 py-1 font-mono text-[10px] text-white/75 transition-colors duration-300 group-hover:border-[#9999FF]/25 group-hover:text-white"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
