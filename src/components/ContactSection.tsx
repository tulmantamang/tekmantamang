"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Clock,
  MapPin,
  Send,
  Sparkles,
} from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  YoutubeIcon,
} from "@/components/SocialIcons";
import {
  STUDIO_EASE,
  SectionHeader,
  SpotlightCard,
} from "@/components/MotionPrimitives";

type FormState = "idle" | "sending" | "success";

const INQUIRY_TYPES = [
  "Live Event Performance",
  "Studio Flute Recording",
  "Brand Sponsorship",
  "General Message",
];

const SOCIALS = [
  {
    icon: YoutubeIcon,
    label: "YouTube",
    handle: "@tekmantamang",
    url: "https://www.youtube.com/@tekmantamang",
    meta: "1.83K+ Subscribers",
    hoverColor: "#ff4444",
  },
  {
    icon: InstagramIcon,
    label: "Instagram",
    handle: "@tekman.tamang",
    url: "https://www.instagram.com/tekman.tamang/",
    meta: "Reels & Stories",
    hoverColor: "#f472b6",
  },
  {
    icon: FacebookIcon,
    label: "Facebook",
    handle: "@tekman.tamang.391",
    url: "https://www.facebook.com/tekman.tamang.391/",
    meta: "1.2K+ Followers",
    hoverColor: "#60a5fa",
  },
];

export default function ContactSection() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [toast, setToast] = useState(false);
  const [form, setForm] = useState({
    name: "",
    contact: "",
    inquiryType: "Live Event Performance",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("sending");
    await new Promise((r) => setTimeout(r, 1200));
    setFormState("success");
    setToast(true);
    setTimeout(() => setToast(false), 4500);
  };

  const resetForm = () => {
    setFormState("idle");
    setForm({
      name: "",
      contact: "",
      inquiryType: "Live Event Performance",
      message: "",
    });
  };

  const fieldClasses =
    "w-full rounded-xl bg-[#0b0b0e] border border-[#f4f0e8]/12 px-4 py-3.5 text-[14px] text-[#f4f0e8] placeholder-[#6f6b64] focus:outline-none focus:border-[#d4a373]/70 focus:ring-2 focus:ring-[#d4a373]/15 transition-all duration-300";

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 lg:py-36 overflow-hidden"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[min(92%,80rem)] h-[1px] bg-gradient-to-r from-transparent via-[#f4f0e8]/10 to-transparent" />

      {/* Warm atmospheric wash */}
      <div
        className="absolute bottom-[-15%] right-[-8%] w-[560px] h-[560px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(212,163,115,0.12) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="mb-12 sm:mb-14">
          <SectionHeader
            index="05"
            eyebrow="Booking & Contact"
            title={
              <>
                Let&apos;s Create Something{" "}
                <span className="italic font-normal text-gold-gradient">
                  Soulful
                </span>
              </>
            }
            description="Available for live acoustic performances, studio bansuri sessions, and creative collaborations across Nepal and remotely worldwide."
          />
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT — Interactive Booking Form (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.8, ease: STUDIO_EASE }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="rounded-[1.6rem] p-6 sm:p-9 glass-panel border border-[#f4f0e8]/[0.09]">
              <div className="relative z-10">
                <AnimatePresence mode="wait">
                  {formState === "success" ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.45, ease: STUDIO_EASE }}
                      className="py-14 flex flex-col items-center text-center"
                    >
                      <div className="w-16 h-16 rounded-full bg-[#d4a373]/15 border border-[#d4a373]/35 flex items-center justify-center mb-6">
                        <svg
                          viewBox="0 0 28 28"
                          fill="none"
                          className="w-8 h-8 text-[#f0c975]"
                        >
                          <motion.path
                            d="M6 14.5L11.5 20L22 8.5"
                            stroke="currentColor"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.65, ease: STUDIO_EASE }}
                          />
                        </svg>
                      </div>

                      <h3 className="font-display text-3xl text-[#f4f0e8]">
                        Message Received
                      </h3>
                      <p className="mt-3 text-[15px] text-[#a39e95] max-w-sm leading-relaxed">
                        Thank you,{" "}
                        <span className="text-[#f4f0e8] font-medium">
                          {form.name || "friend"}
                        </span>
                        . Your inquiry regarding{" "}
                        <span className="text-[#d4a373]">
                          {form.inquiryType}
                        </span>{" "}
                        is ready—Tekman usually responds within 24–48 hours.
                      </p>

                      <button
                        type="button"
                        onClick={resetForm}
                        className="mt-8 px-6 py-2.5 rounded-full border border-[#f4f0e8]/18 text-[13px] font-medium text-[#f4f0e8] hover:border-[#d4a373] hover:text-[#f0c975] transition-colors"
                      >
                        Send Another Message
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      onSubmit={handleSubmit}
                      className="space-y-5"
                    >
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="name"
                            className="block font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#a39e95] mb-2"
                          >
                            Name
                          </label>
                          <input
                            id="name"
                            name="name"
                            type="text"
                            required
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Your full name"
                            className={fieldClasses}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-info"
                            className="block font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#a39e95] mb-2"
                          >
                            Email / WhatsApp
                          </label>
                          <input
                            id="contact-info"
                            name="contact"
                            type="text"
                            required
                            value={form.contact}
                            onChange={handleChange}
                            placeholder="you@email.com or +977..."
                            className={fieldClasses}
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="inquiryType"
                          className="block font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#a39e95] mb-2"
                        >
                          Inquiry Type
                        </label>
                        <select
                          id="inquiryType"
                          name="inquiryType"
                          value={form.inquiryType}
                          onChange={handleChange}
                          className={`${fieldClasses} appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23d4a373' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")] bg-no-repeat bg-[right_1rem_center] pr-10`}
                        >
                          {INQUIRY_TYPES.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="message"
                          className="block font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#a39e95] mb-2"
                        >
                          Message
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          required
                          rows={5}
                          value={form.message}
                          onChange={handleChange}
                          placeholder="Share details about your event date, recording project, or collaboration idea..."
                          className={`${fieldClasses} resize-none`}
                        />
                      </div>

                      <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <p className="text-[12px] text-[#6f6b64]">
                          Direct bookings &amp; studio inquiries welcomed.
                        </p>

                        <motion.button
                          type="submit"
                          disabled={formState === "sending"}
                          whileTap={{ scale: 0.97 }}
                          className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#d4a373] via-[#e4ba82] to-[#f0c975] text-[#09090b] text-[13.5px] font-semibold tracking-[0.01em] shadow-[0_12px_36px_rgba(212,163,115,0.28)] hover:shadow-[0_16px_46px_rgba(240,201,117,0.42)] transition-all disabled:opacity-70 shrink-0"
                        >
                          {formState === "sending" ? (
                            <>
                              <motion.span
                                animate={{ rotate: 360 }}
                                transition={{
                                  duration: 0.9,
                                  repeat: Infinity,
                                  ease: "linear",
                                }}
                                className="w-4 h-4 rounded-full border-2 border-[#09090b]/30 border-t-[#09090b]"
                              />
                              <span>Sending...</span>
                            </>
                          ) : (
                            <>
                              <Send className="w-4 h-4" />
                              <span>Send Inquiry</span>
                            </>
                          )}
                        </motion.button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* RIGHT — Direct Channels & Details (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.8, delay: 0.12, ease: STUDIO_EASE }}
            className="lg:col-span-5 space-y-4"
          >
            {/* Availability Meta */}
            <div className="rounded-[1.35rem] p-6 glass-panel border border-[#f4f0e8]/[0.08] space-y-5">
              <div className="flex items-start gap-4">
                <span className="w-10 h-10 rounded-xl bg-[#d4a373]/12 border border-[#d4a373]/25 flex items-center justify-center text-[#d4a373] shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[14px] font-medium text-[#f4f0e8]">
                    Japan, Nepal
                  </p>
                  <p className="text-[13px] text-[#a39e95] mt-0.5">
                    Available for local events &amp; remote flute sessions
                  </p>
                </div>
              </div>

              <div className="h-[1px] bg-[#f4f0e8]/[0.06]" />

              <div className="flex items-start gap-4">
                <span className="w-10 h-10 rounded-xl bg-[#d4a373]/12 border border-[#d4a373]/25 flex items-center justify-center text-[#d4a373] shrink-0">
                  <Clock className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[14px] font-medium text-[#f4f0e8]">
                    Response Time
                  </p>
                  <p className="text-[13px] text-[#a39e95] mt-0.5">
                    Typically within 24–48 hours
                  </p>
                </div>
              </div>
            </div>

            {/* Social Cards */}
            <div className="space-y-3">
              {SOCIALS.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.25 }}
                    className="group flex items-center justify-between gap-4 rounded-2xl p-4 sm:p-5 glass-panel border border-[#f4f0e8]/[0.08] hover:border-[#d4a373]/40 transition-colors"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span
                        className="w-11 h-11 rounded-xl bg-[#f4f0e8]/[0.04] border border-[#f4f0e8]/[0.08] flex items-center justify-center text-[#e8d5b7] group-hover:border-[#d4a373]/40 transition-colors shrink-0"
                        style={{ color: undefined }}
                      >
                        <Icon className="w-4 h-4 group-hover:scale-110 transition-transform" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[14px] font-medium text-[#f4f0e8] group-hover:text-[#f0c975] transition-colors">
                          {social.label}
                        </p>
                        <p className="font-mono text-[11px] text-[#a39e95] truncate mt-0.5">
                          {social.handle} • {social.meta}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#6f6b64] group-hover:text-[#f0c975] shrink-0 transition-colors" />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Confirmation Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.35, ease: STUDIO_EASE }}
            className="fixed bottom-6 right-6 z-[85] glass-panel border border-[#d4a373]/40 rounded-2xl px-5 py-3.5 shadow-[0_18px_50px_rgba(0,0,0,0.65)] flex items-center gap-3"
          >
            <Sparkles className="w-4 h-4 text-[#f0c975]" />
            <p className="text-[13px] font-medium text-[#f4f0e8]">
              Inquiry submitted — Tekman will be in touch soon.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
