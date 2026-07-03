"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  className?: string;
  width?: "auto" | "full";
  duration?: number;
}

export function FadeIn({
  children,
  delay = 0,
  direction = "up",
  className = "",
  width = "auto",
  duration = 0.4,
}: FadeInProps) {
  const shouldReduceMotion = useReducedMotion();

  const directionOffset = {
    up: { y: 12 },
    down: { y: -12 },
    left: { y: 12 },
    right: { y: 12 },
    none: { y: 0 },
  };

  const initial = shouldReduceMotion ? { opacity: 1 } : { opacity: 0, ...directionOffset[direction] };
  const animate = { opacity: 1, y: 0 };

  return (
    <motion.div
      initial={initial}
      whileInView={animate}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{
        duration,
        delay,
        ease: [0.21, 0.47, 0.32, 0.98], // Custom subtle easing curve
      }}
      className={`${width === "full" ? "w-full" : ""} ${className}`}
    >
      {children}
    </motion.div>
  );
}
