"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Maximize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
  ArrowUpRight,
} from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/projects";
import { CINEMA_EASE } from "@/lib/animations";
import { formatTimecode } from "@/lib/utils";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

function ProjectModalContent({
  project,
  onClose,
  onSelectProject,
}: {
  project: ProjectItem;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const playerBoxRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const vid = videoRef.current;
    if (vid) {
      vid.currentTime = 0;
      vid.play().catch(() => {});
    }
  }, [project.id]);

  const togglePlay = async () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      await vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  const toggleFullscreen = async () => {
    const box = playerBoxRef.current;
    if (!box) return;
    if (!document.fullscreenElement) {
      await box.requestFullscreen?.();
    } else {
      await document.exitFullscreen?.();
    }
  };

  const handleScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    const bar = progressRef.current;
    const vid = videoRef.current;
    if (!bar || !vid || !duration) return;
    const rect = bar.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    vid.currentTime = ratio * duration;
    setCurrentTime(vid.currentTime);
  };

  const relatedProjects = PROJECTS.filter((p) => p.id !== project.id).slice(0, 3);
  const progressPct = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <motion.div
      key={project.id}
      initial={{ opacity: 0, y: 32, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.98 }}
      transition={{ duration: 0.45, ease: CINEMA_EASE }}
      onClick={(e) => e.stopPropagation()}
      className="relative w-full max-w-6xl rounded-[28px] border border-white/15 bg-[#13161C] p-5 sm:p-8 lg:p-10"
    >
      {/* Header Bar */}
      <div className="mb-6 flex items-start justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]">
            <span className="text-[#9999FF]">{project.category}</span>
            <span className="text-[#999999]">{"//"}</span>
            <span className="text-[#999999]">{project.client}</span>
            <span className="text-[#999999]">{"//"}</span>
            <span className="text-[#999999]">{project.year}</span>
          </div>
          <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-semibold uppercase tracking-tight text-white">
            {project.title}
          </h2>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close project presentation"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#0B0D10] text-white transition-colors hover:border-[#9999FF] hover:text-[#9999FF]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Large Video Player */}
      <div
        ref={playerBoxRef}
        className="group relative aspect-video w-full overflow-hidden rounded-[20px] border border-white/15 bg-[#0B0D10]"
      >
        <video
          ref={videoRef}
          muted={isMuted}
          loop
          playsInline
          poster={project.thumbnail}
          onClick={togglePlay}
          onTimeUpdate={() => {
            if (videoRef.current) setCurrentTime(videoRef.current.currentTime);
          }}
          onLoadedMetadata={() => {
            if (videoRef.current) setDuration(videoRef.current.duration);
          }}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          className="h-full w-full cursor-pointer object-cover"
        >
          <source src={project.videoUrl} type="video/mp4" />
        </video>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0D10]/85 via-transparent to-transparent" />

        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
          <div
            ref={progressRef}
            onClick={handleScrub}
            className="mb-3 flex h-4 w-full cursor-pointer items-center"
          >
            <div className="h-1 w-full bg-white/25">
              <div
                style={{ width: `${progressPct}%` }}
                className="h-full bg-[#9999FF]"
              />
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause video" : "Play video"}
                className="flex h-9 w-9 items-center justify-center border border-white/20 bg-[#0B0D10]/85 text-white hover:border-[#9999FF] hover:text-[#9999FF]"
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
              </button>
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute video" : "Mute video"}
                className="flex h-9 w-9 items-center justify-center border border-white/20 bg-[#0B0D10]/85 text-white hover:border-[#9999FF] hover:text-[#9999FF]"
              >
                {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>
              <span className="font-mono text-xs tabular-nums text-white/80">
                {formatTimecode(currentTime)} /{" "}
                {formatTimecode(duration) !== "00:00"
                  ? formatTimecode(duration)
                  : project.duration}
              </span>
            </div>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label="Toggle fullscreen"
              className="flex h-9 items-center gap-2 border border-white/20 bg-[#0B0D10]/85 px-3 font-mono text-[11px] uppercase tracking-[0.16em] text-white hover:border-[#9999FF] hover:text-[#9999FF]"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Fullscreen</span>
            </button>
          </div>
        </div>
      </div>

      {/* Project Breakdown */}
      <div className="mt-8 grid gap-10 border-b border-white/10 pb-10 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-6">
          <div>
            <h3 className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-[#9999FF]">
              Director&apos;s Notes &amp; Story
            </h3>
            <p className="text-sm leading-relaxed text-white/90">
              {project.description}
            </p>
          </div>

          <div>
            <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#9999FF]">
              Editing Techniques
            </h3>
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {project.editingTechniques.map((tech) => (
                <li
                  key={tech}
                  className="flex items-start gap-2.5 border border-white/10 bg-[#0B0D10] px-3.5 py-2.5 text-sm text-[#999999]"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9999FF]" />
                  <span>{tech}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div>
            <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#9999FF]">
              Software Pipeline
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.softwareUsed.map((sw) => (
                <span
                  key={sw}
                  className="border border-white/15 bg-[#0B0D10] px-3 py-1.5 font-mono text-xs text-white"
                >
                  {sw}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#9999FF]">
              Production Credits
            </h3>
            <div className="divide-y divide-white/10 border-y border-white/10">
              {project.credits.map((c) => (
                <div
                  key={`${c.role}-${c.name}`}
                  className="flex items-center justify-between py-2.5 text-sm"
                >
                  <span className="text-[#999999]">{c.role}</span>
                  <span className="font-medium text-white">{c.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Related Projects */}
      <div className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#999999]">
            Related Cuts
          </h3>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {relatedProjects.map((rel) => (
            <button
              key={rel.id}
              type="button"
              onClick={() => onSelectProject(rel)}
              className="group flex flex-col border border-white/10 bg-[#0B0D10] p-3 text-left transition-colors hover:border-[#9999FF]/60"
            >
              <div className="relative mb-3 aspect-video w-full overflow-hidden">
                <Image
                  src={rel.thumbnail}
                  alt={rel.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9999FF]">
                {rel.category}
              </span>
              <div className="mt-1 flex items-center justify-between gap-2">
                <span className="font-display text-sm font-bold uppercase text-white group-hover:text-[#9999FF]">
                  {rel.title}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#999999] group-hover:text-[#9999FF]" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function ProjectModal({
  project,
  onClose,
  onSelectProject,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto bg-[#0B0D10]/92 px-4 py-8 backdrop-blur-xl sm:px-8 sm:py-12"
        >
          <ProjectModalContent
            key={project.id}
            project={project}
            onClose={onClose}
            onSelectProject={onSelectProject}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
