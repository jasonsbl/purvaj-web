import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

/**
 * Keeps content crisp until near the panel's exit, then ramps blur with fade.
 * Intended for full-viewport panels (100vh).
 */
export default function GradualBlurExitOnly({
  children,
  className = "",
  // Start ramp at 60% of the panel's lifecycle for earlier notice
  start = 0.6,
  end = 1.0,
  maxBlur = 18
}: {
  children: React.ReactNode;
  className?: string;
  start?: number;
  end?: number;
  maxBlur?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  // Use viewport-relative offsets: trigger when bottom of section approaches viewport middle → fully gone at top
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["end center", "end start"]
  });

  // Now map 0..1 to 0..maxBlur directly
  const blurPx = useTransform(scrollYProgress, [0, 1], [0, maxBlur], { clamp: true });
  
  // Add smooth spring animation to blur
  const smoothBlur = useSpring(blurPx, { stiffness: 120, damping: 20 });
  
  // Add opacity fade alongside blur
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        filter: prefersReduced ? undefined : useTransform(smoothBlur, v => `blur(${v}px)`),
        opacity: prefersReduced ? 1 : opacity,
        willChange: "filter, opacity"
      }}
    >
      {children}
    </motion.div>
  );
}
