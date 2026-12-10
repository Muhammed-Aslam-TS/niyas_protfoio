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
  onSelect: (project: ProjectItem) => void;
}

export function ProjectCard({
  project,
  index,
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
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.2), ease: CINEMA_EASE }}
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        data-cursor="WATCH"
        className="group block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9999FF] rounded-2xl"
      >
        {/* Clean Edge-to-Edge 16:9 Cinema Frame (No Double Box, No Center Clutter) */}
        <motion.div
          initial={{ clipPath: "inset(4% 0% 4% 0%)" }}
          whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: CINEMA_EASE }}
          className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-[#13161C] transition-colors duration-300 group-hover:border-[#9999FF]/60"
        >
          <Image
            src={project.thumbnail}
            alt={`${project.title} — ${project.category}`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className={`object-cover transition-all duration-700 ease-out group-hover:scale-[1.04] ${
              isHovered ? "opacity-20" : "opacity-100"
            }`}
          />

          <video
            ref={videoRef}
            muted
            loop
            playsInline
            preload="none"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-400 ${
              isHovered ? "opacity-100" : "opacity-0"
            }`}
          >
            <source src={project.videoUrl} type="video/mp4" />
          </video>

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0D10]/70 via-transparent to-transparent" />

          {/* Minimal Corner Badges Only */}
          <div className="absolute inset-x-4 bottom-3.5 flex items-center justify-between">
            <span className="rounded-full border border-white/15 bg-[#0B0D10]/75 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/90 backdrop-blur-md">
              {project.category}
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B0D10]/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-white backdrop-blur-md transition-colors duration-300 group-hover:bg-[#9999FF] group-hover:text-[#0B0D10]">
              <Play className="h-2.5 w-2.5 fill-current" />
              <span>{project.duration}</span>
            </span>
          </div>
        </motion.div>

        {/* Clean Editorial Caption */}
        <div className="mt-3.5 space-y-1 px-0.5">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-display text-base sm:text-lg font-semibold tracking-tight text-white transition-colors duration-200 group-hover:text-[#9999FF]">
              {project.title}
            </h3>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#999999] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#9999FF]" />
          </div>

          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#999999]">
            <span className="text-[#9999FF]">{project.client}</span>
            <span className="text-white/25">·</span>
            <span>{project.year}</span>
          </div>

          <p className="line-clamp-2 text-xs sm:text-[13px] leading-relaxed text-[#999999]">
            {project.shortDescription}
          </p>
        </div>
      </button>
    </motion.article>
  );
}
