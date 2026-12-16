# Phase 0 Audit — Existing Website, Animations & Rebuild Strategy

**Project:** Ourel Ads (`ourelads.com`)  
**Workspace:** `c:\Users\atlas\OneDrive\ドキュメント\domainv3`  
*(Note: Original live-site audit from earlier phase is preserved in `audit-assets/phase1-live-site-audit.md`.)*

---

## 1. Existing Architecture & Brand Preservation

| Category | Current Setup | Disposition |
|---|---|---|
| **Framework & Routing** | Next.js `16.5.1` (App Router), React `19.3.1`, TypeScript `5.8.0` (`src/app/{page,work,work/[slug],services,about,testimonials,contact}/page.tsx`, `sitemap.ts`, `robots.ts`) | **KEEP** — Load the 3D R3F canvas via `next/dynamic(..., { ssr: false })`. |
| **Styling System** | Tailwind CSS v4 (`@tailwindcss/postcss`), `src/app/globals.css` (`#FFFFFF` ground, `#F7F7FA` surface, `#111113` / `#09080E` obsidian `.dark` plinths, `#6D28D9` / `#7C3AED` / `#C4B5FD` Royal Violet lens-coating accent, `.liquid-glass-light`, `.liquid-glass-dark`) | **KEEP** — Matches existing light studio palette + violet optical accent; extend cleanly with shared spacing/type discipline. |
| **Typography** | `next/font/google`: `Bricolage_Grotesque` (`--font-display`), `Instrument_Serif` (`--font-accent`), `Geist` (`--font-body`) | **KEEP** — Pair editorial serif accents (`Instrument_Serif`), crisp geometric body (`Geist`), and expressive display (`Bricolage_Grotesque`) cleanly. |
| **Brand Assets & Data** | `src/data/ourel.ts`, `src/components/OurelMark.tsx`, `public/images/{clients,reels,editorial}/*`, JSON-LD (`Organization`, New Delhi `110034` HQ, Bhopal MP Nagar studio) | **KEEP** — Preserve all verified client names (`CONFIRMED_CLIENTS`), real reels (`WORK_PROJECTS`), 8 capabilities (`SERVICES_LIST`), 3 approved testimonials (`APPROVED_TESTIMONIALS`), and honest `[NEEDS CLIENT INPUT]` markers. |
| **Existing Animation Stack** | `gsap` `^3.15.1` (installed, unused until Phase 4), `lenis` `^1.3.30`, `motion` `^15.0.2`; newly added for Phases 2–4: `@gsap/react`, `three`, `@types/three`, `@react-three/fiber`, `@react-three/drei`, `zustand` | **REUSE + UNIFY** — Register **one** Lenis + GSAP `ScrollTrigger` pipeline (`lenis.on('scroll', ScrollTrigger.update)` + `gsap.ticker.add(...)` + `gsap.ticker.lagSmoothing(0)`). |

---

## 2. Animation Inventory & Decisions

| animation | where it lives | mechanism | decision (KEEP / REMOVE / REPLACE) | reason |
|---|---|---|---|---|
| **Scroll-scrubbed 5-act WebP frame canvas (356 desktop / 236 mobile frames)** | `src/components/OneTakeWorld.tsx` + `public/frames/*` (`25.6 MB`) + `source-video/` (`25.4 MB`) + `source-keyframes/` | `Lenis` + `window.scrollY` anchor table sampling WebP `Image` bitmaps into a fixed `<canvas>` | **REPLACE** | Core rule #1 & #3: Remove all ffmpeg/video frame-sequence players and folders; replace with a live real-time WebGL R3F 3D camera lens (`LensCanvas`) descending the page via ScrollTrigger and morphing into 3 cameras (`cinema`, `mirrorless`, `rangefinder`). |
| **Frame-sequence preloader curtain (`00–100%`)** | `src/components/ui/LatticePreloader.tsx` + `OneTakeWorld.tsx` | Preloads dozens of act-1 WebP frame URLs before clip-path reveal | **REPLACE** | Repurpose the minimal loading UI / poster crossfade (Phase 8) to track 3D hero GLB + fonts readiness instead of legacy video frames; fallback seamlessly on low-power / no-WebGL devices using Sculta PNG stage posters. |
| **Legacy OG/Twitter poster reference** | `src/app/layout.tsx` (`openGraph.images`, `twitter.images`) | Points to `/frames/posters/act-1-desktop.webp` | **REPLACE** | Update metadata image path to the Sculta PNG hero poster in `/images/posters/stage-0-lens.png` before deleting `/frames/`. |
| **Lenis smooth scroll loop** | `src/components/OneTakeWorld.tsx` (`lenis` package) | `new Lenis({ smoothWheel: true, lerp: 0.085 })` + rAF loop | **KEEP (REFACTOR)** | Keep using the `lenis` package (only 1 scroller registered site-wide), refactored into a unified root Lenis + GSAP `ScrollTrigger` bridge (`lenis.on('scroll', ScrollTrigger.update)`, `gsap.ticker`, `gsap.ticker.lagSmoothing(0)`). |
| **Bidirectional scroll-scrubbed manifesto word reveal** | `src/components/ui/ScrollReveal.tsx` (`SiteFooter` + story headings) | `motion/react` `useScroll` + `useTransform` on word opacity/blur/y | **KEEP & EXTEND** | Rule #2 explicitly keeps scroll-scrubbed text reveals; keep `ScrollReveal` functional and elevate headline reveals with GSAP `SplitText` (`autoSplit` / `onSplit`) + scrubbed highlights. |
| **3D perspective stacked workflow cards** | `src/components/ui/ScrollStack.tsx` + `src/app/page.tsx` (`#process`) | Sticky cards + `useScroll` + `useTransform` (`scale`, `rotateX`) | **KEEP** | Non-frame scroll-driven sticky 3D card stack for OUREL pipeline steps (`01–05`); keep intact on the workflow band. |
| **Scroll-velocity-reactive marquee strip** | `src/components/ui/ScrollVelocity.tsx` (`ClientLogoWall.tsx`) | `useScroll` + `useVelocity` + `useSpring` + `useAnimationFrame` | **KEEP & EXTEND** | Keep live velocity-reactive marquee strip in `ClientLogoWall.tsx` and extend with lens optical specs / production ticker velocity response (Phase 4). |
| **Scroll-shrinking heading & Showreel clip-path iris scrub** | `src/components/WorkShowcase.tsx` (`headProgress`, `reelProgress`) | `useScroll({ target })` + `useTransform` (`scale`, `clipPath: inset(...)`) | **KEEP** | Non-frame scroll-triggered scale & clip-path iris reveal on the Work Showcase section and showreel plinth. |
| **Viewport-enter blurred word reveals** | `src/components/ui/BlurText.tsx` (`ClientLogoWall`, `WorkShowcase`, `ServicesIndex`, `ProofAndStudios`) | `motion/react` `whileInView` staggered words | **KEEP & UNIFY** | Keep viewport-entry word reveals working; complement/upgrade hero and camera feature section headlines with free GSAP `SplitText` (`autoSplit`, `onSplit`, SR-safe). |
| **Viewport-enter number counters** | `src/components/ui/CountUp.tsx` (`ProofAndStudios.tsx`) | `IntersectionObserver` + cubic ease-out `rAF` counting (`50+`, `1,000+`, `100M+`, `5x`) | **KEEP & EXTEND** | Keep homepage SSR metrics counting on scroll enter; add GSAP ScrollTrigger numeric counters for camera variant optical specs (`f-stop`, `focal length`, `sensor`, `weight`) per stage. |
| **Scrolled translucent header chrome** | `src/components/SiteHeader.tsx` | `window.scrollY > 36` toggling `.liquid-glass-light` | **KEEP & EXTEND** | Preserve clean translucent header shift; add hover character-roll nav micro-interactions and magnetic CTA button (Phase 4). |
| **Oversized footer wordmark reveal + back-to-top** | `src/components/SiteFooter.tsx` | `motion/react` `whileInView` wordmark rise + smooth `scrollTo` top | **KEEP** | Non-frame scroll reveal + WhatsApp sticky CTA + copy controls. |
| **Interactive 3D Work Coverflow & Filter Strip** | `src/components/ui/CoverflowWorkCarousel.tsx` + `WorkShowcase.tsx` | Drag momentum / wheel / keyboard / scrubber + animated filter tab indicator (`layoutId`) | **KEEP** | High-craft interactive showcase; load videos only on demand inside `<dialog>`. |
| **FlowingMenu service marquee, AnimatedTestimonials stack, LogoLoop, SpotlightCard, DotGrid, TrueFocus, Magnet** | `src/components/ui/{FlowingMenu,AnimatedTestimonials,LogoLoop,SpotlightCard,DotGrid,TrueFocus,Magnet,InteractiveButton}.tsx` | CSS transitions, fine-pointer CSS vars, Canvas2D dot grid, spring/reticle transforms | **KEEP & EXTEND** | Keep non-frame interactive UI and pointer craft; add custom viewfinder/focus-bracket cursor interaction over the 3D camera lens stage. |
| **O·U·R·E·L right-hand chapter jump rail & Hero behind-frame copy layout** | `src/components/OneTakeWorld.tsx` (right-edge nav + stage sections) | `jumpToBeat()` smooth scroll + alternating section layout | **REPLACE (EXTRACT)** | Extract from the deleted frame-canvas file into clean dedicated **`StageIndicator`** (`4` stops mapped to Stage 0–3 / Closing) and alternating left/right camera feature sections (`FeatureSection`) so text and 3D lens sit cleanly on opposite sides (`100–130vh` per stage). |

---

## 3. Existing Scroll Setup Identified for Reuse
- **`lenis` (`v1.3.30`)** is already part of the project stack and will be mounted once at app/experience root (`ScrollOrchestrator` / `SmoothScrollProvider`) with:
  - `import "lenis/dist/lenis.css"`
  - `lenis.on("scroll", ScrollTrigger.update)`
  - `gsap.ticker.add((time) => lenis.raf(time * 1000))`
  - `gsap.ticker.lagSmoothing(0)`
- **`gsap` (`^3.15.1`) + `@gsap/react` (`useGSAP`) + `ScrollTrigger` + `SplitText`** registered in one shared module (`src/motion/config.ts`), with `ScrollTrigger.refresh()` invoked after fonts load, `SplitText` splits, and 3D canvas initialization, plus `gsap.matchMedia()` for desktop/mobile and `prefers-reduced-motion: reduce`.
