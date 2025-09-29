import React from "react";
import heroImage from "/lovable-uploads/8f27ef4d-e053-4e3f-ad09-ef388b8362eb.jpg";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { fadeUp, stagger } from "@/lib/motion";
import RecordsCard from "./RecordsCard";

const records = [
  { id: "hindu", label: "Hindu Records", count: "100M", subtitle: "(Bahi, Barot, 5 more)", color: "bg-orange-500" },
  { id: "church", label: "Church Records", count: "500K", subtitle: "(Baptism, Marriage, Funeral, Kudumbayogam)", color: "bg-blue-600" },
  { id: "muslim", label: "Muslim Records", count: "50K", subtitle: "(Shijra, bara hazari, 2 more)", color: "bg-green-600" },
  { id: "sikh", label: "Sikh Records", count: "20K", subtitle: undefined, color: "bg-purple-600" },
];

const Hero: React.FC = () => {
  return (
    <section 
      id="hero" 
      className="relative bg-[hsl(var(--bg))] overflow-hidden min-h-[100svh] flex items-center pt-[95px]"
    >
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Heart-shaped paper art depicting a family under a tree with saffron and green tones"
          className="w-full h-full object-cover object-[75%_center] sm:object-[70%_center] lg:object-[65%_center]"
          fetchPriority="high"
          loading="eager"
          decoding="async"
          width="1920"
          height="1080"
          sizes="100vw"
          srcSet={`${heroImage} 1x, ${heroImage} 2x`}
        />
        <div className="absolute inset-0 bg-[#0b1530]/20" />
      </div>

      {/* Shared container */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-24">
        <div className="grid grid-cols-1 md:grid-cols-12 items-start gap-8">
          {/* Left copy */}
          <motion.div 
            className="md:col-span-6"
            variants={stagger}
            initial="initial"
            animate="animate"
          >
            <motion.h1 
              variants={fadeUp}
              className="font-serif font-medium text-3xl sm:text-3xl md:text-4xl lg:text-4xl leading-[1.3] tracking-[0.02em] text-white break-words"
            >
              Every Family Has a Legacy
            </motion.h1>
            <motion.p 
              variants={fadeUp}
              className="text-lg text-[hsl(var(--text-secondary))] leading-relaxed break-words"
            >
              Preserve your family's history, rituals, and heritage forever.
            </motion.p>
            <motion.div 
              variants={fadeUp}
              className="mt-8 sm:mt-10 flex gap-4 sm:gap-5 flex-col sm:flex-row"
            >
              <Button 
                asChild 
                variant="saffronHero" 
                className="px-6 sm:px-8 py-3 sm:py-4 font-medium text-base sm:text-lg shadow-xl"
                style={{ minHeight: '44px' }}
              >
                <Link to="/why-purvaj" className="inline-flex items-center justify-center">
                  Why Purvaj Matters
                </Link>
              </Button>
              <Button 
                asChild 
                variant="saffronLight" 
                className="px-6 sm:px-8 py-3 sm:py-4 font-medium text-base sm:text-lg"
                style={{ minHeight: '44px' }}
              >
                <a href="#story" className="inline-flex items-center justify-center">
                  Discover Your Journey
                </a>
              </Button>
            </motion.div>
          </motion.div>

          {/* Right column — aligned to container, not the viewport */}
          <motion.div 
            className="md:col-span-5 md:col-start-7 md:justify-self-end"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <RecordsCard items={records} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
