"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  STUDIO_EASE,
  SectionHeader,
} from "@/components/MotionPrimitives";

const CHIPS = [
  "Bansuri & G# Bass Flute",
  "Tamang Selo Folk",
  "KU City College Alumnus",
  "Visual Storytelling",
];

export default function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const mainPhotoY = useTransform(scrollYProgress, [0, 1], [32, -32]);
  const overlapPhotoY = useTransform(scrollYProgress, [0, 1], [-24, 40]);

  return (
    <section
      ref={ref}
      id="about"
      className="relative py-24 sm:py-32 lg:py-36 overflow-hidden"
    >
      {/* Subtle warm side ambient wash */}
      <div
        className="absolute top-1/3 left-[-12%] w-[520px] h-[520px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(212,163,115,0.09) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-14 lg:gap-12 items-center">
          {/* LEFT — Curated Overlapping Photo Collage (Saved Photos #2 & #3) */}
          <div className="lg:col-span-6 relative pb-20 sm:pb-24 lg:pb-16">
            {/* Primary Himalayan Landscape (Saved Photo #2) */}
            <motion.div
              style={{ y: mainPhotoY }}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.9, ease: STUDIO_EASE }}
              className="relative w-[94%] sm:w-[88%] aspect-[4/3] rounded-[1.5rem] overflow-hidden border border-[#f4f0e8]/12 bg-[#111114] shadow-[0_30px_80px_rgba(0,0,0,0.6)] group"
            >
              <Image
                src="/images/tekman-himalayas.jpg"
                alt="Tekman Tamang in front of the snow-capped Himalayas in Nepal"
                fill
                sizes="(max-width: 1024px) 94vw, 45vw"
                className="object-cover object-[35%_center] group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090b]/80 via-transparent to-[#09090b]/15" />
              <div className="absolute top-4 left-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#f4f0e8]/90 px-2.5 py-1 rounded-full bg-[#09090b]/45 backdrop-blur-md border border-[#f4f0e8]/12">
                  Himalayan Horizon, Nepal
                </span>
              </div>
            </motion.div>

            {/* Offset Suspension Bridge Portrait (Saved Photo #3) */}
            <motion.div
              style={{ y: overlapPhotoY }}
              initial={{ opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.95, delay: 0.14, ease: STUDIO_EASE }}
              className="absolute right-0 -bottom-2 sm:bottom-0 w-[44%] sm:w-[39%] aspect-[3/4] rounded-[1.35rem] overflow-hidden border-[3px] border-[#09090b] ring-1 ring-[#d4a373]/30 bg-[#111114] shadow-[0_28px_70px_rgba(0,0,0,0.72)] group"
            >
              <Image
                src="/images/tekman-bridge.jpg"
                alt="Tekman Tamang sitting on a suspension bridge surrounded by forest"
                fill
                sizes="(max-width: 1024px) 48vw, 24vw"
                className="object-cover object-[50%_58%] group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090b]/80 via-transparent to-transparent" />
              <div className="absolute bottom-3.5 left-4 right-4">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#d4a373]">
                  On The Road
                </p>
                <p className="font-display italic text-[14px] sm:text-[15px] text-[#f4f0e8] leading-tight mt-0.5">
                  Suspension Bridge
                </p>
              </div>
            </motion.div>

            {/* Decorative subtle vertical coordinate note */}
            <div className="hidden sm:flex items-center gap-2 mt-6 pl-1">
              <span className="w-6 h-[1px] bg-[#d4a373]/40" />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#6f6b64]">
                Roots • Rhythm • Resilience
              </span>
            </div>
          </div>

          {/* RIGHT — Story & Identity */}
          <div className="lg:col-span-6 lg:pl-6">
            <SectionHeader
              index="01"
              eyebrow="About The Artist"
              title={
                <>
                  From Japan Roots to{" "}
                  <span className="italic font-normal text-gold-gradient">
                    Soulful Bansuri
                  </span>{" "}
                  Storytelling
                </>
              }
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.8, delay: 0.15, ease: STUDIO_EASE }}
              className="mt-7 space-y-5 text-[15.5px] leading-[1.8] text-[#a39e95]"
            >
              <p>
                Based in Japan, Tekman Tamang is a self-driven flutist and
                digital content creator sharing heartfelt music and everyday
                stories with a growing online community. An alumnus of{" "}
                <span className="text-[#f4f0e8] font-medium">
                  KU City College
                </span>
                , Tekman combines traditional Nepali bansuri sounds—like{" "}
                <span className="text-[#f4f0e8] font-medium">
                  Tamang Selo Dhun
                </span>
                —with modern acoustic covers of contemporary Nepali indie and
                pop favorites.
              </p>
              <p>
                Guided by his channel theme,{" "}
                <span className="text-[#d4a373] font-medium">
                  &ldquo;Survival Journey,&rdquo;
                </span>{" "}
                he brings authenticity, warmth, and cultural pride to every
                video, reel, and live performance.
              </p>
            </motion.div>

            {/* Editorial Motto Quote Block */}
            <motion.blockquote
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.8, delay: 0.25, ease: STUDIO_EASE }}
              className="mt-8 pl-5 py-1 border-l-2 border-[#d4a373]/70"
            >
              <p className="font-display italic text-xl sm:text-[1.35rem] text-[#f4f0e8] leading-snug">
                &ldquo;Spider-Man, Superman, Batman — But in Real Life:{" "}
                <span className="text-gold-gradient not-italic font-semibold">
                  Tek-Man.
                </span>
                &rdquo;
              </p>
              <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#a39e95]">
                Channel Motto • Survival Journey
              </div>
            </motion.blockquote>

            {/* Highlight Chips */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.75, delay: 0.34, ease: STUDIO_EASE }}
              className="mt-9 flex flex-wrap gap-2.5"
            >
              {CHIPS.map((chip) => (
                <span
                  key={chip}
                  className="px-4 py-2 rounded-full text-[12px] font-medium tracking-[0.02em] border border-[#d4a373]/25 bg-[#d4a373]/[0.06] text-[#e8d5b7] hover:border-[#f0c975]/55 hover:bg-[#d4a373]/[0.12] transition-colors duration-300"
                >
                  {chip}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
