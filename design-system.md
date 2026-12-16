# Ourel Ads — Phase 2 Design System ("ONE TAKE" · White & Royal Violet Vector Edition)

**Design Read:** Persuade + Experience agency flagship for Indian brand founders and marketing heads, built on a **pure gallery white canvas (`#FFFFFF`)** with **cinematic architectural vector motion** (crisp `#111113` obsidian linework, layered geometric planes, and **solid Royal Violet `#6D28D9` / `#7C3AED` accents** drawn directly from Ourel Ads' real `OA` monogram—zero amber/yellow, zero generic purple gradients).

**Dials:** `DESIGN_VARIANCE: 9` · `MOTION_INTENSITY: 8` · `VISUAL_DENSITY: 4`

---

## 0. Live Scroll-Driven Reference Research & Applied Adjustments

### Scroll Choreography & White-Vector Benchmarks
- **Yogi Suria (`ysuriadesign.co`):** Top-center `01 / 05` `tabular-nums` chapter readout, right-edge clickable vertical tick-ruler with double-ring active indicator, and persistent `Skip to work ↓` off-ramp pill (omitting entry modals so Act 1 renders live at `y = 0`).
- **Arcord Studio (`arcord.studio/en`):** Lower-left anchored hero statement protecting the centre-third focal subject and dynamic active-section header indicator.
- **Kocoro (`kocoro.co`) & Apple AirPods Pro 3 (`apple.com/airpods-pro`):** Asymmetric plateau cue envelopes (`20% / 60% / 20%` opacity plateaus so mid-scroll stops never dim text) and two-tone inline contrast (`#111113` lead phrase + `#57534E` supporting clause).
- **Seeing Double (`seeingdouble.beer`), Pedagogia Parma (`pedagogiaparma.it/en`), AweDeco (`awedeco.com`), Fountain (`fountain26.netlify.app`), Panko (`panko.dk`), LottieFiles (`lottiefiles.com`):** Pure `#FFFFFF` seamless canvas blending (`<canvas>` edges vanish invisibly), architectural vector line precision, safe outer margins preventing line/text collisions, and clean transition into interactive indexes.

---

## 1. Big Idea & Brand World ("ONE TAKE" — Lens-to-Brand Vector Journey)

**"ONE TAKE."**  
Keeping the iconic cinema lens opening, the visitor scrubs through one seamless white-background vector camera flight from optical spark to finished brand ring. Five acts map 1:1 to **O·U·R·E·L** and the **5-step production process**:

| Act | OUREL Letter | Meaning | Process Step | White & Royal Violet Vector Motion |
|---|---|---|---|---|
| **1** | **O** · Outreach | Meaningful connections with audiences | **01 Understand** | Slow push into a matte-obsidian architectural vector cinema prime lens on `#FFFFFF`; **royal violet (`#7C3AED`)** pinpoint glowing inside the glass |
| **2** | **U** · Understanding | People, culture, behaviour & context | **02 Strategise** | Emerge through concentric vector aperture blades as a **royal violet optical beam** strikes a precision geometric crystal prism, splitting into clean floating storyboard planes |
| **3** | **R** · Reach | Right message to the right audience | **03 Create** | Pull back and rise along the violet light beam into a vast `#FFFFFF` architectural cinema soundstage where overhead trusses cast **clean violet light cones** onto a crane & dolly camera rig |
| **4** | **E** · Engagement | Work people watch, remember & share | **04 Produce** | Orbit the crane rig and glide smoothly between **floating widescreen cinema frames and 9:16 social reels** illuminated in crisp **royal violet (`#7C3AED`)** and warm studio white |
| **5** | **L** · Loyalty | Attention turned into lasting brand equity | **05 Deliver** | Pull far back as all cinema frames & violet light rays converge into a **single crisp luminous circular violet-and-obsidian ring** on `#FFFFFF`, resolving seamlessly under the real **`OA` SVG monogram** |

---

## 2. Color Tokens (Locked Pure White + Obsidian + Royal Violet Palette)

**Theme Lock:** Every route (`/` and inner pages) stays locked in **Pure Gallery White (`#FFFFFF`)** + **Cool Alabaster (`#F7F7FA`)** + **Deep Obsidian Ink (`#111113`)** + **Solid Royal Violet (`#6D28D9` / `#7C3AED`)** drawn directly from Ourel Ads' real `OA` monogram (`audit-assets/logos/logo.webp`), without tacky dark-mode purple gradients or amber/yellow tones.

```css
:root {
  color-scheme: light;

  /* Surfaces (Pure white blends seamlessly with 16:9 / 9:16 vector video frames) */
  --bg-canvas:       #FFFFFF;   /* Root & stage ground */
  --bg-surface:      #F7F7FA;   /* Crisp alabaster cards, logo monoliths, index hover rows */
  --bg-elevated:     #EFEFF5;   /* Recessed inputs, subtle dividers */
  --bg-scrim-soft:   rgba(255, 255, 255, 0.80);
  --bg-scrim-deep:   rgba(255, 255, 255, 0.95);

  /* Ink (Obsidian + cool slate secondary, never flat #888) */
  --ink-primary:     #111113;   /* Contrast on #FFFFFF: ~18.9:1 (AAA) */
  --ink-secondary:   #52525B;   /* Contrast on #FFFFFF: ~7.8:1 (AAA) */
  --ink-muted:       #6B6B76;   /* Contrast on #FFFFFF: ~5.2:1 (AA+) */

  /* Single Accent: Solid Royal Violet (Taken from real OA logo) */
  --accent:          #6D28D9;   /* Primary solid CTA & active state (~6.7:1 AAA with #FFFFFF ink) */
  --accent-bright:   #7C3AED;   /* Vector beam highlight & focus indicators (~5.7:1 AA+) */
  --accent-hover:    #5B21B6;   /* Hover deepen (~8.4:1 AAA) */
  --accent-pressed:  #4C1D95;   /* Active press stop */
  --accent-ink:      #FFFFFF;   /* Pure white ink inside solid violet buttons */
  --accent-subtle:   rgba(109, 40, 217, 0.09);

  /* Hairline Rules & Focus */
  --rule-hairline:   rgba(17, 17, 19, 0.11);
  --rule-strong:     rgba(17, 17, 19, 0.24);
  --focus-ring:      #6D28D9;

  /* Semantic Feedback */
  --state-success:   #15803D;
  --state-error:     #B91C1C;
}
```

---

## 3. Typography System

Self-hosted via `next/font/google`:
- **Display (`--font-display`):** **`Archivo`** (`600`, `700`, `800` + `italic`)
- **Body & Slate Numerals (`--font-body`):** **`Geist`** (`400`, `500`, `600`, `tabular-nums`)

- **Font Scale, Shape Lock (`4px` architectural corners / `9999px` filter & HUD pills), Header (`64–72px` white translucent bar), Spatial HUD (`01 / 05`, `O·U·R·E·L` tick-ruler with `#6D28D9` double-ring dot, `Skip to work ↓`), Canvas Scroll Engine (`lerp` smoothing, DPR `<= 2`, `manifest.json`, progressive preloading/release, `prefers-reduced-motion` & `Save-Data` static poster fallback), and Asymmetric Section Cadence** remain strictly enforced.
