"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import {
  STUDIO_EASE,
  SectionHeader,
  SmartYouTubeThumb,
} from "@/components/MotionPrimitives";

interface GalleryItem {
  id: number;
  videoId: string;
  label: string;
  location: string;
}

const MOMENTS: GalleryItem[] = [
  {
    id: 1,
    videoId: "DSFbbSmhEGw",
    label: "Hilltop Flute Duet",
    location: "Acoustic Session • Japan",
  },
  {
    id: 2,
    videoId: "JNMB_by_K_Y",
    label: "Kengun Shrine Reel",
    location: "Kumamoto • Cinematic Short",
  },
  {
    id: 3,
    videoId: "zVte8r6YzeU",
    label: "Outdoor Park Session",
    location: "Japan • Raw Take",
  },
  {
    id: 4,
    videoId: "bqGCAHX4slA",
    label: "Winter Bansuri Practice",
    location: "Tamang Selo • Folk Tune",
  },
];

export default function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight")
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % MOMENTS.length
        );
      if (e.key === "ArrowLeft")
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + MOMENTS.length) % MOMENTS.length
        );
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [activeIndex]);

  const current = activeIndex !== null ? MOMENTS[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[min(92%,80rem)] h-[1px] bg-gradient-to-r from-transparent via-[#f4f0e8]/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="mb-12 sm:mb-14">
          <SectionHeader
            index="04"
            eyebrow="Moments & Sessions"
            title={
              <>
                Behind the{" "}
                <span className="italic font-normal text-gold-gradient">
                  Melody
                </span>
              </>
            }
            description="Frames captured from outdoor flute sessions, rehearsals, and the quiet hours between recordings."
          />
        </div>

        {/* Clean 2x2 / 4-col Widescreen Editorial Strip (Zero Cropped Bars) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {MOMENTS.map((item, i) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(i)}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.7,
                delay: i * 0.08,
                ease: STUDIO_EASE,
              }}
              className={`group text-left flex flex-col focus:outline-none ${
                i % 2 === 1 ? "lg:mt-8" : ""
              }`}
            >
              <div className="relative aspect-[16/10] w-full rounded-[1.25rem] overflow-hidden border border-[#f4f0e8]/10 bg-[#121216] group-hover:border-[#d4a373]/45 transition-colors duration-500 shadow-[0_18px_45px_rgba(0,0,0,0.45)]">
                <SmartYouTubeThumb
                  videoId={item.videoId}
                  alt={item.label}
                  className="w-full h-full object-cover object-center grayscale-[35%] contrast-[1.04] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090b]/70 via-transparent to-transparent" />

                <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#09090b]/60 backdrop-blur-md border border-[#f4f0e8]/15 text-[#f4f0e8] flex items-center justify-center opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300">
                  <Expand className="w-3.5 h-3.5" />
                </span>
              </div>

              <div className="mt-3.5 flex items-start justify-between gap-3 px-0.5">
                <div>
                  <p className="font-display text-[16px] leading-snug text-[#f4f0e8] group-hover:text-[#f0c975] transition-colors">
                    {item.label}
                  </p>
                  <p className="font-mono text-[10.5px] tracking-[0.12em] uppercase text-[#a39e95] mt-1">
                    {item.location}
                  </p>
                </div>
                <span className="font-mono text-[10px] text-[#6f6b64] pt-1 shrink-0">
                  0{i + 1}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {current && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={current.label}
            className="fixed inset-0 z-[80] bg-[#060608]/94 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-8"
          >
            <button
              onClick={() => setActiveIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 w-11 h-11 rounded-full bg-[#121216] border border-[#f4f0e8]/15 text-[#f4f0e8] flex items-center justify-center hover:border-[#d4a373] hover:text-[#f0c975] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex(
                  (activeIndex - 1 + MOMENTS.length) % MOMENTS.length
                );
              }}
              aria-label="Previous moment"
              className="hidden sm:flex absolute left-6 w-11 h-11 rounded-full bg-[#121216] border border-[#f4f0e8]/15 text-[#f4f0e8] items-center justify-center hover:border-[#d4a373] hover:text-[#f0c975] transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.35, ease: STUDIO_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl"
            >
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-[#d4a373]/25 bg-[#101014] shadow-[0_32px_100px_rgba(0,0,0,0.85)]">
                <SmartYouTubeThumb
                  videoId={current.videoId}
                  alt={current.label}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-4 flex items-center justify-between gap-4 px-1">
                <div>
                  <h3 className="font-display text-xl text-[#f4f0e8]">
                    {current.label}
                  </h3>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#d4a373] mt-0.5">
                    {current.location}
                  </p>
                </div>
                <span className="font-mono text-[11px] text-[#a39e95]">
                  0{activeIndex + 1} / 0{MOMENTS.length}
                </span>
              </div>
            </motion.div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((activeIndex + 1) % MOMENTS.length);
              }}
              aria-label="Next moment"
              className="hidden sm:flex absolute right-6 w-11 h-11 rounded-full bg-[#121216] border border-[#f4f0e8]/15 text-[#f4f0e8] items-center justify-center hover:border-[#d4a373] hover:text-[#f0c975] transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
