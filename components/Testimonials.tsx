"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";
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
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, ease: CINEMA_EASE }}
      className="relative border-t border-white/10 bg-[#111111] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.24em] text-[#C6FF00]">
              06 // Client Voices
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-white">
              Trusted by Directors &amp; Brands.
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center border border-white/15 bg-[#080808] text-white transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center border border-white/15 bg-[#080808] text-white transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="relative min-h-[280px] border border-white/10 bg-[#080808] p-7 sm:p-12 lg:p-16">
          <Quote className="mb-6 h-8 w-8 text-[#C6FF00]/60" />

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.45, ease: CINEMA_EASE }}
            >
              <blockquote className="max-w-4xl font-display text-xl sm:text-3xl lg:text-4xl font-semibold leading-snug tracking-tight text-white">
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-display text-lg font-bold uppercase text-white">
                    {current.name}
                  </p>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#999999]">
                    {current.role} · {current.company}
                  </p>
                </div>

                <span className="inline-block border border-[#C6FF00]/40 bg-[#C6FF00]/10 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#C6FF00]">
                  Project: {current.project}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Indicator Dots */}
          <div className="mt-8 flex items-center gap-2">
            {TESTIMONIALS.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`View testimonial ${i + 1}`}
                className={`h-1.5 transition-all duration-300 ${
                  i === index ? "w-10 bg-[#C6FF00]" : "w-3 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
