"use client";

import { useEffect, useRef, useState } from "react";
import { Maximize2, Minimize2, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { formatTimecode } from "@/lib/utils";
import { SplitText } from "@/components/SplitText";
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

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const section = sectionRef.current;
    const frame = frameRef.current;
    if (!section || !frame) return;

    const { gsap } = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        frame,
        { clipPath: "inset(8% 5% 8% 5%)", scale: 0.96 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          scale: 1,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            end: "top 30%",
            scrub: 0.6,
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
        // Respect browser autoplay policies gracefully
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

  const handleScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    const bar = progressRef.current;
    const video = videoRef.current;
    if (!bar || !video || !duration) return;
    const rect = bar.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    video.currentTime = ratio * duration;
    setCurrentTime(video.currentTime);
  };

  const progressPct = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <section
      id="showreel"
      ref={sectionRef}
      className="relative border-t border-white/10 bg-[#080808] py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.24em] text-[#C6FF00]">
              01 // Director&apos;s Cut Anthology
            </p>
            <SplitText
              text={SITE_CONFIG.showreel.heading}
              as="h2"
              className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white"
            />
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#999999]">
            {SITE_CONFIG.showreel.description}
          </p>
        </div>

        {/* Cinematic Player Frame */}
        <div
          ref={frameRef}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          data-cursor={isPlaying ? "PAUSE" : "PLAY REEL"}
          className="group relative aspect-video w-full overflow-hidden border border-white/15 bg-[#111111]"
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
            className="h-full w-full cursor-pointer object-cover transition-transform duration-700 group-hover:scale-[1.015]"
          >
            <source src={SITE_CONFIG.showreel.videoUrl} type="video/mp4" />
          </video>

          {/* Subtle vignette */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-transparent to-[#080808]/40" />

          {/* Top HUD */}
          <div
            className={`pointer-events-none absolute inset-x-5 top-5 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] transition-opacity duration-300 sm:inset-x-8 sm:top-7 ${
              hovered || !isPlaying ? "opacity-100" : "opacity-0"
            }`}
          >
            <span className="flex items-center gap-2 text-white/90">
              <span className="h-2 w-2 rounded-full bg-[#C6FF00]" />
              {SITE_CONFIG.showreel.title}
            </span>
            <span className="text-white/60">4K // 24FPS // STEREO</span>
          </div>

          {/* Center Play Button */}
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause showreel" : "Play showreel"}
            className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full border border-[#C6FF00]/70 bg-[#080808]/75 text-[#C6FF00] backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-[#C6FF00] hover:text-[#080808] ${
              isPlaying && !hovered ? "opacity-0 scale-90 pointer-events-none" : "opacity-100 scale-100"
            }`}
          >
            {isPlaying ? (
              <Pause className="h-7 w-7 fill-current" />
            ) : (
              <Play className="h-7 w-7 fill-current ml-1" />
            )}
          </button>

          {/* Custom Bottom Control Deck */}
          <div
            className={`absolute inset-x-0 bottom-0 z-20 p-4 sm:p-7 transition-opacity duration-300 ${
              hovered || !isPlaying ? "opacity-100" : "opacity-0 sm:group-hover:opacity-100"
            }`}
          >
            {/* Interactive Progress Bar */}
            <div
              ref={progressRef}
              onClick={handleScrub}
              role="slider"
              aria-label="Showreel progress"
              aria-valuemin={0}
              aria-valuemax={Math.round(duration || 100)}
              aria-valuenow={Math.round(currentTime)}
              tabIndex={0}
              className="group/bar mb-4 flex h-4 w-full cursor-pointer items-center"
            >
              <div className="relative h-1 w-full overflow-hidden bg-white/25 transition-all group-hover/bar:h-1.5">
                <div
                  style={{ width: `${progressPct}%` }}
                  className="h-full bg-[#C6FF00] transition-[width] duration-75"
                />
              </div>
            </div>

            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 sm:gap-5">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? "Pause" : "Play"}
                  className="flex h-9 w-9 items-center justify-center border border-white/20 bg-[#111111]/80 text-white transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
                </button>

                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? "Unmute showreel" : "Mute showreel"}
                  className="flex h-9 w-9 items-center justify-center border border-white/20 bg-[#111111]/80 text-white transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
                >
                  {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>

                <span className="font-mono text-xs tabular-nums tracking-wider text-white/80">
                  {formatTimecode(currentTime)}{" "}
                  <span className="text-[#999999]">/ {formatTimecode(duration) !== "00:00" ? formatTimecode(duration) : SITE_CONFIG.showreel.duration}</span>
                </span>
              </div>

              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                className="flex h-9 items-center gap-2 border border-white/20 bg-[#111111]/80 px-3 font-mono text-[11px] uppercase tracking-[0.16em] text-white transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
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
      </div>
    </section>
  );
}
