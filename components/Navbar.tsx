"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { scrollToTarget } from "@/components/SmoothScrollProvider";
import { CINEMA_EASE } from "@/lib/animations";

const NAV_ITEMS = [
  { label: "Home", anchor: "#home", route: "/" },
  { label: "Work", anchor: "#work", route: "/work" },
  { label: "About", anchor: "#about", route: "/about" },
  { label: "Services", anchor: "#services", route: "/#services" },
  { label: "Contact", anchor: "#contact", route: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: (typeof NAV_ITEMS)[number]
  ) => {
    setMenuOpen(false);
    if (pathname === "/") {
      e.preventDefault();
      scrollToTarget(item.anchor);
      return;
    }

    if (item.route.startsWith("/#")) {
      e.preventDefault();
      router.push(item.route);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
          scrolled
            ? "bg-[#0B0D10]/85 backdrop-blur-xl border-b border-white/10 py-3"
            : "bg-transparent py-4"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-10">
          {/* Clean Logo */}
          <Link
            href="/"
            onClick={(e) => {
              if (pathname === "/") {
                e.preventDefault();
                scrollToTarget("#home");
              }
            }}
            className="group flex items-center gap-2.5"
            aria-label={`${SITE_CONFIG.name} Home`}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#9999FF] font-display text-xs font-extrabold text-[#0B0D10] transition-transform duration-200 group-hover:scale-105">
              Ae
            </span>
            <span className="font-display text-xs sm:text-sm font-semibold tracking-tight text-white">
              {SITE_CONFIG.name}
            </span>
          </Link>

          {/* Clean Minimal Desktop Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = item.route !== "/" && pathname === item.route;
              return (
                <Link
                  key={item.label}
                  href={pathname === "/" ? item.anchor : item.route}
                  onClick={(e) => handleNavClick(e, item)}
                  className={`text-xs font-medium tracking-wide transition-colors duration-200 ${
                    isActive
                      ? "text-[#9999FF]"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Single Clean CTA + Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <Link
              href="/contact"
              onClick={(e) => {
                if (pathname === "/") {
                  e.preventDefault();
                  scrollToTarget("#contact");
                }
              }}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#9999FF] px-4 py-2 text-xs font-bold text-[#0B0D10] transition-all duration-200 hover:bg-white"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#13161C] text-white"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.4, ease: CINEMA_EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0B0D10]/98 px-6 pb-10 pt-24 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col divide-y divide-white/10 border-y border-white/10">
              {NAV_ITEMS.map((item, idx) => (
                <Link
                  key={item.label}
                  href={pathname === "/" ? item.anchor : item.route}
                  onClick={(e) => handleNavClick(e, item)}
                  className="flex items-center justify-between py-4"
                >
                  <span className="font-display text-2xl font-bold text-white">
                    {item.label}
                  </span>
                  <span className="font-mono text-xs text-[#9999FF]">0{idx + 1}</span>
                </Link>
              ))}
            </div>

            <div className="space-y-2 text-xs text-[#999999]">
              <p className="font-mono text-[#9999FF]">{SITE_CONFIG.availability}</p>
              <p>{SITE_CONFIG.contact.email}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
