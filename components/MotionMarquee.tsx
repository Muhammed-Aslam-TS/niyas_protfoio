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
      className="relative overflow-hidden border-y border-white/10 bg-[#13161C]/85 py-3.5 sm:py-4 backdrop-blur-sm select-none"
    >
      <div className="flex w-max animate-ticker items-center gap-8 sm:gap-12 hover:[animation-play-state:paused]">
        {track.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-8 sm:gap-12">
            <span className="font-display text-sm sm:text-base font-semibold uppercase tracking-[0.14em] text-white/80 transition-colors hover:text-[#9999FF]">
              {label}
            </span>
            <span className="h-1.5 w-1.5 rotate-45 bg-[#9999FF]" />
          </div>
        ))}
      </div>
    </div>
  );
}
