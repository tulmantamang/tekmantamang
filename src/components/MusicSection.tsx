"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Play, X } from "lucide-react";
import {
  STUDIO_EASE,
  SectionHeader,
  SmartYouTubeThumb,
  SpotlightCard,
} from "@/components/MotionPrimitives";

type Category =
  | "All"
  | "Traditional & Selo"
  | "Nepali Indie & Pop"
  | "Raw Sessions";

interface Track {
  id: number;
  title: string;
  credit: string;
  category: Exclude<Category, "All">;
  tag: string;
  youtubeId: string;
  featured?: boolean;
}

const TRACKS: Track[] = [
  {
    id: 1,
    title: "Tamang Selo Dhun in Flute",
    credit: "Traditional Folk • Featured YouTube Performance",
    category: "Traditional & Selo",
    tag: "Featured Folk",
    youtubeId: "4NTk_-C8_zY",
    featured: true,
  },
  {
    id: 2,
    title: "Nihita (Flute Cover)",
    credit: "Originally by John Chamling Rai",
    category: "Nepali Indie & Pop",
    tag: "Nepali Indie",
    youtubeId: "50nS2uzJFm8",
  },
  {
    id: 3,
    title: "Timi Nai Hau (Flute Cover)",
    credit: "Originally by Sabin Rai • Raw Acoustic",
    category: "Nepali Indie & Pop",
    tag: "Nepali Classic",
    youtubeId: "zVte8r6YzeU",
  },
  {
    id: 4,
    title: "Gurasai Fulyo (Flute & Ukulele)",
    credit: "Originally by 1974 AD • Karjen & Tekman",
    category: "Nepali Indie & Pop",
    tag: "Duet Session",
    youtubeId: "bKNfDeuXVUw",
  },
  {
    id: 5,
    title: "Tamang Selo Bansuri Dhun",
    credit: "Solo Bamboo Flute Performance",
    category: "Traditional & Selo",
    tag: "Tamang Selo",
    youtubeId: "bqGCAHX4slA",
  },
  {
    id: 6,
    title: "Naruto Main Theme in Flute",
    credit: "Hilltop Acoustic Session with Japanese Sensei",
    category: "Raw Sessions",
    tag: "Raw Session",
    youtubeId: "DSFbbSmhEGw",
  },
];

const CATEGORIES: Category[] = [
  "All",
  "Traditional & Selo",
  "Nepali Indie & Pop",
  "Raw Sessions",
];

function VideoModal({
  track,
  onClose,
}: {
  track: Track;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={track.title}
      className="fixed inset-0 z-[80] bg-[#060608]/92 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-6"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 10 }}
        transition={{ duration: 0.38, ease: STUDIO_EASE }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl rounded-[1.5rem] overflow-hidden border border-[#d4a373]/30 bg-[#101014] shadow-[0_40px_120px_rgba(0,0,0,0.8)]"
      >
        <button
          onClick={onClose}
          aria-label="Close video"
          className="absolute top-3.5 right-3.5 z-20 w-10 h-10 rounded-full bg-[#18181f]/95 border border-[#f4f0e8]/35 text-[#f4f0e8] flex items-center justify-center hover:border-[#f0c975] hover:bg-[#d4a373] hover:text-[#09090b] transition-colors shadow-[0_8px_24px_rgba(0,0,0,0.65)]"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="aspect-video w-full bg-black">
          <iframe
            src={`https://www.youtube.com/embed/${track.youtubeId}?autoplay=1&rel=0`}
            title={track.title}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <div className="px-5 sm:px-7 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#f4f0e8]/[0.07]">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#d4a373]">
              {track.tag}
            </p>
            <h3 className="font-display text-xl sm:text-2xl text-[#f4f0e8] mt-1">
              {track.title}
            </h3>
            <p className="text-[13px] text-[#a39e95] mt-0.5">{track.credit}</p>
          </div>

          <a
            href={`https://www.youtube.com/watch?v=${track.youtubeId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#f4f0e8] text-[#09090b] text-[12.5px] font-semibold hover:bg-[#f0c975] transition-colors shrink-0"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Open on YouTube</span>
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function MusicSection() {
  const [active, setActive] = useState<Category>("All");
  const [selected, setSelected] = useState<Track | null>(null);

  const filtered =
    active === "All" ? TRACKS : TRACKS.filter((t) => t.category === active);

  return (
    <section
      id="music"
      className="relative py-24 sm:py-32 lg:py-36 overflow-hidden"
    >
      {/* Top subtle section hairline */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[min(92%,80rem)] h-[1px] bg-gradient-to-r from-transparent via-[#f4f0e8]/10 to-transparent" />

      {/* Warm right spotlight wash */}
      <div
        className="absolute top-1/4 right-[-10%] w-[560px] h-[560px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(212,163,115,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header + Filter Controls Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-14">
          <SectionHeader
            index="02"
            eyebrow="Music & Covers"
            title={
              <>
                Featured{" "}
                <span className="italic font-normal text-gold-gradient">
                  Repertoire
                </span>
              </>
            }
            description="Selected bansuri performances spanning traditional Tamang Selo folk, contemporary Nepali indie favorites, and intimate raw acoustic takes."
          />

          <LayoutGroup>
            <div
              role="tablist"
              aria-label="Filter performances by category"
              className="flex flex-wrap gap-1.5 p-1.5 rounded-full bg-[#121217]/90 border border-[#f4f0e8]/[0.08] w-fit"
            >
              {CATEGORIES.map((cat) => {
                const isSelected = active === cat;
                return (
                  <button
                    key={cat}
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActive(cat)}
                    className={`relative px-4 py-2 rounded-full text-[12.5px] font-medium transition-colors duration-300 whitespace-nowrap ${
                      isSelected
                        ? "text-[#09090b]"
                        : "text-[#a39e95] hover:text-[#f4f0e8]"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="music-filter-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[#d4a373] to-[#f0c975]"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </div>

        {/* Video Cards Grid */}
        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((track, idx) => (
              <motion.article
                key={track.id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(idx * 0.05, 0.2),
                  ease: STUDIO_EASE,
                }}
              >
                <SpotlightCard
                  onClick={() => setSelected(track)}
                  className="group h-full flex flex-col rounded-[1.35rem] bg-[#111115]/90 border border-[#f4f0e8]/[0.08] hover:border-[#d4a373]/40 transition-all duration-500 cursor-pointer shadow-[0_14px_40px_rgba(0,0,0,0.4)] hover:-translate-y-1.5"
                >
                  {/* 16:9 Crisp Thumbnail */}
                  <div className="relative aspect-video w-full overflow-hidden bg-[#16161c]">
                    <SmartYouTubeThumb
                      videoId={track.youtubeId}
                      alt={track.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111115] via-[#09090b]/15 to-transparent opacity-85" />

                    {/* Centered Glass Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#09090b]/55 backdrop-blur-md border border-[#f4f0e8]/25 text-[#f4f0e8] flex items-center justify-center group-hover:bg-[#f0c975] group-hover:border-[#f0c975] group-hover:text-[#09090b] group-hover:scale-110 transition-all duration-300 shadow-[0_12px_32px_rgba(0,0,0,0.45)]">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </span>
                    </div>

                    {/* Bottom-left Tag Pill (keeps performer face clear) */}
                    <div className="absolute bottom-3 left-3.5 flex items-center gap-2 z-10">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#09090b]/78 backdrop-blur-md border border-[#f4f0e8]/14 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#e8d5b7]">
                        {track.featured && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#f0c975] animate-pulse" />
                        )}
                        {track.tag}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="relative z-10 p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
                    <div>
                      <h3 className="font-display text-[1.22rem] leading-snug text-[#f4f0e8] group-hover:text-[#f0c975] transition-colors duration-300">
                        {track.title}
                      </h3>
                      <p className="mt-1.5 text-[13px] text-[#a39e95] leading-relaxed">
                        {track.credit}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#f4f0e8]/[0.06] flex items-center justify-between text-[12px]">
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#d4a373]">
                        Play Preview
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#a39e95] group-hover:text-[#f0c975] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Channel Footer CTA */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7, ease: STUDIO_EASE }}
          className="mt-12 sm:mt-14 flex flex-col sm:flex-row items-center justify-between gap-5 rounded-2xl px-6 py-5 border border-[#f4f0e8]/[0.08] bg-[#101014]/70"
        >
          <p className="text-[14.5px] text-[#a39e95] text-center sm:text-left">
            Explore the full archive of{" "}
            <span className="text-[#f4f0e8] font-medium">
              82+ bansuri covers, folk tunes, and travel vlogs
            </span>{" "}
            on YouTube.
          </p>
          <a
            href="https://www.youtube.com/@tekmantamang"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#d4a373]/40 bg-[#d4a373]/10 text-[#f0c975] text-[13px] font-medium hover:bg-[#d4a373] hover:text-[#09090b] transition-all duration-300 shrink-0"
          >
            <span>Visit @tekmantamang</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <VideoModal track={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
