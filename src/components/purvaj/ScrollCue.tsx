import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { storyEase } from "@/lib/motion";

interface ScrollCueProps {
  onClick?: () => void;
  className?: string;
  ariaLabel?: string;
  currentPanel?: number;
  totalPanels?: number;
}

// Check for reduced motion preference
const prefersReducedMotion = typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const ScrollCue: React.FC<ScrollCueProps> = ({ 
  onClick, 
  className = "", 
  ariaLabel = "Scroll to next section",
  currentPanel = 0,
  totalPanels = 5
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only show ScrollCue on panels 0-3 (first 4 panels of Story section)
    const shouldBeVisible = currentPanel >= 0 && currentPanel < totalPanels - 1;
    setIsVisible(shouldBeVisible);
  }, [currentPanel, totalPanels]);

  if (!isVisible) return null;

  return (
    <motion.div
      className={`absolute inset-x-0 flex justify-center md:bottom-[4vh] bottom-[3vh] z-[40] pointer-events-none ${className}`}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick?.();
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={ariaLabel}
      initial={{ opacity: 0, y: 20 }}
      animate={{ 
        opacity: 1, 
        y: 0,
        transition: { 
          duration: 0.6, 
          delay: 1.0,
          ease: storyEase 
        }
      }}
      whileHover={{ 
        scale: 1.1,
        transition: { duration: 0.2 }
      }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Animated down arrow */}
      <motion.div
        className="relative"
        animate={
          prefersReducedMotion 
            ? {} 
            : {
                y: [0, 8, 0],
                transition: {
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }
              }
        }
      >
        {/* Arrow container with glow effect */}
        <div className="relative">
          {/* Glow effect */}
          <motion.div
            className="absolute inset-0 bg-[#F2A33A]/20 rounded-full blur-md"
            animate={
              prefersReducedMotion
                ? {}
                : {
                    opacity: [0.3, 0.6, 0.3],
                    scale: [0.8, 1.2, 0.8],
                    transition: {
                      duration: 2.5,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }
                  }
            }
          />
          
          {/* Main arrow circle background */}
          <div className="relative w-12 h-12 bg-black/40 backdrop-blur-sm rounded-full flex items-center justify-center border border-[#F2A33A]/30 group-hover:border-[#F2A33A]/60 transition-colors duration-300 pointer-events-auto">
            {/* Down arrow SVG */}
            <motion.svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              className="text-[#F2A33A]"
              animate={
                prefersReducedMotion
                  ? {}
                  : {
                      opacity: [0.7, 1, 0.7],
                      transition: {
                        duration: 2.5,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }
                    }
              }
            >
              <path
                d="M7 13L12 18L17 13"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12 6V18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.svg>
          </div>
        </div>
      </motion.div>
      
      {/* Optional "Scroll down" text that appears on hover */}
      <motion.div
        className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-xs text-[#F2A33A]/80 font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
      >
        Continue
      </motion.div>
    </motion.div>
  );
};

export default ScrollCue;
