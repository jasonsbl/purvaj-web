import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface GradualBlurProps {
  children: React.ReactNode;
  /** When to start/stop mapping scroll -> blur. 0=top enters, 1=bottom leaves */
  offsets?: [number, number];
  /** Max blur in px */
  maxBlur?: number;
  /** Invert mapping so it blurs as it enters instead of as it leaves */
  invert?: boolean;
  className?: string;
}

/**
 * Wrap a section's inner content. As the section scrolls away, it gradually blurs.
 * Designed for full-viewport panels.
 */
const GradualBlur: React.FC<GradualBlurProps> = ({
  children,
  offsets = [0, 1],
  maxBlur = 10,
  invert = false,
  className = ""
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    // Viewport progress from when top hits bottom (enter) to when bottom hits top (leave)
    offset: ["start end", "end start"]
  });

  // Map 0→1 progress into 0→maxBlur (or inverse)
  const blurPx = useTransform(
    scrollYProgress,
    offsets,
    invert ? [maxBlur, 0] : [0, maxBlur]
  );

  // Respect reduced motion: if user prefers reduced motion, keep blur at 0
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        filter: prefersReducedMotion ? undefined : useTransform(blurPx, v => `blur(${v}px)`),
        willChange: "filter"
      }}
    >
      {children}
    </motion.div>
  );
};

export default GradualBlur;
