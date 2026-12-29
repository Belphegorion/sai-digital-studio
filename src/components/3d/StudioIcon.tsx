"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

export type StudioIconKey =
  | "consultation"
  | "prewedding"
  | "capture"
  | "grading"
  | "album";

/**
 * Custom Gearless Gold-Foil Motion Line-Art Medallions for the 5-step Sai Digital Studio
 * journey (preserving full GPU budget exclusively for the scrolling Camera 3D hero/acts).
 */
export function StudioIcon({
  kind,
  hovered = false,
}: {
  kind: StudioIconKey;
  hovered?: boolean;
}) {
  const shouldReduce = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      animate={
        shouldReduce
          ? undefined
          : hovered
            ? { scale: 1.04 }
            : { scale: 1 }
      }
      transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
      className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[var(--bg-canvas)] border border-[var(--accent-metallic)]/45 shadow-xs flex items-center justify-center shrink-0 relative overflow-hidden"
    >
      {/* Delicate subtle champagne inner hairline ring */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-1.5 rounded-full border border-[var(--accent-metallic)]/25"
      />

      {kind === "consultation" && (
        <motion.svg
          width="46"
          height="46"
          viewBox="0 0 48 48"
          fill="none"
          animate={shouldReduce ? undefined : { rotate: hovered ? 12 : 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <circle cx="19.5" cy="25" r="8.5" stroke="#856118" strokeWidth="1.5" />
          <circle cx="28.5" cy="25" r="8.5" stroke="#C9A24D" strokeWidth="1.5" />
          <path
            d="M24 11L25.4 14.6L29 16L25.4 17.4L24 21L22.6 17.4L19 16L22.6 14.6L24 11Z"
            stroke="#856118"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
        </motion.svg>
      )}

      {kind === "prewedding" && (
        <motion.svg
          width="46"
          height="46"
          viewBox="0 0 48 48"
          fill="none"
          animate={shouldReduce ? undefined : { y: hovered ? -1.5 : 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Twin coastal horizon arch & golden sun */}
          <path
            d="M12 35V22C12 15.37 17.37 10 24 10C30.63 10 36 15.37 36 22V35"
            stroke="#856118"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="24" cy="21" r="4.5" stroke="#C9A24D" strokeWidth="1.5" />
          <path d="M9 35H39" stroke="#856118" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M16 30.5C19 28.5 29 28.5 32 30.5" stroke="#C9A24D" strokeWidth="1.3" strokeLinecap="round" />
        </motion.svg>
      )}

      {kind === "capture" && (
        <motion.svg
          width="46"
          height="46"
          viewBox="0 0 48 48"
          fill="none"
          animate={
            shouldReduce
              ? undefined
              : hovered
                ? { rotate: 45 }
                : { rotate: 0 }
          }
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Ceremonial aperture blades echoing Sai Digital Studio mark */}
          <circle cx="24" cy="24" r="14" stroke="#856118" strokeWidth="1.5" />
          <circle cx="24" cy="24" r="5" stroke="#C9A24D" strokeWidth="1.5" />
          <path d="M24 10L29 21" stroke="#C9A24D" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M36 17L27 25.5" stroke="#856118" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M36 31L23 28.5" stroke="#C9A24D" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M24 38L19 27" stroke="#856118" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M12 31L21 22.5" stroke="#C9A24D" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M12 17L25 19.5" stroke="#856118" strokeWidth="1.3" strokeLinecap="round" />
        </motion.svg>
      )}

      {kind === "grading" && (
        <motion.svg
          width="46"
          height="46"
          viewBox="0 0 48 48"
          fill="none"
        >
          {/* Couture hinged cinema slate */}
          <rect x="11" y="20" width="26" height="17" rx="2.5" stroke="#856118" strokeWidth="1.5" />
          <motion.g
            style={{ originX: "11px", originY: "20px" }}
            animate={shouldReduce ? undefined : hovered ? { rotate: -14 } : { rotate: -6 }}
            transition={{ duration: 0.38, ease: [0.23, 1, 0.32, 1] }}
          >
            <path d="M11 20L36 14L37.2 18.5L12.2 24.5L11 20Z" stroke="#C9A24D" strokeWidth="1.5" strokeLinejoin="round" />
          </motion.g>
          <path d="M18 28.5H30" stroke="#C9A24D" strokeWidth="1.4" strokeLinecap="round" />
        </motion.svg>
      )}

      {kind === "album" && (
        <motion.svg
          width="46"
          height="46"
          viewBox="0 0 48 48"
          fill="none"
          animate={shouldReduce ? undefined : { scale: hovered ? 1.06 : 1 }}
          transition={{ duration: 0.35 }}
        >
          {/* Chamfered heirloom album folio & bookmark ribbon */}
          <rect x="13" y="10" width="22" height="28" rx="2" stroke="#856118" strokeWidth="1.5" />
          <path d="M18 10V38" stroke="#C9A24D" strokeWidth="1.4" />
          <circle cx="26.5" cy="22" r="4.5" stroke="#C9A24D" strokeWidth="1.4" />
          <path d="M26.5 26.5L24.5 34L26.5 32.5L28.5 34L26.5 26.5Z" stroke="#856118" strokeWidth="1.25" strokeLinejoin="round" />
        </motion.svg>
      )}
    </motion.div>
  );
}
