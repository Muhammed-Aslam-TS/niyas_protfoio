"use client";

import { useEffect, useRef, useState } from "react";
import { Maximize2, Minimize2, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { formatTimecode } from "@/lib/utils";
import { StudioSectionHeader } from "@/components/StudioSectionHeader";
import { NleTimelineTracker } from "@/components/NleTimelineTracker";
import { ensureGsapRegistered, prefersReducedMotion } from "@/lib/animations";

export function Showreel() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [safeMargins, setSafeMargins] = useState(true);
  const [gradeEnabled, setGradeEnabled] = useState(true);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const section = sectionRef.current;
    const frame = frameRef.current;
    if (!section || !frame) return;

    const { gsap } = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        frame,
        { clipPath: "inset(6% 4% 6% 4%)", scale: 0.97 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          scale: 1,
          duration: 1.05,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            end: "top 30%",
            scrub: 0.5,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const togglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      try {
        await video.play();
        setIsPlaying(true);
      } catch {
        // Respect browser autoplay policies
      }
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const toggleFullscreen = async () => {
    const container = frameRef.current;
    if (!container) return;
    if (!document.fullscreenElement) {
      await container.requestFullscreen?.();
    } else {
      await document.exitFullscreen?.();
    }
  };

  const handleSeek = (timeSeconds: number) => {
    const video = videoRef.current;
    if (!video) return;
    const maxTime = duration > 0 ? duration : video.duration || 8;
    const clamped = Math.max(0, Math.min(maxTime, timeSeconds));
    video.currentTime = clamped;
    setCurrentTime(clamped);
  };

  const handleScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    const bar = progressRef.current;
    if (!bar) return;
    const maxTime = duration > 0 ? duration : 8;
    const rect = bar.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    handleSeek(ratio * maxTime);
  };

  const progressPct = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <section
      id="showreel"
      ref={sectionRef}
      className="relative bg-transparent py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <StudioSectionHeader
          label="Program Monitor & Timeline"
          fileLeft="SHOWREEL_2026.PRPROJ"
          fileRight="COLOR_PASS.MOV"
          title={SITE_CONFIG.showreel.heading}
          description={SITE_CONFIG.showreel.description}
        />

        {/* Rounded Program Monitor */}
        <div
          ref={frameRef}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          data-cursor={isPlaying ? "PAUSE" : "PLAY REEL"}
          className="group relative aspect-video w-full overflow-hidden rounded-[22px] border border-white/12 bg-[#13161C] sm:rounded-[28px]"
        >
          <video
            ref={videoRef}
            muted={isMuted}
            loop
            playsInline
            preload="metadata"
            poster={SITE_CONFIG.showreel.posterUrl}
            onClick={togglePlay}
            onTimeUpdate={() => {
              if (videoRef.current) setCurrentTime(videoRef.current.currentTime);
            }}
            onLoadedMetadata={() => {
              if (videoRef.current) setDuration(videoRef.current.duration);
            }}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            className={`h-full w-full cursor-pointer object-cover transition-all duration-500 group-hover:scale-[1.01] ${
              gradeEnabled
                ? "contrast-105 saturate-110"
                : "contrast-90 saturate-75 brightness-95"
            }`}
          >
            <source src={SITE_CONFIG.showreel.videoUrl} type="video/mp4" />
          </video>

          {/* Premiere Pro Action / Title Safe Margins Overlay */}
          {safeMargins && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <div className="absolute inset-[5%] border border-dashed border-white/15" />
              <div className="absolute inset-[10%] border border-white/10" />
              <div className="absolute left-1/2 top-1/2 h-6 w-[1px] -translate-x-1/2 -translate-y-1/2 bg-[#9999FF]/45" />
              <div className="absolute left-1/2 top-1/2 h-[1px] w-6 -translate-x-1/2 -translate-y-1/2 bg-[#9999FF]/45" />
            </div>
          )}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0D10]/90 via-transparent to-[#0B0D10]/35" />

          {/* Top Program Monitor HUD */}
          <div
            className={`pointer-events-none absolute inset-x-5 top-5 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] transition-opacity duration-300 sm:inset-x-8 sm:top-7 ${
              hovered || !isPlaying ? "opacity-100" : "opacity-0"
            }`}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0B0D10]/75 px-3.5 py-1.5 text-white/90 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#9999FF]" />
              PROGRAM: {SITE_CONFIG.showreel.title}
            </span>
            <span className="hidden sm:inline-block rounded-full border border-white/15 bg-[#0B0D10]/75 px-3.5 py-1.5 text-white/75 backdrop-blur-md">
              {gradeEnabled ? "LUT: ON" : "LUT: RAW"} {"//"} 24FPS
            </span>
          </div>

          {/* Center Play Button */}
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause showreel" : "Play showreel"}
            className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full border border-[#9999FF]/75 bg-[#0B0D10]/75 text-[#9999FF] backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-[#9999FF] hover:text-[#0B0D10] ${
              isPlaying && !hovered ? "opacity-0 scale-90 pointer-events-none" : "opacity-100 scale-100"
            }`}
          >
            {isPlaying ? (
              <Pause className="h-7 w-7 fill-current" />
            ) : (
              <Play className="h-7 w-7 fill-current ml-1" />
            )}
          </button>

          {/* Monitor Control Deck */}
          <div
            className={`absolute inset-x-0 bottom-0 z-20 p-3 sm:p-5 transition-opacity duration-300 ${
              hovered || !isPlaying ? "opacity-100" : "opacity-0 sm:group-hover:opacity-100"
            }`}
          >
            <div
              ref={progressRef}
              onClick={handleScrub}
              role="slider"
              aria-label="Showreel progress"
              aria-valuemin={0}
              aria-valuemax={Math.round(duration || 100)}
              aria-valuenow={Math.round(currentTime)}
              tabIndex={0}
              className="group/bar mb-3 flex h-3 w-full cursor-pointer items-center"
            >
              <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-white/25 transition-all group-hover/bar:h-1">
                <div
                  style={{ width: `${progressPct}%` }}
                  className="h-full rounded-full bg-[#9999FF] transition-[width] duration-75"
                />
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? "Pause" : "Play"}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#0B0D10]/80 text-white backdrop-blur-md transition-colors hover:border-[#9999FF] hover:text-[#9999FF]"
                >
                  {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 ml-0.5" />}
                </button>

                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? "Unmute showreel" : "Mute showreel"}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#0B0D10]/80 text-white backdrop-blur-md transition-colors hover:border-[#9999FF] hover:text-[#9999FF]"
                >
                  {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                </button>

                <span className="rounded-full border border-white/10 bg-[#0B0D10]/75 px-3 py-1 font-mono text-[11px] tabular-nums tracking-wider text-white/85 backdrop-blur-md">
                  {formatTimecode(currentTime)}{" "}
                  <span className="text-[#999999]">
                    / {formatTimecode(duration) !== "00:00" ? formatTimecode(duration) : SITE_CONFIG.showreel.duration}
                  </span>
                </span>
              </div>

              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                className="flex h-8 items-center gap-1.5 rounded-full border border-white/20 bg-[#0B0D10]/80 px-3 font-mono text-[10px] uppercase tracking-[0.14em] text-white backdrop-blur-md transition-colors hover:border-[#9999FF] hover:text-[#9999FF]"
              >
                {isFullscreen ? (
                  <>
                    <Minimize2 className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Exit</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Fullscreen</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Premiere Pro / After Effects Multi-Track Video & Audio Tracker */}
        <NleTimelineTracker
          currentTime={currentTime}
          duration={duration}
          isPlaying={isPlaying}
          isMuted={isMuted}
          safeMargins={safeMargins}
          gradeEnabled={gradeEnabled}
          onTogglePlay={togglePlay}
          onToggleMute={toggleMute}
          onToggleSafeMargins={() => setSafeMargins((s) => !s)}
          onToggleGrade={() => setGradeEnabled((g) => !g)}
          onSeek={handleSeek}
        />
      </div>
    </section>
  );
}
