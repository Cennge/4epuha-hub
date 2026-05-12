# 4epuha Hub

[![Astro](https://img.shields.io/badge/Astro-5.x-FF5D01?logo=astro&logoColor=white)](https://astro.build)
[![GSAP](https://img.shields.io/badge/GSAP-3.x-88CE02?logo=greensock&logoColor=white)](https://gsap.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Unity](https://img.shields.io/badge/Games-Unity-000000?logo=unity&logoColor=white)](https://unity.com)
[![Deploy on Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white)](https://vercel.com)

[Русский](./README.md) · **English**

Hub website for indie game studio **4epuha** — a showcase of our game projects.

A fully static site built with Astro, animated with GSAP, page transitions via Astro View Transitions, and styled with a dark neon glassmorphism look. Designed for free Vercel hosting — no server functions, everything served from the CDN.

## Games

| Title | Genre | Platform | Team |
|-------|-------|----------|------|
| **Roll of Ruin** | 3D top-down survivor, D&D, medieval | Windows | 4epuha inc (Maxim Muntyan, Yarik Bortnik) |
| **Swipe Survivor** | 2D survivor with swipe combat | Android | ahupe4 (Ilya Hliba, Vanya Dondov) |

## Stack

- **[Astro 5](https://astro.build)** — static site generation, islands architecture
- **[GSAP 3](https://gsap.com)** + ScrollTrigger — animations
- **[Astro View Transitions](https://docs.astro.build/en/guides/view-transitions/)** (`<ClientRouter />`) — seamless page transitions
- **TypeScript** — strict types for components and shared scripts
- **Google Fonts** — Russo One (headings) + Chakra Petch (body)

## Highlights

### Pages

- `/` — landing: Hero, About, Games, Contact
- `/games/roll-of-ruin` — game detail page
- `/games/swipe-survivor` — game detail page

### Features

- **Glassmorphism UI** — dark background, blur orbs, translucent glass cards, neon accents (purple / cyan / pink)
- **Splash screen** on entry — animated 4epuha logo with pulse effect
- **View Transitions** — morphing animation from card art to game page hero
- **GSAP animations**: hero intro, ScrollTrigger reveals, parallax orbs (scroll + cursor), 3D card tilt
- **Custom cursor glow** on desktop, touch glow on mobile
- **Gyroscope tilt** on mobile game cards (DeviceOrientation API, with iOS permission flow)
- **Animated counters** in hero stats (count-up from 0)
- **Confetti burst + haptic** on Download click (`navigator.vibrate`)
- **Burger menu** for mobile, scroll-to-top button, sticky glass navbar
- **Video previews** in game cards (autoplay + muted + loop)
- **a11y**: focus-visible, aria-labels, `prefers-reduced-motion`, 16px+ body text

## Project Structure

```
src/
├── components/
│   ├── Navbar.astro           # Sticky glass navbar + mobile menu
│   ├── Hero.astro             # Landing hero + stats
│   ├── About.astro            # About the studio
│   ├── Games.astro            # Game cards grid
│   ├── Contact.astro          # Contact info + socials
│   ├── ScrollTop.astro        # Back-to-top button
│   ├── SplashScreen.astro     # Intro splash screen
│   ├── CursorGlow.astro       # Cursor / touch glow
│   └── Confetti.astro         # Confetti burst on data-confetti
├── data/
│   └── games.ts               # Game data (single source of truth)
├── layouts/
│   └── Layout.astro           # Base layout + ClientRouter
├── pages/
│   ├── index.astro            # Landing page
│   └── games/[slug].astro     # Dynamic game pages (SSG)
├── scripts/
│   └── animations.ts          # Shared GSAP helpers (reveals, parallax, tilt, counters)
└── styles/
    └── global.css             # Design tokens, glass, btn, orbs

public/
├── favicon.svg
├── logo4epuha-white.png
├── roll-of-ruin-gameplay.mp4
└── swipe-survivor-gameplay.mp4
```

## Local Development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # → dist/
npm run preview  # preview production build
```

Requirements: Node.js 18.17+ / 20.3+ / 22+.

## Deploy to Vercel

1. Push the repo to GitHub.
2. In Vercel: **New Project** → import the repository.
3. Astro is detected automatically, no `vercel.json` needed.

The site is fully static — Vercel only consumes bandwidth (no function invocations).

## Add a New Game

1. Open `src/data/games.ts`, add an object to the `games` array.
2. If you have a video, drop it into `public/`, then set `video` and `videoAspect` (`landscape` or `portrait`).
3. Done — the card appears on the landing page, and `/games/<slug>` is generated automatically on next build.

## Video Optimization

Gameplay videos are compressed with ffmpeg:

```bash
ffmpeg -i input.mp4 \
  -c:v libx264 -crf 26 -preset slow \
  -vf "scale=-2:720" \
  -c:a aac -b:a 96k \
  -movflags +faststart \
  output.mp4
```

`+faststart` moves metadata to the start of the file so playback begins before the full download completes.

## Contact

- Email: **cenngecennge@gmail.com**
- GitHub: [Cennge](https://github.com/Cennge)

---

© 4epuha Studio
