"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Film, Play, X } from "lucide-react";
import {
  PORTFOLIO_ITEMS,
  SITE_INFO,
  type PortfolioEntry,
} from "@/data/saiStudio";
import { CoverflowWorkCarousel } from "./ui/CoverflowWorkCarousel";
import { InteractiveButton } from "./ui/InteractiveButton";
import { SpotlightCard } from "./ui/SpotlightCard";
import { BlurText } from "./ui/BlurText";

const CATEGORIES: { label: string; slug: "all" | PortfolioEntry["categorySlug"] }[] = [
  { label: "All Stories", slug: "all" },
  { label: "Wedding", slug: "wedding" },
  { label: "Pre-Wedding", slug: "pre-wedding" },
  { label: "Candid", slug: "candid" },
  { label: "Engagement", slug: "engagement" },
  { label: "Fashion", slug: "fashion" },
];

export function WorkShowcase() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeFilm, setActiveFilm] = useState<{
    title: string;
    subtitle: string;
    embedUrl: string;
  } | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const filteredEntries = useMemo(() => {
    if (selectedCategory === "all") return PORTFOLIO_ITEMS;
    return PORTFOLIO_ITEMS.filter((p) => p.categorySlug === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeFilm && !dialog.open) {
      dialog.showModal();
    } else if (!activeFilm && dialog.open) {
      dialog.close();
    }
  }, [activeFilm]);

  const handleOpenShowreel = () => {
    setActiveFilm({
      title: "Sai Digital Studio — Wedding Showreel",
      subtitle: "4K Cinematic Highlights · Odisha Weddings & Pre-Weddings",
      embedUrl: SITE_INFO.showreelEmbedUrl,
    });
  };

  const handlePlayEntryFilm = (entry: PortfolioEntry) => {
    if (!entry.youtubeEmbed) return;
    setActiveFilm({
      title: `${entry.coupleOrSubject} — ${entry.title}`,
      subtitle: `${entry.categoryLabel} · ${entry.locationNote}`,
      embedUrl: entry.youtubeEmbed,
    });
  };

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative z-10 py-16 md:py-24 border-t border-[var(--rule-hairline)] bg-[var(--bg-canvas)]/78 backdrop-blur-[2px]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
        {/* Heading + Showreel Launch Plinth */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent-bright)]">
              Curated Portfolio · Real Odisha Celebrations
            </span>
            <BlurText
              as="h2"
              id="work-heading"
              mode="scroll"
              text="Weddings, pre-weddings & candid heirlooms"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.02em] leading-[1.06] text-[var(--ink-primary)]"
            />
            <p className="text-base text-[var(--ink-secondary)] leading-relaxed">
              Every gallery is built around genuine expression, honest skin tones, and coastal Odisha golden hour. Films stream on click with zero background lag.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleOpenShowreel}
              className="inline-flex items-center gap-2.5 min-h-[44px] px-5 py-2.5 rounded-full bg-[#141313] hover:bg-[#23201B] text-[#E2BE6B] text-sm font-medium border border-[#C9A24D]/45 transition-colors"
            >
              <Play size={15} fill="currentColor" aria-hidden="true" />
              <span>Watch Showreel</span>
            </button>

            <InteractiveButton href="/films" variant="secondary">
              Cinema Films
            </InteractiveButton>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter portfolio stories by genre">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`min-h-[44px] px-4 rounded-full text-xs font-medium tracking-wide transition-colors border ${
                  active
                    ? "bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent-metallic)]"
                    : "bg-[var(--bg-surface)] text-[var(--ink-secondary)] border-[var(--rule-hairline)] hover:border-[var(--accent-metallic)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* 3D Coverflow Work Gallery */}
        <CoverflowWorkCarousel entries={filteredEntries} onPlayFilm={handlePlayEntryFilm} />

        {/* Crawlable Editorial Portfolio Directory */}
        <div className="pt-4">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--ink-muted)]">
              Featured Story Index ({filteredEntries.length})
            </h3>
            <Link
              href="/work"
              className="inline-flex items-center gap-1 min-h-[44px] text-xs font-medium text-[var(--accent-bright)] hover:underline"
            >
              <span>Full archive</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEntries.slice(0, 6).map((item) => (
              <SpotlightCard key={item.slug} className="overflow-hidden flex flex-col">
                <div className="dark relative aspect-[16/10] bg-[#141313] overflow-hidden">
                  <img
                    src={item.image}
                    alt={`${item.coupleOrSubject} — ${item.title}`}
                    width={640}
                    height={400}
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#141313]/80 via-transparent to-transparent"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#141313]/80 border border-[#C9A24D]/35 text-[11px] font-medium text-[#F5F0E6]">
                    {item.categoryLabel}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1.5">
                    <p className="text-xs font-medium text-[var(--accent-bright)]">
                      {item.coupleOrSubject} · {item.locationNote}
                    </p>
                    <h4 className="font-display text-xl font-medium text-[var(--ink-primary)]">
                      {item.title}
                    </h4>
                    <p className="text-sm text-[var(--ink-secondary)] leading-relaxed line-clamp-2">
                      {item.summary}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-3 border-t border-[var(--rule-hairline)]">
                    <Link
                      href={`/work/${item.slug}`}
                      className="inline-flex items-center gap-1 min-h-[44px] text-xs font-medium text-[var(--ink-primary)] hover:text-[var(--accent-bright)] transition-colors"
                    >
                      <span>Story details</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>

                    {item.youtubeEmbed && (
                      <button
                        type="button"
                        onClick={() => handlePlayEntryFilm(item)}
                        className="inline-flex items-center gap-1.5 min-h-[44px] px-3 text-xs font-medium text-[var(--accent-bright)] hover:underline"
                      >
                        <Film size={14} aria-hidden="true" />
                        <span>Play film</span>
                      </button>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </div>

      {/* Native Accessible YouTube Theater Dialog (Loads on Click Only) */}
      <dialog
        ref={dialogRef}
        onClose={() => setActiveFilm(null)}
        aria-label={activeFilm?.title ?? "Cinema film preview"}
        className="w-[94vw] max-w-4xl m-auto p-0 rounded-[14px] bg-[#141313] text-[#F5F0E6] border border-[#C9A24D]/45 shadow-2xl backdrop:bg-black/80"
      >
        {activeFilm && (
          <div className="p-4 sm:p-6 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#E2BE6B]">
                  {activeFilm.subtitle}
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-medium text-[#F5F0E6] mt-0.5">
                  {activeFilm.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveFilm(null)}
                aria-label="Close film player"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-[#F5F0E6] flex items-center justify-center shrink-0 transition-colors"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-video w-full rounded-[10px] overflow-hidden bg-black border border-white/10">
              <iframe
                src={activeFilm.embedUrl}
                title={activeFilm.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
