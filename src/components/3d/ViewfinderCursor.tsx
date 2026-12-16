"use client";

import React, { useEffect, useRef, useState } from "react";
import { useCameraStageStore } from "@/store/cameraStage";

/**
 * Custom Viewfinder / Focus-Bracket Cursor (fine pointers only):
 * transforms smoothly over the interactive 3D camera lens hit surface
 * without intercepting scroll wheel or click-throughs.
 */
export function ViewfinderCursor() {
  const cursorInLens = useCameraStageStore((s) => s.cursorInLens);
  const [finePointer, setFinePointer] = useState(false);
  const reticleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mqFine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!mqFine.matches || mqReduce.matches) return;
    setFinePointer(true);

    const onMove = (e: PointerEvent) => {
      const el = reticleRef.current;
      if (!el) return;
      el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  if (!finePointer) return null;

  return (
    <div
      ref={reticleRef}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-50 -ml-7 -mt-7 w-14 h-14 flex items-center justify-center transition-opacity duration-200 will-change-transform ${
        cursorInLens ? "opacity-100 scale-100" : "opacity-0 scale-75"
      }`}
    >
      {/* Viewfinder corner brackets */}
      <svg width="46" height="46" viewBox="0 0 46 46" fill="none">
        <path d="M1 12V1H12" stroke="#6D28D9" strokeWidth="1.6" />
        <path d="M34 1H45V12" stroke="#6D28D9" strokeWidth="1.6" />
        <path d="M1 34V45H12" stroke="#6D28D9" strokeWidth="1.6" />
        <path d="M34 45H45V34" stroke="#6D28D9" strokeWidth="1.6" />
        <circle cx="23" cy="23" r="3.2" stroke="#6D28D9" strokeWidth="1.3" />
      </svg>
      <span className="absolute -bottom-5 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#6D28D9] whitespace-nowrap">
        Drag · Focus
      </span>
    </div>
  );
}
