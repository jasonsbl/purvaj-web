import React from "react";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Mail, Star } from "lucide-react";
import b1 from "@/assets/blog-1.jpg";
import b2 from "@/assets/blog-2.jpg";
import b3 from "@/assets/blog-3.jpg";

const popularArticles = [
  {
    id: 1,
    title: "The Traditions We Stopped Upholding",
    views: 2100,
    image: b3
  },
  {
    id: 2,
    title: "Before the Photos Fade. Before the Voices Go Silent",
    views: 1520,
    image: b1
  },
  {
    id: 3,
    title: "What If You Could Talk to Your Grandparents Again?",
    views: 1250,
    image: b2
  }
];

const trendingTopics = [
  "Gotra", "Migration Stories", "AI in Heritage", "Family Trees", 
  "Digital Archives", "Ancestral Prayers", "Community Voices"
];

const editorsPick = {
  quote: "Every family story preserved today becomes a bridge to tomorrow's understanding.",
  author: "Heritage Preservation Council"
};

const BlogSidebar: React.FC = () => {
  return (
    <motion.aside
      variants={stagger}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.2 }}
      className="space-y-8"
    >
      {/* Newsletter Signup */}
      <motion.div 
        variants={fadeUp}
        className="bg-gradient-to-br from-[hsl(var(--accent))]/5 to-[hsl(var(--accent-2))]/5 p-6 rounded-xl border border-[hsl(var(--accent))]/20 backdrop-blur-sm"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-[hsl(var(--accent))] rounded-lg">
            <img
              src={`${import.meta.env.BASE_URL}lovable-uploads/432637e9-9065-4be1-b2e1-cca4a7a7ca7a.png`}
              alt="Purvaj"
              className="h-5 w-5"
            />
          </div>
          <div>
            <h3 className="font-display text-lg text-[hsl(var(--ink))]">Stay Connected</h3>
            <p className="text-xs text-[hsl(var(--text-muted))]">Join 2,000+ heritage explorers</p>
          </div>
        </div>
        <p className="text-[hsl(var(--text-secondary))] mb-5 text-sm leading-relaxed">
          Get Purvaj insights directly in your inbox. Stories, tips, and heritage wisdom delivered weekly.
        </p>
        <div className="space-y-3">
          <Input 
            type="email"
            placeholder="Enter your email to subscribe…"
            className="bg-[hsl(var(--soft-white))] border-[hsl(var(--muted))] text-base py-3 focus:border-[hsl(var(--accent))] focus:ring-2 focus:ring-[hsl(var(--accent))]/20"
          />
          <Button className="w-full bg-[hsl(var(--accent))] hover:bg-[hsl(var(--accent))]/90 shadow-lg hover:shadow-xl transition-all py-3">
            Subscribe Now
          </Button>
        </div>
      </motion.div>

      {/* Most Popular Articles */}
      <motion.div 
        variants={fadeUp}
        className="bg-[hsl(var(--soft-white))] p-6 rounded-lg border border-[hsl(var(--muted))]"
      >
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="h-5 w-5 text-[hsl(var(--accent))]" />
          <h3 className="font-display text-lg text-[hsl(var(--ink))]">Most Popular</h3>
        </div>
        <div className="space-y-5">
          {popularArticles.map((article, index) => (
            <div key={article.id} className="flex gap-4 group cursor-pointer hover:bg-[hsl(var(--muted))]/20 p-3 rounded-lg transition-all duration-300">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[hsl(var(--accent))] to-[hsl(var(--accent-2))] flex items-center justify-center text-white text-sm font-bold shadow-lg">
                  {index + 1}
                </div>
              </div>
              <div className="flex-1">
                <img 
                  src={article.image}
                  alt={article.title}
                  className="w-full h-20 object-cover rounded-lg mb-3 group-hover:scale-105 transition-transform duration-500 shadow-sm"
                />
                <h4 className="text-sm text-[hsl(var(--ink))] font-semibold leading-tight group-hover:text-[hsl(var(--accent))] transition-colors mb-1 line-clamp-2">
                  {article.title}
                </h4>
                <p className="text-xs text-[hsl(var(--text-muted))] mb-2">
                  "Revive ancestral prayers and meaningful customs..."
                </p>
                <div className="flex items-center gap-2 text-xs text-[hsl(var(--text-muted))]">
                  <TrendingUp className="h-3 w-3 text-[hsl(var(--accent))]" />
                  <span className="font-medium">{article.views.toLocaleString()} views</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Trending Topics */}
      <motion.div 
        variants={fadeUp}
        className="bg-[hsl(var(--soft-white))] p-6 rounded-lg border border-[hsl(var(--muted))]"
      >
        <h3 className="font-display text-lg text-[hsl(var(--ink))] mb-4">Trending Topics</h3>
        <div className="flex flex-wrap gap-2">
          {trendingTopics.map((topic) => (
            <Badge 
              key={topic}
              variant="secondary"
              className="cursor-pointer hover:bg-[hsl(var(--accent))] hover:text-white hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 text-xs font-medium border border-[hsl(var(--muted))]/50"
            >
              {topic}
            </Badge>
          ))}
        </div>
      </motion.div>

      {/* Editor's Pick */}
      <motion.div 
        variants={fadeUp}
        className="bg-gradient-to-br from-[hsl(var(--accent))]/10 to-[hsl(var(--accent-2))]/10 p-6 rounded-lg border border-[hsl(var(--accent))]/20"
      >
        <div className="flex items-center gap-2 mb-4">
          <Star className="h-5 w-5 text-[hsl(var(--accent))]" />
          <h3 className="font-display text-lg text-[hsl(var(--ink))]">Editor's Pick</h3>
        </div>
        <blockquote className="text-[hsl(var(--text-secondary))] italic mb-3 text-sm leading-relaxed">
          "{editorsPick.quote}"
        </blockquote>
        <cite className="text-xs text-[hsl(var(--text-muted))] font-medium">
          — {editorsPick.author}
        </cite>
      </motion.div>
    </motion.aside>
  );
};

export default BlogSidebar;