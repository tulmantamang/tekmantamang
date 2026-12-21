"use client";

import { MotionConfig } from "framer-motion";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MarqueeStrip from "@/components/MarqueeStrip";
import StatsBar from "@/components/StatsBar";
import AboutSection from "@/components/AboutSection";
import MusicSection from "@/components/MusicSection";
import ServicesSection from "@/components/ServicesSection";
import GallerySection from "@/components/GallerySection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { ScrollProgressBar } from "@/components/MotionPrimitives";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgressBar />
      <Navbar />
      <main className="relative">
        <HeroSection />
        <MarqueeStrip />
        <StatsBar />
        <AboutSection />
        <MusicSection />
        <ServicesSection />
        <GallerySection />
        <ContactSection />
      </main>
      <Footer />
    </MotionConfig>
  );
}
