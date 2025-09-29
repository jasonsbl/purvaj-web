import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { fadeUp, stagger } from "@/lib/motion";
import { Badge } from "@/components/ui/badge";
import { Clock, Calendar, User, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import b1 from "@/assets/blog-1.jpg";
import b2 from "@/assets/blog-2.jpg";
import b3 from "@/assets/blog-3.jpg";

const featuredArticles = [
  {
    id: 1,
    title: "What If You Could Talk to Your Grandparents Again?",
    excerpt: "Capture their stories, immortalize their wisdom, and pass on their legacy—so their voices live on forever through AI technology.",
    category: "Family Heritage",
    image: b1,
    author: "Purvaj Team",
    date: "2024-01-15",
    readTime: "8 min read",
    featured: true
  },
  {
    id: 2,
    title: "Reconnect with Lost Family History",
    excerpt: "Forgotten names, sacred places, and cherished customs—rediscovered through ancient records and AI genealogy.",
    category: "Technology & AI",
    image: b2,
    author: "Dr. Sarah Chen",
    date: "2024-01-12",
    readTime: "6 min read",
    featured: true
  },
  {
    id: 3,
    title: "The Traditions We Stopped Upholding",
    excerpt: "Revive ancestral prayers and meaningful customs to reconnect generations through digital preservation.",
    category: "Rituals & Traditions",
    image: b3,
    author: "Ravi Sharma",
    date: "2024-01-10",
    readTime: "7 min read",
    featured: true
  }
];

const FeaturedArticles: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sideArticles] = useState([featuredArticles[1], featuredArticles[2]]);
  
  // Auto-rotate every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % featuredArticles.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);
  
  const currentArticle = featuredArticles[currentIndex];
  
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % featuredArticles.length);
  };
  
  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + featuredArticles.length) % featuredArticles.length);
  };

  return (
    <section className="py-16 bg-[hsl(var(--body-white))]">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.h2 
            variants={fadeUp}
            className="font-display text-3xl md:text-4xl text-[hsl(var(--ink))] mb-8 text-center"
          >
            Featured Stories
          </motion.h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Main Featured Article with Carousel */}
            <Link to={`/blog/${currentArticle.id}`}>
              <motion.article 
                variants={fadeUp}
                className="group cursor-pointer relative"
              >
              <div className="relative overflow-hidden rounded-lg mb-6">
                <img 
                  src={currentArticle.image}
                  alt={currentArticle.title}
                  className="w-full h-64 md:h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                
                {/* Featured Badge */}
                <div className="absolute top-4 left-4">
                  <Badge className="bg-[hsl(var(--accent))] text-white flex items-center gap-1 px-3 py-1">
                    <Star className="h-3 w-3 fill-current" />
                    Featured
                  </Badge>
                </div>
                
                {/* Carousel Controls */}
                <div className="absolute top-4 right-4 flex gap-2">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={prevSlide}
                    className="bg-black/20 hover:bg-black/40 text-white border-white/20 backdrop-blur-sm"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={nextSlide}
                    className="bg-black/20 hover:bg-black/40 text-white border-white/20 backdrop-blur-sm"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
                
                <div className="absolute bottom-4 left-4 right-4">
                  <Badge className="mb-3 bg-[hsl(var(--accent))]/90 text-white backdrop-blur-sm">
                    {currentArticle.category}
                  </Badge>
                  <h3 className="font-display text-2xl md:text-3xl text-white mb-2 leading-tight">
                    {currentArticle.title}
                  </h3>
                </div>
                
                {/* Carousel Indicators */}
                <div className="absolute bottom-4 right-4 flex gap-1">
                  {featuredArticles.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentIndex(index)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        index === currentIndex 
                          ? 'bg-white' 
                          : 'bg-white/50 hover:bg-white/70'
                      }`}
                    />
                  ))}
                </div>
              </div>
              
              <p className="text-[hsl(var(--text-secondary))] text-lg mb-4 leading-relaxed">
                {currentArticle.excerpt}
              </p>
              
              <div className="flex items-center gap-4 text-sm text-[hsl(var(--text-muted))]">
                <div className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  <span>{currentArticle.author}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <span>{new Date(currentArticle.date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{currentArticle.readTime}</span>
                </div>
              </div>
            </motion.article>
            </Link>
            
            {/* Side Articles */}
            <div className="space-y-6">
              {sideArticles.map((article, index) => (
                <Link to={`/blog/${article.id}`}>
                  <motion.article 
                    key={article.id}
                    variants={fadeUp}
                    className="group cursor-pointer"
                  >
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <img 
                        src={article.image}
                        alt={article.title}
                        className="w-20 h-20 object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="flex-1">
                      <Badge className="mb-2 text-xs bg-[hsl(var(--muted))] text-[hsl(var(--ink))]">
                        {article.category}
                      </Badge>
                      <h4 className="font-display text-lg text-[hsl(var(--ink))] mb-2 leading-tight group-hover:text-[hsl(var(--accent))] transition-colors">
                        {article.title}
                      </h4>
                      <div className="flex items-center gap-2 text-xs text-[hsl(var(--text-muted))]">
                        <span>{new Date(article.date).toLocaleDateString()}</span>
                        <span>•</span>
                        <span>{article.readTime}</span>
                      </div>
                    </div>
                  </div>
                </motion.article>
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedArticles;