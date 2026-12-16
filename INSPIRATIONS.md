# Design & Technical Inspirations (Phase 5)

Principles studied from live inspection and Awwwards breakdowns (zero layouts, code, copy, or assets copied).

---

### 1. Rev Productions — Hero Opening & Monochrome 3D Restraint
- **What works:** Opens on pure black with directional light sweeping typography before resolving smoothly into an interactive full-bleed WebGL camera hero; crisp specular rim highlights define metallic hardware edges against shadowed zones while frosted top chrome stays whisper-thin. Initializes the interactive hero WebGL layer ahead of heavy downstream video streams.
- **How we apply it:** Pair Ourel Ads' clean studio canvas (`#FFFFFF` / `#F7F7FA`) and dark architectural plinths (`#111113`) with tight key-and-rim studio HDRI lighting that makes the anodized aluminum barrel, brushed steel mount, and coated violet optical glass read with razor clarity, while loading the R3F lens core first and keeping campaign reels on-demand (`<video preload="none">`).

### 2. "Camera" from *Memories Around the Corner* — R3F Spatial Presentation
- **What works:** Uses Three.js + React Three Fiber on a calm warm-paper ground with high typographic restraint, wide negative space, and flat editorial color-coded tags gliding smoothly from a 2D map plane into tilted 3D perspective.
- **How we apply it:** Keep the full-viewport fixed R3F canvas transparent over our white-paper architectural canvas (`#FFFFFF` + `DotGrid`) and choreograph the lens camera rig across calm left/right vertical bays so editorial typography (`Bricolage_Grotesque`, `Instrument_Serif`, `Geist`) sits opposite the 3D hardware with generous whitespace and zero overlap.

### 3. "Lens by Science" — Minimal White Typography & Menu Hover Micro-Interactions
- **What works:** Pairs an ultra-clean white canvas with quiet serif/sans hierarchy, hairline borders, and tactile cursor-coupled hover motion in the navigation menu without heavyweight drawers obscuring the page.
- **How we apply it:** Upgrade top navigation links and primary CTAs in `SiteHeader` and hero bands with GSAP character-roll hover micro-interactions, hairline studio rules, and restrained typographic breathing room across the white canvas.

### 4. *3D Web Lab 2.0* — Background Scene Loading, Pointer Interaction & Lighting
- **What works:** Renders readable grid-aligned hero copy immediately above a thin hairline coordinate matrix while WebGL assets stream asynchronously behind a subtle progress indicator; uses damped pointer parallax and violet/cool specular underglow on matte obsidian hardware (`rubik/` wearable strap).
- **How we apply it:** Combine an instant SSR-readable HTML hero + poster fallback (`renderPng`) with background GLB streaming that crossfades into live WebGL when ready, apply damped pointer-parallax tilt (`useFrame` lerp) across the lens rig, and echo Ourel Ads' Royal Violet (`#6D28D9` / `#7C3AED`) lens-coating glint across chamfered optics rims.

### 5. "Killian Herzer" — 3D Micro-Interactions & Viewfinder Immersion
- **What works:** Uses reticle/viewfinder corner brackets on boot, smooth continuous pointer look-around, tactile prop focus zoom, and subtle outline/rim emphasis on hover to turn static 3D hardware into an inspectable instrument.
- **How we apply it:** Build a fine-pointer viewfinder/focus-bracket custom cursor over the R3F lens hit surface, drive interactive aperture iris opening/closing + focus-ring rotation on pointer hover, and surface clean contextual spec hotspots per camera stage (`Cinema`, `Mirrorless`, `Rangefinder`) via click/hover/focus.
