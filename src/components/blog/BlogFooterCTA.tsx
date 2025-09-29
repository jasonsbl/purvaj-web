import React from "react";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";
import { Button } from "@/components/ui/button";
import { PenTool, Heart } from "lucide-react";

const BlogFooterCTA: React.FC = () => {
  return (
    <motion.section 
      variants={fadeUp}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.3 }}
      className="relative py-20 bg-gradient-to-br from-[hsl(var(--accent))]/15 via-[hsl(var(--accent-2))]/10 to-[hsl(var(--bg))] border-t border-[hsl(var(--muted))] overflow-hidden"
    >
      {/* Background illustration */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23ffffff' stroke-width='0.5' opacity='0.4'%3E%3Cpath d='M50 20c-12 0-20 8-20 20s8 20 20 20 20-8 20-20-8-20-20-20z'/%3E%3Cpath d='M30 60l40-40M70 60l-40-40'/%3E%3Cpath d='M50 10v80M10 50h80'/%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="flex justify-center mb-6">
            <div className="p-3 bg-[hsl(var(--accent))] rounded-full">
              <PenTool className="h-8 w-8 text-white" />
            </div>
          </div>
          
          <h2 className="font-display text-3xl md:text-4xl text-[hsl(var(--ink))] mb-4">
            Do you have a story that deserves to be remembered?
          </h2>
          
          <p className="text-lg text-[hsl(var(--text-secondary))] mb-8 leading-relaxed">
            Share your family's journey, traditions, or heritage experiences with the Purvaj community. 
            Every story matters, every voice deserves to be heard.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Button 
              size="lg"
              className="bg-[hsl(var(--accent))] hover:bg-[hsl(var(--accent))]/90 text-white px-10 py-4 text-base font-semibold shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 rounded-xl"
            >
              <PenTool className="h-5 w-5 mr-3" />
              Submit Your Story
            </Button>
            
            <Button 
              variant="outline"
              size="lg"
              className="border-2 border-[hsl(var(--accent))] text-[hsl(var(--accent))] hover:bg-[hsl(var(--accent))] hover:text-white px-10 py-4 text-base font-semibold bg-[hsl(var(--soft-white))]/50 backdrop-blur-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 rounded-xl"
            >
              <Heart className="h-5 w-5 mr-3" />
              Support Our Mission
            </Button>
          </div>
          
          <p className="text-sm text-[hsl(var(--text-muted))] mt-6">
            Because every family deserves to be honored, celebrated, and remembered — forever.
          </p>
        </div>
      </div>
    </motion.section>
  );
};

export default BlogFooterCTA;