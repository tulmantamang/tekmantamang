import type { Metadata } from "next";
import {
  Playfair_Display,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tekman Tamang — Bansuri Flutist & Visual Storyteller",
  description:
    "Japan-based bansuri flutist, digital creator, and storyteller blending traditional Tamang Selo rhythms, modern Nepali indie covers, and raw acoustic sessions.",
  keywords: [
    "Tekman Tamang",
    "bansuri",
    "flutist",
    "Japan",
    "Nepal",
    "Tamang Selo",
    "flute cover",
    "G# bass flute",
  ],
  openGraph: {
    title: "Tekman Tamang — Bansuri Flutist & Visual Storyteller",
    description:
      "Soulful Bansuri Melodies & Visual Storytelling from Japan, Nepal.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`dark ${playfair.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#09090b] text-[#f4f0e8] antialiased overflow-x-hidden">
        <div className="film-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
