"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";
import { StudioSectionHeader } from "@/components/StudioSectionHeader";
import { CINEMA_EASE, prefersReducedMotion } from "@/lib/animations";

const AUTOPLAY_MS = 4500;

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const current = TESTIMONIALS[index];

  useEffect(() => {
    if (isPaused || prefersReducedMotion()) return;
    const timer = setInterval(() => {
      setDirection(1);
      setIndex((i) => (i + 1) % TESTIMONIALS.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [isPaused]);

  const prev = () => {
    setDirection(-1);
    setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const next = () => {
    setDirection(1);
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
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-[24px] border border-white/10 bg-[#13161C] p-7 sm:p-10 lg:col-span-8"
          >
            <Quote className="mb-5 h-8 w-8 text-[#9999FF]/65" />

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.id}
                custom={direction}
                initial={{ opacity: 0, x: direction * 28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -direction * 28 }}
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
              {TESTIMONIALS.map((item, i) => {
                const isActive = i === index;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setDirection(i > index ? 1 : -1);
                      setIndex(i);
                    }}
                    aria-label={`View testimonial ${i + 1}`}
                    className={`relative h-1.5 overflow-hidden rounded-full transition-all duration-300 ${
                      isActive ? "w-10 bg-white/20" : "w-3 bg-white/20 hover:bg-white/40"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        key={`${current.id}-${isPaused ? "paused" : "play"}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: isPaused ? 0 : 1 }}
                        transition={{
                          duration: isPaused ? 0.2 : AUTOPLAY_MS / 1000,
                          ease: "linear",
                        }}
                        className="absolute inset-0 origin-left rounded-full bg-[#9999FF]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
