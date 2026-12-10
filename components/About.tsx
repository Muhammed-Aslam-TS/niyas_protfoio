"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { SplitText } from "@/components/SplitText";
import { ensureGsapRegistered, prefersReducedMotion } from "@/lib/animations";

interface AboutProps {
  showFullPageLink?: boolean;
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
        { clipPath: "inset(12% 0% 12% 0%)" },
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
      className="relative border-t border-white/10 bg-[#111111] py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.24em] text-[#C6FF00]">
              04 // Profile &amp; Pipeline
            </p>
            <SplitText
              text={"BEHIND EVERY FRAME,\nTHERE'S A STORY."}
              as="h2"
              className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase leading-[0.95] tracking-tight text-white"
            />
          </div>

          {showFullPageLink && (
            <Link
              href="/about"
              className="group inline-flex items-center gap-2 border border-white/15 bg-[#080808] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
            >
              <span>Full Studio Bio</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          )}
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Portrait & Stats */}
          <div className="lg:col-span-5 space-y-6">
            <div
              ref={portraitRef}
              className="relative aspect-[3/4] w-full overflow-hidden border border-white/15 bg-[#080808]"
            >
              <Image
                src={SITE_CONFIG.profileImage}
                alt={`${SITE_CONFIG.name} — Video Editor and Motion Graphics Artist`}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between border-t border-white/20 pt-4">
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#C6FF00]">
                    Experience
                  </span>
                  <span className="font-display text-3xl font-extrabold text-white">
                    {SITE_CONFIG.yearsExperience} Years
                  </span>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/75">
                  {SITE_CONFIG.name}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {SITE_CONFIG.stats.map((stat) => (
                <div
                  key={stat.label}
                  data-about-card
                  className="border border-white/10 bg-[#080808] p-4 transition-colors duration-300 hover:border-[#C6FF00]/40"
                >
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#C6FF00]">
                    {stat.value}
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#999999]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Story, Philosophy & Software Arsenal */}
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-5 border-b border-white/10 pb-8">
              <p className="text-xl sm:text-2xl font-medium leading-snug text-white">
                {SITE_CONFIG.bioIntro}
              </p>
              <p className="text-base leading-relaxed text-[#999999]">
                {SITE_CONFIG.bioPhilosophy}
              </p>
            </div>

            <div>
              <div className="mb-6 flex items-center justify-between">
                <h3 className="font-mono text-xs uppercase tracking-[0.22em] text-[#C6FF00]">
                  Software Expertise
                </h3>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#999999]">
                  Daily Production Stack
                </span>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                {SITE_CONFIG.softwareSkills.map((skill) => (
                  <div
                    key={skill.name}
                    data-about-card
                    className="group border border-white/10 bg-[#080808] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C6FF00]/50"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/15 bg-[#111111] font-mono text-xs font-bold text-[#C6FF00] transition-colors group-hover:border-[#C6FF00] group-hover:bg-[#C6FF00] group-hover:text-[#080808]">
                          {skill.shortCode}
                        </span>
                        <div>
                          <h4 className="font-display text-sm font-bold uppercase tracking-wide text-white">
                            {skill.name}
                          </h4>
                          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#999999]">
                            {skill.category}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-xs text-[#C6FF00]">
                        {skill.proficiency}%
                      </span>
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-[#999999]">
                      {skill.detail}
                    </p>

                    <div className="mt-3 h-[2px] w-full overflow-hidden bg-white/10">
                      <div
                        data-skill-bar
                        data-level={skill.proficiency}
                        style={{ transform: `scaleX(${skill.proficiency / 100})` }}
                        className="h-full w-full origin-left bg-[#C6FF00]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
