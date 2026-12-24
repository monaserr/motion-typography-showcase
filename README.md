# KOVA® — Motion & Typography Showcase

A dark, bold studio website for **KOVA®**, a fictional motion and brand design studio. Oversized kinetic typography, a tilted lime marquee, real photography, large featured-work cards and magnetic hover interactions — built as a **React + Vite + Tailwind CSS** app.

![Portfolio mockup](mockup.png)

## Stack

- **React 18** — component-based UI (`src/App.jsx`, `src/components/Chrome.jsx`, `src/components/Sections.jsx`, `src/data.js`, `src/hooks.js`)
- **Vite 6** — dev server and production build (`vite.config.js`, `base: './'` so `dist/` works from any static folder)
- **Tailwind CSS 3** + PostCSS/Autoprefixer (`tailwind.config.js`, `postcss.config.js`) — layout, spacing, responsive utilities, theme colors/fonts
- **CSS animation** (no animation library) — line-mask hero type rise-in, marquee loop, scroll-reveal, filter pop-in, photo zoom; custom keyframes/utilities live in `src/index.css`
- **Google Fonts** — Archivo + Space Grotesk with system-font fallbacks (the only network dependency; everything else, including all photos, is bundled locally)

## How to run

```bash
npm install
npm run dev      # local dev server with hot reload
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Features

- Sticky header with animated underlines and mobile hamburger menu
- Huge staggered hero typography (line-mask rise-in, outlined type that fills lime on hover, showreel badge pop-in, type drifts/fades on scroll)
- Real-photo hero tiles with mouse parallax
- Infinite tilted lime marquee (pauses on hover)
- Featured Work grid with working category filters (Branding / Motion / Digital) and staggered pop-in
- Studio section with animated stat counters
- Capabilities accordion with oversized titles and skill chips
- Four-step process cards
- Giant "LET'S TALK↗" CTA (magnetic) with validated intro-call form
- Magnetic buttons, custom blend-mode cursor (fine pointers only), lime scroll-progress bar
- Fully responsive — verified at 360 / 390 / 768 / 1280 / 1440 px with zero horizontal overflow; giant type uses tuned `clamp()` sizes so it never overflows small screens; nav, filters, accordion and form are touch-friendly on mobile
- `prefers-reduced-motion`: CSS animation/transition off, counters set instantly, magnetic/cursor/parallax/scroll-drift disabled in JS
- Footer credit: **Powered by [MNX](https://www.linkedin.com/in/mohamed-nasser-9588a533b)**

## Photos

All 10 photos are real licensed stock from [Unsplash](https://unsplash.com/license) (free to use), downloaded and bundled locally in `public/images/` — no hotlinks. Each was visually checked against its subject; a CSS gradient fallback sits behind every photo.

| File | Subject | Source |
| --- | --- | --- |
| `public/images/work-festival.jpg` | Festival crowd & stage lights | https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3 |
| `public/images/work-skincare.jpg` | Skincare facial treatment | https://images.unsplash.com/photo-1570172619644-dfd03ed5d881 |
| `public/images/work-headphones.jpg` | Headphones on yellow | https://images.unsplash.com/photo-1505740420928-5e560c06d30e |
| `public/images/work-payment.jpg` | Mobile payment at a counter | https://images.unsplash.com/photo-1556742049-0cfed4f6a45d |
| `public/images/work-rocket.jpg` | Rocket launch | https://images.unsplash.com/photo-1517976487492-5750f3195933 |
| `public/images/work-light.jpg` | Confetti/light exhibition crowd | https://images.unsplash.com/photo-1492684223066-81342ee5ff30 |
| `public/images/hero-studio.jpg` | Studio team collaborating | https://images.unsplash.com/photo-1522071820081-009f0129c71c |
| `public/images/hero-neon.jpg` | Violet/magenta light trails | https://images.unsplash.com/photo-1563089145-599997674d42 |
| `public/images/hero-camera.jpg` | Film clapperboard on set | https://images.unsplash.com/photo-1485846234645-a62644f84728 |
| `public/images/hero-abstract.jpg` | Flowing 3D color waves | https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe |

## Project structure

```
index.html                  Vite entry
package.json                scripts + dependencies
vite.config.js              React plugin, base './'
tailwind.config.js          theme (colors, fonts)
postcss.config.js           Tailwind + Autoprefixer
public/images/              bundled photos (copied to dist/images)
src/main.jsx                React root
src/App.jsx                 page composition
src/components/Chrome.jsx   header, footer (MNX), cursor, scroll progress, magnetic button
src/components/Sections.jsx hero, marquee, work, studio, capabilities, process, CTA
src/data.js                 projects, stats, capabilities, steps, hero tiles
src/hooks.js                useReveal, useMagnetic, pointer/motion helpers
src/index.css               Tailwind directives + custom animation layer
mockup.png                  browser + phone mockup from real screenshots of the built app
```

## Inspiration & honesty note

This is a **practice / redesign-study project** built by **Mohamed Nasser** to practise oversized typography, motion design, filtering, magnetic hover effects and scroll-reveal techniques — now in React + Vite + Tailwind. It was **inspired by** the bold motion-led style of [Rove Beyond](https://www.rovebeyond.com/).

It is **not affiliated** with that studio or any real company. The brand "KOVA®", all copy, project names, statistics and client references are **fictional and invented for practice** — no real branding, logos, copy or client work were copied. The photography is licensed Unsplash stock used as placeholder project imagery (see credits above).

`mockup.png` is a portfolio mockup composed from real headless-Chromium screenshots of the built app (`dist/`) in browser and phone frames.
