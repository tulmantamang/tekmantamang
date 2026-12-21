# 🎵 Tekman Tamang — Portfolio Website

**Next-generation animated portfolio** for Tekman Tamang, Japan-based bansuri flutist, digital creator & storyteller.

## ✨ Tech Stack

| Tool | Purpose |
|---|---|
| **Next.js 16** (App Router) | Framework, SSG |
| **React 19** | UI |
| **Tailwind CSS v4** | Styling |
| **Framer Motion** | Animations & micro-interactions |
| **Lucide React** | Icons |
| **TypeScript** | Type safety |

## 🎨 Design Theme — "Nocturnal Acoustic"

- **Background**: Deep obsidian `#0A0A0C`
- **Accent Gold**: `#D4A373` and `#F4C95D`
- **Typography**: Playfair Display (headings) + Plus Jakarta Sans (body)
- Glassmorphism cards, ambient glow gradients, subtle soundwave SVGs

## 🗂️ Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout (fonts, metadata)
│   ├── page.tsx            # Main page (imports all sections)
│   └── globals.css         # Global styles, CSS variables, animations
└── components/
    ├── Navbar.tsx           # Floating navbar with mobile drawer
    ├── HeroSection.tsx      # Hero with soundwave, magnetic buttons, portrait
    ├── StatsBar.tsx         # Animated count-up stats bar
    ├── AboutSection.tsx     # 2-col about with parallax photo grid
    ├── MusicSection.tsx     # Filterable video grid + modal player
    ├── ServicesSection.tsx  # Bento-grid services/collaborations
    ├── GallerySection.tsx   # Masonry photo gallery
    ├── ContactSection.tsx   # Booking form + social sidebar
    ├── Footer.tsx           # Footer with nav links & socials
    └── SocialIcons.tsx      # Custom SVG icons (YouTube, Instagram, Facebook)
```

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Development server (with Turbopack)
npm run dev

# Production build
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📸 Swapping in Real Photos

All image placeholders use styled SVG/gradient backgrounds. To replace them with Tekman's actual photos:

1. Put JPG/WebP files in `public/images/`
2. In each component, replace the `<div style={{ background: "gradient..." }}>` block with:
   ```tsx
   import Image from "next/image";
   <Image src="/images/your-photo.jpg" alt="Description" fill className="object-cover" />
   ```

### Where each placeholder lives

| Placeholder | Component | Description |
|---|---|---|
| Portrait | `HeroSection.tsx` → `PortraitFrame` | Hero right-side portrait |
| 4 collage photos | `AboutSection.tsx` → `PhotoPlaceholder` | About section grid |
| 6 video thumbnails | `MusicSection.tsx` → `VideoThumbnail` | Music showcase |
| 4 gallery photos | `GallerySection.tsx` → `GallerySection` | Photo strip |

## 🎬 Adding Real YouTube Video IDs

In `MusicSection.tsx`, update each video object's `youtubeId` field:

```ts
{
  id: 2,
  title: "Nihita (Flute Cover)",
  youtubeId: "YOUR_VIDEO_ID_HERE",   // ← add this
  youtubeUrl: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID_HERE",
  ...
}
```

## 📬 Contact Form

The form currently simulates submission (1.8s delay → success toast). To wire it up to a real backend:
- **FormSubmit**: Replace the `fetch` mock with `https://formsubmit.co/your@email.com`
- **EmailJS**: Use `emailjs-com` SDK
- **Vercel**: Add a `/api/contact` route handler

## 🌐 Deployment

```bash
# Deploy to Vercel (recommended)
npx vercel --prod

# Or build & serve statically
npm run build && npm start
```

## 📱 Sections

1. **Floating Navbar** — Logo, links, "Book / Collaborate" CTA
2. **Hero** — Staggered text reveal, soundwave SVG, magnetic buttons, portrait frame
3. **Stats Bar** — Count-up animated: 1.83K+ YouTube, 82+ Videos, 1.2K+ Facebook
4. **About** — Parallax photo collage + "Survival Journey" bio + highlight chips
5. **Music & Covers** — Filterable tabs (All / Traditional / Indie / Raw) + video modal
6. **Services** — Bento grid: Live Performances, Studio Flute, Brand Collaborations
7. **Gallery** — Masonry strip of 4 styled photo placeholders
8. **Contact & Booking** — Form with inquiry types + social sidebar
9. **Footer** — Links, socials, copyright

---

*© 2026 Tekman Tamang. Japan, Nepal.*
