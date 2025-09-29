// Check for reduced motion preference
const prefersReducedMotion = typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Story component easing curves and durations
export const easeOut = [0.22, 1, 0.36, 1] as [number, number, number, number];
export const storyEase = [0.22, 1, 0.36, 1] as [number, number, number, number];
export const storyEaseSlow = [0.2, 0.8, 0.2, 1] as [number, number, number, number];

export const storyDurations = {
  enter: prefersReducedMotion ? 0.01 : 0.6,
  exit: prefersReducedMotion ? 0.01 : 0.45,
  parallax: prefersReducedMotion ? 0.01 : 1.2,
  stagger: prefersReducedMotion ? 0 : 0.12
} as const;

export const fadeUp = {
  initial: { opacity: 0, y: prefersReducedMotion ? 0 : 16 },
  animate: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: prefersReducedMotion ? 0.01 : 0.6, 
      ease: easeOut 
    } 
  },
};

export const stagger = { 
  animate: { 
    transition: { 
      staggerChildren: prefersReducedMotion ? 0 : 0.12 
    } 
  } 
};

export const slideUp = {
  initial: { opacity: 0, y: prefersReducedMotion ? 0 : 24 },
  animate: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: prefersReducedMotion ? 0.01 : 0.8, 
      ease: easeOut 
    } 
  },
};

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { 
    duration: prefersReducedMotion ? 0.01 : 0.5 
  }
};

export const scaleIn = {
  initial: { 
    opacity: 0, 
    scale: prefersReducedMotion ? 1 : 0.95 
  },
  animate: { 
    opacity: 1, 
    scale: 1 
  },
  transition: { 
    duration: prefersReducedMotion ? 0.01 : 0.4, 
    ease: easeOut 
  }
};

// Hover animations - only apply if motion is not reduced
export const hoverScale = prefersReducedMotion 
  ? {} 
  : {
      whileHover: { scale: 1.02 },
      transition: { duration: 0.2 }
    };

export const hoverLift = prefersReducedMotion
  ? {}
  : {
      whileHover: { y: -2 },
      transition: { duration: 0.2 }
    };

// Scrollytelling specific animations
export const scrollFadeUp = {
  initial: { opacity: 0, y: prefersReducedMotion ? 0 : 20 },
  whileInView: {
    opacity: 1,
    y: 0,
    transition: {
      duration: prefersReducedMotion ? 0.01 : 0.6,
      ease: easeOut
    }
  },
  viewport: { once: true, amount: 0.4 }
};

export const scrollPanelTransition = {
  initial: { opacity: 0, y: prefersReducedMotion ? 0 : 30 },
  whileInView: {
    opacity: 1,
    y: 0,
    transition: {
      duration: prefersReducedMotion ? 0.01 : 0.8,
      ease: easeOut
    }
  },
  exit: {
    opacity: 0,
    y: prefersReducedMotion ? 0 : -20,
    transition: {
      duration: prefersReducedMotion ? 0.01 : 0.4,
      ease: easeOut
    }
  },
  viewport: { once: false, amount: 0.3 }
};

export const backgroundAnimation = prefersReducedMotion
  ? {}
  : {
      animate: {
        scale: [1, 1.05, 1],
        opacity: [0.1, 0.15, 0.1],
        transition: {
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }
      }
    };

// Story component specific motion variants - refined for polish
export const storyFadeUp = {
  initial: { opacity: 0, y: prefersReducedMotion ? 0 : 16 },
  whileInView: {
    opacity: 1,
    y: 0,
    transition: {
      duration: prefersReducedMotion ? 0.2 : 0.6,
      ease: storyEase
    }
  },
  viewport: { amount: 0.6, once: true }
};

export const storyPanelEnter = (delay = 0) => ({
  initial: { opacity: 0, y: prefersReducedMotion ? 0 : 16 },
  whileInView: {
    opacity: 1,
    y: 0,
    transition: {
      duration: prefersReducedMotion ? 0.2 : 0.6,
      delay: prefersReducedMotion ? 0 : delay,
      ease: storyEase
    }
  },
  viewport: { amount: 0.4, once: true }
});

export const storyStaggered = (delay = 0) => ({
  initial: { opacity: 0, y: prefersReducedMotion ? 0 : 16 },
  whileInView: {
    opacity: 1,
    y: 0,
    transition: {
      duration: prefersReducedMotion ? 0.2 : 0.6,
      delay: prefersReducedMotion ? 0 : delay,
      ease: storyEase
    }
  },
  viewport: { amount: 0.4, once: true }
});

export const storyParallax = prefersReducedMotion
  ? {}
  : {
      animate: {
        y: [-20, 20],
        transition: {
          duration: storyDurations.parallax,
          repeat: Infinity,
          repeatType: "reverse" as const,
          ease: "easeInOut"
        }
      }
    };

export const storyDrawPath = (delay = 0) => ({
  initial: { pathLength: 0 },
  whileInView: {
    pathLength: 1,
    transition: {
      duration: 0.9,
      delay,
      ease: storyEaseSlow
    }
  },
  viewport: { amount: 0.3, once: true }
});

export const storyScaleIn = (delay = 0) => ({
  initial: { scale: prefersReducedMotion ? 1 : 0.8, opacity: 0 },
  whileInView: {
    scale: 1,
    opacity: 1,
    transition: {
      duration: storyDurations.enter,
      delay,
      ease: storyEase
    }
  },
  viewport: { amount: 0.3, once: true }
});

export const storyPulse = prefersReducedMotion
  ? {}
  : {
      animate: {
        scale: [0.98, 1.02, 0.98],
        transition: {
          duration: 9,
          repeat: Infinity,
          ease: [0.42, 0, 0.58, 1] as [number, number, number, number]
        }
      }
    };
