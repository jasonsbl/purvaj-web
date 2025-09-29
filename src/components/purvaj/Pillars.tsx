import React from "react";
import { motion } from "framer-motion";
import PillarSection from "./PillarSection";
import exploreImg from "../../assets/explore-inline.png";
import preserveImg from "../../assets/preserve-inline.png";
import celebrateImg from "../../assets/celebrate-inline.png";
import { fadeUp } from "@/lib/motion";

const PILLARS = [
  {
    id: "explore",
    title: "Explore Your Roots",
    subtitle: "Where does your story truly begin?",
    body: "Generations before you lived, loved, and left behind traces of their journey. Some names have faded, some places feel distant, yet every thread is still part of you. Purvaj helps you rediscover those connections through ancestral records, old manuscripts and sacred lineages. To know yourself fully is to honor those who came before.",
    testimonial: {
      quote: "Connecting with my ancestors through Purvaj gives me strength to stay grounded in today’s fast life.",
      author: "Anjali Sharma, Varanasi"
    },
    imageSrc: exploreImg,
    animationType: 'tree' as const,
    ctaText: "Start Exploring Records",
    ctaAction: "explore-records",
    reverse: false,
    gradientFrom: "from-slate-800",
    gradientTo: "to-slate-900"
  },
  {
    id: "preserve",
    title: "Preserve Your Family",
    subtitle: "What deserves to live forever?",
    body: "A wedding photograph, a grandfather's song, a mother's handwritten letter; these are more than keepsakes. They are living memories, too sacred to be lost in forgotten folders or fading pages. Purvaj gives them a safe home, where photos, voices and stories are preserved and passed on. Because memories are not just for today; they are gifts for tomorrow.",
    testimonial: {
      quote: "When I discovered my family’s roots here, I felt closer to the generations who built our values.",
      author: "Abdul Rahman, Kozhikode"
    },
    imageSrc: preserveImg,
    animationType: 'vault' as const,
    ctaText: "Upload a Memory",
    ctaAction: "upload-memory",
    reverse: true,
    gradientFrom: "from-[#052c1b]",
    gradientTo: "to-[#031c11]"
  },
  {
    id: "celebrate",
    title: "Celebrate Your Traditions",
    subtitle: "What gives meaning to the journey?",
    body: "Festivals, rituals and family traditions are more than dates on a calendar; they are anchors of identity. They remind us of who we are and bring generations together in shared celebration. With Purvaj, traditions are not left behind; they are carried forward, with reminders, stories and digital spaces that keep the spirit alive. When we celebrate together, we keep the bond unbroken.",
    testimonial: {
      quote: "Our stories deserve to be preserved, and this platform helps us keep them alive.",
      author: "Shone Abaraham, Bangalore"
    },
    imageSrc: celebrateImg,
    animationType: 'ritual' as const,
    ctaText: "Add a Ritual",
    ctaAction: "add-ritual",
    reverse: false,
    gradientFrom: "from-[#5e2809]",
    gradientTo: "to-[#461d06]"
  }
];

const Pillars: React.FC = () => {
  return (
    <>
      {/* Section Header */}
      <section id="pillars" className="bg-[hsl(var(--body-white))] relative py-24">
        <div className="pointer-events-none absolute inset-0 opacity-[0.07] bg-[url('/heritage-texture.webp')] bg-cover" />
        
        <div className="max-w-7xl mx-auto px-6 relative">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.35 }}
            variants={{
              initial: { opacity: 0 },
              animate: { opacity: 1, transition: { staggerChildren: 0.2 } }
            }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.h2
              variants={fadeUp}
              className="font-heading text-4xl md:text-5xl font-bold leading-tight text-[hsl(var(--ink))] mb-6"
            >
              Foundations of Purvaj
            </motion.h2>
            
            <motion.p
              variants={fadeUp}
              className="text-lg text-[hsl(var(--text-secondary))] leading-relaxed max-w-3xl mx-auto mb-8"
            >
              Every family journey rests on three things: knowing where you come from, preserving what must never be lost, and celebrating the traditions that give life its meaning. Together, they form the heart of Purvaj.
            </motion.p>
            
            <motion.div
              variants={fadeUp}
              className="w-24 h-1 bg-gradient-to-r from-[hsl(var(--accent))] to-[hsl(var(--accent-light))] mx-auto rounded-full"
            />
          </motion.div>
        </div>
      </section>

      {/* Pillars Scrollytelling Journey */}
      <div className="relative">
        {PILLARS.map((pillar, index) => (
          <PillarSection
            key={pillar.id}
            id={pillar.id}
            title={pillar.title}
            subtitle={pillar.subtitle}
            body={pillar.body}
            testimonial={pillar.testimonial}
            imageSrc={pillar.imageSrc}
            animationType={pillar.animationType}
            ctaText={pillar.ctaText}
            ctaAction={pillar.ctaAction}
            reverse={pillar.reverse}
            gradientFrom={pillar.gradientFrom}
            gradientTo={pillar.gradientTo}
          />
        ))}
      </div>

      
    </>
  );
};

export default Pillars;
