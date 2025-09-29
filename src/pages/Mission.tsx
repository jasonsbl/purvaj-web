import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { CountUp } from "@/components/purvaj/CountUp";
import Header from "@/components/purvaj/Header";
import Footer from "@/components/purvaj/Footer";
import heritageHeroBg from "@/assets/banner3.jpg";
import heritageTexture from "@/assets/heritage-registers.jpg";
import impactMap from "@/assets/impact-map.webp";
import { 
  Shield, 
  Users, 
  Heart, 
  Lock, 
  Clock,
  Globe,
  BookOpen,
  UserCheck,
  Award,
  Building,
  GraduationCap,
  TreePine
} from "lucide-react";

const Mission = () => {
  const principles = [
    {
      icon: Shield,
      title: "Integrity of Records",
      description: "Maintaining authenticity and accuracy in every preserved document and story."
    },
    {
      icon: Users,
      title: "Community Empowerment",
      description: "Empowering communities to own and control their heritage narratives."
    },
    {
      icon: Heart,
      title: "Inclusivity & Respect",
      description: "Celebrating diversity while honoring all traditions with equal reverence."
    },
    {
      icon: Lock,
      title: "Privacy & Consent",
      description: "Ensuring every story is shared with full consent and privacy protection."
    },
    {
      icon: Clock,
      title: "Continuity & Posterity",
      description: "Building bridges between past, present, and future generations."
    }
  ];

  const ethicalCommitments = [
    {
      icon: UserCheck,
      title: "No commercialization without benefit-sharing",
      description: "Every community benefits from the preservation of their heritage."
    },
    {
      icon: Building,
      title: "Community-owned archives",
      description: "Archives belong to the communities that create them."
    },
    {
      icon: Award,
      title: "Transparent revenue-sharing",
      description: "Open accountability in how resources are distributed and used."
    },
    {
      icon: Shield,
      title: "Responsible AI with human review",
      description: "Technology serves humanity, with expert oversight on every decision."
    }
  ];

  const goals = [
    {
      year: "2025",
      milestone: "5,000+ knowledge keepers",
      description: "Building a network of heritage custodians"
    },
    {
      year: "2027",
      milestone: "1B entries preserved",
      description: "Comprehensive digital heritage repository"
    },
    {
      year: "2028",
      milestone: "Heritage hubs established",
      description: "Physical presence at teerth, parishes, dargahs, gurdwaras"
    },
    {
      year: "2029",
      milestone: "Diaspora nodes in 10+ countries",
      description: "Global network connecting communities worldwide"
    },
    {
      year: "2030",
      milestone: "Educational integration",
      description: "Heritage curriculum in schools & museums"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Section 1: Hero - Vision Statement */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-emerald-900/20 to-slate-800 overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{backgroundImage: `url(${heritageHeroBg})`}} />
        
        {/* Animated background threads */}
        <div className="absolute inset-0 opacity-20">
          <svg className="w-full h-full" viewBox="0 0 1200 800">
            <motion.path
              d="M0,400 Q300,200 600,400 T1200,400"
              stroke="hsl(var(--accent-gold))"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 3, ease: "easeInOut" }}
            />
            <motion.path
              d="M0,300 Q400,100 800,300 T1200,300"
              stroke="hsl(var(--accent-saffron))"
              strokeWidth="1"
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 4, delay: 0.5, ease: "easeInOut" }}
            />
          </svg>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight">
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 1 }}
              >
                To illuminate
              </motion.span>{" "}
              <motion.span
                className="text-accent-gold"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.3 }}
              >
                India's rich tapestry
              </motion.span>{" "}
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.6 }}
              >
                of history and traditions
              </motion.span>
            </h1>
            
            <motion.p
              className="text-xl md:text-2xl text-slate-300 max-w-4xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 2 }}
            >
              connecting generations worldwide through vibrant stories, timeless heritage, 
              and shared roots — where every family's legacy is cherished, celebrated, 
              and preserved for eternity.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Section 2: Guiding Principles */}
      <section className="py-24 bg-slate-800">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6">
              Guiding Principles
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              The pillars that guide every decision we make in preserving your heritage
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {principles.map((principle, index) => (
              <motion.div
                key={principle.title}
                className="bg-slate-700/50 backdrop-blur-sm border border-slate-600/30 rounded-xl p-8 hover:bg-slate-700/70 transition-all duration-500 group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-accent-saffron/20 rounded-lg group-hover:bg-accent-saffron/30 transition-colors">
                    <principle.icon className="w-6 h-6 text-accent-saffron" />
                  </div>
                </div>
                <h3 className="font-serif text-xl font-bold text-white mb-4">
                  {principle.title}
                </h3>
                <p className="text-slate-300 leading-relaxed">
                  {principle.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Our Role in India's Heritage Preservation */}
      <section className="py-24 bg-gradient-to-br from-emerald-900/30 to-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-8">
                Our Role in India's Heritage Preservation
              </h2>
              
              <div className="space-y-6 text-slate-300 text-lg leading-relaxed">
                <p>
                  <span className="text-accent-gold font-semibold">Bridge between tradition and technology.</span> 
                  We seamlessly connect ancient wisdom with modern preservation methods.
                </p>
                
                <p>
                  <span className="text-accent-gold font-semibold">Aligning with India's heritage mission.</span> 
                  Supporting national initiatives to document and preserve our cultural wealth.
                </p>
                
                <p>
                  <span className="text-accent-gold font-semibold">Filling gaps between archives and community traditions.</span> 
                  Connecting formal historical records with living family memories.
                </p>
                
                <p>
                  <span className="text-accent-gold font-semibold">Sustaining oral histories, rituals, migration stories.</span> 
                  Ensuring that spoken traditions find permanent written form.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {/* Hexagonal image montage */}
              <div className="grid grid-cols-2 gap-4">
                <motion.div
                  className="aspect-square bg-slate-700/50 rounded-xl overflow-hidden border border-accent-gold/20"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <img 
                    src={heritageTexture} 
                    alt="Ancient manuscripts and heritage documents"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <motion.div
                  className="aspect-square bg-slate-700/50 rounded-xl overflow-hidden border border-accent-gold/20 mt-8"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <img 
                    src={impactMap} 
                    alt="Heritage preservation in action"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 4: Global Responsibility */}
      <section className="py-24 bg-slate-800 relative overflow-hidden">
        {/* World map background */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 1200 600">
            <motion.circle
              cx="200"
              cy="150"
              r="4"
              fill="hsl(var(--accent-gold))"
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
            />
            <motion.circle
              cx="800"
              cy="200"
              r="4"
              fill="hsl(var(--accent-saffron))"
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.7 }}
            />
            <motion.circle
              cx="600"
              cy="300"
              r="4"
              fill="hsl(var(--accent-gold))"
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.9 }}
            />
          </svg>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6">
              Global Responsibility
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Connecting Indian heritage across continents and cultures
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              className="bg-slate-700/40 backdrop-blur-sm border border-slate-600/30 rounded-xl p-8 text-center group hover:bg-slate-700/60 transition-all duration-500"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -5 }}
            >
              <Globe className="w-12 h-12 text-accent-saffron mx-auto mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="font-serif text-2xl font-bold text-white mb-4">
                Diaspora Bridge
              </h3>
              <p className="text-slate-300 leading-relaxed">
                Connecting Indian communities worldwide to their ancestral roots and shared heritage.
              </p>
            </motion.div>

            <motion.div
              className="bg-slate-700/40 backdrop-blur-sm border border-slate-600/30 rounded-xl p-8 text-center group hover:bg-slate-700/60 transition-all duration-500"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ y: -5 }}
            >
              <BookOpen className="w-12 h-12 text-accent-gold mx-auto mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="font-serif text-2xl font-bold text-white mb-4">
                Cross-Cultural Learning
              </h3>
              <p className="text-slate-300 leading-relaxed">
                Facilitating understanding and appreciation of Indian culture among global communities.
              </p>
            </motion.div>

            <motion.div
              className="bg-slate-700/40 backdrop-blur-sm border border-slate-600/30 rounded-xl p-8 text-center group hover:bg-slate-700/60 transition-all duration-500"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              whileHover={{ y: -5 }}
            >
              <Heart className="w-12 h-12 text-accent-saffron mx-auto mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="font-serif text-2xl font-bold text-white mb-4">
                Shared Human Story
              </h3>
              <p className="text-slate-300 leading-relaxed">
                Celebrating how Indian heritage contributes to the broader tapestry of human civilization.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 5: Ethical Commitments */}
      <section className="py-24 bg-gradient-to-br from-emerald-900/40 to-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6">
              Ethical Commitments
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Our unwavering promises to the communities we serve
            </p>
          </motion.div>

          <div className="space-y-8">
            {ethicalCommitments.map((commitment, index) => (
              <motion.div
                key={commitment.title}
                className="flex items-start gap-6 bg-slate-700/30 backdrop-blur-sm border border-slate-600/20 rounded-xl p-8 group hover:bg-slate-700/50 transition-all duration-500"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="p-3 bg-accent-saffron/20 rounded-lg group-hover:bg-accent-saffron/30 transition-colors flex-shrink-0">
                  <commitment.icon className="w-6 h-6 text-accent-saffron" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-white mb-3">
                    {commitment.title}
                  </h3>
                  <p className="text-slate-300 leading-relaxed text-lg">
                    {commitment.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      

      {/* Section 7: Our Promise to Future Generations */}
      <section className="py-24 bg-gradient-to-br from-slate-900 via-emerald-900/20 to-slate-800 relative overflow-hidden">
        {/* Animated tree background */}
        <div className="absolute inset-0 opacity-20">
          <svg className="w-full h-full" viewBox="0 0 1200 800">
            <motion.g
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2, ease: "easeOut" }}
            >
              <motion.path
                d="M600,700 L600,400"
                stroke="hsl(var(--accent-gold))"
                strokeWidth="8"
                fill="none"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 0.5 }}
              />
              <motion.path
                d="M600,400 Q550,350 500,300 Q450,250 400,200"
                stroke="hsl(var(--accent-gold))"
                strokeWidth="4"
                fill="none"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 1 }}
              />
              <motion.path
                d="M600,400 Q650,350 700,300 Q750,250 800,200"
                stroke="hsl(var(--accent-gold))"
                strokeWidth="4"
                fill="none"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 1.2 }}
              />
            </motion.g>
          </svg>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-12 leading-tight">
              Our Promise to Future Generations
            </h2>
            
            <motion.blockquote
              className="text-xl md:text-2xl lg:text-3xl text-slate-200 italic font-serif leading-relaxed mb-12 max-w-5xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              "We are not just preserving stories; we are safeguarding identity. 
              Purvaj ensures that your children and grandchildren inherit an unbroken chain 
              of culture, tradition, and faith — so no story, no voice, and no memory is ever lost."
            </motion.blockquote>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              <Button
                variant="saffronHero"
                asChild
                className="text-lg px-8 py-4 font-semibold shadow-2xl hover:shadow-accent-saffron/25 transition-all duration-500"
              >
                <Link to="/discover-your-journey">
                  Join the Movement
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Mission;