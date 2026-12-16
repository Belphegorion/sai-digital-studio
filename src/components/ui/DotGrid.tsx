"use client";

import React, { useEffect, useRef } from "react";

interface DotGridProps {
  className?: string;
  dotSize?: number;
  gap?: number;
  baseColor?: string;
  activeColor?: string;
  proximity?: number;
}

/**
 * ReactBits-inspired optical DotGrid backdrop: renders a precision studio
 * calibration grid that softly illuminates toward Royal Violet near fine pointers.
 */
export function DotGrid({
  className = "",
  dotSize = 1.6,
  gap = 30,
  baseColor = "rgba(17, 17, 19, 0.08)",
  activeColor = "#7C3AED",
  proximity = 140,
}: DotGridProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const pointer = { x: -9999, y: -9999 };
    let rafId = 0;
    let dirty = true;

    const render = () => {
      rafId = 0;
      if (!dirty) return;
      dirty = false;

      const isDark = document.documentElement.classList.contains("dark");
      const themeBaseColor = isDark ? "rgba(255, 255, 255, 0.085)" : baseColor;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;

      const tw = Math.round(w * dpr);
      const th = Math.round(h * dpr);
      if (canvas.width !== tw || canvas.height !== th) {
        canvas.width = tw;
        canvas.height = th;
      }

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const cols = Math.ceil(w / gap) + 1;
      const rows = Math.ceil(h / gap) + 1;
      const offsetX = (w % gap) / 2;
      const offsetY = (h % gap) / 2;
      const rSq = proximity * proximity;

      for (let r = 0; r < rows; r++) {
        const y = offsetY + r * gap;
        for (let c = 0; c < cols; c++) {
          const x = offsetX + c * gap;
          let radius = dotSize;
          ctx.fillStyle = themeBaseColor;

          if (!prefersReduced && finePointer && pointer.x > -9000) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < rSq) {
              const t = 1 - Math.sqrt(d2) / proximity;
              radius = dotSize + t * 1.6;
              ctx.globalAlpha = 0.25 + t * 0.65;
              ctx.fillStyle = activeColor;
            } else {
              ctx.globalAlpha = 1;
            }
          } else {
            ctx.globalAlpha = 1;
          }

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const scheduleDraw = () => {
      dirty = true;
      if (!rafId) rafId = window.requestAnimationFrame(render);
    };

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      scheduleDraw();
    };

    const onPointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
      scheduleDraw();
    };

    scheduleDraw();
    window.addEventListener("resize", scheduleDraw, { passive: true });
    window.addEventListener("ourel-theme-change", scheduleDraw);
    if (!prefersReduced && finePointer) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerleave", onPointerLeave, { passive: true });
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", scheduleDraw);
      window.removeEventListener("ourel-theme-change", scheduleDraw);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [activeColor, baseColor, dotSize, gap, proximity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block w-full h-full ${className}`}
    />
  );
}
