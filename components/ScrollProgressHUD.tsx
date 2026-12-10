"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgressHUD() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      setPercent(Math.round(latest * 100));
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  return (
    <>
      {/* Top Cinema Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-[60] h-[2px] origin-left bg-[#C6FF00]"
      />

      {/* Floating Frame Telemetry Badge */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-5 right-5 z-40 hidden items-center gap-2.5 border border-white/15 bg-[#080808]/85 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/80 backdrop-blur-md lg:flex"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#C6FF00] animate-pulse" />
        <span>REEL</span>
        <span className="tabular-nums text-[#C6FF00]">
          {String(percent).padStart(3, "0")}%
        </span>
      </div>
    </>
  );
}
