# Ourel Ads — Section-by-Section Wireframe (Desktop & Mobile) & Copy Deck
*(Updated for Pure White `#FFFFFF` Canvas · Architectural Vector Cinema Direction)*

---

## 1. Homepage Wireframe (`/` — Desktop `1440px` & Mobile `360–390px`)

### Band 0: Persistent Top Header (`64–72px`, `fixed top-0`)
- **Desktop (`1440px`):** `[OA Mark (#111113 + #FF9A2E) + OUREL ADS]` left · `[Work  Services  About  Testimonials  Contact]` center · `[Start a project]` button right (`#111113` fill, `#FFFFFF` ink). Pure `#FFFFFF` / translucent white backdrop + `1px` bottom hairline (`rgba(17,17,19,0.1)`) on scroll.
- **Mobile (`360–390px`):** `[OA Mark (44×44)]` left · `[Start a project (compact)]` + `[Menu (44×44)]` right. Menu drawer opens full-height `#FFFFFF` overlay with crisp `#111113` links (`48px` tap rows).

---

### Band 1: Hero — Act 1 (`O · Outreach` / `01 Understand`)
**Desktop (`1440×900` — Pure `#FFFFFF` Seamless Stage, Lower-Left Anchored, Centre-Third Unobstructed):**
```text
+-------------------------------------------------------------------------+
| [OA] OUREL ADS      01 / 05      Work Services About Testimonials Contact [Start a project] |
|                                                                         |
|                                                                    (O)  |  <- Amber/Ink Tick Ruler
|                     [Full-bleed white-ground <canvas>]              |   |
|                     Obsidian vector 35mm prime lens                (U)  |
|                     on studio rail; warm amber (#FF9A2E)           (R)  |
|                     light pinpoint inside glass.                   (E)  |
|  WE BUILD IDEAS                                                    (L)  |
|  THAT BUILD BRANDS.                                                     |
|  Brand films, performance video, and storytelling crafted in-house.     |
|  [View our work]  [Start a project]                  [Skip to work ↓]   |
+-------------------------------------------------------------------------+
```
- **Copy Stack (Max 4 elements inside hero, `<= 100svh`, immediately visible at `y = 0`):**
  1. Top-center slate readout: `01 / 05 · OUTREACH`
  2. `<h1>` (lower-left, leaving upper-center 35mm lens glow unobstructed): `We build ideas that build brands.` (2 lines max)
  3. Two-tone inline subtext (12 words): `Brand films, performance video, and storytelling` *(primary `#F2EDE4`)* `crafted in-house from first insight to final cut.` *(secondary `#B5ADA0`)*
  4. Actions: Primary `[View our work]` · Secondary `[Start a project]` · Persistent bottom-right off-ramp `[Skip to work ↓]` (`44px` tap box).
- **Mobile (`390×844`):**
  - `9:16` portrait canvas behind a bottom-weighted band scrim (`scrim-band` transparent above `52%`), keeping the glowing lens eye cleanly visible in the upper-center half.
  - `<h1>` scaled to `clamp(2.25rem, 9.5vw, 3rem)`, copy anchored cleanly at lower-third above safe-area bottom, CTAs side-by-side (`48px` height), `[Skip to work ↓]` compact pill directly below.

---

### Band 2: Acts 2–5 ("ONE TAKE" Continuous Scrub Stage)
Each Act owns `~220svh–260svh` (Act 5 owns `~280svh` for resolution) with sticky `<canvas>` (`100svh`) and real HTML copy anchored away from the center-third focal subject.

| Act | Desktop Copy Anchor | Mobile Copy Anchor | Visual Story on `<canvas>` | HTML Copy Overlay |
|---|---|---|---|---|
| **Act 2: U · Understanding** | Lower-right (`max-w-[440px]`) over corner scrim | Lower-third over band scrim | Emerge from glass; glide across dark wall of blank cards joined by amber threads | `U · UNDERSTANDING` / Process `02 Strategise` — **Find the cultural truth.** *"Before a frame is shot, we map audience tension, category noise, and the single hook worth owning."* |
| **Act 3: R · Reach** | Upper-left (`max-w-[460px]`) over corner scrim | Lower-third over band scrim | Pull back and rise from one card into a vast studio; tungsten lights switch on around a camera rig | `R · REACH` / Process `03 Create` — **Built to travel far.** *"Scripts, treatments, and visual systems engineered so the right audience stops scrolling."* |
| **Act 4: E · Engagement** | Lower-left (`max-w-[460px]`) over corner scrim | Lower-third over band scrim | Orbit the camera rig, then fly smoothly between dozens of blank glowing phone screens in darkness | `E · ENGAGEMENT` / Process `04 Produce` — **Every frame earns attention.** *"In-house casting, cinema crews, and multi-format shoots built for feeds and broadcast alike."* |
| **Act 5: L · Loyalty** | Centered below resolved ring (`max-w-[560px]`) | Centered lower-third below ring | Pull far back as all screens draw into one warm ring of light; real `OA` SVG monogram resolves over the ring | `L · LOYALTY` / Process `05 Deliver` — **Ideas that outlast the campaign.** *"Finishing, sound, motion, and platform cuts delivered as one cohesive brand world."* + `[Explore the work ↓]` |

---

### Band 3: Client Logo Wall (`#clients`)
- **Desktop (`1440px`):** Section title `"Brands we build with"` (left-aligned, no eyebrow). Below: `5×3` (15 confirmed brands) uniform obsidian monolith tiles (`#131316`, `1px` border, `110px` tall) displaying monochrome `#F2EDE4` logos (`Infinix`, `GoodScore`, `Seekho`, `Brands.live`, `GoCredit`, `Vyapar`, `Bansal Group`, `FatakPay`, `Bachatt`, `Jar`, `Oolka`, `Dainik Bhaskar`, `Guru`, `HabitGold`, `upGrad` — final confirmed subset per client approval).
- **Mobile (`390px`):** `3×5` compact monolith grid (`80px` tall tiles), full readability, zero horizontal overflow.

---

### Band 4: Real Work — Showreel & Filterable Bento Grid (`#work`)
- **Showreel Plinth (Desktop `1440px` / Mobile `390px`):**
  - Full-width `16:9` widescreen cinema frame (`1px` subtle hairline border, corner film-slate metadata `SHOWREEL · 2026`).
  - Poster still + centered `68×68px` Tungsten Amber play trigger (`aria-label="Play Ourel Ads Showreel"`). Click opens centered `<dialog>` modal with native `<video controls>` (placeholder slot clearly labeled until client supplies showreel file/URL).
- **Filter Bar:** `All (9)` · `Brand Films` · `Performance` · `Micro-Dramas` · `Social` · `Motion` — horizontal scroll-snap strip on mobile (`44px` tall pills), single row on desktop.
- **Asymmetric Work Grid (Crawlable SSR/Static HTML):**
  - **Desktop:** 12-column asymmetric layout: Lead feature (`col-span-7`, `16:10`), paired card (`col-span-5`), followed by balanced 3-up / 2-up editorial rows (`aspect-[4/3]`)—no identical square boxes, zero white-on-white badges (dark `#0B0B0C` card frames with `#FF9A2E` / `#F2EDE4` high-contrast category tags).
  - **Mobile:** Single-column stacked cards (`aspect-[16/10]`) with brand, project title, category pill, and `Watch / View case →` trigger. Clicking any project with a video opens the centered reel/video `<dialog>` (and links cleanly to `/work/[slug]`).

---

### Band 5: Services — 8-Capability Interactive Index (`#services`)
- **Desktop (`1440px`):** 2-column split (`5:7` ratio):
  - **Left (Sticky):** Section heading `"Eight capabilities, one roof"` + active service spotlight panel (selected number `01`–`08`, short scope summary, 3 deliverable tags, `"Discuss this service →"` CTA linking `/contact?service=<slug>`).
  - **Right (Interactive Index):** 8 horizontal ledger rows (`1px` hairline dividers, `68px` min-height each). Hovering/focusing/clicking row `01`–`08` updates the sticky spotlight smoothly (`160ms ease-out`).
- **Mobile (`390px`):** Clean accordion list (`01`–`08`, `56px` min tap row). Tapping a row expands its description, deliverable tags, and `"Discuss this service →"` CTA inline.

---

### Band 6: Proof — Confirmed Numbers & Approved Testimonials (`#proof`)
- **Metrics Row (Raw HTML populated—no `0+` markup):**
  - `3` architectural stat columns separated by vertical hairlines (`[NEEDS CLIENT INPUT]` figures clearly flagged in code/data until confirmed; e.g., `50+` Brands Partnered · `1,000+` Videos Produced · `2` In-House Studios — New Delhi & Bhopal).
- **Approved Testimonials (`3` cards, side-by-side desktop / horizontal swipe + arrows mobile):**
  1. `Rohit Sharma` — Marketing Director, Infinix
  2. `Priya Patel` — Founder, GoodScore
  3. `Amit Desai` — CMO, Seekho
  - Quotes edited to crisp `<= 3` lines with typographic quotation marks (`“ ”`) and `44×44px` Prev/Next controls on mobile.

---

### Band 7: Studios — New Delhi & Bhopal (`#studios`)
- **Desktop (`1440px`):** Asymmetric 2-column architectural split (`New Delhi HQ · PIN 110034` and `Bhopal Studio · MP Nagar, MP`) with studio capability notes, lazy-loaded map/location links (`Open in Maps ↗`), and clean monochrome border styling.
- **Mobile (`390px`):** Vertical 2-card stack with full tap targets.

---

### Band 8: Contact & Persistent Mobile WhatsApp (`#contact`)
- **Desktop (`1440px`):** 2-column split (`5:7`):
  - **Left:** Direct channels (`info@ourelads.com`, `+91 80762 92036`, `WhatsApp →`, `Instagram @ourelads`, `LinkedIn /company/ourel-ads`).
  - **Right:** Clean 2-column form (`Name*`, `Company`, `Email*`, `Phone`, `Service`, `Budget`, `Message*`, honeypot, `Start a project` button, inline validation + loading + success + error states with direct `mailto:` fallback).
- **Mobile (`390px`):** Single-column form (`>= 48px` tall inputs/selects) + direct channels below + sticky bottom-right `52×52px` WhatsApp FAB (`aria-label="Chat on WhatsApp"`) positioned cleanly above safe-area bottom.
- **Footer:** Compact 3-column dark footer (`Company`, `Services`, `Connect`) + legal/copyright + no placeholder cookie banner text.

---

## 2. Inner Pages (Shared Design System, Lighter Motion)

| Route | Structure & Lighter Motion Treatment |
|---|---|
| `/work` | Editorial header (`1` line display + filter bar) → Full crawlable Work grid (all 9+ projects) → 11-brand Reel Showcase strip (click-to-play `<dialog>`, no auto-aborting marquee downloads) → Studio CTA. |
| `/services` | Compact architectural hero → Category jump pills → Expanded 8-service interactive breakdown with deliverables & direct `/contact?service=` prefill → In-house production workflow summary. |
| `/about` | Agency story (`Founded 2022 · New Delhi & Bhopal`) → OUREL philosophy & 5-step process summary → Leadership & studio desks (`Rasikavijaylakshmi`, `Abhay Raj`, `Vandana Singh`, plus production/post/strategy/design/growth desks from `/api/team`). |
| `/testimonials` | Single clean header (fixes duplicate H1/H2 bug) → Featured 3 approved named reviews + client outcomes grid. |
| `/contact` | Direct studio lines + interactive project brief form + Delhi & Bhopal studio cards & map embeds. |

---

## 3. Copy Deck — Old vs New (Side-by-Side for Approval)

*Copy discipline: plain, confident English written for Indian brand founders and marketing heads; max 15–20 words per block; zero AI filler ("unleash", "elevate", "seamless") and zero em-dashes.*

| Section | Old Live Site Copy | New Proposed Copy ("ONE TAKE") |
|---|---|---|
| **Hero Headline** | `WE BUILD IDEAS THAT BUILD Brands.` | `We build ideas that build brands.` |
| **Hero Subcopy** | `Ourel Ads is an advertising and creative production agency helping brands turn ideas into content that connects, engages and drives action.` | `Brand films, performance video, and storytelling crafted in-house from first insight to final cut.` |
| **Act 1 (`O · Outreach`)** | `Building meaningful connections with audiences.` | `01 Understand · Outreach: We map your brand, audience, and market tension before a single frame is written.` |
| **Act 2 (`U · Understanding`)** | `Understanding people, culture, behaviour and context.` | `02 Strategise · Understanding: Real Indian cultural insight turned into a clear creative angle.` |
| **Act 3 (`R · Reach`)** | `Taking the right message to the right audience.` | `03 Create · Reach: Scripts, treatments, and visual hooks built to travel across feeds and screens.` |
| **Act 4 (`E · Engagement`)** | `Creating communication people want to watch, remember and interact with.` | `04 Produce · Engagement: Casting, studio shoots, and direction under one roof across Delhi and Bhopal.` |
| **Act 5 (`L · Loyalty`)** | `Turning attention into lasting relationships with brands.` | `05 Deliver · Loyalty: Edit, grade, sound, and platform cuts built to turn attention into brand equity.` |
| **About Lead** | `A growth partner, not a vendor.` | `One creative partner from brief to broadcast.` |
| **About Body** | `Founded in 2022 and headquartered in New Delhi, Ourel Ads brings research, strategy, concept, scripting, casting, production, editing and delivery under one roof.` | `Founded in 2022 across New Delhi and Bhopal, Ourel Ads unites strategy, scripting, shoots, and post-production under one roof.` |
| **Work Section Lead** | `Ideas brought to life through strategy, storytelling and production.` | `Campaigns built for consumer, fintech, and edtech leaders across India.` |
| **Services Section Lead** | `From concept to delivery, we bring the complete creative process under one roof — strategy, production and performance.` | `Eight core capabilities, from national brand films to high-velocity performance cuts.` |
| **Testimonials Hero** | *(Duplicated twice)* `Don't Just Take Our Word For It. We've helped brands across industries connect with their audiences and grow their business.` | `What marketing leaders say after shipping with us.` |
| **Contact Lead** | `Write to us, call, or message on WhatsApp. Studios in New Delhi and MP Nagar, Bhopal.` | `Tell us what you are launching. Studios in New Delhi and MP Nagar, Bhopal.` |
| **Primary CTA** | *(Mixed: "Start a Project →", "Start a Conversation →")* | `Start a project` *(consistent label across nav, hero, services, and footer)* |
