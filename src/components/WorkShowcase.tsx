"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Play, X } from "lucide-react";
import { WORK_PROJECTS, type WorkProject } from "@/data/ourel";
import { SpotlightCard } from "./ui/SpotlightCard";
import { CoverflowWorkCarousel } from "./ui/CoverflowWorkCarousel";
import { BlurText } from "./ui/BlurText";

type FilterValue = "all" | WorkProject["categorySlug"];

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All" },
  { value: "brand", label: "Brand Films" },
  { value: "performance", label: "Performance" },
  { value: "micro-drama", label: "Micro-Dramas" },
  { value: "social", label: "Social" },
  { value: "motion", label: "Motion" },
];

export function WorkShowcase({ showHeaderCta = true }: { showHeaderCta?: boolean }) {
  const shouldReduce = useReducedMotion();
  const [filter, setFilter] = useState<FilterValue>("all");
  const [modalItem, setModalItem] = useState<{
    title: string;
    brand: string;
    videoUrl: string | null;
    poster: string;
    isShowreel?: boolean;
  } | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const showreelWrapRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const filterBarRef = useRef<HTMLDivElement>(null);

  // Scroll-shrinking headline + Showreel clip-path iris scroll reveal
  const { scrollYProgress: headProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start center"],
  });
  const headingScale = useTransform(headProgress, [0, 1], [1.14, 1]);

  const { scrollYProgress: reelProgress } = useScroll({
    target: showreelWrapRef,
    offset: ["start end", "center center"],
  });
  const reelClip = useTransform(
    reelProgress,
    [0, 1],
    ["inset(7% 6% 7% 6% round 16px)", "inset(0% 0% 0% 0% round 6px)"]
  );
  const reelScale = useTransform(reelProgress, [0, 1], [0.95, 1]);

  const visibleProjects =
    filter === "all"
      ? WORK_PROJECTS
      : WORK_PROJECTS.filter((p) => p.categorySlug === filter);

  useEffect(() => {
    const el = filterBarRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (el.scrollWidth > el.clientWidth && Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (modalItem) {
      if (!dlg.open) dlg.showModal();
    } else if (dlg.open) {
      dlg.close();
    }
  }, [modalItem]);

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="work-heading"
      className="overflow-x-clip py-16 md:py-24 border-t border-[var(--rule-hairline)] bg-transparent"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:pl-12 lg:pr-24">
        {/* Scroll-Shrinking Editorial Heading */}
        <div className="max-w-2xl space-y-3 mb-10">
          <motion.div
            style={shouldReduce ? undefined : { scale: headingScale, transformOrigin: "left center" }}
            className="will-change-transform"
          >
            <BlurText
              as="h2"
              mode="scroll"
              text="Work that earns the second look"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.025em] leading-[1.06] text-[var(--ink-primary)]"
            />
          </motion.div>
          <p className="text-base text-[var(--ink-secondary)] leading-relaxed">
            Drag, swipe, or scrub horizontally through the 3D reel showcase. Videos load only on demand when clicked.
          </p>
          {showHeaderCta && (
            <div className="pt-1">
              <Link
                href="/work"
                className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-medium text-[var(--accent-bright)] hover:text-[var(--ink-primary)] transition-colors"
              >
                <span>View full archive ({WORK_PROJECTS.length})</span>
                <ArrowUpRight size={16} strokeWidth={1.6} aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>

        {/* Scroll-Scrubbed Clip-Path Iris Reveal Showreel Plinth (.dark explicit scoping) */}
        <div ref={showreelWrapRef} className="mb-14">
          <motion.div
            style={
              shouldReduce
                ? undefined
                : { clipPath: reelClip, scale: reelScale }
            }
            className="will-change-transform"
          >
            <SpotlightCard
              spotlightColor="rgba(124, 58, 237, 0.24)"
              className="dark rounded-[6px] border border-[rgba(17,17,19,0.22)] bg-[#111113]"
            >
              <div className="aspect-[16/9] max-h-[540px] w-full relative">
                <img
                  src="/images/editorial/hero-bg.webp"
                  alt="Ourel Ads production set behind the scenes, Showreel 2026"
                  width={1600}
                  height={900}
                  loading="lazy"
                  className="w-full h-full object-cover opacity-80"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#111113]/90 via-[#111113]/25 to-[#111113]/45"
                />

                <div className="absolute top-4 left-4 sm:top-6 sm:left-6 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#111113]/85 border border-white/15 text-xs font-medium text-white">
                    Showreel 2026
                  </span>
                  <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-full bg-white/10 text-xs font-normal text-white/90">
                    Master file [NEEDS CLIENT INPUT]
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setModalItem({
                      title: "Agency Showreel (2026)",
                      brand: "Ourel Ads",
                      videoUrl: null,
                      poster: "/images/editorial/hero-bg.webp",
                      isShowreel: true,
                    })
                  }
                  aria-label="Play Agency Reel, Ourel Ads Showreel"
                  className="group absolute inset-0 w-full h-full flex flex-col items-center justify-center gap-4 text-white focus-visible:outline-offset-[-4px]"
                >
                  <span className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full bg-[#6D28D9] group-hover:bg-[#5B21B6] text-white flex items-center justify-center shadow-lg transition-colors">
                    <Play size={26} fill="currentColor" aria-hidden="true" className="ml-0.5" />
                  </span>
                  <span className="font-display text-sm sm:text-base font-medium text-white">
                    Play agency reel
                  </span>
                </button>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>

        {/* Horizontal Liquid-Glass Category Filter Strip */}
        <div className="flex items-center gap-2 pb-4 mb-8 border-b border-[var(--rule-hairline)]">
          <button
            type="button"
            onClick={() => filterBarRef.current?.scrollBy({ left: -200, behavior: "smooth" })}
            aria-label="Scroll categories left"
            className="md:hidden shrink-0 w-11 h-11 rounded-full liquid-glass-light flex items-center justify-center text-[var(--ink-primary)] active:scale-95 transition-transform"
          >
            <ArrowLeft size={16} aria-hidden="true" />
          </button>

          <div
            ref={filterBarRef}
            role="tablist"
            aria-label="Filter projects by category"
            className="filter-scroll flex-1 min-w-0 flex flex-nowrap items-center gap-2 overflow-x-auto scroll-smooth py-1 [mask-image:linear-gradient(to_right,transparent,black_4%,black_90%,transparent)] sm:[mask-image:none]"
          >
            {FILTERS.map((f) => {
              const count =
                f.value === "all"
                  ? WORK_PROJECTS.length
                  : WORK_PROJECTS.filter((p) => p.categorySlug === f.value).length;
              const active = filter === f.value;
              return (
                <button
                  key={f.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.value)}
                  className={`relative shrink-0 min-h-[44px] px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                    active
                      ? "text-white"
                      : "liquid-glass-light text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--accent-bright)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-[#6D28D9]"
                    />
                  )}
                  <span className="relative z-10">
                    {f.label} <span className={`${active ? "opacity-95 text-white" : "opacity-80"} text-xs ml-1`}>{count}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => filterBarRef.current?.scrollBy({ left: 200, behavior: "smooth" })}
            aria-label="Scroll categories right"
            className="md:hidden shrink-0 w-11 h-11 rounded-full liquid-glass-light flex items-center justify-center text-[var(--ink-primary)] active:scale-95 transition-transform"
          >
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>

        {/* 3D Perspective Coverflow Carousel */}
        <div className="mb-14">
          <CoverflowWorkCarousel
            projects={visibleProjects}
            onPlayReel={(project) =>
              setModalItem({
                title: project.title,
                brand: project.brand,
                videoUrl: project.reelUrl,
                poster: project.poster,
              })
            }
          />
        </div>

        {/* Calm Borderless Campaign Directory (SSR Crawlability) */}
        <ul className="pt-6 border-t border-[var(--rule-hairline)] grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-sm">
          {visibleProjects.map((project) => (
            <li
              key={project.slug}
              className="flex items-center justify-between gap-4 py-1.5 pr-12 md:pr-0 border-b border-[var(--rule-hairline)]"
            >
              <Link
                href={`/work/${project.slug}`}
                className="inline-flex items-baseline gap-2.5 min-h-[44px] py-2 text-[var(--ink-primary)] hover:text-[var(--accent-bright)] transition-colors truncate"
              >
                <span className="text-xs font-medium text-[var(--accent-bright)] shrink-0">
                  {project.brand}
                </span>
                <span className="font-display font-medium truncate">{project.title}</span>
              </Link>
              <span className="text-xs text-[var(--ink-secondary)] shrink-0">{project.categoryLabel}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Native Accessible Video / Showreel Dialog */}
      <dialog
        ref={dialogRef}
        onCancel={(e) => {
          e.preventDefault();
          setModalItem(null);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) setModalItem(null);
        }}
        aria-label={modalItem ? `${modalItem.brand}: ${modalItem.title}` : "Video player"}
        className="backdrop:bg-black/80 m-auto w-[min(92vw,880px)] rounded-[10px] bg-[var(--bg-surface)] text-[var(--ink-primary)] p-0 border border-[var(--rule-strong)] shadow-2xl"
      >
        {modalItem && (
          <div className="p-4 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-4 border-b border-[var(--rule-hairline)] pb-3">
              <div>
                <p className="text-xs font-medium text-[var(--accent-bright)]">
                  {modalItem.brand}
                </p>
                <h3 className="font-display text-lg font-medium text-[var(--ink-primary)]">
                  {modalItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalItem(null)}
                aria-label="Close video dialog"
                className="w-11 h-11 rounded-full border border-[var(--rule-strong)] flex items-center justify-center text-[var(--ink-primary)] hover:bg-[var(--bg-elevated)]"
              >
                <X size={18} strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>

            {modalItem.videoUrl ? (
              <div className="plinth-dark bg-[#111115] rounded-[6px] overflow-hidden">
                <video
                  src={modalItem.videoUrl}
                  poster={modalItem.poster}
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full max-h-[65vh] mx-auto"
                />
              </div>
            ) : (
              <div className="rounded-[6px] bg-[var(--bg-elevated)] border border-[var(--rule-hairline)] p-6 sm:p-8 text-center space-y-4">
                <img
                  src={modalItem.poster}
                  alt={modalItem.title}
                  width={800}
                  height={450}
                  className="w-full max-h-[260px] object-cover rounded-[4px] mx-auto"
                />
                <p className="text-sm font-medium text-[var(--ink-primary)]">
                  Master Showreel Video Link Pending [NEEDS CLIENT INPUT]
                </p>
                <p className="text-sm text-[var(--ink-secondary)] max-w-md mx-auto">
                  This dedicated showreel player is wired for your final file or streaming URL. Use the 3D carousel above and click “Watch reel” on GoodScore, Seekho, Brands.live, GoCredit, Vyapar, FatakPay, Bachatt, or Jar to preview live reels.
                </p>
              </div>
            )}
          </div>
        )}
      </dialog>
    </section>
  );
}
