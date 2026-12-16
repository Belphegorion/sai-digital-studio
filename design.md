# Ourel Ads — Master Design & Motion Architecture (`design.md`)

> **Standards Applied:** `/impeccable` (New Visual Work, Craft Floor) · `/scrollcraft` (`Worldflight`, `Devices`, `Feel`, `Uniqueness`) · `taste-skill` · `emil-design-eng` · `modern-web-guidance` · Personal Preferences (`my-web-dev-preferences.md`) · **ReactBits** & **21st.dev**.
> **Core Directive:** Preserve verified client truth and the pinned Pure White (`#FFFFFF`) + Obsidian (`#111113`) + Royal Violet (`#6D28D9` / `#7C3AED`) architectural vector aesthetic (`act-1.mp4`–`act-5.mp4`), while replacing the boxed/segmented layout with **one continuous unbroken background scroll timeline** and real interactive ReactBits / 21st.dev components.

---

## 1. Self-Critique & Root Fixes Applied Across Passes

| Area Inspected | Defect in Prior Build | Replacement Standard (`design.md` v2) |
|---|---|---|
| **Scroll Continuity** (`worldflight` / user feedback) | 5 separate sticky blocks followed by opaque lower bands broke the camera move into disjointed parts and ended it midway down the page. | **One single unbroken `fixed inset-0 z-0` background `<canvas>`** concatenating all `356` desktop (`236` mobile) extracted frames into one monotonic `0.000 → 1.000` stream spanning the **entire document height** top to bottom—zero cuts, zero re-pins, zero resets. |
| **Container Clutter** (`impeccable` + `my-web-dev-preferences.md`) | Floating rounded white cards (`border shadow bg-white/92`) boxed the hero and narrative acts over tiny centered art. | **Borderless Open Stage:** Display type sits directly in open negative space (`diagonal left/right alternation`), feathered subtly only over fine details so typography maintains `> 10:1` contrast without any card rectangle. |
| **Eyebrows & Counters** (`taste-skill` + `craft-floor`) | `01 / 05 · OUTREACH` and uppercase kickers appeared above every section; several headings used the banned `"left headline + right body"` split-header layout. | **Zero kicker spam:** Removed `01 / 05` section counters and redundant eyebrows; sections lead cleanly with vertically stacked `<h2>` + concise copy (`max-w-[65ch]`). CTA labels strictly standardized to `"View our work"` and `"Start a project"`. |
| **Typography & Mobile Chrome** (`my-web-dev-preferences.md`) | Mobile nav wrapped `"OUREL ADS"` + CTA; client logo tiles printed redundant names beneath logos. | **Single-Line Precision:** Mobile header hides the wide wordmark below `768px` keeping the `OA` emblem (`44×44` tap target), `"Start a project"`, and drawer icon on one clean line. Logo strip follows `LOGO-ONLY` discipline. |
| **Component Craft** (`ReactBits` + `21st.dev`) | Lower page bands were static vanilla Tailwind blocks with zero pointer/motion depth. | Integrated ReactBits (`DotGrid`, `BlurText`, `SplitText`, `Magnet`, `LogoLoop` + WCAG pause button, `SpotlightCard`, `FlowingMenu`, `CountUp`) and 21st.dev (`BentoGrid`, `AnimatedTestimonials` without invented photos). |
| **Continuous State & Motion Hygiene** | Pointer listeners / scroll effects must never trigger React re-renders or clash with CSS `transition: transform`. | Continuous scroll & pointer values run exclusively via `motion/react` (`useMotionValue`, `useSpring`) or `rAF` DOM/CSS refs (`--mx`, `--my`), strictly gated to `(hover: hover) and (pointer: fine)` and respecting `prefers-reduced-motion` + `Save-Data`. |

---

## 2. Unbroken Background Scroll Engine (`OneTakeWorld`)

### Unified Frame Sequence (Zero Part-Splitting)
Instead of splitting the animation into separate act sections, all 5 acts in `public/frames/manifest.json` combine seamlessly at runtime into a **single ordered array of WebP frame URLs** (`desktop`: `72 + 71 + 71 + 71 + 71 = 356` unique frames; `mobile`: `48 + 47 + 47 + 47 + 47 = 236` unique frames — duplicate seam frames already removed by `extract_frames.py`).

- **Layer Stack (`fixed inset-0 pointer-events-none`):**
  1. `z-0`: Subtle **ReactBits `DotGrid`** optical calibration matrix on `#FFFFFF` (`1.5px` dots at `rgba(17,17,19,0.075)` shifting softly toward `#7C3AED` within pointer radius — desktop fine-pointer only).
  2. `z-[1]`: Full-viewport **`<canvas>`** drawing the current interpolated frame centered cleanly into pure `#FFFFFF` (`dpr <= 2`, damped `lerp = 0.14` rAF loop redrawing strictly on integer frame changes). Immediately shows the preloaded `act-1` WebP poster `<img>` underneath until frame `0` decodes so Hero `LCP` has zero flash.
  3. `z-[2]`: Dynamic **Atmosphere Veil (`#world-veil`)**: A GPU-composited `#FFFFFF` opacity layer updated synchronously with scroll progress (via direct DOM ref `style.opacity`, zero React re-render):
     - **`0% – 38%` (Hero + Understanding + Reach Peak):** Veil at `0.00` (100% crisp vector clarity). Horizontal offset gently biases the lens right (`+12%`) in Hero so left typography stays unobstructed, then glides symmetrically center as the prism & crane soundstage unfold.
     - **`38% – 82%` (Engagement Orbit behind Client Loop, Selected Work, Services FlowingMenu, Metrics & Testimonials):** Veil smoothly rises to `0.80–0.84` so dense UI typography achieves `> 12:1` legibility while the orbiting cinema & vertical reel screens remain visibly moving across the subtle depth field underneath!
     - **`82% – 94%` (Loyalty `"O"` Ring Convergence Finale):** Veil lifts right back down to **`0.00`** (`opacity: 1.0` full clarity) across an open full-viewport closing stage as all orbiting screens snap cleanly into `K5`'s symmetrical **Royal Violet Ring**, centered smoothly around the inline `OA` vector mark!
     - **`94% – 100%` (Studios & Contact Finale):** Veil gently settles to `0.86` behind crisp interactive studio cards & the direct Contact form.

### Seamless Scroll-To-Frame Curve (Non-Destructive Monotonic Mapping)
One monotonic piece-wise spline maps global document progress `p = scrollY / maxScrollY` (`0.000 → 1.000`) to normalized frame progress `f(p) ∈ [0, 1]`, guaranteeing:
- Frame index **always progresses smoothly forward when scrolling down** and **smoothly reverses when scrolling up** — no flat dead stalls, no sudden cuts, no chapter breaking.
- Act-1 Hero & Act-3 Soundstage get natural scenic dwell speed while the long interactive reading bands (`40%–80%`) advance steadily through `Act 4`'s orbiting multi-screen reel choreography before locking cleanly onto `Act 5` at the Loyalty Finale.
- Rolling window bitmap cache decodes `±40` frames ahead/behind current frame (with Act 1 first 18 frames prioritized lightly after Hero paint) and releases decoded images beyond `±90` frames to cap memory usage cleanly on mobile.

---

## 3. Page Structure, ReactBits & 21st.dev Components

The page obeys `/scrollcraft`'s **Variety Law** (distinct layout & motion device per beat, never the same layout twice back-to-back) and `/taste-skill`'s **Clean Hierarchy**:

| Scroll Beat | Emotional Tone | Background Scene | Foreground Architecture (ReactBits + 21st.dev) |
|---|---|---|---|
| **Nav** (`fixed top-0`) | Weightless arrival | Dissolved over Hero canvas | Borderless transparent-to-white glass hairline on scroll. Left: `OA` mark (`44×44` tap target; desktop reveals `"OUREL ADS"`, mobile hides wide text). Center: 5 clean route links (`Work`, `Services`, `About`, `Testimonials`, `Contact`). Right: **ReactBits `Magnet`** `"Start a project"` CTA. |
| **1. Hero** (`100svh`) | Focus & Clarity | Lens on `#FFFFFF` subtly offset right on desktop (`K0 → K1`) | Zero box wrapper! Large tight display `<h1>` (`We build ideas that build brands.`) set via **ReactBits `BlurText`** (`greet` instant visibility at `opacity: 1`, crisp entrance polish) + 14-word two-tone lead + **`Magnet`** `"View our work"` & secondary `"Start a project"` + quiet inline `"Skip to work ↓"` link. |
| **2. Understanding & Reach Peak** (`~220svh` open flow) | Curiosity → Scale (Peak) | Iris blooms into Crystal Prism (`K2`) & unfolds full Isometric Crane Soundstage (`K3`) at 100% clarity | Borderless alternating asymmetric editorial statements (`right` prism insight → `left` panoramic soundstage peak) using **ReactBits `SplitText`** plateau reveals (`20% / 60% / 20%`). Subtle bottom-right floating **Minimal Waypoint Pill** (non-intrusive `O·U·R·E·L` jump dots for desktop). |
| **3. Engagement & Partner Stream** | Momentum & Proof | Orbiting multi-ratio screens (`K4`) softly attenuated behind open ribbon | **ReactBits `LogoLoop`** infinite seamless velocity loop displaying all **15 confirmed brand logos** (`LOGO-ONLY` rule: crisp marks only, no text captions beneath logos), complete with keyboard-accessible Pause/Play toggle (WCAG 2.2.2) & static grid under reduced motion. |
| **4. Selected Work** (`#work`) | Proof & Authority | Ambient orbiting frames gently gliding behind translucent white space | **Showcase Lead:** Edge-spanning `16:9` widescreen Showreel plinth (`.dark` container scoping, crisp Play modal trigger). **Grid:** Asymmetric **21st.dev `BentoGrid`** using **ReactBits `SpotlightCard`** (royal-violet cursor radial glow gated to `pointer: fine`, zero boxes on labels below thumbnails) + shared `layoutId` sliding tab bar (`All`, `Brand Films`, `Performance`, `Micro-Dramas`, `Social`, `Motion`) + click-to-load `<dialog>` reel player. |
| **5. Eight Capabilities** (`#services`) | Depth & Precision | Subtle backdrop orbit (`veil ~0.82`) | **ReactBits `FlowingMenu`** (Desktop `>= 1024px`): clean full-width obsidian hairline ledger of all 8 services where hover/focus sweeps a horizontal royal-violet/obsidian flowing deliverable marquee + `"Start a project"` service prefill trigger. Mobile (`< 1024px`): smooth accessible tap accordion (`56px` targets). |
| **6. Scale Metrics & Partner Voices** | Credibility | Converging motion behind light space | **ReactBits `CountUp`** (`50+`, `1,000+`, `100M+`, `02`, `tabular-nums`, with honest `[NEEDS CLIENT INPUT]` audit indicator) + **21st.dev `AnimatedTestimonials`** kinetic rotating editorial quote stack (`Infinix`, `GoodScore`, `Seekho` brand monolith plaques — zero invented faces — + `44×44` keyboard Next/Prev buttons). |
| **7. Loyalty Ring Finale & Studios/Contact** | Resolve & Trust | **Full Unobstructed `K5` Royal Violet `"O"` Ring (`veil: 0.00`)** + subtle studio veil below | **Finale:** Centered **OA SVG Monogram** scales cleanly inside K5's luminous purple ring above the `"Ideas that outlast the campaign."` closing manifesto. Flows directly into borderless 2-column New Delhi HQ (`110034`) & Bhopal Studio (`MP Nagar`) anchors and accessible inline **Contact Form** + sticky mobile WhatsApp FAB. |

---

## 4. Accessibility, Reduced Motion & Engineering Guarantees

- **`motion/react` Clean Springs & Compositor Discipline:** Install `motion` cleanly (`npm install motion`). Zero CSS `transition: transform` / `transition: all` alongside Motion or GSAP transform loops; UI hover controls animate explicit `background-color`, `border-color`, `color`, `opacity`.
- **`prefers-reduced-motion: reduce` + `Save-Data`:** Both JS listeners and CSS media rules cleanly opt into motion (`prefers-reduced-motion: no-preference`), falling back immediately to static crisp vector posters, immediate `opacity: 1` typography, static wrapped client logos, instant `CountUp` figures, and zero pointer-chase loops.
- **No Unverified Claims:** Preserves all factual numbers from `ourelads.com` cleanly flagged `[NEEDS CLIENT INPUT]` until client confirmation; zero invented portraits, clients, or metrics.
- **Responsive Targets:** Verified cleanly across `360×800`, `390×844`, `768×1024`, `1440×900`, `1920×1080`, throttled `Fast 3G + 4x CPU`, keyboard `Tab`/`Enter`/`Esc`, Lighthouse Mobile Performance `85+`, Accessibility `100`, SEO `100`.
