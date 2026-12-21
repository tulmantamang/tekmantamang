"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, Play } from "lucide-react";
import { YoutubeIcon } from "@/components/SocialIcons";
import {
  MagneticButton,
  MaskedLine,
  STUDIO_EASE,
} from "@/components/MotionPrimitives";

// Deterministic harmonic equalizer heights (no Math.random -> zero hydration mismatch)
const WAVE_BARS = [
  0.28, 0.44, 0.68, 0.52, 0.85, 0.96, 0.62, 0.38, 0.72, 0.9, 0.56, 0.32,
  0.64, 0.88, 1.0, 0.76, 0.48, 0.7, 0.92, 0.6, 0.36, 0.58, 0.8, 0.5, 0.3,
  0.66, 0.46, 0.28,
];

function AmbientSoundwave() {
  return (
    <div
      className="flex items-end gap-[3px] h-10"
      aria-hidden="true"
    >
      {WAVE_BARS.map((peak, i) => (
        <motion.span
          key={i}
          className="w-[2px] rounded-full bg-gradient-to-t from-[#d4a373]/30 via-[#d4a373]/75 to-[#f0c975]"
          initial={{ scaleY: 0.2 }}
          animate={{ scaleY: [0.18, peak, 0.28, peak * 0.65, 0.18] }}
          transition={{
            duration: 2.2 + (i % 5) * 0.28,
            repeat: Infinity,
            delay: (i % 9) * 0.08,
            ease: "easeInOut",
          }}
          style={{
            height: "100%",
            transformOrigin: "bottom",
          }}
        />
      ))}
    </div>
  );
}

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const haloRotate = useTransform(scrollYProgress, [0, 1], [0, 18]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-[100svh] flex items-center pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 overflow-hidden"
    >
      {/* Subtle architectural grid */}
      <div className="absolute inset-0 acoustic-grid pointer-events-none" />

      {/* Atmospheric bamboo-gold lighting */}
      <div
        className="absolute -top-40 right-[-10%] w-[680px] h-[680px] rounded-full pointer-events-none animate-breathe"
        style={{
          background:
            "radial-gradient(circle, rgba(212,163,115,0.16) 0%, rgba(212,163,115,0.04) 45%, transparent 72%)",
        }}
      />
      <div
        className="absolute bottom-[-20%] left-[-8%] w-[520px] h-[520px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(240,201,117,0.08) 0%, transparent 68%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT — Editorial Typography */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Location & Role Pill */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: STUDIO_EASE }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#d4a373]/28 bg-[#d4a373]/[0.06] mb-7 sm:mb-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#f0c975] opacity-70" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#f0c975]" />
              </span>
              <span className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.2em] text-[#e8d5b7]">
                Japan, Nepal • Flutist &amp; Digital Creator
              </span>
            </motion.div>

            {/* Monumental Display Headline */}
            <h1 className="font-display font-medium text-[#f4f0e8] tracking-[-0.03em] leading-[1.02] text-[clamp(3.3rem,8vw,6.7rem)]">
              <MaskedLine delay={0.16} className="pb-[0.06em]">
                Tekman
              </MaskedLine>
              <MaskedLine delay={0.28} className="pb-[0.18em] -mt-[0.08em]">
                <span className="italic font-normal text-gold-gradient pr-3">
                  Tamang
                </span>
              </MaskedLine>
            </h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.42, ease: STUDIO_EASE }}
              className="mt-6 sm:mt-7 font-display text-xl sm:text-2xl lg:text-[1.75rem] text-[#f4f0e8]/90 font-normal leading-snug max-w-xl"
            >
              Soulful <span className="italic text-[#d4a373]">Bansuri</span>{" "}
              Melodies &amp; Visual Storytelling.
            </motion.p>

            {/* Supporting Copy */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.52, ease: STUDIO_EASE }}
              className="mt-4 text-[15px] sm:text-[16px] leading-[1.75] text-[#a39e95] max-w-lg"
            >
              Blending traditional Tamang Selo rhythms, modern Nepali indie
              covers, and raw acoustic sessions—documenting every step of the
              survival journey.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.62, ease: STUDIO_EASE }}
              className="mt-8 sm:mt-9 flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton
                onClick={() => scrollTo("music")}
                className="group inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full bg-gradient-to-r from-[#d4a373] via-[#e4ba82] to-[#f0c975] text-[#09090b] text-[13.5px] font-semibold tracking-[0.01em] shadow-[0_12px_40px_rgba(212,163,115,0.28)] hover:shadow-[0_16px_50px_rgba(240,201,117,0.42)] transition-shadow duration-300"
              >
                <span className="w-6 h-6 rounded-full bg-[#09090b]/12 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play className="w-3 h-3 fill-current ml-0.5" />
                </span>
                <span>Watch Featured Covers</span>
              </MagneticButton>

              <MagneticButton
                onClick={() =>
                  window.open(
                    "https://www.youtube.com/@tekmantamang",
                    "_blank",
                    "noopener,noreferrer"
                  )
                }
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full border border-[#f4f0e8]/16 bg-[#f4f0e8]/[0.03] backdrop-blur-md text-[#f4f0e8] text-[13.5px] font-medium hover:border-[#d4a373]/60 hover:text-[#f0c975] transition-colors duration-300"
              >
                <YoutubeIcon className="w-4 h-4 text-[#d4a373]" />
                <span>YouTube Channel</span>
                <ArrowDownRight className="w-3.5 h-3.5 -rotate-90 opacity-60" />
              </MagneticButton>
            </motion.div>

            {/* Acoustic Visualizer Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.85, ease: STUDIO_EASE }}
              className="mt-10 sm:mt-12 pt-7 border-t border-[#f4f0e8]/[0.07] flex flex-wrap items-center gap-6 w-full max-w-lg"
            >
              <AmbientSoundwave />
              <div className="flex flex-col">
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#d4a373]">
                  Now Echoing
                </span>
                <span className="text-[13px] text-[#a39e95] mt-0.5">
                  Tamang Selo • G# Bass Flute
                </span>
              </div>
            </motion.div>
          </div>

          {/* RIGHT — Sculptural Editorial Portrait (Saved Photo #1) */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, y: 36, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.05, delay: 0.25, ease: STUDIO_EASE }}
              style={{ y: portraitY }}
              className="relative w-full max-w-[390px] sm:max-w-[420px]"
            >
              {/* Delicate rotating gold orbital ring behind frame */}
              <motion.svg
                style={{ rotate: haloRotate }}
                viewBox="0 0 440 540"
                className="absolute -inset-6 sm:-inset-8 w-[calc(100%+3rem)] sm:w-[calc(100%+4rem)] h-[calc(100%+3rem)] sm:h-[calc(100%+4rem)] pointer-events-none opacity-65"
                fill="none"
                aria-hidden="true"
              >
                <ellipse
                  cx="220"
                  cy="270"
                  rx="208"
                  ry="258"
                  stroke="url(#heroRingGrad)"
                  strokeWidth="0.75"
                  strokeDasharray="4 6"
                />
                <defs>
                  <linearGradient
                    id="heroRingGrad"
                    x1="0"
                    y1="0"
                    x2="440"
                    y2="540"
                  >
                    <stop offset="0%" stopColor="#f0c975" stopOpacity="0.6" />
                    <stop offset="50%" stopColor="#d4a373" stopOpacity="0.1" />
                    <stop offset="100%" stopColor="#d4a373" stopOpacity="0.55" />
                  </linearGradient>
                </defs>
              </motion.svg>

              {/* Soft golden rim aura */}
              <div
                className="absolute -inset-3 rounded-[2rem] opacity-55 blur-2xl pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle at 60% 35%, rgba(212,163,115,0.34), transparent 70%)",
                }}
              />

              {/* Main Portrait Container */}
              <div className="relative aspect-[3/4] w-full rounded-[1.75rem] overflow-hidden border border-[#d4a373]/28 bg-[#111114] shadow-[0_32px_90px_rgba(0,0,0,0.65)]">
                <motion.div
                  style={{ scale: portraitScale }}
                  className="relative w-full h-full"
                >
                  <Image
                    src="/images/tekman-waterfall.jpg"
                    alt="Tekman Tamang standing by a waterfall in nature"
                    fill
                    priority
                    sizes="(max-width: 768px) 92vw, 420px"
                    className="object-cover object-[50%_22%]"
                  />
                </motion.div>

                {/* Nocturnal color-grading vignette so photo blends seamlessly */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090b]/85 via-[#09090b]/12 to-[#09090b]/18" />
                <div
                  className="absolute inset-0 mix-blend-soft-light opacity-35"
                  style={{
                    background:
                      "linear-gradient(155deg, rgba(212,163,115,0.55) 0%, transparent 48%, rgba(9,9,11,0.6) 100%)",
                  }}
                />

                {/* Top corner coordinate tag */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#f4f0e8]/85 px-2.5 py-1 rounded-full bg-[#09090b]/50 backdrop-blur-md border border-[#f4f0e8]/12">
                    KTM • 27.7°N
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.18em] text-[#f0c975] px-2.5 py-1 rounded-full bg-[#09090b]/50 backdrop-blur-md border border-[#d4a373]/25">
                    00 / 26
                  </span>
                </div>

                {/* Bottom subtle editorial caption inside frame */}
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
                  <div>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.24em] text-[#d4a373]">
                      Portrait
                    </p>
                    <p className="font-display italic text-lg text-[#f4f0e8] leading-tight mt-0.5">
                      The Survival Journey
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Acoustic Session Badge */}
              <motion.div
                initial={{ opacity: 0, x: 20, y: 12 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.85, delay: 0.78, ease: STUDIO_EASE }}
                className="absolute -bottom-6 right-3 sm:-right-6 glass-panel rounded-2xl px-4 py-3 border border-[#d4a373]/28 shadow-[0_18px_45px_rgba(0,0,0,0.6)] flex items-center gap-3 z-20"
              >
                <div className="flex items-end gap-[2px] h-5 shrink-0">
                  {[0.45, 0.95, 0.65, 1.0, 0.55].map((h, i) => (
                    <motion.span
                      key={i}
                      className="w-[2.5px] rounded-full bg-[#f0c975]"
                      animate={{ scaleY: [0.35, h, 0.35] }}
                      transition={{
                        duration: 1.3,
                        repeat: Infinity,
                        delay: i * 0.14,
                        ease: "easeInOut",
                      }}
                      style={{ height: "100%", transformOrigin: "bottom" }}
                    />
                  ))}
                </div>
                <div className="leading-tight">
                  <p className="text-[12px] font-semibold text-[#f4f0e8] tracking-wide">
                    G# Bass Flute
                  </p>
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#d4a373] mt-0.5">
                    Acoustic Sessions
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
