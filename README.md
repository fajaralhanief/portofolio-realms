# Fajar — ArenaNet Living Concept-Art Portfolio (`portofolio-realms`)

An interactive software engineering portfolio for **Muhammad Fajar Alhanief, S.Kom**, inspired by **ArenaNet / Guild Wars 2 Living Concept Art**. Built with Next.js App Router, GSAP `ScrollTrigger` + `SplitText`, Lenis smooth scrolling, an HTML5 `<canvas>` ecological flock, 100% locally stored concept art, and a zero-dependency Web Audio API studio soundscape engine.

> **CODE IS ARCHITECTURE. I BRING SYSTEMS TO LIFE.**  
> Fullstack Software Engineer — Enterprise Billing, Logistics & API Architecture (`4+ Years Professional Experience` · Indonesia)

---

## Key Features

- **Z-Axis 3D Depth Scroll Portal ("Dive Into The Painting")**:
  - **Desktop (`>= 1024px`)**: Pinned `ScrollTrigger` camera tunnel (`+=520%`) using GPU-composited transforms (`scale`, `translate3d`, `opacity`) with dedicated dwell zones at each Realm's `scale: 1.0` focal point, foreground ink-arch parting, 2.5D pointer parallax on Realm 00, and a 1-click **Depth Compass HUD** (`00m` → `1,200m` → `2,400m` → `3,600m`).
  - **Mobile & Reduced Motion**: Graceful vertical concept-art chapters with full interactive simulators and zero horizontal overflow.
- **100% Local Concept Art (`public/art/`)**:
  - All 6 illustrations (`gate-sanctuary-fg.png`, `realm0-architect-vista.png`, `realm1-samudera-harbor.png`, `realm2-shapeup-citadel.png`, `realm3-bosnet-arteries.png`, `paint-headline-texture.png`) are stored locally on disk and composited over `#FFFFFF` with `mix-blend-mode: multiply` and radial edge feathering.
- **Adaptive Web Audio Studio Soundscape & SFX (`src/lib/soundEngine.ts`)**:
  - Browser autoplay-compliant Preloader Sound Gate (`ENTER WORLD WITH SOUND ♪` vs `ENTER SILENTLY`) + persistent 4-bar equalizer & volume control in the `#0B0C10` navbar.
  - Realm-adaptive harmonic pads & pentatonic harp/celesta shimmers that crossfade across realms, plus tactile micro-SFX for portals, pins, sliders, and email copy, and automatic suspend/resume on `document.visibilitychange`.
  - Optional support for a local `/audio/custom-theme.mp3` file checked via `/api/audio-check`.
- **Living Flock Canvas (`src/components/ui/LivingFlockCanvas.tsx`)**:
  - 60fps HTML5 `<canvas>` rendering fluttering butterflies, soaring ink-silhouette birds, and drifting paint embers that react to cursor velocity and surge radially during Z-axis scroll dives (auto-paused when off-screen via `IntersectionObserver`).
- **Interactive Enterprise Simulators & Spatial Blueprints**:
  - **Realm 01 — Samudera Indonesia Group (PT Praweda Sarana Informatika)**: Live Container Detention & Freetime Simulator (`1–20d` slider, `20ft`/`40ft` toggle, `5d` freetime rule, SQL join pipeline, and JasperReports invoice status).
  - **Realm 02 — PT Shape Up Indonesia**: Citadel Gateway Switcher (`GraphQL Query`, `REST API`, `NestJS Service`) across HRIS, CMS, and corporate platforms.
  - **Realm 03 — PT Bosnet Distribution Indonesia**: Supply-Chain Cycle Trigger (`Procure-to-Pay` → `.NET Core Engine` → `Order-to-Cash`) with Postman verification telemetry.
  - **Spatial Pins & Slide-Over Blueprint Drawer**: 4 clickable architectural nodes per realm and full case-study drawer (`RealmBlueprintDrawer`).
- **Editorial Sanctum**:
  - Scroll-scrubbed `SplitText` Engineering Philosophy (`#philosophy`), filterable Technical Arsenal (`#arsenal`) mapped to real organizations, scroll-drawn Career & Education Trajectory (`#trajectory` covering 5 milestones down to PT Biofarma and Telkom University `GPA: 3.49 / 4.00`), and Studio Handshake Footer (`#contact`) with 1-click email copy chime.

---

## Tech Stack

- **Framework**: Next.js `16.4.6` (App Router, Turbopack, React `19.3.0`, TypeScript)
- **Styling**: Tailwind CSS `v4`, `clsx`, `tailwind-merge`
- **Typography**: `Cinzel`, `Barlow Condensed`, `Plus Jakarta Sans`, `JetBrains Mono` (`next/font/google`)
- **Animation & Smooth Scroll**: `gsap` (`ScrollTrigger`, `SplitText`), `@gsap/react`, `lenis`, `motion`
- **Icons & Audio**: `lucide-react`, Native Web Audio API

---

## Project Structure

```text
public/
└── art/                          # 100% local concept-art & paint texture PNGs
src/
├── app/
│   ├── api/audio-check/route.ts  # Checks optional local public/audio/custom-theme.mp3
│   ├── globals.css               # ArenaNet tokens, living-paint text clip & multiply masks
│   ├── layout.tsx                # Google Fonts, SoundProvider & SmoothScrollProvider
│   └── page.tsx                  # Main page composition
├── components/
│   ├── depth/                    # Z-axis portal, DepthCompassHud, SpatialPinOverlay, Drawer & Simulators
│   ├── layout/                   # PreloaderGate & StudioNavbar
│   ├── providers/                # SmoothScrollProvider (Lenis + GSAP ticker) & SoundProvider
│   ├── sections/                 # EngineeringPhilosophy, TechnicalArsenal, CareerTrajectory, StudioFooter
│   └── ui/                       # LivingFlockCanvas & InkBrushDivider
├── data/
│   └── portfolio.ts              # Single source of truth CV & realm data
└── lib/
    ├── soundEngine.ts            # Polyphonic Web Audio ambient score & SFX engine
    └── utils.ts                  # cn() class helper
```

---

## Getting Started

1. **Install dependencies**:

```bash
npm install
```

2. **Run the development server**:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Lint & production build**:

```bash
npm run lint
npm run build
npm run start
```

---

## Contact

- **Name**: Muhammad Fajar Alhanief, S.Kom
- **Email**: [fajaralhanief@gmail.com](mailto:fajaralhanief@gmail.com)
- **Phone / WhatsApp**: `+62 812-2084-9807`
- **Location**: Indonesia (`UTC+7 / WIB`)
