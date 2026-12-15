"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Play, Star } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { SplitText } from "@/components/SplitText";
import { MagneticButton } from "@/components/MagneticButton";
import { scrollToTarget } from "@/components/SmoothScrollProvider";
import {
  CINEMA_EASE,
  ensureGsapRegistered,
  prefersReducedMotion,
} from "@/lib/animations";

interface HeroProps {
  ready?: boolean;
}

export function Hero({ ready = true }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const section = sectionRef.current;
    const videoWrap = videoWrapRef.current;
    if (!section || !videoWrap) return;

    const { gsap } = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.to(videoWrap, {
        yPercent: 12,
        scale: 1.06,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100dvh] w-full flex-col overflow-hidden bg-[#13161C]"
    >
      {/* Full-Screen Background Video */}
      <div
        ref={videoWrapRef}
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster={SITE_CONFIG.showreel.posterUrl}
          className="h-full w-full scale-[1.08] object-cover opacity-55"
        >
          <source src={SITE_CONFIG.showreel.heroLoopUrl} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10]/95 via-[#0B0D10]/50 to-[#0B0D10]/70" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_22%,rgba(153,153,255,0.16),transparent_50%)]" />
      </div>

      {/* Full-Screen Content Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-5 pb-6 pt-24 sm:px-8 sm:pb-8 sm:pt-28 lg:px-12">

        {/* Minimal Top Row */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: CINEMA_EASE }}
          className="relative z-10 flex flex-wrap items-center justify-between gap-3"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#0B0D10]/70 px-3.5 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2 w-2 items-center justify-center">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#9999FF] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#9999FF]" />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/90">
              {SITE_CONFIG.availability}
            </span>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0B0D10]/70 px-3.5 py-1.5 backdrop-blur-md">
            <Star className="h-3.5 w-3.5 fill-[#9999FF] text-[#9999FF]" />
            <span className="font-mono text-[11px] font-semibold text-white">4.9</span>
            <span className="font-mono text-[10px] text-[#999999]">84+ Films</span>
          </div>
        </motion.div>

        {/* Bottom Clean Editorial Typography & CTAs */}
        <div className="relative z-10 mt-16 space-y-6">
          <SplitText
            key={ready ? "ready" : "waiting"}
            text={"CRAFTING STORIES\nTHROUGH MOTION."}
            as="h1"
            triggerOnScroll={false}
            delay={ready ? 0.1 : 1.5}
            stagger={0.05}
            className="max-w-3xl font-display text-[clamp(1.85rem,4.1vw,3.45rem)] font-semibold uppercase leading-[1.06] tracking-[-0.025em] text-white"
          />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0 }}
            transition={{ duration: 0.65, delay: 0.25, ease: CINEMA_EASE }}
            className="flex flex-col gap-6 border-t border-white/12 pt-6 lg:flex-row lg:items-center lg:justify-between"
          >
            <div className="space-y-1">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9999FF]">
                {SITE_CONFIG.roleLine}
              </p>
              <p className="max-w-md text-xs sm:text-sm leading-relaxed text-white/75">
                Commercial edits, kinetic 2D/3D motion systems, and atmospheric color grading
                crafted for modern brands and directors.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <MagneticButton
                onClick={() => scrollToTarget("#work")}
                cursorText="WORK"
                className="rounded-full bg-[#9999FF] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#0B0D10] hover:bg-white"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </MagneticButton>

              <MagneticButton
                onClick={() => scrollToTarget("#showreel")}
                cursorText="PLAY"
                className="rounded-full border border-white/20 bg-[#0B0D10]/70 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-md hover:border-[#9999FF] hover:text-[#9999FF]"
              >
                <Play className="h-3 w-3 fill-current" />
                <span>Watch Showreel</span>
              </MagneticButton>

              <MagneticButton
                onClick={() => scrollToTarget("#contact")}
                cursorText="CHAT"
                className="rounded-full border border-white/15 bg-transparent px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.12em] text-white/80 hover:border-white/40 hover:text-white"
              >
                <span>Let&apos;s Collaborate</span>
              </MagneticButton>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle Bottom Metadata Strip */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[#999999] sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center gap-3">
          <span>[LOS ANGELES · REMOTE]</span>
          <span className="text-white/20">/</span>
          <span className="text-[#9999FF]">[EST 2018]</span>
        </div>
        <span>SCROLL FOR SHOWREEL &amp; TIMELINE</span>
      </div>
    </section>
  );
}
