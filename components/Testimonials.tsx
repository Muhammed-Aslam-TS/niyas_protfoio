"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";
import { StudioSectionHeader } from "@/components/StudioSectionHeader";
import { CINEMA_EASE } from "@/lib/animations";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];

  const prev = () => {
    setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const next = () => {
    setIndex((i) => (i + 1) % TESTIMONIALS.length);
  };

  return (
    <motion.section
      id="testimonials"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, ease: CINEMA_EASE }}
      className="relative bg-transparent py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <StudioSectionHeader
          label="Nice Things, Unscripted"
          fileLeft="TAKE_08.MOV"
          fileRight="CLIP_004.MOV"
          title={"They Said It Better\nThan We Could."}
          action={
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#13161C] text-white transition-colors hover:border-[#9999FF] hover:text-[#9999FF]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#13161C] text-white transition-colors hover:border-[#9999FF] hover:text-[#9999FF]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          }
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Videofolio Rating Summary Card */}
          <div className="flex flex-col justify-between rounded-[24px] border border-white/10 bg-[#13161C] p-7 lg:col-span-4">
            <div>
              <div className="flex items-baseline gap-1">
                <span className="font-display text-3xl sm:text-4xl font-bold text-white">
                  4.9
                </span>
                <span className="font-display text-lg font-semibold text-[#999999]">/5</span>
              </div>
              <div className="mt-3 flex items-center gap-1 text-[#9999FF]">
                {[0, 1, 2, 3, 4].map((s) => (
                  <Star key={s} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-3 text-xs sm:text-sm text-[#999999]">
                Average rating across commercial directors, agencies, and brand leads.
              </p>
            </div>

            <div className="mt-8 space-y-2 border-t border-white/10 pt-5 font-mono text-xs text-white/80">
              <div className="flex justify-between">
                <span className="text-[#999999]">Commercial Spots</span>
                <span className="text-[#9999FF]">100% On-Time</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#999999]">Repeat Clients</span>
                <span>82% Return Rate</span>
              </div>
            </div>
          </div>

          {/* Animated Quote Slider Card */}
          <div className="relative flex min-h-[300px] flex-col justify-between rounded-[24px] border border-white/10 bg-[#13161C] p-7 sm:p-10 lg:col-span-8">
            <Quote className="mb-5 h-8 w-8 text-[#9999FF]/65" />

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.45, ease: CINEMA_EASE }}
                className="flex-1"
              >
                <blockquote className="font-display text-base sm:text-lg lg:text-xl font-medium leading-relaxed tracking-tight text-white">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>

                <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-display text-sm sm:text-base font-semibold text-white">
                      {current.name}
                    </p>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#999999]">
                      {current.role} · {current.company}
                    </p>
                  </div>

                  <span className="inline-block rounded-full border border-[#9999FF]/40 bg-[#9999FF]/10 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#9999FF]">
                    {current.project}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 flex items-center gap-2">
              {TESTIMONIALS.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`View testimonial ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === index ? "w-10 bg-[#9999FF]" : "w-3 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
