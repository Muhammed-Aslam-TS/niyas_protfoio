"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Play } from "lucide-react";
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

const WAVE_BARS = [0.45, 0.9, 0.6, 1, 0.5];

export function Hero({ ready = true }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const reticleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const section = sectionRef.current;
    const videoWrap = videoWrapRef.current;
    const content = contentRef.current;
    const reticle = reticleRef.current;
    if (!section || !videoWrap || !content) return;

    const { gsap } = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.to(videoWrap, {
        yPercent: 18,
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(content, {
        yPercent: -12,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, section);

    const onMouseMove = (e: MouseEvent) => {
      if (!reticle) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 18;
      const ny = (e.clientY / window.innerHeight - 0.5) * 18;
      gsap.to(reticle, {
        x: nx,
        y: ny,
        duration: 0.7,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-end overflow-hidden bg-[#080808] pb-14 pt-28 sm:pb-20 lg:pb-24"
    >
      {/* Parallax Cinematic Video Backdrop */}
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
          className="h-full w-full object-cover opacity-55"
        >
          <source src={SITE_CONFIG.showreel.heroLoopUrl} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/55 to-[#080808]/75" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(198,255,0,0.09),transparent_48%)]" />
      </div>

      {/* Camera Viewfinder Corner Reticles */}
      <div
        ref={reticleRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-8 z-10 hidden sm:block lg:inset-14"
      >
        <span className="absolute left-0 top-12 h-6 w-6 border-l border-t border-white/25" />
        <span className="absolute right-0 top-12 h-6 w-6 border-r border-t border-white/25" />
        <span className="absolute bottom-2 left-0 h-6 w-6 border-b border-l border-[#C6FF00]/45" />
        <span className="absolute bottom-2 right-0 h-6 w-6 border-b border-r border-[#C6FF00]/45" />
      </div>

      {/* Subtle Cinema Letterbox Frame Marks */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, y: -10 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0 }}
        transition={{ duration: 0.7, delay: 0.25, ease: CINEMA_EASE }}
        className="pointer-events-none absolute inset-x-5 top-24 z-10 hidden justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-white/40 sm:flex lg:inset-x-12"
      >
        <span>REC {"//"} 24.000 FPS</span>
        <span>TC 01:00:00:00</span>
        <span>ACEScg {"//"} 4K ANAMORPHIC</span>
      </motion.div>

      {/* Main Editorial Content */}
      <div
        ref={contentRef}
        className="relative z-20 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: CINEMA_EASE }}
          className="mb-6 flex flex-wrap items-center justify-between gap-4"
        >
          <div className="inline-flex items-center gap-2.5 border border-white/15 bg-[#111111]/80 px-3.5 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5 items-center justify-center">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C6FF00] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C6FF00]" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/90">
              {SITE_CONFIG.availability}
            </span>
          </div>

          <button
            type="button"
            onClick={() => scrollToTarget("#showreel")}
            className="group hidden sm:inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-[#999999] transition-colors hover:text-[#C6FF00]"
          >
            <span className="flex items-end gap-[2px] h-4" aria-hidden="true">
              {WAVE_BARS.map((peak, i) => (
                <motion.span
                  key={i}
                  animate={{ scaleY: [0.3, peak, 0.35] }}
                  transition={{
                    duration: 0.9 + i * 0.14,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="h-full w-[2px] origin-bottom bg-[#C6FF00]"
                />
              ))}
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 transition-colors group-hover:border-[#C6FF00] group-hover:bg-[#C6FF00] group-hover:text-[#080808]">
              <Play className="h-3 w-3 fill-current ml-0.5" />
            </span>
            <span>Watch 2026 Showreel</span>
          </button>
        </motion.div>

        <SplitText
          key={ready ? "ready" : "waiting"}
          text={"CRAFTING STORIES\nTHROUGH MOTION."}
          as="h1"
          triggerOnScroll={false}
          delay={ready ? 0.1 : 1.5}
          stagger={0.055}
          className="font-display text-[clamp(2.65rem,8.4vw,8.1rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.03em] text-white"
        />

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0 }}
          transition={{ duration: 0.75, delay: 0.35, ease: CINEMA_EASE }}
          className="mt-8 grid gap-8 border-t border-white/15 pt-7 md:grid-cols-12 md:items-center"
        >
          <div className="md:col-span-6">
            <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.2em] text-[#C6FF00]">
              {SITE_CONFIG.roleLine}
            </p>
            <p className="mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-[#999999]">
              Precision commercial cuts, kinetic 2D/3D motion systems, and atmospheric color grading
              engineered for brands and directors worldwide.
            </p>
          </div>

          <div className="md:col-span-6 flex flex-wrap items-center gap-4 md:justify-end">
            <MagneticButton
              onClick={() => scrollToTarget("#work")}
              cursorText="EXPLORE"
              className="bg-[#C6FF00] px-7 py-4 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#080808] hover:bg-white"
            >
              <span>Explore My Work</span>
              <ArrowDownRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              onClick={() => scrollToTarget("#contact")}
              cursorText="HELLO"
              className="border border-white/25 bg-[#111111]/70 px-7 py-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md hover:border-[#C6FF00] hover:text-[#C6FF00]"
            >
              <span>Let&apos;s Collaborate</span>
            </MagneticButton>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-10 flex items-center justify-between"
        >
          <button
            type="button"
            onClick={() => scrollToTarget("#showreel")}
            className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#999999] hover:text-white"
          >
            <span className="relative h-8 w-[1px] overflow-hidden bg-white/20">
              <motion.span
                animate={{ y: ["-100%", "200%"] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-0 top-0 h-4 w-full bg-[#C6FF00]"
              />
            </span>
            <span>Scroll to Explore</span>
          </button>

          <span className="hidden sm:block font-mono text-[11px] uppercase tracking-[0.2em] text-[#999999]">
            {SITE_CONFIG.location}
          </span>
        </motion.div>
      </div>
    </section>
  );
}
