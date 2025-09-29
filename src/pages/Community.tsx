import React from "react";
import { motion } from "framer-motion";
import { 
  Users, 
  Heart, 
  BookOpen, 
  Church, 
  Star, 
  Map, 
  Globe,
  Shield,
  DollarSign,
  TreePine,
  Building,
  HandHeart,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CountUp } from "@/components/purvaj/CountUp";
import Header from "@/components/purvaj/Header";
import Footer from "@/components/purvaj/Footer";
import { Link } from "react-router-dom";

// Import motion utilities
import { 
  fadeUp, 
  stagger, 
  slideUp, 
  scrollFadeUp,
  storyFadeUp,
  storyStaggered
} from "@/lib/motion";

import everyCommunity from "@/assets/every-community-one-heritage.png";
import strongerTogether from "@/assets/stronger-together.png";
import c1 from "@/assets/communities-1.jpg";
import c2 from "@/assets/communities-2.png";
import c3 from "@/assets/communities-3.png";
import c4 from "@/assets/communities-4.png";

const Community: React.FC = () => {
  const knowledgeKeepers = [
    {
      icon: Users,
      title: "Pandits & Barots",
      description: "Digital Bahis for genealogical records"
    },
    {
      icon: Church,
      title: "Church Clergy",
      description: "Parish Registers preservation"
    },
    {
      icon: Star,
      title: "Dargah Caretakers",
      description: "Shijras and spiritual lineages"
    },
    {
      icon: BookOpen,
      title: "Sikh Gurdwaras",
      description: "Janam Sakhis and community records"
    },
    {
      icon: Heart,
      title: "Jain & Buddhist",
      description: "Manuscripts & oral traditions"
    }
  ];

  const communityStories = [
    {
      image: c1,
      title: "Sikh Family Reunion",
      description: "Canadian family reconnects with Punjab village through digitized records"
    },
    {
      image: c2, 
      title: "Jain Pilgrimage",
      description: "Mumbai family books ancestral rituals in Palitana temple"
    },
    {
      image: c3,
      title: "Sufi Connection",
      description: "Muslim family discovers ancestor's Shijra linked to revered saint"
    },
    {
      image: c4,
      title: "Kerala Revival",
      description: "Christian family revives traditional Kudumbayogam ceremonies"
    }
  ];

  const impactMetrics = [
    { number: 2500, suffix: "+", label: "Record Holders" },
    { number: 15000, suffix: "+", label: "Rituals Booked" },
    { number: 8000, suffix: "+", label: "Families Reconnected" },
    { number: 150, suffix: "+", label: "Communities Supported" }
  ];

  const promises = [
    {
      icon: Shield,
      title: "Preservation",
      description: "Your heritage stays safe forever"
    },
    {
      icon: Heart,
      title: "Equality", 
      description: "Every tradition respected equally"
    },
    {
      icon: DollarSign,
      title: "Revenue-back",
      description: "Record keepers earn from their legacy"
    }
  ];

  const joinOptions = [
    {
      icon: Users,
      title: "Families",
      description: "Reconnect with Your Heritage",
      cta: "Start Exploring",
      link: "/discover-your-journey"
    },
    {
      icon: BookOpen,
      title: "Record Holders", 
      description: "Digitize Your Legacy",
      cta: "Join as Keeper",
      link: "/why-purvaj"
    },
    {
      icon: HandHeart,
      title: "Partners",
      description: "Collaborate with Us", 
      cta: "Become a Partner",
      link: "/why-purvaj"
    }
  ];

  return (
    <div className="min-h-screen bg-[hsl(var(--deep-navy))]">
      <Header />
      
      {/* Hero Section */}
      <motion.section 
        id="hero"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          background: `linear-gradient(135deg, hsl(var(--deep-navy)) 0%, hsl(var(--emerald-deep)) 100%)`
        }}
        {...fadeUp}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/40" />
        
        <div className="relative z-10 max-w-screen-xl mx-auto px-6 lg:px-[120px] py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div {...stagger}>
              <motion.h1 
                className="font-serif font-bold text-5xl md:text-7xl leading-[0.9] text-white mb-8"
                {...fadeUp}
              >
                Every Community.<br />
                <span className="text-[hsl(var(--accent-saffron))]">One Heritage.</span>
              </motion.h1>
              
              <motion.p 
                className="font-body text-xl leading-relaxed text-white/90 mb-10 max-w-2xl"
                {...slideUp}
              >
                India's heritage is woven through every community — Hindu, Muslim, Christian, Sikh, Jain, Buddhist and beyond. At Purvaj, we preserve the past by including every tradition, every record keeper, every family.
              </motion.p>
              
              <motion.div {...slideUp}>
                <Button variant="saffronHero" size="lg" asChild>
                  <Link to="/discover-your-journey">
                    Explore Communities
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                </Button>
              </motion.div>
            </motion.div>
            
            {/* Mosaic of Communities */}
            <motion.div 
              className="relative"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              <div className="grid ">
              <img 
                  src={everyCommunity} 
                  alt="Family Tree"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Knowledge Keepers Section */}
      <section className="py-20 bg-[hsl(var(--deep-navy))]">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-[120px]">
          <motion.div 
            className="text-center mb-16"
            {...scrollFadeUp}
          >
            <h2 className="font-serif font-bold text-4xl md:text-6xl text-white mb-6">
              Strengthening Knowledge Keepers<br />
              <span className="text-[hsl(var(--accent-saffron))]">Across Faiths</span>
            </h2>
            <p className="font-body text-xl text-white/80 max-w-3xl mx-auto">
              Pandits, priests, caretakers, monks – they've held stories for centuries. Purvaj gives them tools to protect and share knowledge.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
            {knowledgeKeepers.map((keeper, index) => (
              <motion.div
                key={keeper.title}
                className="group text-center p-6 bg-[hsl(var(--warm-charcoal))] hover:bg-[hsl(var(--warm-charcoal))]/80 transition-all duration-300 border border-white/10"
                {...storyStaggered(index * 0.1)}
              >
                <div className="w-16 h-16 bg-[hsl(var(--accent-saffron))]/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-[hsl(var(--accent-saffron))]/20 transition-colors duration-300">
                  <keeper.icon className="w-8 h-8 text-[hsl(var(--accent-saffron))]" />
                </div>
                <h3 className="font-body font-bold text-lg text-white mb-2">{keeper.title}</h3>
                <p className="font-body text-sm text-white/70">{keeper.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Empowerment Section */}
      <section className="py-20 bg-gradient-to-r from-[hsl(var(--deep-navy))] to-[hsl(var(--warm-charcoal))]">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-[120px]">
          <motion.div 
            className="text-center mb-16"
            {...scrollFadeUp}
          >
            <h2 className="font-serif font-bold text-4xl md:text-6xl text-white mb-6">
              Empowerment,<br />
              <span className="text-[hsl(var(--accent-saffron))]">Not Just Preservation</span>
            </h2>
            <p className="font-body text-xl text-white/80 max-w-3xl mx-auto">
              Record keepers deserve more than survival. With Purvaj, they gain digital training, direct revenue, and ownership of their legacy.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="text-center p-8 bg-black/20 border border-white/10">
                <h3 className="font-serif text-2xl text-white/60 mb-4">Before Purvaj</h3>
                <div className="space-y-3 text-white/50">
                  <p>📚 Worn-out physical records</p>
                  <p>💔 Scattered, fragmented knowledge</p>
                  <p>💸 Limited income sources</p>
                  <p>⏰ Risk of permanent loss</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="text-center p-8 bg-[hsl(var(--accent-saffron))]/10 border border-[hsl(var(--accent-saffron))]/30">
                <h3 className="font-serif text-2xl text-[hsl(var(--accent-saffron))] mb-4">After Purvaj</h3>
                <div className="space-y-3 text-white">
                  <p>💻 Digitized secure archives</p>
                  <p>🔗 Connected global community</p>
                  <p>💰 Sustainable revenue streams</p>
                  <p>🌟 Preserved for generations</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Community Stories Section */}
      <section className="py-20 bg-[hsl(var(--deep-navy))]">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-[120px]">
          <motion.div 
            className="text-center mb-16"
            {...scrollFadeUp}
          >
            <h2 className="font-serif font-bold text-4xl md:text-6xl text-white mb-6">
              When Families Reconnect,<br />
              <span className="text-[hsl(var(--accent-saffron))]">Communities Thrive</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {communityStories.map((story, index) => (
              <motion.div
                key={index}
                className="group relative bg-[hsl(var(--warm-charcoal))] overflow-hidden border border-white/10 hover:border-[hsl(var(--accent-saffron))]/30 transition-all duration-300"
                {...storyStaggered(index * 0.1)}
              >
                <img 
                  src={story.image} 
                  alt={story.title}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="font-serif text-xl text-white mb-2">{story.title}</h3>
                  <p className="font-body text-white/70">{story.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Metrics Section */}
      <section className="py-20 bg-[hsl(var(--warm-charcoal))]">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-[120px]">
          <motion.div 
            className="text-center mb-16"
            {...scrollFadeUp}
          >
            <h2 className="font-serif font-bold text-4xl md:text-6xl text-white mb-6">
              Community Impact<br />
              <span className="text-[hsl(var(--accent-saffron))]">You Can See</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {impactMetrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                className="text-center p-8 bg-[hsl(var(--deep-navy))] border border-[hsl(var(--accent-saffron))]/20"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-4xl md:text-5xl font-bold text-[hsl(var(--accent-saffron))] mb-2">
                  <CountUp end={metric.number} suffix={metric.suffix} />
                </div>
                <p className="font-body text-white/80">{metric.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnerships Section */}
      <section className="py-20 bg-[hsl(var(--deep-navy))]">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-[120px]">
          <motion.div 
            className="text-center mb-16"
            {...scrollFadeUp}
          >
            <h2 className="font-serif font-bold text-4xl md:text-6xl text-white mb-6">
              <span className="text-[hsl(var(--accent-saffron))]">Stronger</span> Together
            </h2>
            <p className="font-body text-xl text-white/80">
              Collaborating with universities, NGOs, and diaspora associations worldwide
            </p>
            <div className="mt-10">
            <img 
                  src={strongerTogether} 
                  alt="Family Tree"
                  className="w-full h-full object-cover"
                />
            </div>
          </motion.div>

          
        </div>
      </section>

      {/* Our Promise Section */}
      <section className="py-20 bg-gradient-to-r from-[hsl(var(--deep-navy))] to-[hsl(var(--warm-charcoal))]">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-[120px]">
          <motion.div 
            className="text-center mb-16"
            {...scrollFadeUp}
          >
            <h2 className="font-serif font-bold text-4xl md:text-6xl text-white mb-6">
              Our Promise to<br />
              <span className="text-[hsl(var(--accent-saffron))]">Every Community</span>
            </h2>
            <p className="font-body text-xl text-white/80 max-w-3xl mx-auto">
              Equal respect. Zero bias. Revenue back to record keepers. Archives that stay community-owned.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {promises.map((promise, index) => (
              <motion.div
                key={promise.title}
                className="text-center p-8 bg-[hsl(var(--accent-saffron))]/10 border border-[hsl(var(--accent-saffron))]/30"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="w-16 h-16 bg-[hsl(var(--accent-saffron))]/20 flex items-center justify-center mx-auto mb-4">
                  <promise.icon className="w-8 h-8 text-[hsl(var(--accent-saffron))]" />
                </div>
                <h3 className="font-serif text-2xl text-white mb-4">{promise.title}</h3>
                <p className="font-body text-white/70">{promise.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Join the Community Section */}
      <section className="py-20 bg-[hsl(var(--deep-navy))]">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-[120px]">
          <motion.div 
            className="text-center mb-16"
            {...scrollFadeUp}
          >
            <h2 className="font-serif font-bold text-4xl md:text-6xl text-white mb-6">
              Be Part of the<br />
              <span className="text-[hsl(var(--accent-saffron))]">Purvaj Journey</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {joinOptions.map((option, index) => (
              <motion.div
                key={option.title}
                className="group text-center p-8 bg-[hsl(var(--warm-charcoal))] border border-white/10 hover:border-[hsl(var(--accent-saffron))]/30 transition-all duration-300"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="w-20 h-20 bg-[hsl(var(--accent-saffron))]/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-[hsl(var(--accent-saffron))]/20 transition-colors duration-300">
                  <option.icon className="w-10 h-10 text-[hsl(var(--accent-saffron))]" />
                </div>
                <h3 className="font-serif text-2xl text-white mb-4">{option.title}</h3>
                <p className="font-body text-white/70 mb-6">{option.description}</p>
                <Button variant="saffronHero" asChild>
                  <Link to={option.link}>
                    {option.cta}
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Community;
