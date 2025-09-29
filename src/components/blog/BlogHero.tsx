import React from "react";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/motion";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

const BlogHero: React.FC = () => {
  return (
    <section className="relative py-20 sm:py-24 lg:py-32 bg-gradient-to-b from-[hsl(var(--bg))] to-[hsl(var(--body-white))]">
      {/* Cultural background texture */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="w-full h-full bg-repeat"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23ffffff' stroke-width='0.5' opacity='0.3'%3E%3Cpath d='M40 0v80M0 40h80'/%3E%3Ccircle cx='40' cy='40' r='20' fill='none'/%3E%3Cpath d='M25 25l30 30M55 25l-30 30'/%3E%3Cpath d='M40 20c-8 0-15 7-15 15s7 15 15 15 15-7 15-15-7-15-15-15z' fill='none'/%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '40px 40px'
          }}
        />
      </div>
      
      {/* Manuscript texture overlay */}
      <div className="absolute inset-0 opacity-3">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='120' height='120' viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23ffffff' stroke-width='0.3' opacity='0.2'%3E%3Cpath d='M20 20h80M20 35h60M20 50h70M20 65h55M20 80h75'/%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>
      
      <div className="relative max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h1 
            variants={fadeUp}
            className="font-display text-5xl md:text-6xl lg:text-7xl text-[hsl(var(--ink))] mb-6"
          >
            Purvaj Insights
          </motion.h1>
          
          <motion.p 
            variants={fadeUp}
            className="text-xl md:text-2xl text-[hsl(var(--text-secondary))] mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Explore research, heritage stories, and reflections that connect the past with the present.
          </motion.p>
          
          <motion.div 
            variants={fadeUp}
            className="max-w-lg mx-auto relative"
          >
            <div className="relative group">
              <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 h-6 w-6 text-[hsl(var(--accent))] group-focus-within:scale-110 transition-transform" />
              <Input 
                type="text"
                placeholder="Search stories, heritage, or records…"
                className="pl-16 pr-6 py-5 text-lg bg-[hsl(var(--soft-white))]/80 backdrop-blur-sm border-2 border-[hsl(var(--muted))] focus:border-[hsl(var(--accent))] rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 focus:bg-[hsl(var(--soft-white))]"
              />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[hsl(var(--accent))]/5 to-[hsl(var(--accent-2))]/5 pointer-events-none opacity-0 group-focus-within:opacity-100 transition-opacity" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default BlogHero;