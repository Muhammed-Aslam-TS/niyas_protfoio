"use client";

import { useEffect, useRef, useState } from "react";
import { ensureGsapRegistered, prefersReducedMotion } from "@/lib/animations";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [variant, setVariant] = useState<"default" | "pointer">("default");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer || prefersReducedMotion()) return;

    document.body.classList.add("has-custom-cursor");

    const { gsap } = ensureGsapRegistered();
    const cursor = cursorRef.current;
    const dot = dotRef.current;
    if (!cursor || !dot) return;

    const xTo = gsap.quickTo(cursor, "x", { duration: 0.32, ease: "power3.out" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.32, ease: "power3.out" });
    const dotXTo = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power2.out" });
    const dotYTo = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power2.out" });

    let revealed = false;

    const handleMove = (e: MouseEvent) => {
      if (!revealed) {
        revealed = true;
        gsap.to([cursor, dot], { opacity: 1, duration: 0.2 });
      }
      xTo(e.clientX);
      yTo(e.clientY);
      dotXTo(e.clientX);
      dotYTo(e.clientY);
    };

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest(
        "a, button, input, textarea, select, [role='button'], [data-cursor]"
      );
      setVariant(interactive ? "pointer" : "default");
    };

    const handleLeave = () => {
      gsap.to([cursor, dot], { opacity: 0, duration: 0.2 });
    };

    const handleEnter = () => {
      if (revealed) {
        gsap.to([cursor, dot], { opacity: 1, duration: 0.2 });
      }
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseover", handleOver, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseover", handleOver);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999] hidden md:block">
      <div
        ref={cursorRef}
        style={{ opacity: 0 }}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full transition-[width,height,background-color,border-color] duration-200 flex items-center justify-center ${
          variant === "pointer"
            ? "h-10 w-10 border border-[#9999FF] bg-[#9999FF]/10"
            : "h-7 w-7 border border-white/40 bg-transparent"
        }`}
      />
      <div
        ref={dotRef}
        style={{ opacity: 0 }}
        className="fixed top-0 left-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#9999FF] transition-opacity duration-150"
      />
    </div>
  );
}
