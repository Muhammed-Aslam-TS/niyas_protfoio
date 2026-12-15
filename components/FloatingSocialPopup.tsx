"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Mail, MessageCircle, Plus } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { scrollToTarget } from "@/components/SmoothScrollProvider";
import { CINEMA_EASE } from "@/lib/animations";

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function FloatingSocialPopup() {
  const [open, setOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 120);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const instagram = SITE_CONFIG.contact.socials.find((s) => s.label === "Instagram");
  const linkedin = SITE_CONFIG.contact.socials.find((s) => s.label === "LinkedIn");

  const channels = [
    {
      label: "WhatsApp",
      href: SITE_CONFIG.contact.whatsapp,
      hoverClass: "hover:border-[#25D366] hover:bg-[#25D366] hover:text-[#0B0D10]",
      icon: <WhatsAppIcon />,
      external: true,
    },
    ...(instagram
      ? [
          {
            label: "Instagram",
            href: instagram.href,
            hoverClass: "hover:border-[#E4405F] hover:bg-[#E4405F] hover:text-white",
            icon: <InstagramIcon />,
            external: true,
          },
        ]
      : []),
    ...(linkedin
      ? [
          {
            label: "LinkedIn",
            href: linkedin.href,
            hoverClass: "hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white",
            icon: <LinkedInIcon />,
            external: true,
          },
        ]
      : []),
    {
      label: "Email",
      href: `mailto:${SITE_CONFIG.contact.email}`,
      hoverClass: "hover:border-[#9999FF] hover:bg-[#9999FF] hover:text-[#0B0D10]",
      icon: <Mail className="h-4 w-4" />,
      external: false,
    },
  ];

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-end gap-2.5 sm:bottom-7 sm:right-7">
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            onClick={() => scrollToTarget(0)}
            initial={{ opacity: 0, scale: 0.7, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 10 }}
            transition={{ duration: 0.24, ease: CINEMA_EASE }}
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.94 }}
            aria-label="Back to top"
            title="Back to top"
            data-cursor="TOP"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#13161C]/95 text-white shadow-[0_10px_28px_rgba(0,0,0,0.55)] backdrop-blur-xl transition-colors duration-200 hover:border-[#9999FF] hover:bg-[#9999FF] hover:text-[#0B0D10] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9999FF]"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>

      <div
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        className="flex flex-col items-center gap-2.5"
      >
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="flex flex-col items-center gap-2.5 pb-1"
            >
              {channels.map((item, idx) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  aria-label={item.label}
                  title={item.label}
                  initial={{ opacity: 0, y: 12, scale: 0.6 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.6 }}
                  transition={{
                    duration: 0.22,
                    delay: (channels.length - 1 - idx) * 0.04,
                    ease: CINEMA_EASE,
                  }}
                  whileHover={{ scale: 1.12 }}
                  whileTap={{ scale: 0.94 }}
                  className={`flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#13161C]/95 text-white shadow-[0_10px_28px_rgba(0,0,0,0.55)] backdrop-blur-xl transition-colors duration-200 ${item.hoverClass}`}
                >
                  {item.icon}
                </motion.a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Hover/Tap Trigger Button */}
        <motion.button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          aria-expanded={open}
          aria-label="Quick social links"
          data-cursor="CHAT"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#9999FF] text-[#0B0D10] shadow-[0_10px_30px_rgba(153,153,255,0.35)] transition-colors duration-200 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <motion.span
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: 0.22, ease: CINEMA_EASE }}
            className="flex items-center justify-center"
          >
            {open ? <Plus className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
          </motion.span>
        </motion.button>
      </div>
    </div>
  );
}
