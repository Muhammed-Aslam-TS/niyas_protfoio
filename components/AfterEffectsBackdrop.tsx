"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { prefersReducedMotion } from "@/lib/animations";

const TRACKERS = [
  {
    id: "TRK_01",
    label: "TRK_01 // CAM_SOLVE",
    top: "22%",
    left: "4%",
    baseX: 284,
    baseY: 192,
    accent: "#9999FF",
  },
  {
    id: "TRK_02",
    label: "TRK_02 // NULL_OBJ",
    top: "68%",
    left: "86%",
    baseX: 1580,
    baseY: 840,
    accent: "#38BDF8",
  },
];

export function AfterEffectsBackdrop() {
  const { scrollYProgress } = useScroll();
  const pathLength = useTransform(scrollYProgress, [0, 1], [0.1, 1]);
  const driftY = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const onMove = (e: MouseEvent) => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 18;
        const ny = (e.clientY / window.innerHeight - 0.5) * 18;
        setPointerOffset({
          x: Math.round(nx * 10) / 10,
          y: Math.round(ny * 10) / 10,
        });
      });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden select-none"
    >
      {/* Subtle After Effects Composition Grid */}
      <div className="ae-comp-grid absolute inset-0 opacity-30" />

      {/* Subtle Scroll-Driven Bezier Motion Path */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-25"
      >
        <motion.path
          d="M -40 740 C 280 540, 480 220, 760 390 C 1060 550, 1220 200, 1480 280"
          fill="none"
          stroke="url(#aeBezierGrad)"
          strokeWidth="1"
          strokeDasharray="4 6"
          style={{ pathLength }}
        />
        <defs>
          <linearGradient id="aeBezierGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#9999FF" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.4" />
          </linearGradient>
        </defs>
      </svg>

      {/* Two Clean After Effects Motion Trackers on Outer Margins */}
      <motion.div style={{ y: driftY }} className="absolute inset-0 hidden 2xl:block">
        {TRACKERS.map((trk, idx) => {
          const factor = idx % 2 === 0 ? 0.5 : -0.4;
          const dx = Math.round((trk.baseX + pointerOffset.x * factor) * 10) / 10;
          const dy = Math.round((trk.baseY + pointerOffset.y * factor) * 10) / 10;

          return (
            <div
              key={trk.id}
              style={{
                top: trk.top,
                left: trk.left,
                transform: `translate3d(${pointerOffset.x * factor}px, ${pointerOffset.y * factor}px, 0)`,
              }}
              className="absolute opacity-30 transition-transform duration-300 ease-out"
            >
              <div
                style={{ borderColor: `${trk.accent}66` }}
                className="relative flex h-12 w-12 items-center justify-center border border-dashed"
              >
                <div
                  style={{ borderColor: trk.accent }}
                  className="relative flex h-5 w-5 items-center justify-center border"
                >
                  <span style={{ backgroundColor: trk.accent }} className="h-2.5 w-[1px]" />
                  <span style={{ backgroundColor: trk.accent }} className="absolute h-[1px] w-2.5" />
                </div>
              </div>
              <div className="mt-1 font-mono text-[8px] leading-tight tracking-[0.14em] text-white/50">
                <div style={{ color: trk.accent }}>{trk.label}</div>
                <div className="tabular-nums">
                  {dx.toFixed(0)}, {dy.toFixed(0)}
                </div>
              </div>
            </div>
          );
        })}
      </motion.div>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,transparent_35%,rgba(11,13,16,0.72)_100%)]" />
    </div>
  );
}
