"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import {
  AcousticMark,
  MagneticButton,
  STUDIO_EASE,
} from "@/components/MotionPrimitives";

const navLinks = [
  { id: "about", label: "About" },
  { id: "music", label: "Music & Covers" },
  { id: "services", label: "Collaborations" },
  { id: "gallery", label: "Moments" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);

      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      let current = "";
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPos) {
          current = link.id;
        }
      }
      setActive(current);
    };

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

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <motion.header
        initial={{ y: -28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.75, ease: STUDIO_EASE }}
        className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 pt-4 sm:pt-5 pointer-events-none"
      >
        <div
          className={`pointer-events-auto mx-auto transition-all duration-500 flex items-center justify-between ${
            scrolled
              ? "max-w-5xl rounded-full bg-[#101014]/82 backdrop-blur-2xl border border-[#f4f0e8]/10 shadow-[0_18px_50px_rgba(0,0,0,0.55)] px-4 sm:px-5 h-14"
              : "max-w-7xl rounded-full bg-transparent border border-transparent px-1 sm:px-2 h-14"
          }`}
        >
          {/* Brand Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2.5 group focus:outline-none shrink-0"
            aria-label="Back to top"
          >
            <span className="w-9 h-9 rounded-full border border-[#d4a373]/30 bg-[#d4a373]/10 flex items-center justify-center text-[#d4a373] group-hover:border-[#f0c975]/70 group-hover:bg-[#d4a373]/20 transition-all duration-300">
              <AcousticMark className="w-5 h-5" />
            </span>
            <span className="flex flex-col text-left leading-none">
              <span className="text-[12px] sm:text-[13px] font-semibold tracking-[0.22em] uppercase text-[#f4f0e8] group-hover:text-[#f0c975] transition-colors">
                Tekman Tamang
              </span>
              <span className="hidden sm:block font-mono text-[9px] tracking-[0.22em] uppercase text-[#a39e95] mt-1">
                Japan • Bansuri
              </span>
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 rounded-full bg-[#f4f0e8]/[0.03] border border-[#f4f0e8]/[0.06] p-1"
          >
            {navLinks.map((link) => {
              const isActive = active === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className={`relative px-3.5 py-1.5 text-[12.5px] font-medium tracking-[0.01em] rounded-full transition-colors duration-300 whitespace-nowrap ${
                    isActive
                      ? "text-[#f4f0e8]"
                      : "text-[#a39e95] hover:text-[#f4f0e8]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-[#d4a373]/18 border border-[#d4a373]/30"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <MagneticButton
              onClick={() => scrollTo("contact")}
              strength={0.22}
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#f4f0e8] text-[#09090b] text-[12px] font-semibold tracking-[0.02em] hover:bg-[#f0c975] transition-colors duration-300 shadow-[0_6px_24px_rgba(244,240,232,0.12)]"
            >
              <span>Book / Collaborate</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </MagneticButton>

            <button
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="lg:hidden w-10 h-10 rounded-full border border-[#f4f0e8]/12 bg-[#16161b]/80 flex items-center justify-center text-[#f4f0e8] hover:border-[#d4a373]/50 hover:text-[#d4a373] transition-colors"
            >
              {menuOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Full-Screen Editorial Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#09090b]/96 backdrop-blur-2xl lg:hidden flex flex-col justify-between px-6 pt-28 pb-10"
          >
            <nav className="flex flex-col gap-2">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.id}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{
                    duration: 0.45,
                    delay: i * 0.05,
                    ease: STUDIO_EASE,
                  }}
                  onClick={() => scrollTo(link.id)}
                  className="flex items-baseline justify-between py-4 border-b border-[#f4f0e8]/[0.07] text-left group"
                >
                  <span className="font-display text-3xl text-[#f4f0e8] group-hover:text-[#d4a373] group-hover:italic transition-all">
                    {link.label}
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.2em] text-[#a39e95]">
                    0{i + 1}
                  </span>
                </motion.button>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5, ease: STUDIO_EASE }}
              className="space-y-4"
            >
              <button
                onClick={() => scrollTo("contact")}
                className="w-full py-4 rounded-full bg-gradient-to-r from-[#d4a373] to-[#f0c975] text-[#09090b] text-sm font-semibold tracking-wide flex items-center justify-center gap-2"
              >
                <span>Book / Collaborate</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <p className="text-center font-mono text-[10px] tracking-[0.22em] uppercase text-[#a39e95]">
                Japan, Nepal • G# Bass Flute
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
