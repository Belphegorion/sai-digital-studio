# Ourel Ads (`https://ourelads.com`) — Phase 1 Technical, Content & Visual Audit

**Audit date:** 2026-12-15  
**Scope:** Live inspection of `/`, `/work`, `/services`, `/about`, `/testimonials`, `/contact`, and sample detail route `/work/infinix-product-launch` across desktop (`1440×900`) and mobile (`390×844`), raw HTML/CSS/JS inspection, API endpoint inspection, and asset extraction into `audit-assets/`.  
**Note on sources:** All claims below are verified directly from browser renders, saved screenshots, raw HTML responses, `style.css`, `main.js`, `layout.js`, and `/api/*` JSON payloads. Missing or unverified claims are flagged `[NEEDS CLIENT INPUT]`.

---

## 1. Audit Health Score (Impeccable Diagnostic)

| # | Dimension | Score | Key Finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | **1 / 4** | Invisible scroll-revealed headings (`opacity: 0` until observer fires), white-on-white `CASE STUDY` badges (`Brands.live`, `Bansal Group`), low-contrast `"OUREL"` wordmark on scrolled white header, `32×24px` mobile hamburger & `23–26px` footer/cookie targets (`< 44×44px`), generic `aria-label`s, missing focus styles on general nav/cards. |
| 2 | Performance | **2 / 4** | Marquee `<video preload="none">` previews fire and abort (`net::ERR_ABORTED`) range requests repeatedly on scroll; heavy unoptimized `.jpeg` client logos (`bansal-group.jpeg` is `202 KB` for a small logo tile); raw HTML contains zero portfolio/client markup until client JS fetches APIs. |
| 3 | Responsive Design | **2 / 4** | Zero horizontal overflow at `390px` (`body` width `375.2px`), but the cookie consent banner covers ~80% of mobile viewport on first paint with giant stacked buttons occluding hero CTAs, and mobile tap targets fall below `44×44px`. |
| 4 | Theming | **1 / 4** | Over-saturated purple gradients (`#6D28D9` → `#7C3AED`) across hero scrims, buttons, glows, and banners; raw rectangular client `.jpeg`s clash with card tints; scrolled header leaks light text on white. |
| 5 | Implementation Integrity | **1 / 4** | Production site ships unfinished placeholders: `#play-showreel` renders `[Showreel video embed goes here]`, cookie banner prints `(Placeholder copy for legal/product review.)`, raw HTML counters read `0+`, Work grid is invisible to non-JS crawlers, and `/testimonials` duplicates its hero heading immediately below itself. |
| **Total** | | **7 / 20** | **Poor (major overhaul required)** |

### Implementation Integrity Verdict: **FAIL**
While the agency's core positioning, service structure, and 11 real client reel `.mp4` videos are strong assets, the live codebase fails basic production integrity: a non-functional showreel placeholder on the homepage, placeholder legal text in a blocking cookie banner, `0+` raw HTML counters, client-only Work grid hydration, mismatched logo/brand mappings (`Upgrad` mapped to `Oolka`'s PNG), and inconsistent client/testimonial records across pages.

---

## 2. Extracted Brand Tokens, Fonts & Existing Assets

### Brand Colors (`audit-assets/raw-html/style.css`)
- **Logo (`audit-assets/logos/logo.webp`, `logo.jpeg`)**: Square white tile containing a violet-gradient geometric `OA` monogram (`#A78BFA` → `#7C3AED` → `#5B21B6`) above spaced uppercase `OUREL ADS`.
- **CSS Palette**:
  - Purples: `--purple: #5B21B6`, `--purple-rich: #6D28D9`, `--purple-mid: #7C3AED`, `--purple-light: #A78BFA`, `--purple-pale: #EDE9FE`, `--purple-deep: #2E1065`, `--purple-ink: #120524`
  - Neutrals: `--black: #080810`, `--charcoal: #111118`, `--dark: #171724`, `--mid: #222234`, `--white: #FFFFFF`, `--off-white: #F8F7F4`, `--cream: #FBFBFA`, `--grey-100`–`--grey-800`

### Typography (`Google Fonts` woff2)
- **Display**: `'Playfair Display', Georgia, serif` (weights `700`, `800`, `900`, italic `700`, `800`), `h1` `clamp(2.4rem, 5.5vw, 4.4rem)`.
- **Body**: `'Inter', system-ui, -apple-system, sans-serif` (weights `300–900`), `line-height: 1.65`.

### Downloaded Assets (`audit-assets/`)
- **Logos**: `audit-assets/logos/logo.webp` (`17 KB`), `logo.jpeg` (`42 KB`).
- **Editorial / Studio Photos**: `hero_bg.jpg` (`724 KB`), `hero_bg.webp` (`65 KB`), `who-we-are.jpg` (`768 KB`), `why-choose.jpg` (`770 KB`), `img1.jpeg` (`320 KB`).
- **Client Marks**: `infinix.jpeg`, `goodscore.jpeg`, `seekho.jpeg`, `brands-live.jpeg`, `gocredit.jpeg`, `vyapar.jpeg`, `bansal-group.jpeg` (`202 KB`), `fatakpay.jpeg`, `bachatt.jpeg`, `jar.jpeg`, plus `IMG_2402.PNG` (**Oolka**), `IMG_2403.PNG` (**Dainik Bhaskar**), `IMG_2404.JPG.jpeg` (**Guru**), `whatsapp-studio.jpeg` (**HabitGold**).
- **Reel Posters (`.jpg` downloaded) & Live Videos (`.mp4` verified on server)**: 11 reels at `/assets/reels/<slug>.{jpg,mp4}` for `bachatt`, `brand-live`, `dainik-bhaskar`, `fatak-pay`, `go-credit`, `good-score`, `habit-gold`, `jar`, `seekho`, `upgrad`, `vyapar`.

---

## 3. What Works (Preserve & Build On)

1. **Clear Positioning & Frameworks**: "We build ideas that build brands", the `OUREL` philosophy (Outreach, Understanding, Reach, Engagement, Loyalty), and the 5-step process (Understand, Strategise, Create, Produce, Deliver) give the agency a cohesive narrative spine.
2. **Real Vertical Reel Assets**: 11 real client `.mp4` reels load and play inside `<dialog>` on click (`/assets/reels/<slug>.mp4`), proving real commercial output across fintech, edtech, and consumer brands.
3. **Hardened Contact Form Lifecycle (`main.js` lines 719–970)**: Client-side validation, `aria-invalid`, honeypot (`#form-website`), UUID `Idempotency-Key`, `sessionStorage` retry state, `/api/contact` JSON POST, `/thank-you` redirect, and direct `mailto:` fallback are thoughtfully engineered.
4. **Clean Mobile Base Width & Consent-First Tagging**: No horizontal overflow at `390px` across all 6 pages, and `layout.js` defers GTM (`GTM-WR9QLGC5`) until explicit consent.
5. **Comprehensive 8-Service Taxonomy**: Clear titles, descriptions, and JSON-LD `ItemList` schema on `/services`.

---

## 4. What Fails (Ranked Fixes by Severity)

### P0 — Blocking / Broken Core Functionality
1. **Broken Homepage Showreel (`/` `#play-showreel`)**: Clicking play replaces `#showreel-placeholder` with literal placeholder text `[Showreel video embed goes here]` (`main.js` line 999).  
   - *Fix*: Embed/stream the confirmed agency showreel video (or curated poster + click-to-play `<video>`). `[NEEDS CLIENT INPUT: showreel file/link]`
2. **Cookie Consent Banner Shipped With Placeholder Copy & Mobile Viewport Takeover**: Live banner prints `"(Placeholder copy for legal/product review.)"` and on `390px` mobile stacks three giant pill buttons that block ~80% of the hero (`step_15_shot_1.png`).  
   - *Fix*: Replace with final approved legal copy (or clean compact bottom bar if analytics remain optional) so hero CTAs are never occluded.
3. **Work Grid Invisible in Raw HTML (`/`, `/work`)**: `#portfolio-grid`, `#client-logos-grid`, and `#reels-track` are empty in server HTML (`work.html` lines 51, 64, 85) and only populate via JS. Search engines and non-JS clients see zero projects, titles, or descriptions.  
   - *Fix*: Render all project titles, brands, categories, and descriptions statically/SSR in HTML via Next.js App Router.
4. **Homepage Counters Read `0+` in Raw HTML (`/`)**: `home.html` lines 117 & 123 hardcode `<span class="counter" data-target="50">0</span>+` and `1000`. Crawlers and reduced-motion/no-JS users see `0+ Brands` and `0+ Videos`.  
   - *Fix*: Put confirmed real values directly in the markup and animate visually in JS without hiding truth from DOM/accessibility trees.

### P1 — Major Accessibility, Contrast & Brand Integrity Issues
5. **Unreadable `"CASE STUDY"` Badges on Light Work Cards (`/work`, `/`)**: White `.portfolio-thumb-label` text sits on `#f4f8fb` (`Brands.live`) and `#fffaf5` (`Bansal Group`) card backgrounds (`step_24_shot_1.png`), failing WCAG contrast completely.
6. **Scroll-Reveal `[data-animate]` Hides Content (`opacity: 0`)**: Headings such as `"EVERY STAGE OF BRAND COMMUNICATION"`, `"THE OUREL WAY"`, and `"U — UNDERSTANDING"` remain invisible or near-black-on-dark (`step_10_shot_1.png`, `step_29_shot_1.png`) until IntersectionObserver finishes.
7. **Scrolled Header Wordmark Contrast Defect**: When `.header.scrolled` turns white, `"OUREL"` loses contrast on mobile/scrolled states (`step_48_shot_2`, `step_10_shot_1`).
8. **Brand & Logo Mismatch Across Pages**:
   - **Upgrad reel uses Oolka's logo**: `main.js` line 272 maps `Upgrad` (`upgrad.mp4`) to `assets/IMG_2402.PNG`, which is actually **Oolka**.
   - **Inconsistent brand counts**: 14 brands in `home.html` marquee, 10 in `/api/clients` (missing Oolka, Dainik Bhaskar, Guru, HabitGold; adding Jar), 9 in `/api/projects` (missing Jar), 11 in `reelVideoAssets` (drops Infinix; adds Dainik Bhaskar, HabitGold, Upgrad).
   - **Raw rectangular `.jpeg` logos**: Client logos sit inside mismatched square JPEG boxes on rounded cards (`Bachatt`, `Brands.live`, `Bansal Group`) instead of unified monochrome/vector marks.
9. **Mobile Tap Targets `< 44×44px`**: Hamburger button is `32×24px`, footer links `23px` tall, `Cookie preferences` button `26px` tall.
10. **Duplicated Hero & Section Copy (`/testimonials`)**: Repeats `"CLIENT LOVE / Don't Just Take Our Word For It."` twice back-to-back (`step_39_shot_1.png`).

### P2 — Performance, SEO & Experience Gaps
11. **Missing `og:image` & Incomplete Schema**: None of the 6 main pages declare `og:image`; only `/` (`Organization`), `/services` (`ItemList`), and `/testimonials` (`WebPage`) have JSON-LD; `LocalBusiness` schema for New Delhi & Bhopal studios is absent.
12. **Range Request Aborts & Uncentered Reel Dialog**: Carousel `<video>` previews abort (`ERR_ABORTED`) when scrolling in/out of the marquee, and `#reel-player-dialog` renders left-aligned instead of centered on `/work`.
13. **Generic Purple Gradients, Emoji Icons & Repetitive Grids**: Services hero uses Unicode emojis (`🎬`, `⚡`, `🎭`, `✨`, `📱`); `work/<slug>` detail pages (`work-detail-infinix.html`) have `noindex, follow` and contain only a title, brand tag, and square JPEG logo with zero case-study content (`full_description: null`).
14. **Team Data Unused on `/about`**: `/api/team` returns 9 entries (including `Rasikavijaylakshmi — Founder & Creative Director`, `Abhay Raj`, `Vandana Singh`), yet `/about` renders no team section.

---

## 5. Content & Claims Inventory (With Confirmation Status)

### A. Confirmed Agency Facts (Observed Consistently)
- **Name**: Ourel Ads (`https://ourelads.com`)
- **Founded**: 2022
- **Studios**: New Delhi (HQ, PIN 110034) & MP Nagar, Bhopal, Madhya Pradesh
- **Headline**: "We build ideas that build brands."
- **Acronym (`OUREL`)**: Outreach · Understanding · Reach · Engagement · Loyalty
- **5-Step Process**: 01 Understand · 02 Strategise · 03 Create · 04 Produce · 05 Deliver
- **8 Services**: Performance Marketing Videos; Brand Films & TVCs; Micro-Dramas & Storytelling; Creative Production; Content Marketing; Digital Marketing; Social Media Content; Motion Graphics & Visual GFX
- **Contact**: `info@ourelads.com`, `+91 80762 92036`, WhatsApp `https://wa.me/918076292036`, Instagram `@ourelads`, LinkedIn `/company/ourel-ads`
- **Contact Form Fields**: `Name*`, `Company`, `Email*`, `Phone`, `Service` (8 options), `Budget` (under ₹1L, ₹1–5L, ₹5–15L, ₹15–50L, ₹50L+), `Message*`

### B. Unified Brand List Across All Sources (`15` Unique Brands Observed)

| Brand | Home Marquee | `/api/clients` | `/api/projects` | Live Reels (`.mp4`) | `/about` | `/services` | `/testimonials` | Status |
|---|---|---|---|---|---|---|---|---|
| **Infinix** | Yes | Yes | Yes | No (`api/reels` only) | Yes | Yes | Yes | `[NEEDS CLIENT INPUT: confirm active list & reel]` |
| **GoodScore** | Yes | Yes | Yes | Yes (`good-score.mp4`) | Yes | No | Yes | `[NEEDS CLIENT INPUT]` |
| **Seekho** | Yes | Yes | Yes | Yes (`seekho.mp4`) | Yes | Yes | Yes | `[NEEDS CLIENT INPUT]` |
| **Brands.live** | Yes | Yes | Yes | Yes (`brand-live.mp4`) | Yes | No | No | `[NEEDS CLIENT INPUT]` |
| **GoCredit** | Yes | Yes | Yes | Yes (`go-credit.mp4`) | Yes | No | No | `[NEEDS CLIENT INPUT]` |
| **Vyapar** | Yes | Yes | Yes | Yes (`vyapar.mp4`) | Yes | No | No | `[NEEDS CLIENT INPUT]` |
| **Bansal Group** | Yes | Yes | Yes | No (`api/reels` only) | Yes | No | No | `[NEEDS CLIENT INPUT]` |
| **FatakPay** | Yes | Yes | Yes | Yes (`fatak-pay.mp4`) | Yes | No | No | `[NEEDS CLIENT INPUT]` |
| **Bachatt** | Yes | Yes | Yes | Yes (`bachatt.mp4`) | Yes | No | No | `[NEEDS CLIENT INPUT]` |
| **Jar** | No | Yes | No | Yes (`jar.mp4`) | Yes | No | No | `[NEEDS CLIENT INPUT]` |
| **Oolka** | Yes (`IMG_2402.PNG`) | No | No | No | No | No | No | `[NEEDS CLIENT INPUT]` |
| **Dainik Bhaskar** | Yes (`IMG_2403.PNG`) | No | No | Yes (`dainik-bhaskar.mp4`) | No | No | No | `[NEEDS CLIENT INPUT]` |
| **Guru** | Yes (`IMG_2404.JPG.jpeg`) | No | No | No | No | No | No | `[NEEDS CLIENT INPUT]` |
| **HabitGold** | Yes (`WhatsApp...jpeg`) | No | No | Yes (`habit-gold.mp4`) | No | No | No | `[NEEDS CLIENT INPUT]` |
| **upGrad** | No | No | No | Yes (`upgrad.mp4`) | No | Yes | No | `[NEEDS CLIENT INPUT]` |

### C. Claims & Proof Requiring Client Confirmation
- **Metrics**: `50+ brands`, `1,000+ videos`, `100M+ views`, `5x faster turnaround`, `100% in-house` — `[NEEDS CLIENT INPUT: confirm exact approved figures before publishing]`
- **Testimonials (3 static cards on `/testimonials` vs 8 records in `/api/testimonials`)**:
  1. **Rohit Sharma**, Marketing Director, Infinix — `[NEEDS CLIENT INPUT: confirm real person, title & written approval]`
  2. **Priya Patel**, Founder, GoodScore — `[NEEDS CLIENT INPUT: confirm real person, title & written approval]`
  3. **Amit Desai**, CMO, Seekho (note: `/api/testimonials` also has a duplicate `#1` attributed to `"Amit, CMO, Seekho"`) — `[NEEDS CLIENT INPUT: confirm real person, title & written approval]`
  4. Five `"Brand Partner"` entries (Vyapar, GoCredit, FatakPay, Seekho) in `/api/testimonials` lack named attributions — `[NEEDS CLIENT INPUT: replace with real named quotes or remove]`
- **Case Study Details**: All 9 entries in `/api/projects` have `full_description: null`, `video_url: null`, `year: null` — `[NEEDS CLIENT INPUT: supply video links, descriptions, and vector/high-res brand logos]`
