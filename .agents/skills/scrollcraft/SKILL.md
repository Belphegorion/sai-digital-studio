---
name: scrollcraft
description: Scroll-driven narrative architecture, frame-scrubbed canvas engineering, multi-act pacing, mobile art direction, reduced-motion fallbacks, and multi-viewport scroll verification.
---

# Scrollcraft (Scroll-Driven Narrative & Frame Engine)

Treat scroll as a continuous cinema timeline where real HTML copy sits cleanly over a scrubbed visual stage.

## Core Rules
1. **Narrative Spine**: Map every act to a distinct shift in understanding (here: the five acts of OUREL matching the client's 5-step process), with real, readable HTML over the canvas and zero text baked into generated frames.
2. **Canvas Scrubbing Engineering**:
   - One sticky `<canvas>` per act mapped to scroll progress with light damping (`lerp`), drawing inside `requestAnimationFrame` only on frame changes, capping `devicePixelRatio` at `2`.
   - Preload poster + Act 1 immediately, stream next act ahead, release far-away frames.
   - Use `manifest.json` for dynamic frame counts and dimensions—never hard-code counts.
3. **Mobile & Reduced Motion**:
   - Dedicated portrait `9:16` frames on mobile (verifying subject framing first) and lighter budgets (`<= 2.5 MB` per act mobile, `<= 6 MB` desktop).
   - Under `prefers-reduced-motion` or `Save-Data`, render crisp static posters and full readable HTML with zero scrub loops.
   - Never hijack native scroll; always include a visible "Skip to work" link.
4. **Verification**: Inspect rendered screenshots across desktop and mobile scroll positions, contrast against brightest frames, fast/reverse scroll, and resize/orientation shifts.
- **Reference**: Full global skill at `~/.gemini/config/skills/scroll-craft/SKILL.md`.
