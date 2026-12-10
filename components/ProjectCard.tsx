"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { CINEMA_EASE } from "@/lib/animations";

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  featuredSpan?: boolean;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectCard({
  project,
  index,
  featuredSpan = false,
  onSelect,
}: ProjectCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
    const vid = videoRef.current;
    if (vid) {
      vid.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    const vid = videoRef.current;
    if (vid) {
      vid.pause();
      vid.currentTime = 0;
    }
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.06, 0.25), ease: CINEMA_EASE }}
      className={featuredSpan ? "lg:col-span-2" : "lg:col-span-1"}
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        data-cursor="WATCH"
        className="group block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6FF00]"
      >
        {/* Thumbnail + Clip-Path Reveal + Lazy Hover Preview Video */}
        <motion.div
          initial={{ clipPath: "inset(6% 0% 6% 0%)" }}
          whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: CINEMA_EASE }}
          className={`relative w-full overflow-hidden border border-white/10 bg-[#111111] transition-colors duration-500 group-hover:border-[#C6FF00]/60 ${
            featuredSpan ? "aspect-[16/9] lg:aspect-[21/10]" : "aspect-[16/10]"
          }`}
        >
          <Image
            src={project.thumbnail}
            alt={`${project.title} — ${project.category}`}
            fill
            sizes={
              featuredSpan
                ? "(max-width: 1024px) 100vw, 90vw"
                : "(max-width: 768px) 100vw, 50vw"
            }
            className={`object-cover transition-all duration-700 ease-out group-hover:scale-105 ${
              isHovered ? "opacity-25" : "opacity-100"
            }`}
          />

          <video
            ref={videoRef}
            muted
            loop
            playsInline
            preload="none"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
              isHovered ? "opacity-100" : "opacity-0"
            }`}
          >
            <source src={project.videoUrl} type="video/mp4" />
          </video>

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-[#080808]/20 to-transparent" />

          {/* Top Meta Badges */}
          <div className="absolute inset-x-4 top-4 flex items-center justify-between sm:inset-x-6 sm:top-5">
            <span className="border border-white/15 bg-[#080808]/75 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/90 backdrop-blur-md transition-colors duration-300 group-hover:border-[#C6FF00]/50">
              {project.category}
            </span>
            <span className="font-mono text-xs text-white/75">
              {project.year} · {project.duration}
            </span>
          </div>

          {/* Animated Play Button with Orbital Ring */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="relative flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center">
              <motion.svg
                viewBox="0 0 80 80"
                animate={isHovered ? { rotate: 360 } : { rotate: 0 }}
                transition={
                  isHovered
                    ? { duration: 7, repeat: Infinity, ease: "linear" }
                    : { duration: 0.4 }
                }
                className="pointer-events-none absolute inset-0 h-full w-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              >
                <circle
                  cx="40"
                  cy="40"
                  r="38"
                  fill="none"
                  stroke="#C6FF00"
                  strokeWidth="1.2"
                  strokeDasharray="6 6"
                />
              </motion.svg>

              <div className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full border border-white/30 bg-[#080808]/70 text-white backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:border-[#C6FF00] group-hover:bg-[#C6FF00] group-hover:text-[#080808]">
                <Play className="h-5 w-5 fill-current ml-0.5 transition-transform duration-300 group-hover:scale-110" />
              </div>
            </div>
          </div>

          {/* Bottom Client Tag */}
          <div className="absolute inset-x-4 bottom-4 flex items-center justify-between sm:inset-x-6 sm:bottom-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C6FF00]">
              {project.client}
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.18em] text-white/75 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 -translate-x-2">
              Open Cut <ArrowUpRight className="h-3.5 w-3.5 text-[#C6FF00]" />
            </span>
          </div>
        </motion.div>

        {/* Editorial Caption Below Frame */}
        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-white transition-colors duration-300 group-hover:text-[#C6FF00]">
            {project.title}
          </h3>
          <span className="font-mono text-xs text-[#999999] shrink-0">
            0{index + 1} {"//"} {project.year}
          </span>
        </div>
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#999999]">
          {project.shortDescription}
        </p>
      </button>
    </motion.article>
  );
}
