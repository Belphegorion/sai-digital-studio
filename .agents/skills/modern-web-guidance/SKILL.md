---
name: modern-web-guidance
description: Search and apply modern web platform best practices (HTML/CSS/DOM, forms, accessibility, scroll-driven animations, Core Web Vitals, images, security) via npx modern-web-guidance before writing custom UI or client JS.
---

# Modern Web Guidance

Consult current web platform standards before implementing HTML, CSS, forms, modals, accessibility, performance optimizations, or client-side JS.

## Workflow
1. Search by capability (2–5 word generic query, no framework names):
   ```powershell
   npx.cmd -y modern-web-guidance@latest search "<query>"
   ```
2. Retrieve matching guide IDs:
   ```powershell
   npx.cmd -y modern-web-guidance@latest retrieve "<id>"
   ```
3. Apply Baseline Widely Available patterns directly and include graceful fallbacks where required (such as `prefers-reduced-motion`, connection-aware loading, progressive enhancement).
4. Cross-check forms, validation, semantic HTML, focus management, contrast, LCP/CLS/INP, and metadata against retrieved guidance.
- **Reference**: Full global skill at `~/.gemini/config/plugins/modern-web-guidance-plugin/skills/modern-web-guidance/SKILL.md`.
