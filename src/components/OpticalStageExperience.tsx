"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowUpRight, Layers } from "lucide-react";
import {
  CAMERA_STAGES,
  ensureGsapRegistered,
  MOTION_TOKENS,
  type CameraStageId,
  type CameraStageMeta,
} from "@/motion/config";
import {
  invalidateLensScene,
  stageBus,
  useCameraStageStore,
} from "@/store/cameraStage";
import { DotGrid } from "./ui/DotGrid";
import { ImageTrail } from "./ui/ImageTrail";
import { InteractiveButton } from "./ui/InteractiveButton";
import { StageIndicator } from "./3d/StageIndicator";
import { ViewfinderCursor } from "./3d/ViewfinderCursor";

const HERO_TRAIL_IMAGES = [
  "/images/sai/raja-moni.jpg",
  "/images/sai/hero-1.jpg",
  "/images/sai/cat-prewedding.jpg",
  "/images/sai/cat-candid.jpg",
  "/images/sai/hero-3.jpg",
  "/images/sai/hero-4.jpg",
  "/images/sai/port-01.jpg",
  "/images/sai/cat-fashion.jpg",
];

const LensCanvas = dynamic(() => import("./3d/LensCanvas"), {
  ssr: false,
});

interface SpecCounterProps {
  focalLengthMm: number;
  focalSuffix: string;
  aperturePrefix: string;
  apertureStop: number;
  weightGrams: number;
  sensorLabel: string;
  stageId: number;
}

/**
 * Scroll-triggered GSAP spec readout: ticks focal length,
 * aperture stop, and weight in uniform tabular-nums when the stage enters view.
 */
function StageSpecGrid({
  focalLengthMm,
  focalSuffix,
  aperturePrefix,
  apertureStop,
  weightGrams,
  sensorLabel,
  stageId,
}: SpecCounterProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const focalRef = useRef<HTMLSpanElement>(null);
  const stopRef = useRef<HTMLSpanElement>(null);
  const weightRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const el = gridRef.current;
      if (!el) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      const state = { focal: 0, stop: 0, weight: 0 };
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 84%",
          once: true,
        },
      });

      tl.to(state, {
        focal: focalLengthMm,
        stop: apertureStop,
        weight: weightGrams,
        duration: MOTION_TOKENS.duration.hero,
        ease: MOTION_TOKENS.ease.studio,
        onUpdate: () => {
          if (focalRef.current) {
            focalRef.current.textContent = `${Math.round(state.focal)}${focalSuffix}`;
          }
          if (stopRef.current) {
            stopRef.current.textContent = `${aperturePrefix}${state.stop.toFixed(1)}`;
          }
          if (weightRef.current) {
            weightRef.current.textContent = `${Math.round(state.weight)}g`;
          }
        },
      });
    },
    { scope: gridRef, dependencies: [stageId, focalLengthMm, apertureStop, weightGrams] }
  );

  return (
    <div
      ref={gridRef}
      className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-[var(--rule-hairline)]"
    >
      <div>
        <p className="text-xs text-[var(--ink-muted)]">Focal length</p>
        <p className="font-display text-lg font-medium tabular-nums text-[var(--ink-primary)] mt-1">
          <span ref={focalRef}>
            {focalLengthMm}
            {focalSuffix}
          </span>
        </p>
      </div>
      <div>
        <p className="text-xs text-[var(--ink-muted)]">Maximum aperture</p>
        <p className="font-display text-lg font-medium tabular-nums text-[var(--accent-bright)] mt-1">
          <span ref={stopRef}>
            {aperturePrefix}
            {apertureStop.toFixed(1)}
          </span>
        </p>
      </div>
      <div>
        <p className="text-xs text-[var(--ink-muted)]">System mass</p>
        <p className="font-display text-lg font-medium tabular-nums text-[var(--ink-primary)] mt-1">
          <span ref={weightRef}>{weightGrams}g</span>
        </p>
      </div>
      <div>
        <p className="text-xs text-[var(--ink-muted)]">Sensor format</p>
        <p className="font-display text-sm font-medium text-[var(--ink-primary)] leading-snug mt-1">
          {sensorLabel}
        </p>
      </div>
    </div>
  );
}

/**
 * Borderless architectural camera feature section (/impeccable + /unslop):
 * heading sits directly on open canvas opposite the 3D rig with zero boxed container clutter or eyebrows.
 */
function CameraFeatureSection({ stage }: { stage: CameraStageMeta }) {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const heading = headingRef.current;
      const body = bodyRef.current;
      const rule = ruleRef.current;
      if (!heading || !sectionRef.current) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const splitHeading = SplitText.create(heading, {
          type: "lines,words",
          mask: "lines",
          autoSplit: true,
          onSplit(self) {
            return gsap.from(self.lines, {
              yPercent: 110,
              opacity: 0,
              duration: 0.78,
              stagger: 0.08,
              ease: MOTION_TOKENS.ease.studio,
              scrollTrigger: {
                trigger: heading,
                start: "top 82%",
                once: true,
              },
            });
          },
        });

        let splitBody: SplitText | null = null;
        if (body) {
          splitBody = SplitText.create(body, {
            type: "lines",
            aria: "none",
            autoSplit: true,
            onSplit(self) {
              return gsap.from(self.lines, {
                y: 18,
                opacity: 0,
                duration: 0.65,
                stagger: 0.07,
                ease: MOTION_TOKENS.ease.studio,
                scrollTrigger: {
                  trigger: body,
                  start: "top 85%",
                  once: true,
                },
              });
            },
          });
        }

        if (rule) {
          gsap.fromTo(
            rule,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.75,
              ease: MOTION_TOKENS.ease.snap,
              scrollTrigger: {
                trigger: rule,
                start: "top 86%",
                once: true,
              },
            }
          );
        }

        return () => {
          splitHeading.revert();
          splitBody?.revert();
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [stage.id] }
  );

  const alignRightOnDesktop = stage.align === "right";

  return (
    <section
      id={stage.sectionId}
      ref={sectionRef}
      aria-labelledby={`${stage.sectionId}-heading`}
      className="relative z-10 min-h-[100dvh] md:min-h-[115vh] max-w-[1400px] mx-auto px-5 sm:px-8 lg:pl-12 lg:pr-20 pt-[26vh] pb-28 md:py-28 flex items-start md:items-center"
    >
      <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
        {alignRightOnDesktop && (
          <div className="hidden md:block md:col-span-6 lg:col-span-7 min-h-[380px]" aria-hidden="true" />
        )}

        <div className="md:col-span-6 lg:col-span-5">
          <div className="space-y-6">
            <div
              ref={ruleRef}
              aria-hidden="true"
              className="h-px w-16 bg-[var(--rule-strong)] origin-left"
            />

            <h2
              ref={headingRef}
              id={`${stage.sectionId}-heading`}
              className="font-display text-3xl sm:text-4xl lg:text-[46px] font-medium tracking-[-0.028em] leading-[1.05] text-[var(--ink-primary)]"
            >
              {stage.headline}
            </h2>

            <p ref={bodyRef} className="text-base text-[var(--ink-secondary)] max-w-[50ch] leading-relaxed">
              {stage.summary}
            </p>

            <StageSpecGrid
              stageId={stage.id}
              focalLengthMm={stage.metrics.focalLengthMm}
              focalSuffix={stage.metrics.focalSuffix}
              aperturePrefix={stage.metrics.aperturePrefix}
              apertureStop={stage.metrics.apertureStop}
              weightGrams={stage.metrics.weightGrams}
              sensorLabel={stage.metrics.sensorLabel}
            />

            <div className="pt-2 pr-32 sm:pr-0 flex flex-wrap items-center gap-3 sm:gap-4">
              <InteractiveButton
                href={`/contact?service=${encodeURIComponent(stage.serviceTie)}`}
                variant="primary"
              >
                Book {stage.craftLabel}
              </InteractiveButton>
              <a
                href="#work"
                className="inline-flex items-center gap-1 min-h-[44px] px-2 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
              >
                <span>Explore portfolio</span>
                <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {!alignRightOnDesktop && (
          <div className="hidden md:block md:col-span-6 lg:col-span-7 min-h-[380px]" aria-hidden="true" />
        )}
      </div>
    </section>
  );
}

export function OpticalStageExperience({ children }: { children: React.ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const heroSectionRef = useRef<HTMLElement>(null);
  const heroTitleWrapRef = useRef<HTMLDivElement>(null);
  const heroHeadlineRef = useRef<HTMLHeadingElement>(null);
  const lineupHeadingRef = useRef<HTMLHeadingElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const assetsReady = useCameraStageStore((s) => s.assetsReady);
  const isExploded = useCameraStageStore((s) => s.isExploded);
  const toggleExploded = useCameraStageStore((s) => s.toggleExploded);
  const setActiveStage = useCameraStageStore((s) => s.setActiveStage);
  const setScrollToStageHandler = useCameraStageStore((s) => s.setScrollToStageHandler);

  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (cancelled) return;
      setFontsLoaded(true);
      ensureGsapRegistered();
      ScrollTrigger.refresh();
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const scrollToStage = useCallback((stageId: CameraStageId) => {
    const meta = CAMERA_STAGES[stageId];
    if (!meta) return;
    const el = document.getElementById(meta.sectionId);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: stageId === 0 ? 0 : -56, duration: 1.05 });
    } else {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  useEffect(() => {
    setScrollToStageHandler(scrollToStage);
    return () => setScrollToStageHandler(null);
  }, [scrollToStage, setScrollToStageHandler]);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const root = rootRef.current;
      if (!root) return;

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let lenis: Lenis | null = null;
      let tickerFn: ((time: number) => void) | null = null;

      if (!reduced) {
        lenis = new Lenis({
          lerp: 0.085,
          smoothWheel: true,
        });
        lenisRef.current = lenis;
        lenis.on("scroll", ScrollTrigger.update);
        tickerFn = (time: number) => {
          lenis?.raf(time * 1000);
        };
        gsap.ticker.add(tickerFn);
        gsap.ticker.lagSmoothing(0);
      }

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        stageBus.loadExplode = 1;
        invalidateLensScene();

        const heroEl = heroHeadlineRef.current;
        const heroWrap = heroTitleWrapRef.current;
        let heroSplit: SplitText | null = null;

        const introTl = gsap.timeline({ delay: 0.12 });
        introTl.to(stageBus, {
          loadExplode: 0,
          duration: 1.5,
          ease: MOTION_TOKENS.ease.snap,
          onUpdate: invalidateLensScene,
        });

        if (heroEl) {
          heroSplit = SplitText.create(heroEl, {
            type: "lines,words,chars",
            mask: "lines",
            autoSplit: true,
            onSplit(self) {
              return gsap.from(self.lines, {
                yPercent: 108,
                duration: 0.9,
                stagger: 0.1,
                ease: MOTION_TOKENS.ease.studio,
              });
            },
          });
        }

        // Fade centered behind-model hero title smoothly before Cinema stage enters
        if (heroWrap) {
          gsap.to(heroWrap, {
            opacity: 0,
            y: -36,
            ease: "none",
            scrollTrigger: {
              trigger: "#stage-optics",
              start: "25% top",
              end: "82% top",
              scrub: 0.4,
            },
          });
        }

        if (lineupHeadingRef.current) {
          SplitText.create(lineupHeadingRef.current, {
            type: "lines,words",
            mask: "lines",
            autoSplit: true,
            onSplit(self) {
              return gsap.from(self.lines, {
                yPercent: 105,
                duration: 0.8,
                stagger: 0.08,
                ease: MOTION_TOKENS.ease.studio,
                scrollTrigger: {
                  trigger: lineupHeadingRef.current,
                  start: "top 82%",
                  once: true,
                },
              });
            },
          });
        }

        // Master 3D Lens Scrub Timeline calibrated dynamically to actual section geometry
        const sCinema = document.getElementById("stage-cinema");
        const sMirrorless = document.getElementById("stage-mirrorless");
        const sRange = document.getElementById("stage-rangefinder");
        const sShowcase = document.getElementById("agency-showcase");
        const sLineup = document.getElementById("stage-lineup");

        const totalScroll = Math.max(1, root.scrollHeight - window.innerHeight);
        const frac = (el: HTMLElement | null, offsetRatio = 0.25, fallback = 0.5) => {
          if (!el) return fallback;
          const y = el.offsetTop + el.offsetHeight * offsetRatio - window.innerHeight * 0.35;
          return Math.max(0.01, Math.min(0.99, y / totalScroll));
        };

        const pCinStart = frac(sCinema, -0.1, 0.1);
        const pCinMid = Math.max(pCinStart + 0.025, frac(sCinema, 0.12, 0.16));
        const pMirStart = Math.max(pCinMid + 0.02, frac(sMirrorless, -0.1, 0.26));
        const pMirMid = Math.max(pMirStart + 0.025, frac(sMirrorless, 0.12, 0.34));
        const pRngStart = Math.max(pMirMid + 0.02, frac(sRange, -0.1, 0.42));
        const pRngMid = Math.max(pRngStart + 0.025, frac(sRange, 0.12, 0.5));
        const pShowIn = Math.max(pRngMid + 0.02, frac(sShowcase, 0.02, 0.6));
        const pShowOut = Math.max(pShowIn + 0.03, frac(sShowcase, 0.92, 0.88));
        const pLineupMid = Math.max(pShowOut + 0.02, frac(sLineup, 0.35, 0.97));

        const masterTl = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom bottom",
            scrub: MOTION_TOKENS.scroll.scrubLens,
            onUpdate: (self) => {
              stageBus.masterProgress = self.progress;
              invalidateLensScene();
            },
          },
        });

        masterTl.to(stageBus, { rigPosZ: 0, duration: 1, ease: "none" }, 0);

        // Stage 0 (Centered in front of H1) -> Stage 1 (Cinema on Right)
        masterTl.to(
          stageBus,
          {
            rigPosX: 1.24,
            rigPosY: -0.04,
            rigRotX: 0.16,
            rigRotY: -0.58,
            rigScale: 0.86,
            cinemaPresence: 1,
            cinemaPeel: 0,
            mirrorlessPresence: 0,
            rangefinderPresence: 0,
            lineupBlend: 0,
            duration: Math.max(0.03, pCinMid - 0.015),
            ease: MOTION_TOKENS.ease.linear,
          },
          0.015
        );

        // Stage 1 -> Stage 2 (Cinema peels upward, lens drifts LEFT, Mirrorless snaps on)
        masterTl.to(
          stageBus,
          {
            cinemaPeel: 1,
            cinemaPresence: 0,
            duration: Math.max(0.025, (pMirMid - pMirStart) * 0.65),
            ease: MOTION_TOKENS.ease.morph,
          },
          pMirStart - 0.015
        );
        masterTl.to(
          stageBus,
          {
            rigPosX: -1.24,
            rigPosY: -0.02,
            rigRotX: 0.14,
            rigRotY: 0.54,
            rigScale: 0.92,
            mirrorlessPresence: 1,
            mirrorlessPeel: 0,
            duration: Math.max(0.03, pMirMid - pMirStart),
            ease: MOTION_TOKENS.ease.morph,
          },
          pMirStart
        );

        // Stage 2 -> Stage 3 (Mirrorless peels upward, lens drifts RIGHT, Rangefinder snaps on)
        masterTl.to(
          stageBus,
          {
            mirrorlessPeel: 1,
            mirrorlessPresence: 0,
            duration: Math.max(0.025, (pRngMid - pRngStart) * 0.65),
            ease: MOTION_TOKENS.ease.morph,
          },
          pRngStart - 0.015
        );
        masterTl.to(
          stageBus,
          {
            rigPosX: 1.24,
            rigPosY: -0.02,
            rigRotX: 0.12,
            rigRotY: -0.52,
            rigScale: 0.94,
            rangefinderPresence: 1,
            rangefinderPeel: 0,
            duration: Math.max(0.03, pRngMid - pRngStart),
            ease: MOTION_TOKENS.ease.morph,
          },
          pRngStart
        );

        // Quiet ambient tuck during middle agency showcase
        masterTl.to(
          stageBus,
          {
            rigPosX: 1.48,
            rigPosY: 0.18,
            rigScale: 0.5,
            rigRotY: -0.82,
            duration: 0.05,
            ease: MOTION_TOKENS.ease.morph,
          },
          pShowIn
        );

        // Keep #clients..#contact 100% shielded from background 3D rigs, then cleanly clear for #stage-lineup and fade out before <footer>
        if (veilRef.current && sShowcase) {
          gsap.fromTo(
            veilRef.current,
            { opacity: 0 },
            {
              opacity: 0.99,
              ease: "none",
              scrollTrigger: {
                trigger: sShowcase,
                start: "top 86%",
                end: "top 60%",
                scrub: true,
              },
            }
          );

          if (sLineup) {
            gsap.fromTo(
              veilRef.current,
              { opacity: 0.99 },
              {
                opacity: 0,
                immediateRender: false,
                ease: "none",
                scrollTrigger: {
                  trigger: sLineup,
                  start: "top 88%",
                  end: "top 58%",
                  scrub: true,
                },
              }
            );
          }
        }

        const siteFooter = document.getElementById("site-footer");
        if (siteFooter) {
          gsap.fromTo(
            stageBus,
            { footerFade: 0 },
            {
              footerFade: 1,
              ease: "none",
              scrollTrigger: {
                trigger: siteFooter,
                start: "top 94%",
                end: "top 62%",
                scrub: true,
                onUpdate: () => invalidateLensScene(),
              },
            }
          );
        }

        // Stage 4 Closing Lineup
        masterTl.to(
          stageBus,
          {
            rangefinderPeel: 1,
            rangefinderPresence: 0,
            rigPosX: 0,
            rigPosY: -0.15,
            rigRotY: -0.25,
            lineupBlend: 1,
            duration: Math.max(0.04, pLineupMid - pShowOut + 0.03),
            ease: MOTION_TOKENS.ease.morph,
          },
          Math.max(pShowOut - 0.01, pShowIn + 0.06)
        );

        return () => {
          heroSplit?.revert();
        };
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        stageBus.loadExplode = 0;
        if (veilRef.current) veilRef.current.style.opacity = "0";
        invalidateLensScene();
      });

      CAMERA_STAGES.forEach((stage) => {
        const triggerEl = document.getElementById(stage.sectionId);
        if (!triggerEl) return;
        ScrollTrigger.create({
          trigger: triggerEl,
          start: "top 55%",
          end: "bottom 45%",
          onEnter: () => {
            setActiveStage(stage.id);
            if (reduced) {
              stageBus.cinemaPresence = stage.id === 1 ? 1 : 0;
              stageBus.mirrorlessPresence = stage.id === 2 ? 1 : 0;
              stageBus.rangefinderPresence = stage.id === 3 ? 1 : 0;
              stageBus.lineupBlend = stage.id === 4 ? 1 : 0;
              stageBus.rigPosX = stage.align === "right" ? -1.1 : stage.align === "left" ? 1.1 : 0;
              invalidateLensScene();
            }
          },
          onEnterBack: () => {
            setActiveStage(stage.id);
            if (reduced) {
              stageBus.cinemaPresence = stage.id === 1 ? 1 : 0;
              stageBus.mirrorlessPresence = stage.id === 2 ? 1 : 0;
              stageBus.rangefinderPresence = stage.id === 3 ? 1 : 0;
              stageBus.lineupBlend = stage.id === 4 ? 1 : 0;
              stageBus.rigPosX = stage.align === "right" ? -1.1 : stage.align === "left" ? 1.1 : 0;
              invalidateLensScene();
            }
          },
        });
      });

      return () => {
        mm.revert();
        if (tickerFn) gsap.ticker.remove(tickerFn);
        if (lenis) {
          lenis.off("scroll", ScrollTrigger.update);
          lenis.destroy();
          lenisRef.current = null;
        }
      };
    },
    { scope: rootRef, dependencies: [fontsLoaded] }
  );

  useEffect(() => {
    if (!assetsReady) return;
    ensureGsapRegistered();
    const id = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => window.cancelAnimationFrame(id);
  }, [assetsReady]);

  const heroMeta = CAMERA_STAGES[0];
  const featureStages = CAMERA_STAGES.slice(1, 4);

  return (
    <div ref={rootRef} className="relative bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors duration-200">
      {/* Studio DotGrid Ground */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none bg-[var(--bg-canvas)] overflow-hidden transition-colors duration-200"
      >
        <DotGrid />
      </div>

      {/* Real-time 3D Sculta Optical Canvas sitting IN FRONT OF the centered Hero headline */}
      <LensCanvas />

      {/* Adaptive ground veil keeping middle agency showcase clean and high-contrast */}
      <div
        ref={veilRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className="fixed inset-0 z-[5] pointer-events-none bg-[var(--bg-canvas)] transition-opacity duration-200"
      />

      <ViewfinderCursor />
      <StageIndicator />

      {/* STAGE 0 — GALLERY HERO: Raised centered single-font headline behind lowered 3D Lens + Hero-only ImageTrail */}
      <section
        id={heroMeta.sectionId}
        ref={heroSectionRef}
        aria-labelledby="hero-heading"
        className="relative min-h-[calc(100dvh-4rem)] md:min-h-[calc(100dvh-5rem)] max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 pt-[6vh] sm:pt-[8vh] pb-36 sm:pb-24 flex flex-col justify-start items-center overflow-hidden"
      >
        <ImageTrail images={HERO_TRAIL_IMAGES} containerRef={heroSectionRef} />

        <div
          ref={heroTitleWrapRef}
          className="relative z-[2] pointer-events-none flex flex-col items-center justify-center w-full space-y-3"
        >
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[var(--accent-bright)] text-center">
            {heroMeta.serviceTie} &middot; Jagatsinghpur, Odisha
          </p>
          <h1
            ref={heroHeadlineRef}
            id="hero-heading"
            className="hero-split-headline font-display font-medium tracking-[-0.025em] leading-[1.0] text-[clamp(2rem,4.9vw,4.55rem)] text-[var(--ink-primary)] text-center max-w-[1160px]"
          >
            {"Premium photography for "}
            <br className="hidden sm:block" />
            your once-in-a-lifetime moments.
          </h1>
        </div>

        {/* Minimal Action Anchors anchored cleanly above the mobile WhatsApp FAB */}
        <div className="absolute bottom-[82px] sm:bottom-8 inset-x-0 z-10 px-4 sm:px-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          <InteractiveButton href="#work" variant="primary">
            View Portfolio
          </InteractiveButton>
          <InteractiveButton href="/contact" variant="secondary">
            Book a Consultation
          </InteractiveButton>
          <button
            type="button"
            onClick={() => toggleExploded()}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full border border-[var(--rule-strong)] bg-[var(--bg-surface)] hover:border-[var(--accent-metallic)] text-xs font-medium text-[var(--ink-primary)] transition-colors"
          >
            <Layers size={14} strokeWidth={1.5} aria-hidden="true" />
            <span>{isExploded ? "Assemble lens" : "Explode lens"}</span>
          </button>
          <button
            type="button"
            onClick={() => scrollToStage(1)}
            className="hidden sm:inline-flex items-center gap-1.5 min-h-[44px] px-3 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
          >
            <span>Scroll to explore</span>
            <ArrowDown size={14} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* STAGES 1, 2, 3 — THREE ALTERNATING CAMERA FEATURE SECTIONS */}
      {featureStages.map((stage) => (
        <CameraFeatureSection key={stage.id} stage={stage} />
      ))}

      {/* AGENCY WORK, CLIENTS, PIPELINE, SERVICES, PROOF & CONTACT */}
      <div id="agency-showcase" className="relative z-10">
        {children}
      </div>

      {/* STAGE 4 — THREE-CAMERA LINEUP STRIP & CLOSING STAGE */}
      <section
        id={CAMERA_STAGES[4].sectionId}
        aria-labelledby="lineup-heading"
        className="relative z-10 min-h-[100dvh] max-w-[1400px] mx-auto px-5 sm:px-8 lg:pl-12 lg:pr-20 pt-20 sm:pt-28 pb-24 sm:pb-20 flex flex-col justify-between gap-4 sm:gap-8"
      >
        <div className="max-w-2xl space-y-2.5 sm:space-y-4">
          <h2
            ref={lineupHeadingRef}
            id="lineup-heading"
            className="font-display text-2xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.02em] leading-[1.06] text-[var(--ink-primary)]"
          >
            Three camera formats, one artistic vision
          </h2>
          <p className="text-sm sm:text-base text-[var(--ink-secondary)] max-w-[54ch] leading-relaxed">
            {CAMERA_STAGES[4].summary}
          </p>
        </div>

        {/* Open space reserved for ClosingLineupTrio 3D hardware */}
        <div className="min-h-[172px] sm:min-h-[380px]" aria-hidden="true" />

        {/* Interactive Camera Selector Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-4 mt-auto">
          {featureStages.map((cam) => (
            <button
              key={cam.id}
              type="button"
              onClick={() => scrollToStage(cam.id)}
              className="group text-left rounded-[10px] bg-[var(--bg-surface)] border border-[var(--rule-hairline)] hover:border-[var(--accent-metallic)] p-3.5 sm:p-5 transition-[border-color,background-color] duration-200"
            >
              <div className="flex items-center justify-between gap-3 mb-1 sm:mb-2">
                <span className="font-display text-sm font-medium text-[var(--ink-primary)]">
                  {cam.shortName}
                </span>
                <span className="text-xs text-[var(--ink-secondary)] group-hover:text-[var(--accent-bright)] transition-colors">
                  Inspect ↑
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[var(--ink-secondary)] mb-1 sm:mb-2">
                {cam.serviceTie}
              </p>
              <p className="text-[11px] sm:text-xs text-[var(--ink-muted)] tabular-nums">
                {cam.metrics.focalLengthMm}
                {cam.metrics.focalSuffix} · {cam.metrics.aperturePrefix}
                {cam.metrics.apertureStop.toFixed(1)} · {cam.metrics.sensorLabel}
              </p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
