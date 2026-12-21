"use client";

const ITEMS = [
  "Tamang Selo Dhun",
  "G# Bass Flute",
  "Japan, Nepal",
  "Survival Journey",
  "Nepali Indie Covers",
  "Raw Acoustic Sessions",
  "Visual Storytelling",
  "Live Performances",
];

export default function MarqueeStrip() {
  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div
      className="marquee-wrapper relative py-4 sm:py-5 border-y border-[#f4f0e8]/[0.07] bg-[#0d0d11]/70 overflow-hidden"
      aria-hidden="true"
    >
      <div className="marquee-track items-center gap-8 sm:gap-12 pr-8 sm:pr-12">
        {repeated.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex items-center gap-8 sm:gap-12 shrink-0"
          >
            <span className="font-display italic text-lg sm:text-xl text-[#f4f0e8]/75 tracking-[0.01em] whitespace-nowrap">
              {item}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#d4a373]/70 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
