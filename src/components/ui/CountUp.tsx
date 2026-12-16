"use client";

import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

interface CountUpProps {
  /** Exact fallback string rendered on SSR and reduced motion (e.g., "1,000+") */
  displayValue: string;
  className?: string;
}

/**
 * ReactBits CountUp: renders the real confirmed metric in raw HTML on SSR
 * (zero "0+" markup), then counts smoothly upward with cubic ease-out on scroll entry.
 */
export function CountUp({ displayValue, className = "" }: CountUpProps) {
  const shouldReduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const [rendered, setRendered] = useState(displayValue);
  const hasPlayedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || shouldReduce || hasPlayedRef.current) return;

    const match = displayValue.match(/^(\d[\d,]*)([^\d]*)$/);
    if (!match) return;

    const numericStr = match[1].replace(/,/g, "");
    const target = Number.parseInt(numericStr, 10);
    const suffix = match[2] || "";
    const hadComma = match[1].includes(",");
    const minDigits = match[1].startsWith("0") ? numericStr.length : 0;

    const formatNum = (val: number) => {
      let s = hadComma ? val.toLocaleString("en-IN") : String(val);
      if (minDigits > 0 && s.length < minDigits) {
        s = s.padStart(minDigits, "0");
      }
      return `${s}${suffix}`;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || hasPlayedRef.current) return;
        hasPlayedRef.current = true;
        observer.disconnect();

        const start = performance.now();
        const duration = 1350;
        const step = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          const current = Math.round(eased * target);
          setRendered(formatNum(current));
          if (t < 1) {
            window.requestAnimationFrame(step);
          } else {
            setRendered(displayValue);
          }
        };
        window.requestAnimationFrame(step);
      },
      { threshold: 0.45 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [displayValue, shouldReduce]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {rendered}
    </span>
  );
}
