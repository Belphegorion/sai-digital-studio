"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { OurelMark } from "./OurelMark";
import { Magnet } from "./ui/Magnet";
import { CharRollText } from "./ui/CharRollText";
import { ThemeToggle } from "./ui/ThemeToggle";

const NAV_LINKS = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/testimonials", label: "Testimonials" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:bg-[#7C3AED] focus:text-white focus:rounded-full focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      <header
        className={`fixed top-0 inset-x-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-300 ${
          scrolled
            ? "liquid-glass-light border-b border-[var(--rule-hairline)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 h-16 md:h-[72px] flex items-center justify-between gap-2 sm:gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 min-w-[44px] min-h-[44px] shrink-0"
            aria-label="Ourel Ads homepage"
          >
            <OurelMark size={32} />
            <span className="hidden md:inline font-body font-semibold text-sm tracking-[0.12em] uppercase text-[var(--ink-primary)] whitespace-nowrap">
              Ourel Ads
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1 lg:gap-2">
            {NAV_LINKS.map((item) => {
              const active =
                pathname === item.href ||
                (item.href === "/work" && pathname.startsWith("/work/"));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group px-3.5 py-2 min-h-[44px] inline-flex items-center text-[14px] font-medium rounded-full transition-colors duration-150 whitespace-nowrap ${
                    active
                      ? "text-[var(--accent-bright)] bg-[var(--accent-subtle)]"
                      : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-surface)]"
                  }`}
                >
                  <CharRollText text={item.label} />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <ThemeToggle />

            <Magnet strength={0.2}>
              <Link
                href="/contact"
                className="group relative overflow-hidden btn-primary text-[13px] md:text-[14px] px-3.5 sm:px-5"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/20 to-transparent"
                />
                <span className="relative z-10">
                  <CharRollText
                    text="Start a project"
                    className="text-white [&>span:last-child]:text-white"
                  />
                </span>
              </Link>
            </Magnet>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[var(--rule-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)]"
            >
              {menuOpen ? <X size={18} strokeWidth={1.6} /> : <Menu size={18} strokeWidth={1.6} />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-40 md:hidden bg-[var(--bg-canvas)] pt-20 pb-8 px-6 flex flex-col justify-between border-t border-[var(--rule-hairline)]"
        >
          <nav aria-label="Mobile menu links" className="flex flex-col divide-y divide-[var(--rule-hairline)]">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`py-4 min-h-[52px] flex items-center justify-between font-display text-2xl font-medium tracking-tight ${
                    active ? "text-[var(--accent-bright)]" : "text-[var(--ink-primary)]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-sm font-body font-normal text-[var(--ink-secondary)]">→</span>
                </Link>
              );
            })}
          </nav>

          <div className="pt-6 border-t border-[var(--rule-hairline)] space-y-3 text-sm text-[var(--ink-secondary)]">
            <p className="font-medium text-[var(--ink-primary)]">New Delhi HQ · Bhopal Studio</p>
            <div className="flex flex-wrap gap-4">
              <a href="tel:+918076292036" className="underline underline-offset-4 text-[var(--ink-primary)] py-1">
                +91 80762 92036
              </a>
              <a href="mailto:info@ourelads.com" className="underline underline-offset-4 text-[var(--ink-primary)] py-1">
                info@ourelads.com
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
