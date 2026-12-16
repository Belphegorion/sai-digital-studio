---
name: karpathy-guidelines
description: Behavioral guidelines to reduce common LLM coding mistakes: surface assumptions, keep code minimal and simple, make surgical changes, and define verifiable success criteria.
---

# Karpathy Guidelines

1. **Think Before Coding**: Surface assumptions explicitly. If facts, assets, or requirements are missing or ambiguous, mark them clearly (`[NEEDS CLIENT INPUT]`) and ask rather than inventing.
2. **Simplicity First**: Minimum clean code that solves the problem. No speculative abstractions, no unused config, no unnecessary complexity.
3. **Surgical Changes**: Every edit must trace directly to the task. Avoid touching unrelated files or leaving dead code behind.
4. **Goal-Driven Execution**: Define concrete verification checks before building and verify each target (breakpoints, Lighthouse metrics, accessibility, scroll behavior, form states) after implementation.
- **Reference**: Full global skill at `~/.gemini/config/skills/karpathy-guidelines/SKILL.md`.
