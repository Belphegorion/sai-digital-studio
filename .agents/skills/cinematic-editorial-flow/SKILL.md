---
name: cinematic-editorial-flow
description: Kinetic UI choreography and scroll flow architecture covering asymmetric heroes, pinned split stages, masked line typography unveils, velocity-reactive strips, and WCAG-accessible motion controls.
---

# Cinematic Editorial Flow

Architectural layout and motion choreography patterns for editorial, cinema-grade web experiences.

## Core Patterns & Guardrails
- **Choreographed Pacing**: Alternate full-bleed pinned stages with breathing room, asymmetric editorial composition, and interactive indexes (never identical repetitive card grids).
- **Typography Reveals**: Use masked line unveils (`overflow: hidden` + `transform`) and crisp `ease-out` / `cubic-bezier(0.22, 1, 0.36, 1)` curves without muddy blur fades or `transition: all`.
- **Hardware-Accelerated Motion**: Animate only `transform`, `opacity`, and `clip-path`. Never combine CSS `transition: transform` with GSAP/Framer transform control on the same element.
- **Accessibility Non-Negotiables**:
  - Respect `prefers-reduced-motion: reduce` (disable continuous loops/scrubbing, snap to readable static states).
  - Minimum `44x44px` tap targets on all controls.
  - High-contrast `:focus-visible` outlines and full keyboard navigation.
- **Reference**: Full global skill at `~/.gemini/config/skills/cinematic-editorial-flow/SKILL.md`.
