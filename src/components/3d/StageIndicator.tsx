"use client";

import React from "react";
import { CAMERA_STAGES, type CameraStageId } from "@/motion/config";
import { useCameraStageStore } from "@/store/cameraStage";

const INDICATOR_STAGES = CAMERA_STAGES.slice(0, 4);

/**
 * Slim vertical 4-stop optical stage indicator:
 * displays active camera evolution stage and scrolls smoothly to any stop on click.
 */
export function StageIndicator() {
  const activeStage = useCameraStageStore((s) => s.activeStage);
  const scrollToStage = useCameraStageStore((s) => s.scrollToStageHandler);

  const clampedActive = Math.min(3, activeStage) as CameraStageId;

  return (
    <nav
      aria-label="Camera evolution stages"
      className="stage-indicator-chrome hidden lg:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-1.5"
    >
      <div className="liquid-glass-light rounded-full py-2.5 px-1.5 flex flex-col items-center gap-1.5">
        {INDICATOR_STAGES.map((stage) => {
          const active = clampedActive === stage.id;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => scrollToStage?.(stage.id)}
              aria-current={active ? "step" : undefined}
              aria-label={`Jump to stage ${stage.indexLabel}: ${stage.shortName}`}
              title={`${stage.indexLabel} · ${stage.shortName}`}
              className={`group relative w-9 h-9 rounded-full flex items-center justify-center text-[11px] font-display font-medium tabular-nums transition-colors duration-200 ${
                active
                  ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                  : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--accent-subtle)]"
              }`}
            >
              <span>{stage.indexLabel}</span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-11 px-2.5 py-1 rounded-full bg-[var(--bg-elevated)] border border-[var(--rule-hairline)] text-[var(--ink-primary)] text-[11px] font-medium whitespace-nowrap opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-[opacity,transform] duration-200"
              >
                {stage.shortName}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
