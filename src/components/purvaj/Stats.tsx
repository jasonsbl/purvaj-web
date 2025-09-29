import React from "react";
import { FileText, UsersRound, BookOpen, MapPinned } from "lucide-react";
import { CountUp } from "./CountUp";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/motion";

type StatItem = {
  icon: React.ComponentType<any>;
  number?: number;
  display?: string;
  suffix?: string;
  title: string;
  text: string;
};

const items: StatItem[] = [
  {
    icon: FileText,
    display: "1 Million+",
    title: "Documents Preserved",
    text:
      "From sacred temples, ancient churches, dargah’s and family archives; digitizing India’s heritage so that generations can trace their stories without fear of loss.",
  },
  {
    icon: UsersRound,
    display: "150+",
    title: "Heritage Guides Connected",
    text:
      "Priests, historians and community elders sharing wisdom and guiding families back to their spiritual and cultural roots.",
  },
  {
    icon: BookOpen,
    display: "100 Million+",
    title: "Family Records Registered",
    text:
      "Every name, prayer and tradition recorded with care; transforming fragile memories into an eternal legacy.",
  },
  {
    icon: MapPinned,
    display: "50+",
    title: "Heritage Sites Mapped",
    text:
      " From riverbanks where rituals flow to mountain shrines that guard centuries of faith; marking the sacred places where history and family meet.",
  },
];

const Stats: React.FC = () => {
  return (
    <section
      id="stats"
      className="relative isolate overflow-hidden bg-[hsl(var(--body-white))] py-20 sm:py-24 lg:py-32"
    >
      {/* BG IMAGE LAYER */}
      <div
        aria-hidden
        className="
          pointer-events-none absolute inset-0 -z-10
          bg-[url('/impact-map.webp')] bg-cover bg-center
          opacity-15
          mix-blend-multiply
        "
      />
      {/* Soft gradient to keep cards readable on any bg */}
          <div 
            aria-hidden
            className="
              pointer-events-none absolute inset-0 -z-10
              bg-gradient-to-b from-[hsl(var(--body-white))]/40 via-transparent to-[hsl(var(--body-white))]/60
            "
          />

      {/* CONTENT */}
      <div className="relative z-10 max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.header 
          className="mb-10 text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="font-display text-4xl md:text-5xl text-[hsl(var(--ink))]">Impact in Motion</h2>
        </motion.header>
        <motion.div 
          className="grid gap-6 md:grid-cols-2 xl:grid-cols-4"
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
        >
          {items.map(({ icon: Icon, number, display, suffix = "", title, text }) => (
            <motion.div 
              key={title} 
              variants={fadeUp}
              className="group bg-[hsl(var(--soft-white))]/80 backdrop-blur-md p-6 border border-[hsl(var(--muted))] shadow-glass hover:shadow-[0_12px_32px_rgba(0,0,0,.3)] transition-all duration-300"
            >
              <div className="h-[2px] bg-gradient-to-r from-[hsl(var(--accent))]/30 to-transparent -mt-6 mb-4" />
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-[hsl(var(--muted))]/60 p-2 group-hover:scale-105 transition-transform">
                  <Icon className="h-5 w-5 text-[hsl(var(--accent))]" />
                </div>
                <div className="font-display text-3xl text-[hsl(var(--ink))]">
                  <CountUp label={display} end={number} suffix={suffix} />
                </div>
              </div>
              <h3 className="font-heading text-[hsl(var(--ink))] mb-2">{title}</h3>
              <p className="text-lg text-[hsl(var(--text-secondary))]">{text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* OPTIONAL beacons */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        {/* positions are percentages of the section; tweak as needed */}
        <div className="absolute left-[68%] top-[52%]">
           <span className="block h-2.5 w-2.5 bg-[hsl(var(--accent))] opacity-90" />
           <span className="absolute inset-0 -m-1 bg-[hsl(var(--accent))]/30 animate-ping" />
        </div>
        <div className="absolute left-[55%] top-[36%]">
           <span className="block h-2.5 w-2.5 bg-[hsl(var(--accent))] opacity-90" />
           <span className="absolute inset-0 -m-1 bg-[hsl(var(--accent))]/30 animate-ping" />
        </div>
        <div className="absolute left-[49%] top-[63%]">
          <span className="block h-2.5 w-2.5 bg-[hsl(var(--accent))] opacity-90" />
          <span className="absolute inset-0 -m-1 bg-[hsl(var(--accent))]/30 animate-ping" />
        </div>
        <div className="absolute left-[23%] top-[40%]">
          <span className="block h-2.5 w-2.5 bg-[hsl(var(--accent))] opacity-90" />
          <span className="absolute inset-0 -m-1 bg-[hsl(var(--accent))]/30 animate-ping" />
        </div>
      </div>
    </section>
  );
};

export default Stats;
