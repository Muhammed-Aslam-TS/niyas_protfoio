"use client";

import { SplitText } from "@/components/SplitText";

interface StudioSectionHeaderProps {
  label: string;
  fileLeft?: string;
  fileRight?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export function StudioSectionHeader({
  label,
  fileLeft,
  title,
  description,
  action,
}: StudioSectionHeaderProps) {
  return (
    <div className="mb-10 flex flex-col gap-5 border-b border-white/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#9999FF]">
          <span className="h-1.5 w-1.5 rotate-45 bg-[#9999FF]" />
          <span>{label}</span>
          {fileLeft && (
            <>
              <span className="text-white/25">/</span>
              <span className="text-[#999999]">{fileLeft}</span>
            </>
          )}
        </div>

        <SplitText
          text={title}
          as="h2"
          className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold leading-[1.08] tracking-[-0.025em] text-white"
        />
      </div>

      {(description || action) && (
        <div className="flex flex-col items-start gap-4 lg:items-end">
          {description && (
            <p className="max-w-md text-xs sm:text-sm leading-relaxed text-[#999999] lg:text-right">
              {description}
            </p>
          )}
          {action}
        </div>
      )}
    </div>
  );
}
