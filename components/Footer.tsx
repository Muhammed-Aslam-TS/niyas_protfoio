"use client";

import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { scrollToTarget } from "@/components/SmoothScrollProvider";
import { MagneticButton } from "@/components/MagneticButton";

export function Footer() {
  const handleBackToTop = () => {
    scrollToTarget(0);
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#080808] pt-16 pb-10">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-12 md:items-end">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center border border-white/20 bg-[#111111] font-display text-sm font-bold text-[#C6FF00]">
                {SITE_CONFIG.initials}
              </span>
              <div>
                <p className="font-display text-lg font-bold tracking-[0.16em] text-white">
                  {SITE_CONFIG.name}
                </p>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#999999]">
                  {SITE_CONFIG.location}
                </p>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#999999]">
              Designed with creativity. Built with passion.
            </p>
          </div>

          <div className="md:col-span-4 flex flex-wrap gap-x-6 gap-y-3">
            <Link href="/" className="text-xs uppercase tracking-[0.18em] text-[#999999] hover:text-white transition-colors">
              Home
            </Link>
            <Link href="/work" className="text-xs uppercase tracking-[0.18em] text-[#999999] hover:text-white transition-colors">
              Archive
            </Link>
            <Link href="/about" className="text-xs uppercase tracking-[0.18em] text-[#999999] hover:text-white transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-xs uppercase tracking-[0.18em] text-[#999999] hover:text-white transition-colors">
              Contact
            </Link>
          </div>

          <div className="md:col-span-3 flex md:justify-end">
            <MagneticButton
              onClick={handleBackToTop}
              cursorText="TOP"
              ariaLabel="Back to top"
              className="group border border-white/15 bg-[#111111] px-5 py-3 font-mono text-xs uppercase tracking-[0.18em] text-white hover:border-[#C6FF00] hover:text-[#C6FF00]"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1" />
            </MagneticButton>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-5">
            {SITE_CONFIG.contact.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.16em] text-[#999999] transition-colors hover:text-[#C6FF00]"
              >
                <span>{social.label}</span>
                <ArrowUpRight className="h-3 w-3 opacity-60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
              </a>
            ))}
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#999999]">
            &copy; 2026 {SITE_CONFIG.name}. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
