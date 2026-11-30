---
name: arenanet-depth-world
description: Master architecture for ArenaNet / Guild Wars 2 living concept-art portfolios featuring Z-axis 3D camera scroll portals, 100% local multi-plane illustrations, adaptive Web Audio soundscapes, and strict anti-AI-slop craft.
---

# ArenaNet Depth-World, Local Art & Audio Engineering Standards

Strictly follow every rule below across all assets, animations, audio modules, and UI components:

## 1. 100% Offline Local Assets & Multi-Plane Art Generation
- **ZERO External Asset URLs**: Never reference Unsplash, external image CDNs, or remote `.mp3` links that can rot or 404. Generate all concept-art assets directly into `public/art/*.png` using your built-in image generation tool, and build all SVG masks/dividers inline or in `public/`.
- **Pure `#FFFFFF` Studio Isolation**: Prompt every generated illustration to sit on a **100% pure solid `#FFFFFF` background** with ragged, unpainted sumi-e ink and watercolor outer edges fading cleanly into pure white (zero rectangular borders, zero dark background boxes, zero text inside artwork).
- **Seamless Blending**: Render illustrations over `#FFFFFF` surfaces using `mix-blend-mode: multiply` combined with soft CSS radial/brush mask-image feathering so white edges dissolve completely, allowing overlapping depth planes to layer seamlessly without blocking behind-planes.

## 2. Z-Axis 3D Depth Scroll Portal ("Fly-Through Painting" Mechanics)
- **GPU-Only 60fps Depth Camera**: Build the Z-axis portal stage using ONLY GPU-composited transforms (`transform: translate3d(x, y, z) scale(s)` and `opacity`). NEVER animate `filter: blur()` on large full-screen layers during scroll, as that causes frame drops.
- **3-Plane Depth Illusion per Realm**:
  1. **Foreground Gate Plane**: Framing painterly elements (ink brush arches, silhouette branches/cranes, drifting clouds) + live HTML5 `<canvas>` butterflies/birds/paint motes. As the user scrolls forward, scale this plane past the camera (`scale: 1 -> 2.8`, parting outward `xPercent` and fading `opacity: 1 -> 0`).
  2. **Midground World Plane**: The core CV realm illustration + interactive spatial hotspots, emerging from deep space (`scale: 0.52 -> 1.0`) into crisp focus, then scaling past (`1.0 -> 1.9`, `opacity -> 0`) when transitioning deeper.
  3. **Timeline Dwell Zones**: Always insert a clear **hold/dwell phase** in the GSAP `ScrollTrigger` timeline at each Realm's `scale: 1.0` focal point (at least 25% of that realm's scroll distance) so users can comfortably read copy, drag sliders, and click spatial nodes without the camera drifting prematurely.
- **Responsive & Reduced-Motion Safety**: Enable the pinned Z-axis camera tunnel on `(min-width: 1024px) and (prefers-reduced-motion: no-preference)` via `gsap.matchMedia()`. On mobile/tablet (`< 1024px`), render rich vertical realm chapters with gentle parallax and full interactive simulators so touch scrolling stays natural and effortless.

## 3. Adaptive Studio Music & Tactile SFX Engine (`Web Audio API`)
- **Browser Autoplay Compliance**: Never attempt unmuted autoplay before user interaction. Provide a prominent **`ENTER WITH SOUND ♪`** vs **`ENTER MUTED`** trigger on the Preloader splash screen AND a persistent animated equalizer toggle in the top navbar.
- **Procedural Ambient Soundtrack + Local MP3 Hook**: Build a zero-dependency polyphonic `WebAudio` ambient engine (warm lush pad chords inspired by Guild Wars 2 studio scores, soft pentatonic harp/celesta notes, subtle filtered wind/water breeze) that smoothly crossfades harmonic voicings as the user enters each Realm (`00` -> `01` -> `02` -> `03`), plus subtle tactile hover/portal/click SFX. Automatically suspend `AudioContext` on `document.visibilitychange` when the browser tab is hidden.

## 4. Anti-AI Slop & ArenaNet Studio Craft
- **ArenaNet Visual Signature**: Pitch-black sticky studio top bar (`#0B0C10` with `#E02B20` crimson active states) framing a pure gallery-white (`#FFFFFF`) canvas, wide-tracked serif eyebrows (`Cinzel`), and tall bold condensed uppercase headlines (`Barlow Condensed`) filled with animated painterly textures (`background-clip: text`).
- **Zero Text Truncation (`...`)**: Never truncate node labels, simulator controls, or stack badges with ellipsis. Size cards properly with clean multi-line wrapping.
- **Zero Robotic Filler**: Write sharp, authentic engineering copy grounded strictly in Fajar's real CV.

## 5. Strict GSAP & Lenis React Lifecycle
- Always wrap animations in `useGSAP(() => { ... }, { scope: containerRef })` from `@gsap/react` and await `document.fonts.ready` before initializing `SplitText.create({ type: "lines,words", mask: "lines", autoSplit: true })`.
- Drive `<ReactLenis root options={{ autoRaf: false }}>` strictly via `gsap.ticker`, bind `ScrollTrigger.update` on scroll, and set `gsap.ticker.lagSmoothing(0)`.