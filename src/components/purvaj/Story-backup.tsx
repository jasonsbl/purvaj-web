import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import heritageTexture from "/heritage-texture.webp";

const copy = [
  "Families grow smaller. Voices fade. Memories slip away like sand between our hands. Yet Purvaj rises as a living bridge; powered by AI to rediscover lost relatives, digitize sacred records and weave every ritual, story and photograph into one enduring legacy.",
  "Your family tree becomes intelligent — revealing connections you never knew existed.",
  "Your family vault safeguards voices, rituals, and milestones — organizing them into timeless narratives.",
  "Your rituals align with festivals — personalized, remembered, and celebrated.",
  "Your heritage guides and service providers reconnect you to the traditions your ancestors once lived by.",
  "This is more than preservation. It is continuity.",
  "Because every family deserves to be honored, celebrated, and remembered — forever.",
];

const Story = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [viewW, setViewW] = useState<number>(typeof window !== "undefined" ? window.innerWidth : 0);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Measure the actual sticky viewport width for exact centering
  useEffect(() => {
    const measure = () => {
      const w = viewportRef.current?.getBoundingClientRect().width;
      if (w && w > 0) setViewW(w);
      else setViewW(window.innerWidth);
    };
    measure();
    window.addEventListener("resize", measure);
    const ro = ("ResizeObserver" in window)
      ? new ResizeObserver(measure)
      : null;
    if (ro && viewportRef.current) ro.observe(viewportRef.current);
    return () => {
      window.removeEventListener("resize", measure);
      if (ro && viewportRef.current) ro.unobserve(viewportRef.current);
    };
  }, []);

  // Spring that snaps to the nearest slide
  const springX = useSpring(0, { stiffness: 110, damping: 26, mass: 0.6 });

  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => {
      const idx = Math.round(v * (copy.length - 1));
      setActiveIndex(idx);
      springX.set(-(idx * viewW));
    });
    return () => unsub();
  }, [scrollYProgress, viewW, springX]);

  return (
    <section
      ref={containerRef}
      className="relative bg-[hsl(var(--bg))] overflow-visible"
      style={{ height: `calc(100svh * ${copy.length})` }}
      aria-label="Purvaj story"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed opacity-10"
        style={{ backgroundImage: `url(${heritageTexture})` }}
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-[hsl(var(--bg))] via-[hsl(var(--bg))]/70 to-[hsl(var(--body-white))]"
        aria-hidden
      />

      <div className="hidden md:block sticky top-20 z-10 h-[calc(100svh-5rem)]">
        <div className="h-full max-w-screen-xl mx-auto px-6 grid grid-rows-[auto_1fr] gap-4 place-items-center">
          <div className="w-full text-center pt-4">
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-[hsl(var(--ink)))] tracking-tight leading-tight">
              In a World That Forgets Too Quickly,
              <br />
              We Choose to Remember.
            </h2>
          </div>

          {/* Viewport wrapper whose width we measure */}
          <div ref={viewportRef} className="relative w-full h-full flex items-center justify-center overflow-hidden">
            <motion.div
              style={{ x: springX }}
              className="absolute inset-0 flex items-center will-change-transform"
            >
              {copy.map((paragraph, index) => {
                const parts = paragraph.split(" — ");
                const title = parts[0] ?? paragraph;
                const subtitle = parts[1] ?? "";
                return (
                  <div
                    key={index}
                    className="shrink-0 flex justify-center items-center"
                    style={{ width: `${viewW}px` }}
                  >
                    <div className="w-full max-w-4xl px-4 md:px-6">
                      <div className="bg-[hsl(var(--soft-white))]/80 backdrop-blur-md p-6 md:p-8 lg:p-10 border border-[hsl(var(--muted))] shadow-[0_8px_24px_rgba(0,0,0,.3)] hover:shadow-[0_12px_32px_rgba(0,0,0,.35)] transition-shadow duration-300 relative overflow-hidden">
                        {index === 0 ? (
                          <p className="text-center text-[hsl(var(--ink))] font-body text-base md:text-lg lg:text-xl leading-relaxed md:leading-loose">
                            {paragraph}
                          </p>
                        ) : (
                          <>
                            <h3 className="text-center font-heading text-[hsl(var(--ink))] text-lg md:text-2xl lg:text-3xl mb-2 md:mb-3">
                              {title}
                            </h3>
                            {subtitle && (
                              <p className="text-center text-[hsl(var(--text-secondary))] font-body text-sm md:text-lg leading-relaxed">
                                {subtitle}
                              </p>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mobile remains as before */}
      <div className="md:hidden relative py-8">
        <div className="sticky top-0 z-10 px-4 pb-3 bg-gradient-to-b from-[hsl(var(--bg))] via-[hsl(var(--bg))]/80 to-transparent pt-40">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-display text-2xl text-[hsl(var(--ink))] tracking-tight leading-tight text-center">
              In a World That Forgets Too Quickly, We Choose to Remember.
            </h2>
          </div>
        </div>
        <div className="px-0 mt-2">
          <div className="flex overflow-x-auto snap-x snap-mandatory snap-center scroll-px-4 gap-4 no-scrollbar">
            {copy.map((paragraph, index) => {
              const parts = paragraph.split(" — ");
              const title = parts[0] ?? paragraph;
              const subtitle = parts[1] ?? "";
              return (
                <div key={index} className="snap-center w-[85%] shrink-0 px-3 first:ml-4 last:mr-4">
                  <div className="group bg-[hsl(var(--soft-white))]/80 backdrop-blur-md p-5 border border-[hsl(var(--muted))] shadow-glass hover:shadow-[0_12px_32px_rgba(0,0,0,.3)] transition-all duration-300 rounded-2xl h-full flex items-center justify-center min-h-[200px]">
                    {index === 0 ? (
                      <p className="text-center text-[hsl(var(--ink))] font-body text-sm sm:text-base leading-7">
                        {paragraph}
                      </p>
                    ) : (
                      <div className="text-center">
                        <h3 className="font-heading text-[hsl(var(--ink))] text-base sm:text-xl mb-1.5">
                          {title}
                        </h3>
                        {subtitle && (
                          <p className="text-[hsl(var(--text-secondary))] font-body text-sm sm:text-base leading-6">
                            {subtitle}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Story;