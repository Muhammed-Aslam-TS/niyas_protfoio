"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, LayoutGrid, Columns3 } from "lucide-react";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectItem,
} from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectModal } from "@/components/ProjectModal";
import { SplitText } from "@/components/SplitText";

interface ProjectsProps {
  showArchiveLink?: boolean;
}

export function Projects({ showArchiveLink = true }: ProjectsProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "strip">("grid");
  const stripRef = useRef<HTMLDivElement>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const scrollStrip = (dir: "left" | "right") => {
    const el = stripRef.current;
    if (!el) return;
    const delta = dir === "right" ? el.clientWidth * 0.72 : -el.clientWidth * 0.72;
    el.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <section
      id="work"
      className="relative border-t border-white/10 bg-[#080808] py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.24em] text-[#C6FF00]">
              02 // Selected Works (2025–2026)
            </p>
            <SplitText
              text={"FEATURED FILMS &\nMOTION ARCHIVE."}
              as="h2"
              className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase leading-[0.95] tracking-tight text-white"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex border border-white/15 bg-[#111111] p-1">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.15em] transition-colors ${
                  viewMode === "grid"
                    ? "bg-[#C6FF00] text-[#080808] font-bold"
                    : "text-[#999999] hover:text-white"
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                Grid
              </button>
              <button
                type="button"
                onClick={() => setViewMode("strip")}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.15em] transition-colors ${
                  viewMode === "strip"
                    ? "bg-[#C6FF00] text-[#080808] font-bold"
                    : "text-[#999999] hover:text-white"
                }`}
              >
                <Columns3 className="h-3.5 w-3.5" />
                Horizontal Reel
              </button>
            </div>

            {showArchiveLink && (
              <Link
                href="/work"
                className="group inline-flex items-center gap-2 border border-white/15 bg-[#111111] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
              >
                <span>Full Archive</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mb-12 flex flex-wrap gap-2 border-b border-white/10 pb-6"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] transition-colors duration-300 ${
                  active ? "text-[#080808] font-bold" : "text-[#999999] hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="projectFilterPill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 bg-[#C6FF00]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Gallery Content */}
        {viewMode === "grid" ? (
          <motion.div layout className="grid gap-10 lg:grid-cols-2 lg:gap-x-8 lg:gap-y-14">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  featuredSpan={activeCategory === "All" && index === 0}
                  onSelect={setSelectedProject}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#999999]">
                Drag or scroll horizontally · {filteredProjects.length} Reels
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollStrip("left")}
                  aria-label="Scroll strip left"
                  className="flex h-10 w-10 items-center justify-center border border-white/15 bg-[#111111] text-white hover:border-[#C6FF00] hover:text-[#C6FF00]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollStrip("right")}
                  aria-label="Scroll strip right"
                  className="flex h-10 w-10 items-center justify-center border border-white/15 bg-[#111111] text-white hover:border-[#C6FF00] hover:text-[#C6FF00]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div
              ref={stripRef}
              data-cursor="DRAG"
              className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6 [scrollbar-width:thin]"
            >
              {filteredProjects.map((project, index) => (
                <div
                  key={project.id}
                  className="w-[85vw] shrink-0 snap-start sm:w-[62vw] lg:w-[46vw]"
                >
                  <ProjectCard
                    project={project}
                    index={index}
                    onSelect={setSelectedProject}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />
    </section>
  );
}
