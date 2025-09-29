import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { BookOpen, Users, GraduationCap, Building, ArrowRight, Search, Heart, Globe, Scroll, TreePine, Map, Church, Archive } from "lucide-react";
import { Header } from "@/components/purvaj/Header";
import Footer from "@/components/purvaj/Footer";
import { Link } from "react-router-dom";
import { 
  fadeUp, 
  stagger, 
  slideUp, 
  scrollFadeUp,
  storyFadeUp,
  storyStaggered
} from "@/lib/motion";
import heritageHeroBg from "@/assets/heritage-hero-bg.jpg";
import heritageRegisters from "@/assets/heritage-registers.png";
import teerthPandits from "@/assets/teerth-pandits.jpg";
import barots from "@/assets/barots.jpg";
import panjikars from "@/assets/panjikars.jpg";
import dargahShijra from "@/assets/dargah-shijra.jpg";
import indentureRecords from "@/assets/indenture-records.jpg";
import churchRegisters from "@/assets/church-registers.jpg";
import otherSources from "@/assets/other-sources.jpg";
import storyFamilyDelhi from "@/assets/story-family-delhi.jpg";
import storyResearcher from "@/assets/story-researcher.jpg";
import storyArchivist from "@/assets/story-archivist.jpg";
import fragmentsContinuity from "@/assets/fragments-continuity.png";

const DiscoverYourJourney = () => {
  const recordKeepers = [
    {
      title: "Teerth Pandits (Bahi Records)",
      description: "For centuries, Pandits at pilgrimage centers like Haridwar and Gaya have recorded visiting families in handwritten Bahis. These registers trace villages, gotras, and rituals performed — a living genealogy still used today.",
      icon: BookOpen,
      image: teerthPandits
    },
    {
      title: "Barots (Oral & Written Genealogists)",
      description: "Barots of Gujarat and Rajasthan carried family lineages through songs, ballads, and manuscripts. They connect generations through both performance and record-keeping, invaluable to community histories.",
      icon: Users,
      image: barots
    },
    {
      title: "Panjikars (Mithila Marriage Registers)",
      description: "Panjikars maintained Panji books in Mithila, Bihar. These ensured proper marriage alliances by recording caste and lineage, and today they help trace ancestral continuity across centuries.",
      icon: Heart,
      image: panjikars
    },
    {
      title: "Dargah Shijra Records",
      description: "In many Dargahs, families recorded their Shijras — family trees tied to saints and spiritual lineages. These documents not only preserve names but also spiritual belonging across generations.",
      icon: TreePine,
      image: dargahShijra
    },
    {
      title: "Indenture & Migration Records",
      description: "Colonial-era indenture registers trace Indians taken overseas to the Caribbean, Africa, and beyond. They preserve original names, villages, and the story of displacement, vital to diaspora identity.",
      icon: Globe,
      image: indentureRecords
    },
    {
      title: "Church Registers",
      description: "Baptism, marriage, funeral, and Kudumbayogam records maintained in parish churches document migration, social networks, and cultural life of Christian families.",
      icon: Church,
      image: churchRegisters
    },
    {
      title: "Other Sources",
      description: "Royal archives, Sikh Janam Sakhis, Buddhist monastic texts — diverse traditions across India preserve family and community histories in unique forms.",
      icon: Archive,
      image: otherSources
    }
  ];

  const helpCategories = [
    {
      icon: Users,
      title: "Families",
      description: "Trace roots, confirm rituals, reconnect with heritage."
    },
    {
      icon: Search,
      title: "Researchers",
      description: "Study caste, migration, oral traditions, and cultural shifts."
    },
    {
      icon: GraduationCap,
      title: "Universities",
      description: "Teach history through living archives."
    },
    {
      icon: Building,
      title: "Museums & Archives",
      description: "Curate and preserve rare genealogical sources."
    }
  ];

  const stories = [
    {
      quote: "We found our great-grandfather's Bahi entry in Haridwar. It connected us to our lost village.",
      author: "Family in Delhi",
      image: storyFamilyDelhi
    },
    {
      quote: "Indenture archives revealed original village names of migrants to Mauritius.",
      author: "Research Scholar",
      image: storyResearcher
    },
    {
      quote: "A Barot genealogy helped reconstruct a 200-year-old lineage for our museum exhibit.",
      author: "University Archivist",
      image: storyArchivist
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
        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{backgroundImage: `url(${heritageHeroBg})`}} />
        
        <div className="relative z-10 max-w-screen-xl mx-auto px-6 lg:px-[120px] py-20">
          <div className="text-center">
            <motion.h1 
              className="font-serif font-bold text-5xl md:text-7xl leading-[0.9] text-white mb-8"
              {...fadeUp}
            >
              Discover Your<br />
              <span className="text-[hsl(var(--accent-saffron))]">Journey</span>
            </motion.h1>
            
            <motion.p 
              className="font-body text-xl leading-relaxed text-white/90 mb-10 max-w-3xl mx-auto"
              {...slideUp}
            >
              From handwritten registers to oral lineages, India's heritage guides have safeguarded family stories for centuries. 
              Purvaj brings their knowledge together for families, researchers, and institutions.
            </motion.p>
            
            <motion.div className="flex flex-col sm:flex-row gap-4 justify-center" {...slideUp}>
              <Button variant="saffronHero" size="lg">
                Explore Heritage Sources
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                Why It Matters
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Why Heritage Records Matter */}
      <section className="py-20 bg-[hsl(var(--deep-navy))]">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-[120px]">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="aspect-[4/3]  overflow-hidden">
                <img 
                  src={heritageRegisters} 
                  alt="Heritage registers"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h2 className="font-serif font-bold text-4xl md:text-6xl text-white mb-6">
                Why Heritage Records<br />
                <span className="text-[hsl(var(--accent-saffron))]">Matter</span>
              </h2>
              <p className="font-body text-xl text-white/80 leading-relaxed">
                Every community in India entrusted knowledge keepers — Pandits, Barots, Panjikars, Dargah caretakers — 
                to preserve rituals, lineages, and family histories. These records are more than names. They are bridges 
                between generations, essential for families reconnecting with their past and for researchers, museums, 
                and universities studying cultural continuity.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* The Record Keepers of India */}
      <section className="py-20 bg-[hsl(var(--warm-charcoal))]">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-[120px]">
          <motion.div 
            className="text-center mb-16"
            {...scrollFadeUp}
          >
            <h2 className="font-serif font-bold text-4xl md:text-6xl text-white mb-6">
              The Record Keepers<br />
              <span className="text-[hsl(var(--accent-saffron))]">of India</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recordKeepers.map((keeper, index) => (
              <motion.div
                key={keeper.title}
                className="bg-[hsl(var(--deep-navy))] overflow-hidden border border-white/10 hover:border-[hsl(var(--accent-saffron))]/30 transition-all duration-300"
                {...storyStaggered(index * 0.1)}
              >
                <div className="aspect-[16/10] bg-[hsl(var(--warm-charcoal))] overflow-hidden">
                  <img 
                    src={keeper.image} 
                    alt={keeper.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="p-2 bg-[hsl(var(--accent-saffron))]/10 mt-1">
                      <keeper.icon className="w-6 h-6 text-[hsl(var(--accent-saffron))]" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl text-white mb-3">{keeper.title}</h3>
                      <p className="font-body text-white/70 leading-relaxed">{keeper.description}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How These Records Help Discovery */}
      <section className="py-20 bg-[hsl(var(--deep-navy))]">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-[120px]">
          <motion.div 
            className="text-center mb-16"
            {...scrollFadeUp}
          >
            <h2 className="font-serif font-bold text-4xl md:text-6xl text-white mb-6">
              How These Records<br />
              <span className="text-[hsl(var(--accent-saffron))]">Help Discovery</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {helpCategories.map((category, index) => (
              <motion.div
                key={category.title}
                className="text-center group p-6 bg-[hsl(var(--warm-charcoal))] border border-white/10 hover:border-[hsl(var(--accent-saffron))]/30 transition-all duration-300"
                {...storyStaggered(index * 0.1)}
              >
                <div className="w-16 h-16 bg-[hsl(var(--accent-saffron))]/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-[hsl(var(--accent-saffron))]/20 transition-colors duration-300">
                  <category.icon className="w-8 h-8 text-[hsl(var(--accent-saffron))]" />
                </div>
                <h3 className="font-serif text-xl text-white mb-4">{category.title}</h3>
                <p className="font-body text-white/70">{category.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stories from the Records */}
      <section className="py-20 bg-[hsl(var(--warm-charcoal))]">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-[120px]">
          <motion.div 
            className="text-center mb-16"
            {...scrollFadeUp}
          >
            <h2 className="font-serif font-bold text-4xl md:text-6xl text-white mb-6">
              Stories from<br />
              <span className="text-[hsl(var(--accent-saffron))]">the Records</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {stories.map((story, index) => (
              <motion.div
                key={index}
                className="relative bg-[hsl(var(--deep-navy))] overflow-hidden border border-white/10 hover:border-[hsl(var(--accent-saffron))]/30 transition-all duration-300"
                {...storyStaggered(index * 0.1)}
              >
                <div className="aspect-[16/10] bg-[hsl(var(--warm-charcoal))] overflow-hidden">
                  <img 
                    src={story.image} 
                    alt="Story background"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                </div>
                <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                  <blockquote className="font-serif text-lg font-medium mb-4 italic">
                    "{story.quote}"
                  </blockquote>
                  <cite className="font-body text-sm text-white/80">— {story.author}</cite>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* From Fragments to Continuity */}
      <section className="py-20 bg-[hsl(var(--deep-navy))]">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-[120px]">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="font-serif font-bold text-4xl md:text-6xl text-white mb-6">
                From Fragments to<br />
                <span className="text-[hsl(var(--accent-saffron))]">Continuity</span>
              </h2>
              <p className="font-body text-xl text-white/80 leading-relaxed">
                No single register tells the whole story. But when these diverse records come together, 
                they create a continuous journey of ancestry. Purvaj's mission is to weave these 
                fragments into an accessible legacy for all.
              </p>
            </motion.div>
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              {/* Network visualization placeholder */}
              <div className="aspect-square  flex items-center justify-center">
                <div className="text-center">
                <img 
                  src={fragmentsContinuity} 
                  alt="Heritage registers"
                  className="w-full h-full object-cover"
                />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-[hsl(var(--deep-navy))] to-[hsl(var(--warm-charcoal))]">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-[120px] text-center">
          <motion.div
            {...scrollFadeUp}
          >
            <h2 className="font-serif font-bold text-4xl md:text-6xl text-white mb-6">
              Begin Your Journey<br />
              <span className="text-[hsl(var(--accent-saffron))]">Today</span>
            </h2>
            <p className="font-body text-xl text-white/80 mb-10 max-w-3xl mx-auto leading-relaxed">
              Every family has a story. Every researcher has a question. Every museum holds a fragment. 
              Together, they form the larger human journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="saffronHero" size="lg" asChild>
                <Link to="/why-purvaj">
                  Learn More About Purvaj
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10" asChild>
                <Link to="/community">
                  Partner with Us
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DiscoverYourJourney;
