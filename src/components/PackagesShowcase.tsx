"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { PACKAGES_LIST, type PackageTier } from "@/data/saiStudio";
import { SpotlightCard } from "./ui/SpotlightCard";

const GROUPS: { id: "all" | PackageTier["group"]; label: string }[] = [
  { id: "all", label: "All Tiers (10)" },
  { id: "cinematic", label: "Cinematic" },
  { id: "professional", label: "Professional" },
  { id: "bothside", label: "Both Side (4 Days)" },
  { id: "prewedding", label: "Pre-Wedding" },
];

export function PackagesShowcase() {
  const [selectedGroup, setSelectedGroup] = useState<"all" | PackageTier["group"]>("all");
  const [selectedDayById, setSelectedDayById] = useState<Record<string, number>>({});

  const visiblePackages =
    selectedGroup === "all"
      ? PACKAGES_LIST
      : PACKAGES_LIST.filter((pkg) => pkg.group === selectedGroup);

  const getActivePricing = (pkg: PackageTier) => {
    const idx = selectedDayById[pkg.id] ?? 0;
    return pkg.pricingByDays[idx] ?? pkg.pricingByDays[0];
  };

  return (
    <div className="space-y-10">
      {/* Group Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter wedding packages by category">
        {GROUPS.map((g) => {
          const active = selectedGroup === g.id;
          return (
            <button
              key={g.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedGroup(g.id)}
              className={`min-h-[44px] px-4 rounded-full text-xs font-medium tracking-wide border transition-colors ${
                active
                  ? "bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent-metallic)]"
                  : "bg-[var(--bg-surface)] text-[var(--ink-secondary)] border-[var(--rule-hairline)] hover:border-[var(--accent-metallic)] hover:text-[var(--ink-primary)]"
              }`}
            >
              {g.label}
            </button>
          );
        })}
      </div>

      {/* Package Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visiblePackages.map((pkg) => {
          const activePricing = getActivePricing(pkg);
          const activeIdx = selectedDayById[pkg.id] ?? 0;

          return (
            <SpotlightCard
              key={pkg.id}
              className={`p-6 sm:p-7 flex flex-col justify-between gap-6 ${
                pkg.featured
                  ? "border-[var(--accent-metallic)] ring-1 ring-[var(--accent-metallic)]/30"
                  : ""
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--accent-bright)]">
                    {pkg.groupTitle}
                  </span>
                  {pkg.badge && (
                    <span className="px-2.5 py-0.5 rounded-full bg-[var(--accent-subtle)] border border-[var(--accent-metallic)]/40 text-[11px] font-semibold text-[var(--accent-bright)]">
                      {pkg.badge}
                    </span>
                  )}
                </div>

                <div>
                  <h2 className="font-display text-2xl font-medium text-[var(--ink-primary)]">
                    {pkg.name}
                  </h2>
                  <p className="font-display text-3xl sm:text-4xl font-medium tabular-slate text-[var(--ink-primary)] mt-2">
                    {activePricing.price}
                    <span className="text-xs font-body font-normal text-[var(--ink-muted)] ml-2">
                      ({activePricing.label})
                    </span>
                  </p>
                </div>

                {/* Day Toggle */}
                {pkg.pricingByDays.length > 1 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {pkg.pricingByDays.map((tier, idx) => {
                      const active = activeIdx === idx;
                      return (
                        <button
                          key={tier.label}
                          type="button"
                          onClick={() =>
                            setSelectedDayById((prev) => ({ ...prev, [pkg.id]: idx }))
                          }
                          className={`min-h-[38px] px-3 rounded-full text-xs font-medium border transition-colors ${
                            active
                              ? "bg-[#141313] text-[#E2BE6B] border-[#C9A24D]"
                              : "bg-[var(--bg-canvas)] text-[var(--ink-secondary)] border-[var(--rule-hairline)] hover:border-[var(--accent-metallic)]"
                          }`}
                        >
                          {tier.label}
                        </button>
                      );
                    })}
                  </div>
                )}

                <ul className="space-y-2.5 pt-2 border-t border-[var(--rule-hairline)]">
                  {pkg.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-[var(--ink-secondary)] leading-relaxed"
                    >
                      <Check
                        size={15}
                        className="text-[var(--accent-bright)] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {pkg.deliveryNote && (
                  <p className="text-xs text-[var(--ink-muted)] pt-1">{pkg.deliveryNote}</p>
                )}
              </div>

              <div className="pt-4 border-t border-[var(--rule-hairline)]">
                <Link
                  href={`/contact?service=${encodeURIComponent(
                    `${pkg.name} (${activePricing.label} — ${activePricing.price})`
                  )}`}
                  className="w-full min-h-[46px] px-4 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-ink)] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Enquire for {pkg.name}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </SpotlightCard>
          );
        })}
      </div>
    </div>
  );
}
