"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { SplitText } from "@/components/SplitText";
import { scrollToTarget } from "@/components/SmoothScrollProvider";
import { ensureGsapRegistered, prefersReducedMotion } from "@/lib/animations";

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
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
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
      className="relative border-t border-white/10 bg-[#080808] py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.24em] text-[#C6FF00]">
              03 // Capabilities &amp; Craft
            </p>
            <SplitText
              text={"POST-PRODUCTION &\nMOTION DISCIPLINES."}
              as="h2"
              className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase leading-[0.95] tracking-tight text-white"
            />
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#999999]">
            End-to-end editorial, animation, and color pipelines tailored for agencies,
            film directors, music labels, and visionary brands.
          </p>
        </div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {SERVICES.map((service, index) => {
            const isActive = activeIdx === index;
            return (
              <div
                key={service.number}
                data-service-row
                onMouseEnter={() => setActiveIdx(index)}
                onClick={() => setActiveIdx(index)}
                className="group relative cursor-pointer overflow-hidden py-6 sm:py-8 transition-colors duration-300"
              >
                <div
                  className={`absolute inset-y-0 left-0 w-1 bg-[#C6FF00] transition-transform duration-300 origin-top ${
                    isActive ? "scale-y-100" : "scale-y-0 group-hover:scale-y-100"
                  }`}
                />

                <div className="grid gap-4 pl-4 sm:pl-6 lg:grid-cols-12 lg:items-center">
                  <div className="flex items-baseline gap-5 lg:col-span-5">
                    <span
                      className={`font-mono text-xs tracking-[0.2em] transition-colors ${
                        isActive ? "text-[#C6FF00]" : "text-[#999999]"
                      }`}
                    >
                      {service.number}
                    </span>
                    <h3
                      className={`font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight transition-all duration-300 ${
                        isActive
                          ? "translate-x-2 text-[#C6FF00]"
                          : "text-white group-hover:translate-x-2 group-hover:text-white"
                      }`}
                    >
                      {service.title}
                    </h3>
                  </div>

                  <div className="lg:col-span-4">
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#999999]">
                      {service.subtitle}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/80">
                      {service.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 lg:col-span-3 lg:justify-end">
                    {service.deliverables.map((item) => (
                      <span
                        key={item}
                        className="border border-white/12 bg-[#111111] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#999999] transition-colors group-hover:border-white/25 group-hover:text-white"
                      >
                        {item}
                      </span>
                    ))}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        scrollToTarget("#contact");
                      }}
                      aria-label={`Inquire about ${service.title}`}
                      className="ml-1 hidden h-8 w-8 items-center justify-center border border-white/15 text-white transition-colors hover:border-[#C6FF00] hover:bg-[#C6FF00] hover:text-[#080808] sm:inline-flex"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
