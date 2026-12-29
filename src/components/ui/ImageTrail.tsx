"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { stageBus } from "@/store/cameraStage";

interface ImageTrailProps {
  images: string[];
  /** Bounding container selector or element ref restricting pointer tracking strictly to Hero */
  containerRef: React.RefObject<HTMLElement | null>;
}

/**
 * ReactBits ImageTrail adapted strictly for the Hero stage:
 * spawns floating production stills along fine-pointer trails behind the 3D lens,
 * and immediately pauses/clears whenever the user drags the 3D camera model (`stageBus.isDragging`).
 */
export function ImageTrail({ images, containerRef }: ImageTrailProps) {
  const layerRef = useRef<HTMLDivElement>(null);
  const lastPosRef = useRef({ x: 0, y: 0, initialized: false });
  const imgIdxRef = useRef(0);
  const zCounterRef = useRef(1);
  const wasDraggingRef = useRef(false);

  useEffect(() => {
    const mqFine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!mqFine.matches || mqReduce.matches || images.length === 0) return;

    // Preload lightweight thumbnails quietly
    images.forEach((src) => {
      const pre = new Image();
      pre.src = src;
    });

    const clearActiveTrail = () => {
      const layer = layerRef.current;
      if (!layer) return;
      const cards = layer.querySelectorAll<HTMLElement>("[data-trail-item]");
      if (cards.length > 0) {
        gsap.to(cards, {
          opacity: 0,
          scale: 0.78,
          duration: 0.16,
          ease: "power2.out",
          onComplete: () => {
            cards.forEach((c) => c.remove());
          },
        });
      }
    };

    const spawnCard = (x: number, y: number, dx: number, dy: number) => {
      const layer = layerRef.current;
      if (!layer) return;

      const el = document.createElement("div");
      el.setAttribute("data-trail-item", "true");
      const src = images[imgIdxRef.current % images.length];
      imgIdxRef.current += 1;
      zCounterRef.current = (zCounterRef.current % 40) + 1;

      const tilt = Math.max(-6, Math.min(6, dx * 0.1));

      el.style.cssText = `
        position: absolute;
        left: 0;
        top: 0;
        width: 148px;
        height: 98px;
        margin-left: -74px;
        margin-top: -49px;
        border-radius: 8px;
        overflow: hidden;
        pointer-events: none;
        will-change: transform, opacity;
        z-index: ${zCounterRef.current};
        box-shadow: 0 14px 32px rgba(24, 21, 18, 0.18);
        border: 1px solid rgba(201, 162, 77, 0.45);
      `;

      const img = document.createElement("img");
      img.src = src;
      img.alt = "";
      img.decoding = "async";
      img.style.cssText = "width: 100%; height: 100%; object-fit: cover; object-position: center 20%; display: block;";
      el.appendChild(img);
      layer.appendChild(el);

      gsap.fromTo(
        el,
        {
          x: x - dx * 0.25,
          y: y - dy * 0.25,
          scale: 0.65,
          rotation: tilt * 0.5,
          opacity: 0,
        },
        {
          x: x + dx * 0.15,
          y: y + dy * 0.15,
          scale: 1,
          rotation: tilt,
          opacity: 0.88,
          duration: 0.34,
          ease: "power3.out",
          onComplete: () => {
            gsap.to(el, {
              opacity: 0,
              scale: 0.82,
              y: `+=${18}`,
              duration: 0.42,
              delay: 0.12,
              ease: "power2.in",
              onComplete: () => el.remove(),
            });
          },
        }
      );

      // Keep DOM bounded
      const all = layer.querySelectorAll("[data-trail-item]");
      if (all.length > 9) {
        all[0]?.remove();
      }
    };

    const onPointerDown = () => {
      if (stageBus.isDragging) {
        wasDraggingRef.current = true;
        lastPosRef.current.initialized = false;
        clearActiveTrail();
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      // Disable trail completely while dragging the 3D hero camera lens
      if (stageBus.isDragging) {
        if (!wasDraggingRef.current) {
          wasDraggingRef.current = true;
          clearActiveTrail();
        }
        lastPosRef.current.initialized = false;
        return;
      }

      if (wasDraggingRef.current) {
        wasDraggingRef.current = false;
        lastPosRef.current.initialized = false;
      }

      const heroEl = containerRef.current;
      if (!heroEl) return;
      const rect = heroEl.getBoundingClientRect();

      // Strictly scope trail spawning to inside the Hero viewport box
      const insideHero =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom &&
        rect.bottom > 180;

      if (!insideHero) {
        lastPosRef.current.initialized = false;
        return;
      }

      const localX = e.clientX - rect.left;
      const localY = e.clientY - rect.top;

      if (!lastPosRef.current.initialized) {
        lastPosRef.current = { x: localX, y: localY, initialized: true };
        return;
      }

      const dx = localX - lastPosRef.current.x;
      const dy = localY - lastPosRef.current.y;
      const dist = Math.hypot(dx, dy);

      if (dist >= 78) {
        lastPosRef.current = { x: localX, y: localY, initialized: true };
        spawnCard(localX, localY, dx, dy);
      }
    };

    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      clearActiveTrail();
    };
  }, [containerRef, images]);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
    />
  );
}
