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
    normal: 0.7,
    hero: 1.0,
    morph: 1.05,
    loaderExit: 0.58,
  },
  scroll: {
    scrubLens: 0.8,
    scrubText: 0.55,
  },
} as const;

export type CameraStageId = 0 | 1 | 2 | 3 | 4;

export interface CameraStageMeta {
  id: CameraStageId;
  sectionId: string;
  indexLabel: string;
  shortName: string;
  craftLabel: string;
  serviceTie: string;
  headline: string;
  summary: string;
  align: "hero" | "left" | "right" | "lineup";
  metrics: {
    focalLengthMm: number;
    focalSuffix: string;
    apertureStop: number;
    aperturePrefix: string;
    sensorLabel: string;
    weightGrams: number;
  };
  posterSrc: string;
}

export const CAMERA_STAGES: CameraStageMeta[] = [
  {
    id: 0,
    sectionId: "stage-optics",
    indexLabel: "00",
    shortName: "50mm Prime Core",
    craftLabel: "Sai Optical Core",
    serviceTie: "Wedding · Pre-Wedding · Candid · Films",
    headline: "Premium photography for your once-in-a-lifetime moments.",
    summary:
      "Based in Jagatsinghpur, Odisha. We capture authentic emotions with a cinematic, luxury finish.",
    align: "hero",
    metrics: {
      focalLengthMm: 50,
      focalSuffix: "mm",
      apertureStop: 1.4,
      aperturePrefix: "T",
      sensorLabel: "Full Frame Prime",
      weightGrams: 640,
    },
    posterSrc: "/images/posters/stage-0-lens.png",
  },
  {
    id: 1,
    sectionId: "stage-cinema",
    indexLabel: "01",
    shortName: "Cinema Rig",
    craftLabel: "Wedding Films",
    serviceTie: "Wedding Photography & Cinematography",
    headline: "Cinematic wedding storytelling crafted to relive forever.",
    summary:
      "When grand wedding celebrations unfold across Cuttack, Bhubaneswar, Puri, and Jagatsinghpur, our prime glass locks directly into a stabilized 4K cinema body.",
    align: "left",
    metrics: {
      focalLengthMm: 35,
      focalSuffix: "mm",
      apertureStop: 1.5,
      aperturePrefix: "T",
      sensorLabel: "4K Open Gate Cinema",
      weightGrams: 2180,
    },
    posterSrc: "/images/posters/stage-1-cinema.png",
  },
  {
    id: 2,
    sectionId: "stage-mirrorless",
    indexLabel: "02",
    shortName: "Mirrorless Hybrid",
    craftLabel: "Pre-Wedding & Fashion",
    serviceTie: "Pre / Post Wedding Photography",
    headline: "Effortless pre-wedding warmth & editorial grace.",
    summary:
      "Compact hybrid bodies move effortlessly through golden-hour coastlines and heritage courtyards across Odisha for romantic portraits and designer lookbooks.",
    align: "right",
    metrics: {
      focalLengthMm: 50,
      focalSuffix: "mm",
      apertureStop: 1.2,
      aperturePrefix: "f/",
      sensorLabel: "High-Speed Full Frame",
      weightGrams: 1390,
    },
    posterSrc: "/images/posters/stage-2-mirrorless.png",
  },
  {
    id: 3,
    sectionId: "stage-rangefinder",
    indexLabel: "03",
    shortName: "Rangefinder Film",
    craftLabel: "Candid Stories",
    serviceTie: "Candid Wedding Photography",
    headline: "Unposed candid moments captured without intrusion.",
    summary:
      "Quiet and discreet around sacred rituals, tearing smiles, and joyful baraat evenings — preserving unscripted emotion just as it happened.",
    align: "left",
    metrics: {
      focalLengthMm: 35,
      focalSuffix: "mm",
      apertureStop: 1.4,
      aperturePrefix: "f/",
      sensorLabel: "24×36mm Documentary",
      weightGrams: 1120,
    },
    posterSrc: "/images/posters/stage-3-rangefinder.png",
  },
  {
    id: 4,
    sectionId: "stage-lineup",
    indexLabel: "04",
    shortName: "Complete Lineup",
    craftLabel: "Sai Digital Studio",
    serviceTie: "Full Coverage",
    headline: "Three camera formats, one timeless aesthetic.",
    summary:
      "Select any optical setup to revisit our workflow or explore transparent 1 to 4-day wedding packages across coastal Odisha.",
    align: "lineup",
    metrics: {
      focalLengthMm: 35,
      focalSuffix: "–85mm",
      apertureStop: 1.4,
      aperturePrefix: "T",
      sensorLabel: "Full Frame Lineup",
      weightGrams: 1390,
    },
    posterSrc: "/images/posters/stage-1-cinema.png",
  },
];
