import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { fadeUp, stagger } from "@/lib/motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Calendar, User, ArrowRight } from "lucide-react";
import b1 from "@/assets/blog-1.jpg";
import b2 from "@/assets/blog-2.jpg";
import b3 from "@/assets/blog-3.jpg";
import b4 from "@/assets/blog-4.jpg";

interface BlogGridProps {
  selectedCategory: string;
  sortBy: string;
}

const allArticles = [
  {
    id: 1,
    title: "What If You Could Talk to Your Grandparents Again?",
    excerpt: "Capture their stories, immortalize their wisdom, and pass on their legacy—so their voices live on forever through advanced AI technology and digital preservation.",
    category: "family-heritage",
    categoryLabel: "Family Heritage",
    image: b1,
    author: "Purvaj Team",
    date: "2024-01-15",
    readTime: "8 min read",
    views: 1250,
    aspectRatio: "aspect-[16/10]"
  },
  {
    id: 2,
    title: "Reconnect with Lost Family History",
    excerpt: "Forgotten names, sacred places, and cherished customs—rediscovered through ancient records, genealogical research, and cutting-edge AI technology.",
    category: "technology-ai",
    categoryLabel: "Technology & AI",
    image: b2,
    author: "Dr. Sarah Chen",
    date: "2024-01-12",
    readTime: "6 min read",
    views: 890,
    aspectRatio: "aspect-square"
  },
  {
    id: 3,
    title: "The Traditions We Stopped Upholding—and What It's Costing Us",
    excerpt: "Revive ancestral prayers and meaningful customs to reconnect generations and preserve the wisdom that once guided our ancestors.",
    category: "rituals-traditions",
    categoryLabel: "Rituals & Traditions",
    image: b3,
    author: "Ravi Sharma",
    date: "2024-01-10",
    readTime: "7 min read",
    views: 2100,
    aspectRatio: "aspect-[4/3]"
  },
  {
    id: 4,
    title: "Before the Photos Fade. Before the Voices Go Silent",
    excerpt: "Preserve voices, memories, and legacies—so your family's essence endures forever through comprehensive digital archiving and storytelling.",
    category: "community-voices",
    categoryLabel: "Community Voices",
    image: b4,
    author: "Maya Patel",
    date: "2024-01-08",
    readTime: "5 min read",
    views: 1520,
    aspectRatio: "aspect-[16/10]"
  },
  {
    id: 5,
    title: "The Future of Heritage Preservation",
    excerpt: "How artificial intelligence and machine learning are revolutionizing the way we discover, preserve, and share our family histories for future generations.",
    category: "technology-ai",
    categoryLabel: "Technology & AI",
    image: b1,
    author: "Tech Team",
    date: "2024-01-05",
    readTime: "9 min read",
    views: 780,
    aspectRatio: "aspect-square"
  },
  {
    id: 6,
    title: "Community Stories: Rediscovering Our Roots",
    excerpt: "Real families share their journeys of reconnecting with their heritage through digital tools and community collaboration.",
    category: "community-voices",
    categoryLabel: "Community Voices",
    image: b2,
    author: "Community Team",
    date: "2024-01-03",
    readTime: "6 min read",
    views: 1100,
    aspectRatio: "aspect-[4/3]"
  }
];

const BlogGrid: React.FC<BlogGridProps> = ({ selectedCategory, sortBy }) => {
  const [visibleArticles, setVisibleArticles] = useState(6);

  // Filter articles by category
  const filteredArticles = selectedCategory === "all" 
    ? allArticles 
    : allArticles.filter(article => article.category === selectedCategory);

  // Sort articles
  const sortedArticles = [...filteredArticles].sort((a, b) => {
    switch (sortBy) {
      case "most-read":
        return b.views - a.views;
      case "featured":
        return b.id - a.id; // Assuming newer IDs are more featured
      case "latest":
      default:
        return new Date(b.date).getTime() - new Date(a.date).getTime();
    }
  });

  const displayedArticles = sortedArticles.slice(0, visibleArticles);
  const hasMore = visibleArticles < sortedArticles.length;

  const loadMore = () => {
    setVisibleArticles(prev => prev + 6);
  };

  return (
    <motion.div
      variants={stagger}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.1 }}
    >
      <motion.h2 
        variants={fadeUp}
        className="font-display text-2xl md:text-3xl text-[hsl(var(--ink))] mb-8"
      >
        {selectedCategory === "all" ? "Latest Articles" : `${filteredArticles[0]?.categoryLabel || "Articles"}`}
      </motion.h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {displayedArticles.map((article, index) => (
          <motion.article 
            key={article.id}
            variants={fadeUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: index * 0.1 }}
            className="group cursor-pointer bg-[hsl(var(--soft-white))] rounded-lg overflow-hidden border border-[hsl(var(--muted))] hover:shadow-xl hover:shadow-[hsl(var(--accent))]/10 hover:-translate-y-1 transition-all duration-500"
          >
            <div className={`${article.aspectRatio} overflow-hidden`}>
              <img 
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
            </div>
            
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <Badge className="bg-[hsl(var(--accent))] text-white text-xs font-medium shadow-sm">
                  {article.categoryLabel}
                </Badge>
                <div className="flex items-center gap-1 text-sm text-[hsl(var(--accent))] font-medium">
                  <Clock className="h-4 w-4" />
                  <span>{article.readTime}</span>
                </div>
              </div>
              
              <h3 className="font-display text-xl text-[hsl(var(--ink))] mb-3 leading-tight group-hover:text-[hsl(var(--accent))] transition-colors line-clamp-2">
                {article.title}
              </h3>
              
              <p className="text-[hsl(var(--text-secondary))] mb-4 leading-relaxed line-clamp-3">
                {article.excerpt}
              </p>
              
              <div className="flex items-center justify-between pt-4 border-t border-[hsl(var(--muted))]/30">
                <div className="flex items-center gap-3 text-sm text-[hsl(var(--text-muted))]">
                  <div className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    <span>{article.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    <span>{new Date(article.date).toLocaleDateString()}</span>
                  </div>
                </div>
                
                <Link to={`/blog/${article.id}`} className="flex items-center gap-1 text-[hsl(var(--accent))] group-hover:gap-2 transition-all">
                  <span className="text-sm font-medium">Read more</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
      
      {hasMore && (
        <motion.div 
          variants={fadeUp}
          className="text-center"
        >
          <Button 
            onClick={loadMore}
            variant="outline"
            size="lg"
            className="bg-[hsl(var(--soft-white))] border-[hsl(var(--muted))] hover:bg-[hsl(var(--accent))] hover:text-white hover:border-[hsl(var(--accent))]"
          >
            Load More Articles
          </Button>
        </motion.div>
      )}
    </motion.div>
  );
};

export default BlogGrid;