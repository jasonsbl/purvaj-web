import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  storyFadeUp,
  storyStaggered,
  storyPulse
} from "@/lib/motion";
import ScrollCue from "./ScrollCue";
import GradualBlurExitOnly from "../GradualBlurExitOnly";

// Check for reduced motion preference
const prefersReducedMotion = typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Section wrapper component
interface SectionProps {
  id: string;
  children: React.ReactNode;
  bg: string;
  overlay?: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ id, children, bg, overlay }) => (
  <section
    id={id}
    className={`${bg} min-h-[100svh] flex items-center justify-center scroll-mt-[88px] relative overflow-hidden py-[14vh] md:py-[12vh] sm:py-[10vh]`}
  >
    <div className="max-w-[1100px] w-full mx-auto px-6 text-center z-10">
      {children}
    </div>

    {/* Overlay elements pinned to the section's color end */}
    {overlay}
  </section>
);

// SVG Components
const NewspaperGlyphs: React.FC = () => (
  <motion.div
    className="absolute inset-0 opacity-[0.05]"
    animate={prefersReducedMotion ? {} : {
      y: [-10, 10],
      transition: {
        duration: 12,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut"
      }
    }}
  >
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 800 600"
      className="text-[#EAF0F8]"
    >
      <defs>
        <pattern id="newsprint" patternUnits="userSpaceOnUse" width="200" height="50">
          <rect x="0" y="10" width="180" height="2" fill="currentColor" opacity="0.3" />
          <rect x="0" y="20" width="160" height="2" fill="currentColor" opacity="0.25" />
          <rect x="0" y="30" width="170" height="2" fill="currentColor" opacity="0.3" />
          <rect x="0" y="40" width="150" height="2" fill="currentColor" opacity="0.2" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#newsprint)" />
    </svg>
  </motion.div>
);

const TreeSVG: React.FC = () => (
  <motion.div
    className="absolute left-1/2 top-[40%] -translate-x-1/2 -translate-y-1/2"
    initial={{ scale: 0.9, opacity: 0 }}
    whileInView={{
      scale: 1,
      opacity: 0.18,
      transition: { duration: prefersReducedMotion ? 0.2 : 0.8, ease: [0.22, 1, 0.36, 1] }
    }}
    viewport={{ amount: 0.3, once: true }}
  >
    <svg width="600" height="480" viewBox="0 0 600 480">
      <motion.path
        d="M300 420 L300 240 M300 240 L216 168 M300 240 L384 168 M216 168 L144 96 M216 168 L264 96 M384 168 L456 96 M384 168 L336 96"
        stroke="#EAF0F8"
        strokeOpacity="0.18"
        strokeWidth="1.5"
        fill="none"
        initial={{ pathLength: 0 }}
        whileInView={{
          pathLength: 1,
          transition: {
            duration: prefersReducedMotion ? 0.2 : 0.9,
            delay: prefersReducedMotion ? 0 : 0.3,
            ease: [0.2, 0.8, 0.2, 1]
          }
        }}
        viewport={{ amount: 0.3, once: true }}
      />
      {[
        { cx: 144, cy: 96 },
        { cx: 264, cy: 96 },
        { cx: 336, cy: 96 },
        { cx: 456, cy: 96 },
        { cx: 216, cy: 168 },
        { cx: 384, cy: 168 },
        { cx: 300, cy: 240 }
      ].map((node, i) => (
        <motion.circle
          key={i}
          cx={node.cx}
          cy={node.cy}
          r="5"
          fill="rgba(234,240,248,0.25)"
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{
            scale: 1,
            opacity: 0.25,
            transition: {
              duration: prefersReducedMotion ? 0.2 : 0.3,
              delay: prefersReducedMotion ? 0 : 1.0 + i * 0.08
            }
          }}
          viewport={{ amount: 0.3, once: true }}
        />
      ))}
    </svg>
  </motion.div>
);

const VaultSVG: React.FC = () => (
  <motion.div
    className="absolute bottom-0 right-0 max-w-[380px] opacity-[0.18] translate-y-6 pointer-events-none"
    initial={{ scale: 0.95, opacity: 0.10 }}
    whileInView={{
      scale: 1,
      opacity: 0.18,
      transition: { duration: prefersReducedMotion ? 0.2 : 0.8, ease: [0.22, 1, 0.36, 1] }
    }}
    viewport={{ amount: 0.3, once: true }}
  >
    <svg width="420" height="420" viewBox="0 0 420 420">
      <rect
        x="60"
        y="100"
        width="300"
        height="280"
        rx="16"
        stroke="rgba(234,240,248,0.18)"
        strokeWidth="2"
        fill="none"
      />
      <circle
        cx="210"
        cy="240"
        r="60"
        stroke="rgba(234,240,248,0.18)"
        strokeWidth="2"
        fill="none"
      />
      <rect
        x="180"
        y="210"
        width="60"
        height="60"
        rx="8"
        stroke="rgba(234,240,248,0.18)"
        strokeWidth="1.5"
        fill="none"
      />
      <rect
        x="90"
        y="60"
        width="240"
        height="50"
        rx="12"
        stroke="rgba(234,240,248,0.18)"
        strokeWidth="2"
        fill="rgba(234,240,248,0.05)"
      />
    </svg>
  </motion.div>
);

const ConcentricCircles: React.FC = () => (
  <motion.div
    className="absolute inset-0 flex items-center justify-center opacity-[0.06]"
    {...storyPulse}
  >
    <svg width="520" height="520" viewBox="0 0 520 520">
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="8" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {[180, 120, 80, 40].map((radius, i) => (
        <motion.circle
          key={radius}
          cx="260"
          cy="260"
          r={radius}
          stroke="rgba(242,163,58,0.35)"
          strokeWidth="1.5"
          fill="none"
          filter={i === 0 ? "url(#glow)" : undefined}
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{
            pathLength: 1,
            opacity: 1,
            transition: {
              duration: prefersReducedMotion ? 0.2 : 0.9,
              delay: prefersReducedMotion ? 0 : i * 0.15,
              ease: [0.2, 0.8, 0.2, 1]
            }
          }}
          viewport={{ amount: 0.3, once: true }}
        />
      ))}
    </svg>
  </motion.div>
);

const TimelineLine: React.FC = () => (
  <motion.div
    className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 mt-[-32px]"
    initial={{ scaleY: 0, opacity: 0 }}
    whileInView={{
      scaleY: 1,
      opacity: 0.6,
      transition: { duration: prefersReducedMotion ? 0.2 : 0.7, ease: [0.22, 1, 0.36, 1] }
    }}
    viewport={{ amount: 0.4, once: true }}
  >
    <div
      className="w-[2.5px] h-16 bg-gradient-to-b from-transparent via-[#F2A33A]/60 to-transparent"
      style={{ transformOrigin: 'top center' }}
    />
  </motion.div>
);

// Dot Navigation Component
const DotNavigation: React.FC<{
  currentPanel: number;
  totalPanels: number;
  onPanelClick: (index: number) => void;
}> = ({ currentPanel, totalPanels, onPanelClick }) => {
  const panelLabels = ['Remember', 'Family Tree', 'Vault', 'Rituals', 'Continuity'];

  useEffect(() => {
    const target = document.getElementById("remember-section");
    const nav = document.querySelector(".dot-navigation");

    if (target && nav) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              nav.classList.add("visible");
            } else {
              nav.classList.remove("visible");
            }
          });
        },
        { threshold: 0.2 }
      );
      observer.observe(target);
    }
  }, []);

  return (
    <div className="dot-navigation fixed right-8 top-1/2 transform -translate-y-1/2 z-50 space-y-5 opacity-0 pointer-events-none transition-opacity duration-500">
      {Array.from({ length: totalPanels }, (_, i) => (
        <div key={i} className="relative group">
          <button
            onClick={() => onPanelClick(i)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onPanelClick(i);
              }
            }}
            className={`block rounded-full transition-all duration-300 focus:outline focus:outline-2 focus:outline-[#F2A33A] hover:scale-110 ${i === currentPanel
              ? 'w-[12px] h-[12px] bg-white/90 ring-2 ring-[#F2A33A] ring-offset-2 ring-offset-transparent'
              : 'w-[10px] h-[10px] bg-white/40 hover:bg-white/70'
              }`}
            aria-label={`Go to ${panelLabels[i]} panel`}
          />
          {/* Hover label */}
          <div className="absolute right-full mr-4 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            <div className="bg-black/80 text-white text-sm px-3 py-1 rounded-md whitespace-nowrap backdrop-blur-sm">
              {panelLabels[i]}
            </div>
            <div className="absolute left-full top-1/2 transform -translate-y-1/2 w-0 h-0 border-l-4 border-l-black/80 border-t-2 border-t-transparent border-b-2 border-b-transparent"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

const Story: React.FC = () => {
  const [currentPanel, setCurrentPanel] = useState(0);
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Scroll to specific panel
  const scrollToPanel = (index: number) => {
    const element = document.getElementById(`story-panel-${index + 1}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Intersection Observer for current panel tracking
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const panelId = entry.target.id;
            const panelIndex = parseInt(panelId.split('-')[2]) - 1;
            setCurrentPanel(panelIndex);
          }
        });
      },
      { threshold: 0.5 }
    );

    // Observe all panels
    const panels = document.querySelectorAll('[id^="story-panel-"]');
    panels.forEach((panel) => {
      observerRef.current?.observe(panel);
    });

    return () => {
      observerRef.current?.disconnect();
    };
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' && currentPanel < 4) {
        e.preventDefault();
        scrollToPanel(currentPanel + 1);
      } else if (e.key === 'ArrowUp' && currentPanel > 0) {
        e.preventDefault();
        scrollToPanel(currentPanel - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPanel]);

  return (
    <div id="story" className="relative">
      {/* Panel 1 - Remember */}
      <Section
        id="story-panel-1"
        bg="bg-gradient-to-b from-[#0F1C2E] to-[#0B1320]"
        overlay={
          <ScrollCue
            onClick={() => scrollToPanel(1)}
            ariaLabel="Continue to Family Tree"
            currentPanel={0}
            totalPanels={5}
            className="md:bottom-[4vh] bottom-[3vh]"
          />
        }
      >
        <div className="relative h-full">
          {/* Subtle background gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/5 to-transparent" />
          <NewspaperGlyphs />
          <GradualBlurExitOnly maxBlur={20} className="max-w-[950px] mx-auto mt-[15%]">
            <motion.h1
              className="font-serif text-[48px] md:text-[42px] sm:text-[36px] leading-[1.3] font-bold text-white text-balance mb-6"
              style={{ textShadow: 'rgba(0,0,0,0.5) 0px 2px 6px' }}
              {...storyFadeUp}
            >
              In a World That Forgets Too Quickly, We Choose to Remember
            </motion.h1>
            <motion.p
              className="text-[20px] md:text-[18px] sm:text-[16px] leading-[1.6] text-[hsl(var(--accent-saffron))] mb-6 font-body font-medium"
              style={{ textShadow: 'rgba(0,0,0,0.3) 0px 1px 3px' }}
              {...storyStaggered(0.15)}
            >
              Families grow smaller. Voices fade. Memories slip away.
            </motion.p>
            <motion.p
              className="text-[18px] md:text-[17px] sm:text-[16px] leading-[1.6] text-white/80 font-body"
              style={{ textShadow: 'rgba(0,0,0,0.3) 0px 1px 3px' }}
              {...storyStaggered(0.3)}
            >
              Yet Purvaj rises as a living bridge; powered by AI to rediscover lost relatives,
              digitize sacred records and weave every ritual, story and photograph into one enduring legacy.
            </motion.p>
          </GradualBlurExitOnly>
        </div>
      </Section>

      {/* Panel 2 - Tree */}
      <Section
        id="story-panel-2"
        bg="bg-gradient-to-b from-[#0C1C1A] via-[#0F1C2E] to-[#0B1320]"
        overlay={
          <ScrollCue
            onClick={() => scrollToPanel(2)}
            ariaLabel="Continue to Vault"
            currentPanel={1}
            totalPanels={5}
            className="md:bottom-[4vh] bottom-[3vh]"
          />
        }
      >
        <TreeSVG />
        <div className="relative h-full">
          <GradualBlurExitOnly maxBlur={20} className="mt-[15%]">
            <motion.h2
              className="font-serif text-[48px] md:text-[42px] sm:text-[36px] leading-[1.3] font-bold text-white text-center max-w-[1000px] mx-auto"
              style={{ textShadow: 'rgba(0,0,0,0.5) 0px 2px 6px' }}
              {...storyFadeUp}
            >
              Your family tree becomes intelligent — revealing connections you never knew existed.
            </motion.h2>
          </GradualBlurExitOnly>
        </div>
      </Section>

      {/* Panel 3 - Vault */}
      <Section
        id="story-panel-3"
        bg="bg-gradient-to-b from-[#0B1320] via-[#2B1650] to-[#3A1363]"
        overlay={
          <ScrollCue
            onClick={() => scrollToPanel(3)}
            ariaLabel="Continue to Rituals"
            currentPanel={2}
            totalPanels={5}
            className="md:bottom-[4vh] bottom-[3vh]"
          />
        }
      >
        <VaultSVG />
        <div className="relative h-full">
          <GradualBlurExitOnly maxBlur={16} className="mt-[15%]">
            <motion.h2
              className="font-serif text-[48px] md:text-[42px] sm:text-[36px] leading-[1.3] font-bold text-white text-center"
              style={{ textShadow: 'rgba(0,0,0,0.5) 0px 2px 6px' }}
              {...storyFadeUp}
            >
              Your family vault safeguards voices, rituals, and milestones —
            </motion.h2>
            <motion.p
              className="mt-6 font-body text-[20px] md:text-[18px] sm:text-[16px] leading-[1.6] font-normal text-[hsl(var(--accent-saffron))] text-center"
              style={{ textShadow: 'rgba(0,0,0,0.3) 0px 1px 3px' }}
              {...storyStaggered(0.2)}
            >
              organizing them into timeless narratives.
            </motion.p>
          </GradualBlurExitOnly>
        </div>
      </Section>

      {/* Panel 4 - Rituals */}
      <Section
        id="story-panel-4"
        bg="bg-gradient-to-b from-[#2A0F07] via-[#5A260F] to-[#0B1320] pb-[16vh]"
        overlay={
          <ScrollCue
            onClick={() => scrollToPanel(4)}
            ariaLabel="Continue to Continuity"
            currentPanel={3}
            totalPanels={5}
            className="md:bottom-[4vh] bottom-[3vh]"
          />
        }
      >
        <ConcentricCircles />
        <div className="relative h-full">
          <GradualBlurExitOnly maxBlur={16} className="mt-[15%]">
            <motion.h2
              className="font-serif text-[48px] md:text-[42px] sm:text-[36px] leading-[1.3] font-bold text-white text-center"
              style={{ textShadow: 'rgba(0,0,0,0.5) 0px 2px 6px' }}
              {...storyFadeUp}
            >
              Your rituals align with festivals —{' '}
              <span className="text-[hsl(var(--accent-saffron))] font-bold">personalized</span>,{' '}
              <span className="text-[hsl(var(--accent-saffron))] font-bold">remembered</span>, and{' '}
              <span className="text-[hsl(var(--accent-saffron))] font-bold">celebrated</span>.
            </motion.h2>
            <motion.p
              className="mt-6 font-body text-[18px] md:text-[17px] sm:text-[16px] leading-[1.6] font-normal text-white/80"
              style={{ textShadow: 'rgba(0,0,0,0.3) 0px 1px 3px' }}
              {...storyStaggered(0.25)}
            >
              Your heritage guides and service providers reconnect you to the traditions your ancestors once lived by.
            </motion.p>
          </GradualBlurExitOnly>
        </div>
      </Section>

      {/* Panel 5 - Continuity */}
      <Section
        id="story-panel-5"
        bg="bg-gradient-to-b from-[#0F1C2E] to-[#0B1320]"
      >
        <TimelineLine />
        <GradualBlurExitOnly maxBlur={6} className="mt-[15%]">
          <motion.h1
            className="font-serif text-[48px] md:text-[42px] sm:text-[36px] leading-[1.3] font-bold text-white text-center"
            style={{ textShadow: 'rgba(0,0,0,0.5) 0px 2px 6px' }}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{
              opacity: 1,
              y: 0,
              transition: {
                duration: prefersReducedMotion ? 0.2 : 0.6,
                delay: prefersReducedMotion ? 0 : 0.3,
                ease: [0.22, 1, 0.36, 1]
              }
            }}
            viewport={{ amount: 0.4, once: true }}
          >
            This is more than preservation.
          </motion.h1>
          <motion.h2
            className="mt-8 font-body text-[20px] md:text-[18px] sm:text-[16px] leading-[1.6] font-normal text-white/70 text-center"
            style={{ textShadow: 'rgba(0,0,0,0.3) 0px 1px 3px' }}
            {...storyStaggered(0.45)}
          >
            It is continuity.
          </motion.h2>
          <motion.p
            className="mt-6 font-body text-[20px] md:text-[18px] sm:text-[16px] leading-[1.6] font-normal text-white/80 text-center"
            style={{
              textShadow: 'rgba(0,0,0,0.3) 0px 1px 3px',
              letterSpacing: '0.3px'
            }}
            {...storyStaggered(0.6)}
          >
            Because every family deserves to be{' '}
            <span className="font-bold text-[hsl(var(--accent-saffron))]">honored</span>,{' '}
            <span className="font-bold text-[hsl(var(--accent-saffron))]">celebrated</span>, and{' '}
            <span className="font-bold text-[hsl(var(--accent-saffron))]">remembered</span> — forever.
          </motion.p>
        </GradualBlurExitOnly>
      </Section>

      {/* Dot Navigation */}
      <DotNavigation
        currentPanel={currentPanel}
        totalPanels={5}
        onPanelClick={scrollToPanel}
      />
    </div>
  );
};

export default Story;
