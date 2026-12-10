"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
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
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: (typeof NAV_ITEMS)[number]
  ) => {
    setMobileOpen(false);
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
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#080808]/88 backdrop-blur-xl border-b border-white/10 py-3.5"
            : "bg-gradient-to-b from-[#080808]/80 to-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            onClick={(e) => {
              if (pathname === "/") {
                e.preventDefault();
                scrollToTarget("#home");
              }
            }}
            className="group flex items-center gap-3"
            aria-label={`${SITE_CONFIG.name} Home`}
          >
            <span className="relative flex h-9 w-9 items-center justify-center border border-white/20 bg-[#111111] font-display text-xs font-bold tracking-wider text-white transition-colors duration-300 group-hover:border-[#C6FF00] group-hover:text-[#C6FF00]">
              {SITE_CONFIG.initials}
              <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-[#C6FF00]" />
            </span>
            <span className="hidden sm:flex flex-col">
              <span className="font-display text-sm font-bold tracking-[0.18em] text-white">
                {SITE_CONFIG.name}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#999999]">
                Film &amp; Motion
              </span>
            </span>
          </Link>

          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive =
                (item.route !== "/" && pathname === item.route) ||
                (item.route === "/" && pathname === "/");
              return (
                <Link
                  key={item.label}
                  href={pathname === "/" ? item.anchor : item.route}
                  onClick={(e) => handleNavClick(e, item)}
                  className="group relative py-1 text-xs font-medium uppercase tracking-[0.2em] text-[#999999] transition-colors duration-300 hover:text-white"
                >
                  <span className={isActive && pathname !== "/" ? "text-[#C6FF00]" : ""}>
                    {item.label}
                  </span>
                  <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#C6FF00] transition-all duration-300 group-hover:w-full" />
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={(e) => {
                if (pathname === "/") {
                  e.preventDefault();
                  scrollToTarget("#contact");
                }
              }}
              className="ml-2 inline-flex items-center gap-1.5 border border-[#C6FF00]/60 bg-[#C6FF00]/10 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C6FF00] transition-all duration-300 hover:bg-[#C6FF00] hover:text-[#080808]"
            >
              Book a Cut
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center border border-white/15 bg-[#111111]/80 text-white transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.45, ease: CINEMA_EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#080808] px-6 pb-10 pt-28 md:hidden"
          >
            <div className="flex flex-col gap-5">
              {NAV_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + idx * 0.06, duration: 0.45, ease: CINEMA_EASE }}
                >
                  <Link
                    href={pathname === "/" ? item.anchor : item.route}
                    onClick={(e) => handleNavClick(e, item)}
                    className="flex items-baseline justify-between border-b border-white/10 pb-3 font-display text-3xl font-bold uppercase tracking-tight text-white hover:text-[#C6FF00]"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-[#999999]">0{idx + 1}</span>
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="space-y-4 border-t border-white/10 pt-6">
              <div className="flex items-center gap-2 font-mono text-xs text-[#C6FF00]">
                <span className="h-2 w-2 rounded-full bg-[#C6FF00] animate-pulse" />
                {SITE_CONFIG.availability}
              </div>
              <div className="flex flex-wrap gap-4 text-xs uppercase tracking-[0.16em] text-[#999999]">
                {SITE_CONFIG.contact.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
