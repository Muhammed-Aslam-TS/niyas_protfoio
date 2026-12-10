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
    <footer className="relative px-3 pb-4 pt-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1440px] rounded-[28px] border border-white/10 bg-[#13161C] px-6 pb-10 pt-14 sm:px-10 lg:px-12">
        <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-12 md:items-end">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#9999FF] font-display text-sm font-extrabold text-[#0B0D10]">
                {SITE_CONFIG.initials}
              </span>
              <div>
                <p className="font-display text-sm sm:text-base font-semibold tracking-[0.12em] text-white">
                  {SITE_CONFIG.name}
                </p>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#999999]">
                  {SITE_CONFIG.location}
                </p>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#999999]">
              Designed with creativity. Built with passion.
            </p>
          </div>

          <div className="md:col-span-4 flex flex-wrap gap-x-6 gap-y-3">
            <Link href="/" className="text-xs uppercase tracking-[0.16em] text-[#999999] hover:text-white transition-colors">
              Home
            </Link>
            <Link href="/work" className="text-xs uppercase tracking-[0.16em] text-[#999999] hover:text-white transition-colors">
              Works
            </Link>
            <Link href="/about" className="text-xs uppercase tracking-[0.16em] text-[#999999] hover:text-white transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-xs uppercase tracking-[0.16em] text-[#999999] hover:text-white transition-colors">
              Contact
            </Link>
          </div>

          <div className="md:col-span-3 flex md:justify-end">
            <MagneticButton
              onClick={handleBackToTop}
              cursorText="TOP"
              ariaLabel="Back to top"
              className="group rounded-full border border-white/15 bg-[#0B0D10] px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-white hover:border-[#9999FF] hover:text-[#9999FF]"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1" />
            </MagneticButton>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            {SITE_CONFIG.contact.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#0B0D10] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#999999] transition-colors hover:border-[#9999FF] hover:text-[#9999FF]"
              >
                <span>{social.label}</span>
                <ArrowUpRight className="h-3 w-3 opacity-60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
              </a>
            ))}
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#999999]">
            &copy; 2026 {SITE_CONFIG.name}. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
