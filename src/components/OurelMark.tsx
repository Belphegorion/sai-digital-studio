import React from "react";

interface OurelMarkProps {
  className?: string;
  size?: number;
  variant?: "badge" | "bare";
}

/**
 * Vector monogram distilled directly from Ourel Ads' brand mark:
 * crisp royal-violet square badge or floating emblem housing geometric OA letterforms.
 */
export function OurelMark({
  className = "",
  size = 36,
  variant = "badge",
}: OurelMarkProps) {
  if (variant === "bare") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <circle cx="24" cy="32" r="11" stroke="#6D28D9" strokeWidth="4.5" />
        <path
          d="M36 43L44.5 21H48.5L57 43H52.2L50.4 37.8H42.6L40.8 43H36ZM44 33.8H49L46.5 26.2L44 33.8Z"
          fill="#111113"
        />
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ourelVioletTile" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="55%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#5B21B6" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="12" fill="url(#ourelVioletTile)" />
      {/* Bold geometric 'O' left */}
      <path
        d="M23.5 18C16.04 18 10 24.27 10 32C10 39.73 16.04 46 23.5 46C30.96 46 37 39.73 37 32C37 24.27 30.96 18 23.5 18ZM23.5 23.8C27.64 23.8 31 27.47 31 32C31 36.53 27.64 40.2 23.5 40.2C19.36 40.2 16 36.53 16 32C16 27.47 19.36 23.8 23.5 23.8Z"
        fill="#FFFFFF"
      />
      {/* Crisp architectural 'A' right */}
      <path
        d="M36.5 45.5L44.2 18.5H50.1L57.8 45.5H51.8L50.3 39.5H43.9L42.4 45.5H36.5ZM45.2 34.4H49.1L47.15 25.4L45.2 34.4Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}
