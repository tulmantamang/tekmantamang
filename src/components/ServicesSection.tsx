"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mic2, Music4, Sparkles } from "lucide-react";
import {
  MagneticButton,
  STUDIO_EASE,
  SectionHeader,
  SpotlightCard,
} from "@/components/MotionPrimitives";

export default function ServicesSection() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="services"
      className="relative py-24 sm:py-32 lg:py-36 overflow-hidden"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[min(92%,80rem)] h-[1px] bg-gradient-to-r from-transparent via-[#f4f0e8]/10 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <SectionHeader
            index="03"
            eyebrow="Services & Collaborations"
            title={
              <>
                Work &amp; Collaborate{" "}
                <span className="italic font-normal text-gold-gradient">
                  With Tekman
                </span>
              </>
            }
            description="Bringing soulful bamboo flute texture and authentic storytelling to live stages, studio recordings, and creative campaigns."
          />

          <MagneticButton
            onClick={scrollToContact}
            className="hidden lg:inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#f4f0e8] text-[#09090b] text-[13px] font-semibold hover:bg-[#f0c975] transition-colors shrink-0"
          >
            <span>Start an Inquiry</span>
            <ArrowUpRight className="w-4 h-4" />
          </MagneticButton>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          {/* Card 1 — Featured Live Acoustic Performances (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.75, ease: STUDIO_EASE }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="group h-full min-h-[300px] rounded-[1.5rem] p-7 sm:p-9 glass-panel border border-[#f4f0e8]/[0.08] hover:border-[#d4a373]/40 transition-all duration-500 flex flex-col justify-between">
              {/* Subtle concentric sound ripple artwork */}
              <svg
                viewBox="0 0 320 320"
                fill="none"
                aria-hidden="true"
                className="absolute -right-20 -bottom-20 w-72 h-72 opacity-20 group-hover:opacity-35 group-hover:scale-105 transition-all duration-700 pointer-events-none"
              >
                {[56, 92, 128, 160].map((r) => (
                  <circle
                    key={r}
                    cx="160"
                    cy="160"
                    r={r}
                    stroke="#d4a373"
                    strokeWidth="0.9"
                  />
                ))}
              </svg>

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-8">
                  <span className="w-12 h-12 rounded-2xl bg-[#d4a373]/12 border border-[#d4a373]/25 flex items-center justify-center text-[#f0c975]">
                    <Mic2 className="w-5 h-5" strokeWidth={1.6} />
                  </span>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#d4a373]">
                    01 / Live Sets
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl text-[#f4f0e8] leading-tight group-hover:text-[#f0c975] transition-colors">
                  Live Acoustic Performances
                </h3>
                <p className="mt-3.5 text-[15px] leading-[1.75] text-[#a39e95] max-w-lg">
                  Solo bansuri sets for cultural programs, cafes, private
                  gatherings, and local events in Japan—curated to bring
                  intimate warmth and Nepali heritage to every stage.
                </p>
              </div>

              <div className="relative z-10 mt-8 pt-6 border-t border-[#f4f0e8]/[0.07] flex flex-wrap items-center justify-between gap-3 min-h-[56px]">
                <div className="flex flex-wrap gap-2">
                  {["Cultural Programs", "Cafes", "Private Gatherings"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-[11px] font-medium border border-[#f4f0e8]/12 text-[#a39e95] bg-[#f4f0e8]/[0.02]"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
                <button
                  onClick={scrollToContact}
                  className="ml-auto inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#d4a373] hover:text-[#f0c975] transition-colors shrink-0 whitespace-nowrap"
                >
                  <span>Book a Set</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Card 2 — Studio & Session Flute (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.75, delay: 0.1, ease: STUDIO_EASE }}
            className="lg:col-span-5"
          >
            <SpotlightCard className="group h-full min-h-[300px] rounded-[1.5rem] p-7 sm:p-9 glass-panel border border-[#f4f0e8]/[0.08] hover:border-[#d4a373]/40 transition-all duration-500 flex flex-col justify-between">
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-8">
                  <span className="w-12 h-12 rounded-2xl bg-[#d4a373]/12 border border-[#d4a373]/25 flex items-center justify-center text-[#f0c975]">
                    <Music4 className="w-5 h-5" strokeWidth={1.6} />
                  </span>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#d4a373]">
                    02 / Studio
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl text-[#f4f0e8] leading-tight group-hover:text-[#f0c975] transition-colors">
                  Studio &amp; Session Flute
                </h3>
                <p className="mt-3.5 text-[15px] leading-[1.75] text-[#a39e95]">
                  Custom flute tracks and melodic layers for independent Nepali
                  artists, film BGMs, and music producers seeking authentic
                  acoustic texture.
                </p>
              </div>

              <div className="relative z-10 mt-8 pt-6 border-t border-[#f4f0e8]/[0.07] flex flex-wrap items-center justify-between gap-3 min-h-[56px]">
                <div className="flex flex-wrap gap-2">
                  {["Film BGMs", "Indie", "Stems"].map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-[11px] font-medium border border-[#f4f0e8]/12 text-[#a39e95] bg-[#f4f0e8]/[0.02]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <button
                  onClick={scrollToContact}
                  className="ml-auto inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#d4a373] hover:text-[#f0c975] transition-colors shrink-0 whitespace-nowrap"
                >
                  <span>Request a Track</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Card 3 — Wide Horizontal Brand & Creator Collaborations (12 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.75, delay: 0.16, ease: STUDIO_EASE }}
            className="lg:col-span-12"
          >
            <SpotlightCard className="group rounded-[1.5rem] p-7 sm:p-9 lg:p-10 border border-[#d4a373]/24 bg-gradient-to-br from-[#17130e]/95 via-[#111115]/95 to-[#0e0e12]/95 hover:border-[#f0c975]/50 transition-all duration-500 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center gap-6 max-w-2xl">
                <span className="w-14 h-14 rounded-2xl bg-[#d4a373]/15 border border-[#d4a373]/30 flex items-center justify-center text-[#f0c975] shrink-0">
                  <Sparkles className="w-6 h-6" strokeWidth={1.6} />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#d4a373] mb-1.5">
                    03 / Digital Partnerships
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl text-[#f4f0e8] leading-tight group-hover:text-[#f0c975] transition-colors">
                    Brand &amp; Creator Collaborations
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.7] text-[#a39e95]">
                    Sponsored reels, music challenges, and authentic digital
                    storytelling across YouTube, Facebook, and Instagram.
                  </p>
                </div>
              </div>

              <div className="relative z-10 flex flex-wrap items-center gap-3 shrink-0">
                {["YouTube", "Instagram", "Facebook"].map((platform) => (
                  <span
                    key={platform}
                    className="px-3.5 py-1.5 rounded-full text-[11.5px] font-mono tracking-[0.08em] uppercase border border-[#d4a373]/25 text-[#e8d5b7] bg-[#d4a373]/[0.07]"
                  >
                    {platform}
                  </span>
                ))}
                <MagneticButton
                  onClick={scrollToContact}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#d4a373] to-[#f0c975] text-[#09090b] text-[13px] font-semibold shadow-[0_10px_30px_rgba(212,163,115,0.25)]"
                >
                  <span>Collaborate</span>
                  <ArrowUpRight className="w-4 h-4" />
                </MagneticButton>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
