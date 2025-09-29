import React, { useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { fadeUp, stagger } from "@/lib/motion";
import BlogHero from "@/components/blog/BlogHero";
import CategoryNavigation from "@/components/blog/CategoryNavigation";
import FeaturedArticles from "@/components/blog/FeaturedArticles";
import BlogGrid from "@/components/blog/BlogGrid";
import BlogSidebar from "@/components/blog/BlogSidebar";
import BlogFooterCTA from "@/components/blog/BlogFooterCTA";
import { Header } from "@/components/purvaj/Header";
import Footer from "@/components/purvaj/Footer";

const Blog: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("latest");
  
  // Reading progress bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <>
      {/* Reading Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-[hsl(var(--accent))] origin-left z-50"
        style={{ scaleX }}
      />
      
      <Header />
      <div className="min-h-screen bg-[hsl(var(--bg))]">
        <BlogHero />
        <CategoryNavigation 
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />
        <FeaturedArticles />
        
        <motion.div 
          className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.1 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <BlogGrid 
                selectedCategory={selectedCategory}
                sortBy={sortBy}
              />
            </div>
            
            {/* Desktop Sidebar */}
            <div className="hidden lg:block lg:col-span-1">
              <BlogSidebar />
            </div>
          </div>
          
          {/* Mobile Sidebar - Accordion Style */}
          <div className="lg:hidden mt-16 space-y-6">
            <details className="group">
              <summary className="flex items-center justify-between p-4 bg-[hsl(var(--soft-white))] rounded-lg cursor-pointer border border-[hsl(var(--muted))] group-open:rounded-b-none">
                <h3 className="font-display text-lg text-[hsl(var(--ink))]">Newsletter & Popular</h3>
                <div className="transform group-open:rotate-180 transition-transform">
                  ▼
                </div>
              </summary>
              <div className="p-4 bg-[hsl(var(--soft-white))] border-x border-b border-[hsl(var(--muted))] rounded-b-lg">
                <BlogSidebar />
              </div>
            </details>
          </div>
        </motion.div>

        <BlogFooterCTA />
        <Footer />
      </div>
    </>
  );
};

export default Blog;