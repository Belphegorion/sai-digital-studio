"use client";

import React, { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

/**
 * Accessible Dark / Light Mode toggle persisting preference cleanly to localStorage
 * and notifying canvas/DotGrid layers via the `ourel-theme-change` custom event.
 */
export function ThemeToggle() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const nextDark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      window.localStorage.setItem("ourel-theme", nextDark ? "dark" : "light");
    } catch {
      // Storage blocked falls back gracefully
    }
    setIsDark(nextDark);
    window.dispatchEvent(new CustomEvent("ourel-theme-change", { detail: { dark: nextDark } }));
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="w-11 h-11 rounded-full border border-[var(--rule-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-bright)] inline-flex items-center justify-center transition-colors shrink-0"
    >
      {isDark ? (
        <Sun size={17} strokeWidth={1.6} aria-hidden="true" />
      ) : (
        <Moon size={17} strokeWidth={1.6} aria-hidden="true" />
      )}
    </button>
  );
}
