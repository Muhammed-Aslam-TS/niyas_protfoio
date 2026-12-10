"use client";

import { useEffect, useRef, useState } from "react";
import { ensureGsapRegistered, prefersReducedMotion } from "@/lib/animations";
import { SITE_CONFIG } from "@/data/site";

interface PreloaderProps {
  onComplete?: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [visible, setVisible] = useState(true);
  const [percent, setPercent] = useState(0);
  const overlayRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) {
      const raf = requestAnimationFrame(() => {
        setPercent(100);
        setVisible(false);
        onComplete?.();
      });
      return () => cancelAnimationFrame(raf);
    }

    const { gsap } = ensureGsapRegistered();
    const counter = { value: 0 };
    const overlay = overlayRef.current;
    const bar = barRef.current;
    const logo = logoRef.current;

    if (!overlay || !bar || !logo) return;

    document.body.style.overflow = "hidden";

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = "";
        setVisible(false);
        onComplete?.();
      },
    });

    tl.fromTo(
      logo,
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }
    )
      .to(
        counter,
        {
          value: 100,
          duration: 1.05,
          ease: "power2.inOut",
          onUpdate: () => {
            const val = Math.round(counter.value);
            setPercent(val);
            gsap.set(bar, { scaleX: val / 100 });
          },
        },
        "-=0.15"
      )
      .to(logo, {
        opacity: 0,
        y: -16,
        duration: 0.3,
        ease: "power2.in",
      })
      .to(
        overlay,
        {
          clipPath: "inset(0 0 100% 0)",
          duration: 0.75,
          ease: "power4.inOut",
        },
        "-=0.1"
      );

    return () => {
      document.body.style.overflow = "";
      tl.kill();
    };
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      style={{ clipPath: "inset(0 0 0% 0)" }}
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#080808] px-6 py-8 sm:px-12 sm:py-10"
      aria-label="Loading portfolio"
    >
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-[#999999]">
        <span>{SITE_CONFIG.studioLabel}</span>
        <span>24FPS // 2026 REEL</span>
      </div>

      <div ref={logoRef} className="mx-auto flex flex-col items-center text-center">
        <div className="relative mb-5 flex h-20 w-20 items-center justify-center border border-white/20 bg-[#111111]">
          <span className="font-display text-3xl font-extrabold tracking-wider text-white">
            {SITE_CONFIG.initials}
          </span>
          <span className="absolute -right-1.5 -top-1.5 h-3 w-3 rounded-full bg-[#C6FF00]" />
        </div>
        <p className="font-display text-sm font-bold uppercase tracking-[0.35em] text-white/90">
          {SITE_CONFIG.name}
        </p>
        <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#999999]">
          Initializing Sequence
        </p>
      </div>

      <div className="mx-auto w-full max-w-xl space-y-3">
        <div className="flex items-end justify-between">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#999999]">
            Buffering Master Reel
          </span>
          <span className="font-mono text-3xl sm:text-4xl font-semibold tabular-nums text-[#C6FF00]">
            {String(percent).padStart(3, "0")}%
          </span>
        </div>
        <div className="h-[2px] w-full overflow-hidden bg-white/15">
          <div
            ref={barRef}
            style={{ transform: "scaleX(0)" }}
            className="h-full w-full origin-left bg-[#C6FF00]"
          />
        </div>
      </div>
    </div>
  );
}
