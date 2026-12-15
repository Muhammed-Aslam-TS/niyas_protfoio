"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { StudioSectionHeader } from "@/components/StudioSectionHeader";
import { ensureGsapRegistered, prefersReducedMotion } from "@/lib/animations";

interface AboutProps {
  showFullPageLink?: boolean;
}

const STUDIO_NUMBERS = [
  {
    target: 8,
    suffix: "+",
    label: "Years Creating",
    note: "Helping directors and brands tell sharper stories through editorial & motion craft.",
  },
  {
    target: 84,
    suffix: "+",
    label: "Films Delivered",
    note: "From rapid social launches to theatrical commercial spots and music films.",
  },
  {
    target: 140,
    suffix: "M+",
    label: "Global Views",
    note: "Campaigns engineered to stop thumbs, hold tension, and earn replays.",
  },
  {
    target: 18,
    suffix: "",
    label: "Awards & Shortlists",
    note: "Recognized across international film festivals and commercial craft showcases.",
  },
];

function CountUpNumber({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLParagraphElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      setCount(target);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 1400;
          const startTime = performance.now();

          const tick = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          };

          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <p
      ref={ref}
      className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#9999FF] tabular-nums"
    >
      {count}
      {suffix}
    </p>
  );
}

export function About({ showFullPageLink = true }: AboutProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const section = sectionRef.current;
    const portrait = portraitRef.current;
    if (!section || !portrait) return;

    const { gsap } = ensureGsapRegistered();
    const bars = section.querySelectorAll("[data-skill-bar]");
    const cards = section.querySelectorAll("[data-about-card]");

    const ctx = gsap.context(() => {
      gsap.fromTo(
        portrait,
        { clipPath: "inset(10% 0% 10% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: portrait,
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        cards,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.05,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 72%",
            once: true,
          },
        }
      );

      bars.forEach((bar) => {
        const targetWidth = bar.getAttribute("data-level") || "90";
        gsap.fromTo(
          bar,
          { scaleX: 0 },
          {
            scaleX: Number(targetWidth) / 100,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: bar,
              start: "top 90%",
              once: true,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-transparent py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <StudioSectionHeader
          label={`Meet ${SITE_CONFIG.name}`}
          fileLeft="CLIP_004.MOV"
          fileRight="COLOR_PASS.MOV"
          title={"BEHIND EVERY FRAME,\nTHERE'S A STORY."}
          action={
            showFullPageLink && (
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#13161C] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-white transition-colors hover:border-[#9999FF] hover:text-[#9999FF]"
              >
                <span>More About Studio</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            )
          }
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Rounded Portrait */}
          <div className="lg:col-span-5 space-y-5">
            <div
              ref={portraitRef}
              className="relative aspect-[3/4] w-full overflow-hidden rounded-[28px] border border-white/12 bg-[#13161C]"
            >
              <Image
                src={SITE_CONFIG.profileImage}
                alt={`${SITE_CONFIG.name} — Video Editor and Motion Graphics Artist`}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0D10]/90 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between rounded-2xl border border-white/15 bg-[#0B0D10]/75 p-4 backdrop-blur-md">
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#9999FF]">
                    Experience
                  </span>
                  <span className="font-display text-xl sm:text-2xl font-bold text-white">
                    {SITE_CONFIG.yearsExperience} Years
                  </span>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/80">
                  {SITE_CONFIG.name}
                </span>
              </div>
            </div>
          </div>

          {/* Story, Philosophy & Software Arsenal */}
          <div className="lg:col-span-7 space-y-8">
            <div className="rounded-[24px] border border-white/10 bg-[#13161C] p-6 sm:p-7 space-y-3">
              <p className="text-base sm:text-lg font-medium leading-snug text-white">
                {SITE_CONFIG.bioIntro}
              </p>
              <p className="text-xs sm:text-sm leading-relaxed text-[#999999]">
                {SITE_CONFIG.bioPhilosophy}
              </p>
            </div>

            <div>
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#9999FF]">
                  Software Expertise
                </h3>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#999999]">
                  Daily Post-Production Stack
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {SITE_CONFIG.softwareSkills.map((skill) => (
                  <div
                    key={skill.name}
                    data-about-card
                    className="group rounded-2xl border border-white/10 bg-[#13161C] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#9999FF]/50"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-[#0B0D10] font-mono text-xs font-bold text-[#9999FF] transition-colors group-hover:border-[#9999FF] group-hover:bg-[#9999FF] group-hover:text-[#0B0D10]">
                          {skill.shortCode}
                        </span>
                        <div>
                          <h4 className="font-display text-sm font-bold text-white">
                            {skill.name}
                          </h4>
                          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#999999]">
                            {skill.category}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-xs text-[#9999FF]">
                        {skill.proficiency}%
                      </span>
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-[#999999]">
                      {skill.detail}
                    </p>

                    <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        data-skill-bar
                        data-level={skill.proficiency}
                        style={{ transform: `scaleX(${skill.proficiency / 100})` }}
                        className="h-full w-full origin-left rounded-full bg-[#9999FF]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Videofolio "These Numbers Didn't Happen Overnight" 4-Card Band */}
        <div className="mt-14 pt-12 border-t border-white/10">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-white">
              These Numbers Didn&apos;t Happen Overnight
            </h3>
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#999999]">
              [STUDIO TELEMETRY]
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STUDIO_NUMBERS.map((item) => (
              <div
                key={item.label}
                data-about-card
                className="rounded-2xl border border-white/10 bg-[#13161C] p-6 transition-colors duration-300 hover:border-[#9999FF]/40"
              >
                <CountUpNumber target={item.target} suffix={item.suffix} />
                <p className="mt-1.5 font-display text-sm font-semibold text-white">
                  {item.label}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#999999]">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
