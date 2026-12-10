"use client";

const ITEMS = [
  "VIDEO EDITING",
  "MOTION GRAPHICS",
  "AFTER EFFECTS",
  "COLOR GRADING",
  "2D & 3D ANIMATION",
  "BRAND FILMS",
  "COMMERCIAL CUTS",
  "SOUND DESIGN",
];

export function MotionMarquee() {
  const track = [...ITEMS, ...ITEMS];

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-white/10 bg-[#111111] py-4 sm:py-5 select-none"
    >
      <div className="flex w-max animate-ticker items-center gap-8 sm:gap-12 hover:[animation-play-state:paused]">
        {track.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-8 sm:gap-12">
            <span className="font-display text-lg sm:text-2xl font-extrabold uppercase tracking-[0.12em] text-white/85 transition-colors hover:text-[#C6FF00]">
              {label}
            </span>
            <span className="h-2 w-2 rotate-45 bg-[#C6FF00]" />
          </div>
        ))}
      </div>
    </div>
  );
}
