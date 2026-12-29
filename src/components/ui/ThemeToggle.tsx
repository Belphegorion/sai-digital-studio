"use client";

import React, { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

/**
 * Accessible Light / Dark Mode toggle persisting preference cleanly to `sds-theme`
 * (Light Silk Ivory default, Charcoal Obsidian `#141313` optional dark mode)
 * and notifying canvas/DotGrid layers via `sds-theme-change`.
 */
export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const nextDark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      window.localStorage.setItem("sds-theme", nextDark ? "dark" : "light");
    } catch {
      // Storage blocked falls back gracefully
    }
    setIsDark(nextDark);
    window.dispatchEvent(new CustomEvent("sds-theme-change", { detail: { dark: nextDark } }));
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light silk ivory theme" : "Switch to charcoal dark theme"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="w-11 h-11 rounded-full border border-[var(--rule-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-metallic)] inline-flex items-center justify-center transition-colors shrink-0"
    >
      {isDark ? (
        <Sun size={17} strokeWidth={1.6} aria-hidden="true" />
      ) : (
        <Moon size={17} strokeWidth={1.6} aria-hidden="true" />
      )}
    </button>
  );
}
