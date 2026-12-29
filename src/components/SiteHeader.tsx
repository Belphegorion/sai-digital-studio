"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { SITE_INFO } from "@/data/saiStudio";
import { SaiLogo } from "./SaiLogo";
import { CharRollText } from "./ui/CharRollText";
import { ThemeToggle } from "./ui/ThemeToggle";

const NAV_LINKS = [
  { label: "Portfolio", href: "/work" },
  { label: "Films", href: "/films" },
  { label: "Services", href: "/services" },
  { label: "Packages", href: "/packages" },
  { label: "About", href: "/about" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen]);

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[var(--bg-canvas)]/92 border-b border-[var(--rule-hairline)] transition-colors duration-200">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 h-16 md:h-20 flex items-center justify-between gap-4">
        {/* Official Brand Emblem + Wordmark */}
        <Link
          href="/"
          className="inline-flex items-center gap-3 group min-h-[44px]"
        >
          <SaiLogo size={38} />
          <span className="flex flex-col leading-none">
            <span className="font-display text-xl md:text-[22px] font-medium tracking-[-0.015em] text-[var(--ink-primary)] group-hover:text-[var(--accent-bright)] transition-colors">
              Sai Digital Studio
            </span>
            <span className="hidden sm:inline-block text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)] mt-1">
              Jagatsinghpur · Est. 2018
            </span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium tracking-tight min-h-[44px] inline-flex items-center px-1 border-b-2 transition-colors duration-200 ${
                  active
                    ? "text-[var(--accent-bright)] border-[var(--accent-metallic)]"
                    : "text-[var(--ink-secondary)] border-transparent hover:text-[var(--ink-primary)] hover:border-[var(--rule-strong)]"
                }`}
              >
                <CharRollText text={item.label} />
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={SITE_INFO.phoneHref}
            className="hidden xl:inline-flex items-center gap-1.5 min-h-[44px] px-3 text-xs font-medium tabular-nums text-[var(--ink-secondary)] hover:text-[var(--accent-bright)] transition-colors"
            aria-label={`Call ${SITE_INFO.phone}`}
          >
            <Phone size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>{SITE_INFO.phone}</span>
          </a>

          <ThemeToggle />

          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-ink)] text-sm font-medium transition-colors border border-[var(--accent-metallic)]/40"
          >
            <CharRollText
              text="Book Now"
              className="[&>span:last-child]:text-[var(--accent-ink)]"
            />
          </Link>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={drawerOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[var(--rule-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)]"
          >
            {drawerOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {drawerOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-[var(--rule-hairline)] bg-[var(--bg-canvas)] px-5 py-6 space-y-5"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setDrawerOpen(false)}
                  className={`min-h-[48px] px-3 rounded-[8px] flex items-center justify-between text-lg font-display font-medium ${
                    active
                      ? "bg-[var(--accent-subtle)] text-[var(--accent-bright)]"
                      : "text-[var(--ink-primary)] hover:bg-[var(--bg-surface)]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-xs uppercase tracking-widest text-[var(--ink-muted)]">
                    &rarr;
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="pt-4 border-t border-[var(--rule-hairline)] flex flex-col gap-3">
            <Link
              href="/contact"
              onClick={() => setDrawerOpen(false)}
              className="w-full min-h-[48px] rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-ink)] text-sm font-medium flex items-center justify-center"
            >
              Book Consultation &amp; Dates
            </Link>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-secondary)] pt-1">
              <a
                href={SITE_INFO.phoneHref}
                className="min-h-[44px] inline-flex items-center gap-1.5 font-medium text-[var(--ink-primary)]"
              >
                <Phone size={14} aria-hidden="true" />
                <span>{SITE_INFO.phone}</span>
              </a>
              <span>Redhua, Jagatsinghpur · {SITE_INFO.pinCode}</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
