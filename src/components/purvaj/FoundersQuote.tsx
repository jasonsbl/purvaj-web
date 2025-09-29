import React from "react";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";

const FoundersQuote: React.FC = () => {
  return (
    <section id="mission" className="py-20 sm:py-24 lg:py-32 bg-[hsl(var(--bg))]">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="bg-[hsl(var(--soft-white))] border border-[hsl(var(--muted))] p-8 lg:p-10 shadow-[0_8px_24px_rgba(0,0,0,.3)]">
            <blockquote className="font-display text-4xl md:text-5xl tracking-tight text-[hsl(var(--ink))] leading-tight mb-8">
              "We built Purvaj on a sacred belief: every effort must be rooted in honesty, love, and reverence for the past."
            </blockquote>
            <blockquote className="text-lg text-[hsl(var(--text-secondary))] mb-6">
              "In today's world, families are scattered, memories fade, and traditions slip quietly away. Purvaj is not just another platform; it is a sacred bridge. A bridge that connects generations, unites faiths, and keeps alive the stories that define who we are."
            </blockquote>
            <blockquote className="text-lg text-[hsl(var(--text-secondary))] mb-6">
              "Purvaj is our promise to every family: nothing sacred will be forgotten. Your legacy, your story, and your traditions will endure—protected for eternity. Every step we take is guided by truth, love, and a deep respect for what truly matters."
            </blockquote>
            <div className="pt-4 border-t border-[hsl(var(--muted))]">
              <div className="text-[hsl(var(--accent))] font-medium">— The Purvaj Team</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FoundersQuote;