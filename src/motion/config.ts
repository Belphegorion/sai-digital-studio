"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

let registered = false;

export function ensureGsapRegistered() {
  if (typeof window === "undefined" || registered) return;
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
  registered = true;
}

export const MOTION_TOKENS = {
  ease: {
    studio: "power3.out",
    snap: "expo.out",
    morph: "power2.inOut",
    linear: "none",
  },
  duration: {
    fast: 0.35,
    normal: 0.65,
    hero: 0.95,
    morph: 1.05,
    loaderExit: 0.55,
  },
  scroll: {
    scrubLens: 0.75,
    scrubText: 0.55,
  },
} as const;

export type CameraStageId = 0 | 1 | 2 | 3 | 4;

export interface CameraHotspotSpec {
  id: string;
  nodeName: string;
  label: string;
  spec: string;
  position: [number, number, number];
}

export interface CameraStageMeta {
  id: CameraStageId;
  sectionId: string;
  indexLabel: string;
  shortName: string;
  ourelLetter: string;
  ourelWord: string;
  serviceTie: string;
  headline: string;
  accentWord: string;
  summary: string;
  badgeText: string;
  align: "hero" | "left" | "right" | "lineup";
  metrics: {
    focalLengthMm: number;
    focalSuffix: string;
    apertureStop: number;
    aperturePrefix: string;
    sensorLabel: string;
    weightGrams: number;
  };
  hotspots: CameraHotspotSpec[];
  posterSrc: string;
}

export const CAMERA_STAGES: CameraStageMeta[] = [
  {
    id: 0,
    sectionId: "stage-optics",
    indexLabel: "00",
    shortName: "50mm Prime Core",
    ourelLetter: "O",
    ourelWord: "Outreach",
    serviceTie: "We build ideas that build brands.",
    headline: "One continuous optical core.",
    accentWord: "build brands",
    summary:
      "Every Ourel Ads production starts with a single sharp strategic frame before any rig rolls on set in New Delhi or Bhopal.",
    badgeText: "Stage 00 · Optical Core",
    align: "hero",
    metrics: {
      focalLengthMm: 50,
      focalSuffix: "mm",
      apertureStop: 1.4,
      aperturePrefix: "T",
      sensorLabel: "46.5mm Image Circle",
      weightGrams: 640,
    },
    hotspots: [
      {
        id: "hs-front-glass",
        nodeName: "glass_front",
        label: "Multi-Coated Front Element",
        spec: "Aspheric low-dispersion glass with violet anti-flare coating (IOR 1.62).",
        position: [0.22, 0.2, 1.08],
      },
      {
        id: "hs-focus-ring",
        nodeName: "ring_focus",
        label: "300-Degree Follow Focus",
        spec: "40-rib machined control barrel rotating live with cursor position.",
        position: [-0.46, 0.14, 0.78],
      },
      {
        id: "hs-iris-blades",
        nodeName: "ring_aperture",
        label: "9-Blade Circular Diaphragm",
        spec: "Interactive aperture iris actuating smoothly between T1.4 and T11 on hover.",
        position: [0.42, -0.18, 0.38],
      },
    ],
    posterSrc: "/images/posters/stage-0-lens.png",
  },
  {
    id: 1,
    sectionId: "stage-cinema",
    indexLabel: "01",
    shortName: "Cinema Rig",
    ourelLetter: "U·R",
    ourelWord: "Understanding & Reach",
    serviceTie: "Brand Films & TVCs",
    headline: "Flagship cinema storytelling built for launch scale.",
    accentWord: "launch scale",
    summary:
      "When flagship campaigns call for controlled studio lighting and large-format latitude, our prime glass locks straight onto an in-house cinema body.",
    badgeText: "01 · Cinema Body",
    align: "left",
    metrics: {
      focalLengthMm: 35,
      focalSuffix: "mm",
      apertureStop: 1.5,
      aperturePrefix: "T",
      sensorLabel: "Full Frame Open Gate",
      weightGrams: 2180,
    },
    hotspots: [
      {
        id: "hs-cin-handle",
        nodeName: "cinema_handle",
        label: "Cheeseplate & Top Rig",
        spec: "Machined top plate and studio grab handle supporting overhead & Steadicam builds.",
        position: [0.08, 0.88, -0.58],
      },
      {
        id: "hs-cin-monitor",
        nodeName: "cinema_monitor",
        label: "Director Reference Monitor",
        spec: "Client-village calibrated monitoring feed for instant creative sign-off on floor.",
        position: [0.76, 0.18, -0.56],
      },
      {
        id: "hs-cin-rails",
        nodeName: "cinema_matte_rails",
        label: "Dual 15mm Support Bridge",
        spec: "Rigid steel rod bridge for matte boxes, wireless focus motors, and base balance.",
        position: [-0.27, -0.62, 0.48],
      },
    ],
    posterSrc: "/images/posters/stage-1-cinema.png",
  },
  {
    id: 2,
    sectionId: "stage-mirrorless",
    indexLabel: "02",
    shortName: "Mirrorless Hybrid",
    ourelLetter: "E",
    ourelWord: "Engagement",
    serviceTie: "Performance Marketing Videos",
    headline: "Agile hybrid rigs engineered for scroll-stopping hooks.",
    accentWord: "scroll-stopping",
    summary:
      "The cinema cage peels away in seconds while the same core glass locks onto a compact hybrid chassis built for multi-ratio 9:16 + 16:9 conversion shoots.",
    badgeText: "02 · Mirrorless Hybrid",
    align: "right",
    metrics: {
      focalLengthMm: 50,
      focalSuffix: "mm",
      apertureStop: 1.2,
      aperturePrefix: "f/",
      sensorLabel: "35mm High-Speed BSI",
      weightGrams: 1390,
    },
    hotspots: [
      {
        id: "hs-mir-evf",
        nodeName: "mirrorless_evf_housing",
        label: "Hybrid Pentaprism EVF",
        spec: "High-refresh framing finder built for run-and-gun founder and creator spots.",
        position: [0.0, 0.62, -0.34],
      },
      {
        id: "hs-mir-grip",
        nodeName: "mirrorless_grip",
        label: "Deep Tactile Grip & Trigger",
        spec: "Rapid vertical-to-horizontal re-rigging between paid social hook variations.",
        position: [-0.68, 0.08, -0.18],
      },
      {
        id: "hs-mir-dials",
        nodeName: "mirrorless_dials",
        label: "Dual Exposure Command Dials",
        spec: "Machined steel custom wheels locked to fast frame-rate ramp presets.",
        position: [0.54, 0.48, -0.28],
      },
    ],
    posterSrc: "/images/posters/stage-2-mirrorless.png",
  },
  {
    id: 3,
    sectionId: "stage-rangefinder",
    indexLabel: "03",
    shortName: "Rangefinder Film",
    ourelLetter: "L",
    ourelWord: "Loyalty",
    serviceTie: "Micro-Dramas & Storytelling",
    headline: "Human-scale rangefinder warmth for stories people finish.",
    accentWord: "stories",
    summary:
      "Compact, unobtrusive, and tactile. Our rangefinder form factor reflects how we direct intimate founder profiles and episodic micro-dramas that linger.",
    badgeText: "03 · Rangefinder Film",
    align: "left",
    metrics: {
      focalLengthMm: 35,
      focalSuffix: "mm",
      apertureStop: 1.4,
      aperturePrefix: "f/",
      sensorLabel: "24×36mm Frame",
      weightGrams: 1120,
    },
    hotspots: [
      {
        id: "hs-rf-vf",
        nodeName: "rangefinder_vf_glass",
        label: "Optical Brightline Finder",
        spec: "Sapphire-coated rangefinder window seeing beyond the active frame border.",
        position: [0.68, 0.34, -0.05],
      },
      {
        id: "hs-rf-advance",
        nodeName: "rangefinder_advance_lever",
        label: "Mechanical Film Advance",
        spec: "Milled chrome throw lever and soft-release shutter collar.",
        position: [-0.62, 0.48, -0.25],
      },
      {
        id: "hs-rf-dial",
        nodeName: "rangefinder_shutter_dial",
        label: "Precision Shutter Deck",
        spec: "Solid-metal brushed top plate calibrated for intentional narrative pacing.",
        position: [-0.28, 0.48, -0.25],
      },
    ],
    posterSrc: "/images/posters/stage-3-rangefinder.png",
  },
  {
    id: 4,
    sectionId: "stage-lineup",
    indexLabel: "04",
    shortName: "Full Lineup",
    ourelLetter: "OUREL",
    ourelWord: "Delivery",
    serviceTie: "Under One Roof",
    headline: "Three camera formats, one strategic mind.",
    accentWord: "strategic mind",
    summary:
      "Select any configuration to jump back through the build, inspect hardware details, or share your upcoming campaign brief.",
    badgeText: "04 · Complete Kit",
    align: "lineup",
    metrics: {
      focalLengthMm: 50,
      focalSuffix: "mm",
      apertureStop: 1.4,
      aperturePrefix: "T",
      sensorLabel: "Multi-Format System",
      weightGrams: 4690,
    },
    hotspots: [],
    posterSrc: "/images/posters/stage-0-lens.png",
  },
];
