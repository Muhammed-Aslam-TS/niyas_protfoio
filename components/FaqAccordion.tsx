"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { StudioSectionHeader } from "@/components/StudioSectionHeader";
import { CINEMA_EASE } from "@/lib/animations";

const FAQS = [
  {
    code: "[001]",
    question: "What kind of videos and motion work can you create?",
    answer:
      "Commercial campaigns, brand films, music videos, narrative film edits, kinetic typography, 2D/3D product animations, and high-retention social media reels. Share your goal, timeline, and raw footage — we shape the pacing, visual system, and final master.",
    points: [
      "Commercial & brand film editorial",
      "After Effects, Cinema 4D & Blender motion packages",
      "4K masters plus platform-native cutdowns",
    ],
  },
  {
    code: "[002]",
    question: "How does your editing and motion workflow operate?",
    answer:
      "Every project follows a clear 5-stage pipeline: discovery & mood alignment, concept/styleframes, offline edit & motion pass, sound design & DaVinci color grading, and final multi-format delivery with frame-accurate review links.",
    points: [
      "Timecoded Frame.io / Vimeo review rounds",
      "Transparent milestone dates from day one",
      "Consistent color & audio finishing",
    ],
  },
  {
    code: "[003]",
    question: "What if we only have raw dailies or a rough creative idea?",
    answer:
      "That is where the best cuts start. You can bring raw camera cards, a product brief, or a rough reference moodboard, and we will uncover the story structure, select the strongest takes, and build the visual rhythm from scratch.",
    points: [
      "Full dailies logging & narrative assembly",
      "Look development & styleframe direction",
      "Clear creative options before final lock",
    ],
  },
  {
    code: "[004]",
    question: "How long does turnaround take, and how are revisions handled?",
    answer:
      "Focused social reels and cutdowns typically deliver within 2–5 business days, while full commercial edits or 2D/3D motion packages take 1–3 weeks. Two structured revision rounds are included so feedback stays fast and decisive.",
    points: [
      "2–5 business days for rapid social sprints",
      "1–3 weeks for flagship commercial & 3D films",
      "Organized ProRes + H.264/H.265 delivery folders",
    ],
  },
];

export function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <section className="relative bg-transparent py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <StudioSectionHeader
          label="Questions, Meet Answers"
          fileLeft="MASTER_EDIT.PRPROJ"
          fileRight="FINAL_EXPORT.MP4"
          title={"The Questions Before\nthe Cameras Roll."}
          description="Practical clarity on timelines, raw footage handoff, revisions, and multi-format deliverables."
        />

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.code}
                className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                  isOpen
                    ? "border-[#9999FF]/50 bg-[#13161C]"
                    : "border-white/10 bg-[#101318] hover:border-white/20"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-7 sm:py-5"
                >
                  <div className="flex items-baseline gap-4 sm:gap-5">
                    <span className="font-mono text-[11px] text-[#9999FF]">
                      {item.code}
                    </span>
                    <span className="font-display text-sm sm:text-base font-semibold tracking-tight text-white">
                      {item.question}
                    </span>
                  </div>

                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isOpen
                        ? "border-[#9999FF] bg-[#9999FF] text-[#0B0D10]"
                        : "border-white/15 bg-[#0B0D10] text-white"
                    }`}
                  >
                    {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                  </span>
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
                      <div className="border-t border-white/10 px-5 pb-6 pt-5 sm:px-8 sm:pl-20">
                        <p className="max-w-3xl text-xs sm:text-sm leading-relaxed text-[#999999]">
                          {item.answer}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {item.points.map((pt) => (
                            <span
                              key={pt}
                              className="rounded-full border border-white/10 bg-[#0B0D10] px-3.5 py-1.5 font-mono text-[11px] text-white/85"
                            >
                              {pt}
                            </span>
                          ))}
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
