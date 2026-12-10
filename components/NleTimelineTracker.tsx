"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Eye,
  EyeOff,
  Film,
  Lock,
  Magnet,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Sliders,
  Unlock,
  Volume2,
  VolumeX,
} from "lucide-react";

export interface TimelineClipSpec {
  id: string;
  label: string;
  codec: string;
  startRatio: number;
  widthRatio: number;
  effect: string;
  lut: string;
  fps: string;
}

const V1_CLIPS: TimelineClipSpec[] = [
  {
    id: "clip-0",
    label: "00_SUITE_OPEN.MOV",
    codec: "ProRes 422 HQ",
    startRatio: 0,
    widthRatio: 0.13,
    effect: "Linear Push 100→108%",
    lut: "ACES_Rec709_v3",
    fps: "24.00",
  },
  {
    id: "clip-1",
    label: "01_NOCTURNE.MXF",
    codec: "ARRI Alexa LF",
    startRatio: 0.13,
    widthRatio: 0.14,
    effect: "Whip-Pan Speed Ramp",
    lut: "Kodak_2383_Dark",
    fps: "24.00",
  },
  {
    id: "clip-2",
    label: "02_KINETIX_3D.EXR",
    codec: "OpenEXR 16-bit",
    startRatio: 0.27,
    widthRatio: 0.14,
    effect: "Chromatic Optics + C4D",
    lut: "ACEScg_Linear",
    fps: "60.00",
  },
  {
    id: "clip-3",
    label: "03_VELVET_35MM.R3D",
    codec: "RED R3D 6K",
    startRatio: 0.41,
    widthRatio: 0.14,
    effect: "Anamorphic Flash Cut",
    lut: "Vision3_500T",
    fps: "24.00",
  },
  {
    id: "clip-4",
    label: "04_MONOLITH.MXF",
    codec: "Sony Venice X-OCN",
    startRatio: 0.55,
    widthRatio: 0.15,
    effect: "Halation + Gate Weave",
    lut: "Brutalist_Warm",
    fps: "24.00",
  },
  {
    id: "clip-5",
    label: "05_NEOSHIBUYA.AEP",
    codec: "ProRes 4444 Alpha",
    startRatio: 0.7,
    widthRatio: 0.15,
    effect: "Stepped 12fps Smear",
    lut: "Neon_Cyber_v2",
    fps: "24.00",
  },
  {
    id: "clip-6",
    label: "06_APEX_DROP.MOV",
    codec: "Phantom Flex 4K",
    startRatio: 0.85,
    widthRatio: 0.15,
    effect: "Macro Time-Remap",
    lut: "Obsidian_Contrast",
    fps: "48.00",
  },
];

const V2_COMPS = [
  { id: "ae-1", label: "KINETIX_HUD_RIG.aep", start: 0.08, width: 0.22 },
  { id: "ae-2", label: "ANAMORPHIC_TITLES.aep", start: 0.36, width: 0.24 },
  { id: "ae-3", label: "IMPACT_TRAILS_2D.aep", start: 0.66, width: 0.26 },
];

const KEYFRAMES = [0.09, 0.19, 0.28, 0.41, 0.52, 0.67, 0.78, 0.89];

const SEQUENCE_TABS = [
  { id: "pr", name: "MASTER_REEL_2026.prproj *" },
  { id: "ae", name: "KINETIX_COMP_v08.aep" },
  { id: "dr", name: "ACES_COLOR_PASS.drp" },
];

// High-density hairline waveform samples
const WAVE_A1 = Array.from({ length: 140 }, (_, i) => {
  const v = Math.abs(Math.sin(i * 0.37) * 0.62 + Math.cos(i * 0.91) * 0.38);
  return Math.max(14, Math.min(96, Math.round(v * 95)));
});

const WAVE_A2 = Array.from({ length: 140 }, (_, i) => {
  const v = Math.abs(Math.cos(i * 0.49) * 0.55 + Math.sin(i * 1.18) * 0.45);
  return Math.max(10, Math.min(90, Math.round(v * 88)));
});

function formatSmpte(seconds: number, fps = 24): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00:00:00";
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  const frames = Math.floor((seconds % 1) * fps);
  return [hrs, mins, secs, frames].map((n) => String(n).padStart(2, "0")).join(":");
}

interface NleTimelineTrackerProps {
  currentTime: number;
  duration: number;
  isPlaying: boolean;
  isMuted: boolean;
  safeMargins: boolean;
  gradeEnabled: boolean;
  onTogglePlay: () => void;
  onToggleMute: () => void;
  onToggleSafeMargins: () => void;
  onToggleGrade: () => void;
  onSeek: (timeSeconds: number) => void;
}

export function NleTimelineTracker({
  currentTime,
  duration,
  isPlaying,
  isMuted,
  safeMargins,
  gradeEnabled,
  onTogglePlay,
  onToggleMute,
  onToggleSafeMargins,
  onToggleGrade,
  onSeek,
}: NleTimelineTrackerProps) {
  const tracksAreaRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState("pr");
  const [snapEnabled, setSnapEnabled] = useState(true);
  const [v2Visible, setV2Visible] = useState(true);
  const [v1Locked, setV1Locked] = useState(false);
  const [a1Muted, setA1Muted] = useState(false);
  const [a2Muted, setA2Muted] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [vuLevels, setVuLevels] = useState<[number, number]>([6, 6]);

  const effectiveDuration = duration > 0 ? duration : 8;
  const ratio = Math.max(0, Math.min(1, currentTime / effectiveDuration));

  const activeClip = useMemo(() => {
    return (
      V1_CLIPS.find(
        (c) => ratio >= c.startRatio && ratio < c.startRatio + c.widthRatio
      ) ?? V1_CLIPS[0]
    );
  }, [ratio]);

  useEffect(() => {
    if (!isPlaying || (a1Muted && a2Muted)) {
      const raf = requestAnimationFrame(() => setVuLevels([6, 6]));
      return () => cancelAnimationFrame(raf);
    }

    let rafId = 0;
    const tick = (t: number) => {
      const base = isMuted ? 42 : 76;
      const left = Math.min(
        96,
        Math.max(18, base + Math.sin(t * 0.014) * 18 + Math.cos(t * 0.031) * 10)
      );
      const right = Math.min(
        96,
        Math.max(18, base + Math.cos(t * 0.017) * 17 + Math.sin(t * 0.027) * 11)
      );
      setVuLevels([Math.round(left), Math.round(right)]);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, isMuted, a1Muted, a2Muted]);

  const seekFromClientX = (clientX: number) => {
    const el = tracksAreaRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    let r = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    if (snapEnabled) {
      for (const clip of V1_CLIPS) {
        if (Math.abs(r - clip.startRatio) < 0.015) {
          r = clip.startRatio;
          break;
        }
      }
    }
    onSeek(r * effectiveDuration);
  };

  useEffect(() => {
    if (!dragging) return;
    const onMove = (e: PointerEvent) => seekFromClientX(e.clientX);
    const onUp = () => setDragging(false);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  });

  const stepFrame = (dir: -1 | 1) => {
    const next = Math.max(0, Math.min(effectiveDuration, currentTime + dir * (1 / 24)));
    onSeek(next);
  };

  return (
    <div className="mt-2.5 overflow-hidden rounded-2xl border border-white/10 bg-[#12151B] text-[11px]">
      {/* Slim Premiere Pro / AE Sequence Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#13161C] px-3 py-1.5">
        <div className="flex flex-wrap items-center gap-1">
          {SEQUENCE_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-mono text-[10px] transition-colors ${
                  active
                    ? "border border-[#9999FF]/40 bg-[#0B0D10] text-[#9999FF]"
                    : "border border-transparent text-[#999999] hover:bg-white/5 hover:text-white"
                }`}
              >
                <Film className="h-2.5 w-2.5" />
                <span>{tab.name}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-md border border-white/10 bg-[#0B0D10] px-2 py-0.5 font-mono">
            <span className="text-[9px] uppercase text-[#999999]">TC</span>
            <span className="text-xs font-semibold tabular-nums tracking-wider text-[#38BDF8]">
              {formatSmpte(currentTime)}
            </span>
            <span className="ml-1 text-[9px] text-[#999999]">24fps</span>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => stepFrame(-1)}
              title="Step Back 1 Frame"
              aria-label="Step back 1 frame"
              className="flex h-6 w-6 items-center justify-center rounded border border-white/10 bg-[#0B0D10] text-[#999999] hover:border-[#9999FF]/50 hover:text-white"
            >
              <SkipBack className="h-3 w-3" />
            </button>
            <button
              type="button"
              onClick={onTogglePlay}
              title={isPlaying ? "Pause Sequence" : "Play Sequence"}
              aria-label={isPlaying ? "Pause sequence" : "Play sequence"}
              className={`flex h-6 w-6 items-center justify-center rounded border transition-colors ${
                isPlaying
                  ? "border-[#9999FF] bg-[#9999FF] text-[#0B0D10]"
                  : "border-white/15 bg-[#0B0D10] text-white hover:border-[#9999FF]"
              }`}
            >
              {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3 ml-0.5" />}
            </button>
            <button
              type="button"
              onClick={() => stepFrame(1)}
              title="Step Forward 1 Frame"
              aria-label="Step forward 1 frame"
              className="flex h-6 w-6 items-center justify-center rounded border border-white/10 bg-[#0B0D10] text-[#999999] hover:border-[#9999FF]/50 hover:text-white"
            >
              <SkipForward className="h-3 w-3" />
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-1">
            <button
              type="button"
              onClick={() => setSnapEnabled((s) => !s)}
              className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 font-mono text-[9px] uppercase ${
                snapEnabled
                  ? "border-[#38BDF8]/50 bg-[#38BDF8]/10 text-[#38BDF8]"
                  : "border-white/10 bg-[#0B0D10] text-[#999999]"
              }`}
            >
              <Magnet className="h-2.5 w-2.5" />
              Snap
            </button>
            <button
              type="button"
              onClick={onToggleSafeMargins}
              className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 font-mono text-[9px] uppercase ${
                safeMargins
                  ? "border-[#9999FF]/50 bg-[#9999FF]/10 text-[#9999FF]"
                  : "border-white/10 bg-[#0B0D10] text-[#999999]"
              }`}
            >
              <Sliders className="h-2.5 w-2.5" />
              Guides
            </button>
          </div>
        </div>
      </div>

      {/* Ultra-Slim NLE Multi-Track Grid */}
      <div className="grid grid-cols-12">
        {/* Compact Track Headers */}
        <div className="col-span-3 sm:col-span-2 divide-y divide-white/8 border-r border-white/10 bg-[#141720]">
          <div className="flex h-6 items-center justify-between px-2.5 font-mono text-[9px] text-[#999999]">
            <span>TRK</span>
            <span className="hidden sm:inline text-[#9999FF]">24P</span>
          </div>

          <div className="flex h-6 items-center justify-between px-2.5">
            <span className="font-mono text-[10px] font-bold text-[#F472B6]">V3</span>
            <span className="hidden md:inline font-mono text-[9px] text-[#999999]">LUT</span>
            <button
              type="button"
              onClick={onToggleGrade}
              aria-label="Toggle V3 color grade track"
              className={`p-0.5 transition-colors ${
                gradeEnabled ? "text-[#9999FF]" : "text-white/25"
              }`}
            >
              {gradeEnabled ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
            </button>
          </div>

          <div className="flex h-6 items-center justify-between px-2.5">
            <span className="font-mono text-[10px] font-bold text-[#A78BFA]">V2</span>
            <span className="hidden md:inline font-mono text-[9px] text-[#999999]">AE</span>
            <button
              type="button"
              onClick={() => setV2Visible((v) => !v)}
              aria-label="Toggle V2 After Effects track"
              className={`p-0.5 transition-colors ${
                v2Visible ? "text-[#A78BFA]" : "text-white/25"
              }`}
            >
              {v2Visible ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
            </button>
          </div>

          <div className="flex h-8 items-center justify-between px-2.5">
            <span className="font-mono text-[10px] font-bold text-[#38BDF8]">V1</span>
            <span className="hidden md:inline font-mono text-[9px] text-[#999999]">VIDEO</span>
            <button
              type="button"
              onClick={() => setV1Locked((l) => !l)}
              aria-label="Lock V1 track"
              className={`p-0.5 transition-colors ${
                v1Locked ? "text-[#9999FF]" : "text-[#999999] hover:text-white"
              }`}
            >
              {v1Locked ? <Lock className="h-3 w-3" /> : <Unlock className="h-3 w-3" />}
            </button>
          </div>

          <div className="flex h-7 items-center justify-between px-2.5">
            <span className="font-mono text-[10px] font-bold text-[#34D399]">A1</span>
            <span className="hidden md:inline font-mono text-[9px] text-[#999999]">SCORE</span>
            <button
              type="button"
              onClick={() => setA1Muted((m) => !m)}
              aria-label="Mute A1 track"
              className={`rounded px-1 py-0 font-mono text-[9px] font-bold ${
                a1Muted ? "bg-red-500/20 text-red-400" : "bg-[#0B0D10] text-[#34D399]"
              }`}
            >
              M
            </button>
          </div>

          <div className="flex h-7 items-center justify-between px-2.5">
            <span className="font-mono text-[10px] font-bold text-[#34D399]">A2</span>
            <span className="hidden md:inline font-mono text-[9px] text-[#999999]">SFX</span>
            <button
              type="button"
              onClick={() => setA2Muted((m) => !m)}
              aria-label="Mute A2 track"
              className={`rounded px-1 py-0 font-mono text-[9px] font-bold ${
                a2Muted ? "bg-red-500/20 text-red-400" : "bg-[#0B0D10] text-[#34D399]"
              }`}
            >
              M
            </button>
          </div>
        </div>

        {/* Interactive Tracks & Thin Playhead */}
        <div
          ref={tracksAreaRef}
          onPointerDown={(e) => {
            setDragging(true);
            seekFromClientX(e.clientX);
          }}
          className="relative col-span-7 sm:col-span-9 cursor-ew-resize select-none divide-y divide-white/8 overflow-hidden bg-[#0B0D10]"
        >
          {/* Time Ruler */}
          <div className="relative flex h-6 items-end justify-between px-2 pb-0.5 font-mono text-[9px] text-[#999999]">
            {[0, 0.2, 0.4, 0.6, 0.8, 1].map((tick) => (
              <div key={tick} className="flex flex-col items-center">
                <span>{formatSmpte(tick * effectiveDuration).slice(3, 8)}</span>
                <span className="h-1 w-[1px] bg-white/25" />
              </div>
            ))}
          </div>

          {/* V3 LUT Track */}
          <div className="relative h-6 bg-[#12151B]/50 px-1 py-0.5">
            <div
              className={`flex h-full w-full items-center justify-between rounded-sm border px-2 font-mono text-[9px] transition-opacity ${
                gradeEnabled
                  ? "border-[#F472B6]/40 bg-[#F472B6]/12 text-[#F9A8D4]"
                  : "border-white/10 bg-white/5 text-white/30 opacity-40"
              }`}
            >
              <span className="truncate">ADJ_LAYER // ACES_2383_GRADE.CUBE</span>
              <span className="hidden sm:inline text-[8px] opacity-80">fx</span>
            </div>
          </div>

          {/* V2 AE Comps + Slim Bottom Keyframe Diamonds */}
          <div className="relative h-6 bg-[#12151B]/35 py-0.5">
            {v2Visible &&
              V2_COMPS.map((comp) => (
                <div
                  key={comp.id}
                  style={{
                    left: `${comp.start * 100}%`,
                    width: `${comp.width * 100}%`,
                  }}
                  className="absolute top-0.5 bottom-0.5 flex items-center justify-between overflow-hidden rounded-sm border border-[#A78BFA]/45 bg-[#A78BFA]/15 px-1.5 font-mono text-[9px] text-[#DDD6FE]"
                >
                  <span className="truncate">{comp.label}</span>
                  <span className="ml-1 shrink-0 text-[8px] text-[#9999FF]">AE</span>
                </div>
              ))}

            {KEYFRAMES.map((kf) => (
              <span
                key={kf}
                style={{ left: `${kf * 100}%` }}
                className="pointer-events-none absolute bottom-0 h-1.5 w-1.5 -translate-x-1/2 translate-y-[1px] rotate-45 bg-[#9999FF]"
              />
            ))}
          </div>

          {/* V1 Master Video Clips (Slim Single-Line) */}
          <div className="relative h-8 bg-[#0B0D10] py-0.5">
            {V1_CLIPS.map((clip) => {
              const isSelected = activeClip.id === clip.id;
              return (
                <button
                  key={clip.id}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSeek(clip.startRatio * effectiveDuration);
                  }}
                  style={{
                    left: `${clip.startRatio * 100}%`,
                    width: `calc(${clip.widthRatio * 100}% - 1px)`,
                  }}
                  className={`absolute top-0.5 bottom-0.5 flex items-center overflow-hidden rounded-sm border px-1.5 text-left transition-all ${
                    isSelected
                      ? "border-[#9999FF] bg-[#1D4ED8]/45 text-white"
                      : "border-[#38BDF8]/35 bg-[#1E3A5F]/45 text-white/80 hover:border-[#38BDF8]"
                  }`}
                >
                  <span className="truncate font-mono text-[9px] font-medium">
                    {clip.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* A1 Hairline Score Waveform */}
          <div className="relative h-7 bg-[#12151B]/35 py-0.5">
            <div
              className={`flex h-full w-full items-center gap-[1px] overflow-hidden rounded-sm border px-1 transition-opacity ${
                a1Muted
                  ? "border-white/10 bg-white/5 opacity-30"
                  : "border-[#34D399]/35 bg-[#064E3B]/35"
              }`}
            >
              {WAVE_A1.map((h, idx) => {
                const played = idx / WAVE_A1.length <= ratio;
                return (
                  <span
                    key={idx}
                    style={{ height: `${h}%` }}
                    className={`flex-1 transition-colors ${
                      played ? "bg-[#9999FF]" : "bg-[#34D399]/65"
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* A2 Hairline SFX Waveform */}
          <div className="relative h-7 bg-[#12151B]/35 py-0.5">
            <div
              className={`flex h-full w-full items-center gap-[1px] overflow-hidden rounded-sm border px-1 transition-opacity ${
                a2Muted
                  ? "border-white/10 bg-white/5 opacity-30"
                  : "border-[#10B981]/30 bg-[#065F46]/25"
              }`}
            >
              {WAVE_A2.map((h, idx) => {
                const played = idx / WAVE_A2.length <= ratio;
                return (
                  <span
                    key={idx}
                    style={{ height: `${h}%` }}
                    className={`flex-1 transition-colors ${
                      played ? "bg-[#38BDF8]" : "bg-[#10B981]/55"
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Razor-Thin 1px Playhead Needle */}
          <div
            style={{ left: `${ratio * 100}%` }}
            className="pointer-events-none absolute bottom-0 top-0 z-20 -translate-x-1/2"
          >
            <div className="h-2.5 w-2 -translate-x-[3.5px] rounded-t-[2px] bg-[#9999FF]" />
            <div className="h-full w-[1px] bg-[#9999FF]" />
          </div>
        </div>

        {/* Slim Stereo VU Meter */}
        <div className="col-span-2 sm:col-span-1 flex flex-col justify-between border-l border-white/10 bg-[#141720] px-1.5 py-1.5">
          <div className="flex items-center justify-between font-mono text-[8px] text-[#999999]">
            <span>dB</span>
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={isMuted ? "Unmute audio monitor" : "Mute audio monitor"}
              className="text-white/70 hover:text-[#9999FF]"
            >
              {isMuted ? <VolumeX className="h-2.5 w-2.5" /> : <Volume2 className="h-2.5 w-2.5 text-[#9999FF]" />}
            </button>
          </div>

          <div className="my-1 flex flex-1 items-end justify-center gap-1">
            <div className="hidden sm:flex h-full flex-col justify-between py-0.5 font-mono text-[7px] text-[#999999]">
              <span>0</span>
              <span>-12</span>
              <span>-48</span>
            </div>

            {vuLevels.map((lvl, chIdx) => (
              <div
                key={chIdx}
                className="relative h-full min-h-[96px] w-1.5 overflow-hidden rounded-[1px] bg-[#0B0D10]"
              >
                <div
                  style={{ height: `${lvl}%` }}
                  className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-emerald-500 via-[#9999FF] to-amber-400 transition-[height] duration-75"
                />
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-1.5 font-mono text-[8px] text-[#999999]">
            <span>L</span>
            <span>R</span>
          </div>
        </div>
      </div>

      {/* Ultra-Slim Clip Inspector Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#13161C] px-3 py-1.5 font-mono text-[10px]">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded bg-[#9999FF]/12 px-1.5 py-0.5 text-[#9999FF]">
            {activeClip.label}
          </span>
          <span className="text-[#999999]">
            {activeClip.codec}
          </span>
          <span className="hidden sm:inline text-[#999999]">
            FX: <span className="text-white/85">{activeClip.effect}</span>
          </span>
          <span className="hidden md:inline text-[#999999]">
            LUT: <span className="text-white/85">{gradeEnabled ? activeClip.lut : "BYPASSED"}</span>
          </span>
        </div>

        <span className="text-[9px] uppercase tracking-wider text-[#999999]">
          Drag playhead to scrub
        </span>
      </div>
    </div>
  );
}
