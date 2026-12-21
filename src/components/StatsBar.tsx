"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Film, Users } from "lucide-react";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/SocialIcons";
import { STUDIO_EASE } from "@/components/MotionPrimitives";

interface StatItem {
  icon: React.ComponentType<{ className?: string }>;
  target: number;
  format: (n: number) => string;
  label: string;
  sub: string;
}

const STATS: StatItem[] = [
  {
    icon: YoutubeIcon,
    target: 1830,
    format: (n) => `${(n / 1000).toFixed(2)}K+`,
    label: "YouTube Subscribers",
    sub: "@tekmantamang",
  },
  {
    icon: Film,
    target: 82,
    format: (n) => `${Math.round(n)}+`,
    label: "Published Videos",
    sub: "Covers & Raw Sessions",
  },
  {
    icon: FacebookIcon,
    target: 1200,
    format: (n) => `${(n / 1000).toFixed(1)}K+`,
    label: "Facebook Followers",
    sub: "@tekman.tamang.391",
  },
  {
    icon: InstagramIcon,
    target: 350,
    format: (n) => `${Math.round(n)}+`,
    label: "Instagram Followers",
    sub: "@tekman.tamang",
  },
];

function AnimatedCounter({
  target,
  format,
}: {
  target: number;
  format: (n: number) => string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let rafId = 0;
    const start = performance.now();
    const duration = 1600;

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(target * eased);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setVal(target);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target]);

  return (
    <span
      ref={ref}
      className="font-display text-4xl sm:text-[2.6rem] font-medium tracking-[-0.02em] text-gold-gradient tabular-nums leading-none"
    >
      {inView ? format(val) : format(0)}
    </span>
  );
}

export default function StatsBar() {
  return (
    <section
      aria-label="Community reach"
      className="relative py-14 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {STATS.map((stat, i) => {
            const Icon = stat.icon ?? Users;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.08,
                  ease: STUDIO_EASE,
                }}
                whileHover={{ y: -4 }}
                className="group relative rounded-2xl p-6 sm:p-7 glass-panel border border-[#f4f0e8]/[0.07] hover:border-[#d4a373]/35 transition-colors duration-300 overflow-hidden"
              >
                {/* Bottom hover sweep line */}
                <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#d4a373] to-[#f0c975] group-hover:w-full transition-all duration-500 ease-out" />

                <div className="flex items-start justify-between mb-5">
                  <span className="w-10 h-10 rounded-xl bg-[#d4a373]/[0.09] border border-[#d4a373]/20 flex items-center justify-center text-[#d4a373] group-hover:bg-[#d4a373]/18 transition-colors">
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#6f6b64]">
                    0{i + 1}
                  </span>
                </div>

                <AnimatedCounter target={stat.target} format={stat.format} />

                <p className="mt-2.5 text-[14px] font-medium text-[#f4f0e8]">
                  {stat.label}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-[#a39e95]">
                  {stat.sub}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
