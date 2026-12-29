import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { FOUNDER_PROFILE, SITE_INFO } from "@/data/saiStudio";
import { ProofAndStudios } from "@/components/ProofAndStudios";
import { ScrollStack } from "@/components/ui/ScrollStack";

export const metadata: Metadata = {
  title: "About Biswajit Biswal & Sai Digital Studio",
  description:
    "Founded in 2018 by BPFTI Odisha alumnus Biswajit Biswal in Redhua, Jagatsinghpur — capturing 1,000+ weddings across Odisha.",
};

export default function AboutPage() {
  return (
    <div className="pt-20 md:pt-24 bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6 space-y-6">
          <span className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent-bright)]">
            Established {SITE_INFO.founded} · Redhua, Jagatsinghpur
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.02em] leading-[1.04]">
            Stories shaped by film-school training and family warmth
          </h1>

          <div className="space-y-4 text-base text-[var(--ink-secondary)] leading-relaxed">
            {FOUNDER_PROFILE.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              href="/packages"
              className="inline-flex items-center min-h-[44px] px-6 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-ink)] text-xs font-semibold transition-colors"
            >
              Explore Packages
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center min-h-[44px] px-6 rounded-full border border-[var(--rule-strong)] text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--accent-metallic)] transition-colors"
            >
              Schedule a Studio Visit
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="dark relative aspect-[4/3] rounded-[14px] overflow-hidden bg-[#141313] border border-[#C9A24D]/40 shadow-2xl">
            <img
              src={FOUNDER_PROFILE.portrait}
              alt={`${FOUNDER_PROFILE.name} — ${FOUNDER_PROFILE.role}`}
              width={880}
              height={660}
              className="w-full h-full object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#141313]/90 via-transparent to-transparent"
            />
            <div className="absolute bottom-5 left-5 right-5 space-y-1">
              <p className="font-display text-2xl font-medium text-[#F5F0E6]">
                {FOUNDER_PROFILE.name}
              </p>
              <p className="text-xs font-medium text-[#E2BE6B]">
                {FOUNDER_PROFILE.education}
              </p>
            </div>
          </div>
        </div>
      </section>

      <ScrollStack />
      <ProofAndStudios />
    </div>
  );
}
