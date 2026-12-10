"use client";

import { useEffect, useRef } from "react";
import { ensureGsapRegistered, prefersReducedMotion } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface SplitTextProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  delay?: number;
  stagger?: number;
  triggerOnScroll?: boolean;
}

export function SplitText({
  text,
  as: Tag = "h2",
  className,
  delay = 0,
  stagger = 0.045,
  triggerOnScroll = true,
}: SplitTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion()) return;

    const { gsap } = ensureGsapRegistered();
    const words = el.querySelectorAll("[data-word]");

    const ctx = gsap.context(() => {
      if (triggerOnScroll) {
        gsap.fromTo(
          words,
          { yPercent: 115, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.85,
            delay,
            stagger,
            ease: "power4.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          }
        );
      } else {
        gsap.fromTo(
          words,
          { yPercent: 115, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.9,
            delay,
            stagger,
            ease: "power4.out",
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [delay, stagger, triggerOnScroll]);

  const lines = text.split("\n");

  return (
    <div ref={containerRef}>
      <Tag className={cn(className)}>
        {lines.map((line, lineIdx) => (
          <span key={lineIdx} className="block">
            {line.split(" ").map((word, wordIdx) => (
              <span
                key={`${lineIdx}-${wordIdx}`}
                className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0"
              >
                <span data-word className="inline-block will-change-transform">
                  {word}
                </span>
              </span>
            ))}
          </span>
        ))}
      </Tag>
    </div>
  );
}
