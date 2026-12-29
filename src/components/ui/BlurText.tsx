"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

interface BlurTextProps {
  text: string;
  id?: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  delayStep?: number;
  mode?: "greet" | "scroll";
}

export function BlurText({
  text,
  id,
  className = "",
  as = "h2",
  delayStep = 0.04,
  mode = "scroll",
}: BlurTextProps) {
  const shouldReduce = useReducedMotion();
  const words = text.trim().split(/\s+/);
  const Tag = motion[as];

  if (shouldReduce) {
    if (as === "h1") return <h1 id={id} className={className}>{text}</h1>;
    if (as === "h3") return <h3 id={id} className={className}>{text}</h3>;
    if (as === "p") return <p id={id} className={className}>{text}</p>;
    return <h2 id={id} className={className}>{text}</h2>;
  }

  return (
    <Tag id={id} className={className} aria-label={text}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          aria-hidden="true"
          className="inline-block mr-[0.26em] last:mr-0 will-change-transform"
          initial={
            mode === "greet"
              ? { opacity: 1, transform: "translate3d(0, 6px, 0)", filter: "blur(3px)" }
              : { opacity: 0, transform: "translate3d(0, 14px, 0)", filter: "blur(7px)" }
          }
          {...(mode === "greet"
            ? { animate: { opacity: 1, transform: "translate3d(0, 0, 0)", filter: "blur(0px)" } }
            : {
                whileInView: { opacity: 1, transform: "translate3d(0, 0, 0)", filter: "blur(0px)" },
                viewport: { once: true, amount: 0.25 },
              })}
          transition={{
            duration: 0.42,
            delay: idx * delayStep,
            ease: [0.23, 1, 0.32, 1],
          }}
        >
          {word}
        </motion.span>
      ))}
    </Tag>
  );
}
