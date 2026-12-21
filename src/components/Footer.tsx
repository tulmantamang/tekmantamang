"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  YoutubeIcon,
} from "@/components/SocialIcons";
import {
  AcousticMark,
  MagneticButton,
} from "@/components/MotionPrimitives";

const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "music", label: "Music & Covers" },
  { id: "services", label: "Collaborations" },
  { id: "gallery", label: "Moments" },
  { id: "contact", label: "Contact" },
];

const SOCIALS = [
  {
    icon: YoutubeIcon,
    label: "YouTube",
    url: "https://www.youtube.com/@tekmantamang",
  },
  {
    icon: InstagramIcon,
    label: "Instagram",
    url: "https://www.instagram.com/tekman.tamang/",
  },
  {
    icon: FacebookIcon,
    label: "Facebook",
    url: "https://www.facebook.com/tekman.tamang.391/",
  },
];

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  const wordmarkX = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      ref={ref}
      className="relative border-t border-[#f4f0e8]/[0.08] bg-[#08080a] pt-16 sm:pt-20 pb-10 overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#f4f0e8]/[0.07]">
          {/* Brand column */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full border border-[#d4a373]/30 bg-[#d4a373]/10 flex items-center justify-center text-[#d4a373]">
                <AcousticMark className="w-5 h-5" />
              </span>
              <div>
                <p className="text-[13px] font-semibold uppercase tracking-[0.22em] text-[#f4f0e8]">
                  Tekman Tamang
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#a39e95] mt-0.5">
                  Japan, Nepal
                </p>
              </div>
            </div>
            <p className="text-[14px] leading-[1.75] text-[#a39e95] max-w-sm">
              Soulful bansuri melodies, Tamang Selo heritage, and honest visual
              storytelling—documenting the survival journey one note at a time.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.24em] text-[#6f6b64] mb-4">
              Explore
            </p>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollTo(link.id)}
                    className="text-[14px] text-[#a39e95] hover:text-[#f0c975] transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect & Back to top */}
          <div className="md:col-span-4 flex flex-col justify-between gap-6">
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.24em] text-[#6f6b64] mb-4">
                Channels
              </p>
              <div className="flex flex-wrap gap-2.5">
                {SOCIALS.map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.label}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#f4f0e8]/12 bg-[#f4f0e8]/[0.02] text-[12.5px] text-[#a39e95] hover:border-[#d4a373]/50 hover:text-[#f0c975] transition-all"
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{s.label}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-60" />
                    </a>
                  );
                })}
              </div>
            </div>

            <div>
              <MagneticButton
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                ariaLabel="Scroll back to top"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#d4a373]/30 text-[12px] font-mono uppercase tracking-[0.16em] text-[#d4a373] hover:bg-[#d4a373] hover:text-[#09090b] transition-colors"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>Back to Top</span>
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Monumental Subtle Watermark */}
        <div
          className="overflow-hidden py-6 sm:py-8 select-none pointer-events-none"
          aria-hidden="true"
        >
          <motion.p
            style={{ x: wordmarkX }}
            className="font-display italic text-center whitespace-nowrap text-[clamp(2.8rem,10.5vw,8.5rem)] leading-none tracking-[-0.03em] text-[#f4f0e8]/[0.035]"
          >
            Tekman Tamang
          </motion.p>
        </div>

        {/* Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 text-[12px] text-[#6f6b64]">
          <p>
            &copy; 2026 Tekman Tamang. Japan, Nepal. All Rights Reserved.
          </p>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.18em]">
            G# Bass Flute • Acoustic Stories
          </p>
        </div>
      </div>
    </footer>
  );
}
