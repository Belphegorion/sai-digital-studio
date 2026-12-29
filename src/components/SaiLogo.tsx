import React from "react";

interface SaiLogoProps {
  className?: string;
  size?: number;
  withFrame?: boolean;
}

/**
 * Official Sai Digital Studio circular folk-art & camera iris emblem
 * hosted cleanly inside an ivory-silk medallion so black Warli motifs
 * read crisply on both Light Silk Ivory and Charcoal #141313 grounds.
 */
export function SaiLogo({
  className = "",
  size = 38,
  withFrame = true,
}: SaiLogoProps) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full shrink-0 overflow-hidden ${
        withFrame
          ? "bg-[#FAF7F0] border border-[#C9A24D]/55 p-[2px] shadow-xs"
          : ""
      } ${className}`}
      style={{ width: size, height: size }}
    >
      <img
        src="/images/brand/logo.png"
        alt=""
        width={size}
        height={size}
        className="w-full h-full object-contain rounded-full block"
      />
    </span>
  );
}
