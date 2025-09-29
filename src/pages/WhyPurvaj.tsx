import React from "react";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  TreePine, 
  Vault, 
  Calendar, 
  BookOpen, 
  Globe, 
  Heart, 
  Shield, 
  Gift, 
  Users,
  Badge,
  Lock,
  Play
} from "lucide-react";
import Header from "@/components/purvaj/Header";
import Footer from "@/components/purvaj/Footer";
import { fadeUp, stagger, slideUp } from "@/lib/motion";
import familyTree from "@/assets/family-tree.png";
import memoriesLive from "@/assets/memories-that-live.png";
import theBonds from "@/assets/the-bonds-beyond-blood.png";
import theHarmony from "@/assets/harmony-through.png";
import logo from "@/assets/432637e9-9065-4be1-b2e1-cca4a7a7ca7a.png";
import elderImg1 from "@/assets/Suraj_Abhay_Shikhare.jpg";
import elderImg2 from "@/assets/Farid-Nizami.png";
import elderImg3 from "@/assets/pic005.png";

const FeatureHighlight: React.FC<{
  icon: React.ReactNode;
  title: string;
  description: string;
  className?: string;
}> = ({ icon, title, description, className = "" }) => (
  <motion.div
    variants={fadeUp}
    className={`bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-4 hover:bg-white/20 transition-all duration-300 ${className}`}
  >
    <div className="flex items-center gap-3 mb-2">
      {icon}
      <h3 className="font-heading text-white">{title}</h3>
    </div>
    <p className="text-white/80 text-sm">{description}</p>
  </motion.div>
);

const WhyPurvaj: React.FC = () => {
  const elders = [
    { img: elderImg1, name: "Suraj Abhay Shikhare" },
    { img: elderImg2, name: "Farid Nizami" },
    { img: elderImg3, name: "Peer Syeed Nabi Ahmed" },
  ];
  return (
    <HelmetProvider>
      <Helmet>
        <title>Why Purvaj - Every Family Has a Story</title>
        <meta name="description" content="Discover why Purvaj is the sanctuary for your family's sacred memories, traditions, and lineage—uniting faiths, generations, and geographies." />
        <link rel="canonical" href="/why-purvaj" />
      </Helmet>

      <Header />
      
      <main className="bg-[#1a1a2e] text-white overflow-hidden">
        {/* Section 1: Hero - Every Family Has a Story */}
        <section id="hero-story" className="min-h-screen flex items-center justify-center px-6 py-20">
          <div className="max-w-screen-xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              variants={stagger}
              initial="initial"
              animate="animate"
              className="text-center lg:text-left"
            >
              <motion.h1 
                variants={slideUp}
                className="text-4xl md:text-6xl font-serif mb-6"
              >
                Every Family Has a Story
              </motion.h1>
              <motion.p 
                variants={fadeUp}
                className="text-xl text-white/80 mb-8"
              >
                Yours deserves to be preserved, celebrated, and passed down through generations
              </motion.p>
              <motion.div variants={fadeUp}>
                <FeatureHighlight
                  icon={<TreePine className="h-6 w-6 text-[#FF7F32]" />}
                  title="Family Tree & Connections"
                  description="Build your complete family network with AI-powered connections"
                />
              </motion.div>
            </motion.div>
            <motion.div 
              variants={fadeUp}
              initial="initial"
              animate="animate"
              className="relative"
            >
              <div className="">
                <div className="text-center">
                  
                <img 
                  src={familyTree} 
                  alt="Family Tree"
                  className="w-full h-full object-cover"
                />

                  
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Section 2: Memories That Live Forever */}
        <section className="py-20 px-6">
          <div className="max-w-screen-xl mx-auto">
            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={stagger}
              className="grid lg:grid-cols-2 gap-12 items-center"
            >
              <motion.div variants={fadeUp}>
                <h2 className="text-4xl md:text-5xl font-heading mb-6">
                  Memories That Live Forever
                </h2>
                <motion.div className="space-y-4 mb-8 text-lg text-[hsl(var(--text-secondary))]">
                  <p className="typewriter-effect">A wedding photo...</p>
                  <p className="typewriter-effect delay-1">A grandmother's lullaby...</p>
                  <p className="typewriter-effect delay-2">A handwritten letter...</p>
                </motion.div>
                <FeatureHighlight
                  icon={<Vault className="h-6 w-6 text-[#FF7F32]" />}
                  title="Family Vault"
                  description="Tag to People · Tag to Events · Tag to Traditions"
                />
              </motion.div>
              <motion.div variants={fadeUp} className="grid ">
              <img 
                  src={memoriesLive} 
                  alt="Heritage registers"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Section 3: Preserving Traditions, Together */}
        <section className="py-20 px-6 bg-gradient-to-r from-[#1a1a2e] to-[#16213e]">
          <div className="max-w-screen-xl mx-auto text-center">
            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-serif mb-8">
                Preserving Traditions, Together
              </motion.h2>
              <motion.div variants={fadeUp} className="mb-12">
                <div className="bg-white/10 rounded-2xl p-8 backdrop-blur-sm border border-white/20 max-w-2xl mx-auto">
                  <Calendar className="h-16 w-16 text-[#FF7F32] mx-auto mb-4" />
                  <div className="grid grid-cols-7 gap-2 mb-4">
                    {Array.from({ length: 35 }, (_, i) => (
                      <div 
                        key={i} 
                        className={`w-8 h-8 rounded flex items-center justify-center text-xs ${
                          [12, 18, 25].includes(i) 
                            ? 'bg-[#FF7F32] text-white' 
                            : 'bg-white/20 text-white/60'
                        }`}
                      >
                        {i > 6 ? i - 6 : ''}
                      </div>
                    ))}
                  </div>
                  <p className="text-white/70 text-sm">Festival celebrations marked and shared</p>
                </div>
              </motion.div>
              <motion.div variants={fadeUp}>
                <FeatureHighlight
                  icon={<Heart className="h-6 w-6 text-[#FF7F32]" />}
                  title="Culture & Rituals Hub"
                  description="Diwali · Nov 12 · Share with Family"
                  className="max-w-md mx-auto"
                />
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Section 4: Guides and Elders */}
        <section className="py-20 px-6">
          <div className="max-w-screen-xl mx-auto">
            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={stagger}
              className="grid lg:grid-cols-2 gap-12 items-center"
            >
              <motion.div variants={fadeUp}>
                <h2 className="text-4xl md:text-5xl font-heading mb-6">
                  Guides and Elders – Keepers of Wisdom
                </h2>
                 <p className="text-lg text-[hsl(var(--text-secondary))] mb-8">
                  The stories they carry, the wisdom they hold, and the traditions they've preserved 
                  for generations deserve to be captured and cherished forever.
                </p>
                <FeatureHighlight
                  icon={<BookOpen className="h-6 w-6 text-[#FF7F32]" />}
                  title="Heritage Guide Tools"
                  description="Transform stories into searchable digital heritage cards"
                />
              </motion.div>
              <motion.div variants={fadeUp} className="space-y-4">
                {elders.map((elder, index) => (
                  <div key={index} className="bg-white/10 rounded-lg p-6 backdrop-blur-sm border border-white/20">
                    <div className="flex items-center gap-4">
                      <img
                        src={elder.img}
                        alt={elder.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <h3 className="font-heading">{elder.name}</h3>
                        <p className="text-white/70 text-sm">Recorded stories and traditions</p>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Section 5: The Bonds Beyond Blood */}
        <section className="py-20 px-6 bg-gradient-to-r from-[#16213e] to-[#1a1a2e]">
          <div className="max-w-screen-xl mx-auto text-center">
            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-serif mb-8">
                The Bonds Beyond Blood
              </motion.h2>
               <motion.p variants={fadeUp} className="text-lg text-[hsl(var(--text-secondary))] mb-12 max-w-2xl mx-auto">
                Migration and time may have scattered your family across the globe, 
                but connections transcend borders and generations.
              </motion.p>
              <motion.div variants={fadeUp} className="mb-12">
                <div className="max-w-5xl mx-auto">
                  
                  <div className="relative">
                  <img 
                    src={theBonds} 
                    alt="Heritage registers"
                    className="w-full h-full object-cover"
                  />
                  </div>
                  <p className="text-white/70 text-sm mt-4">Global family connections discovered</p>
                </div>
              </motion.div>
              <motion.div variants={fadeUp}>
                <FeatureHighlight
                  icon={<Users className="h-6 w-6 text-[#FF7F32]" />}
                  title="Global Discovery"
                  description="Find surname matches and discover relatives worldwide"
                  className="max-w-md mx-auto"
                />
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Section 6: Harmony Through Shared Heritage */}
        <section className="py-20 px-6">
          <div className="max-w-screen-xl mx-auto text-center">
            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-serif mb-8">
                Harmony Through Shared Heritage
              </motion.h2>
               <motion.p variants={fadeUp} className="text-lg text-[hsl(var(--text-secondary))] mb-12 max-w-2xl mx-auto">
                Discover how Hindu, Muslim, Christian, and Sikh families share 
                common roots and overlapping histories across communities.
              </motion.p>
              <motion.div variants={fadeUp} className="mb-12">
                <div className=" max-w-2xl mx-auto">
                  <div className="grid mb-6">
                  <img 
                    src={theHarmony} 
                    alt="Heritage registers"
                    className="w-full h-full object-cover"
                  />
                  </div>
                  <p className="text-2xl font-serif text-[#FF7F32] mb-2">More Connected Than Divided</p>
                  <p className="text-white/70 text-sm">Cross-community heritage connections</p>
                </div>
              </motion.div>
              <motion.div variants={fadeUp}>
                <FeatureHighlight
                  icon={<Heart className="h-6 w-6 text-[#FF7F32]" />}
                  title="Cross-Community Heritage Network"
                  description="Discover shared traditions across faith communities"
                  className="max-w-md mx-auto"
                />
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Section 7: Trust That Protects What Matters */}
        <section className="py-20 px-6 bg-gradient-to-r from-[#1a1a2e] to-[#16213e]">
          <div className="max-w-screen-xl mx-auto text-center">
            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-serif mb-8">
                Trust That Protects What Matters
              </motion.h2>
              <motion.p variants={fadeUp} className="text-lg text-[hsl(var(--text-secondary))] mb-12 max-w-2xl mx-auto">
                Your family's privacy and the authenticity of your heritage 
                are protected with the highest standards of security.
              </motion.p>
              <motion.div variants={fadeUp} className="mb-12">
                <div className="bg-white/10 rounded-2xl p-8 backdrop-blur-sm border border-white/20 max-w-lg mx-auto">
                  <Shield className="h-16 w-16 text-[#FF7F32] mx-auto mb-6" />
                  <div className="space-y-4">
                    <div className="flex items-center justify-center gap-3">
                      <Lock className="h-5 w-5 text-green-400" />
                      <span className="text-sm">End-to-end encryption</span>
                    </div>
                    <div className="flex items-center justify-center gap-3">
                      <Badge className="h-5 w-5 text-green-400" />
                      <span className="text-sm">Verified authenticity</span>
                    </div>
                    <div className="flex items-center justify-center gap-3">
                      <Users className="h-5 w-5 text-green-400" />
                      <span className="text-sm">Family consent controls</span>
                    </div>
                  </div>
                </div>
              </motion.div>
              <motion.div variants={fadeUp}>
                <FeatureHighlight
                  icon={<Shield className="h-6 w-6 text-[#FF7F32]" />}
                  title="Privacy & Validation"
                  description="Military-grade security with family consent management"
                  className="max-w-md mx-auto"
                />
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Section 8: A Legacy for the Future */}
        <section className="py-20 px-6">
          <div className="max-w-screen-xl mx-auto">
            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={stagger}
              className="grid lg:grid-cols-2 gap-12 items-center"
            >
              <motion.div variants={fadeUp}>
                <h2 className="text-4xl md:text-5xl font-heading mb-6">
                  A Legacy for the Future
                </h2>
                <p className="text-lg text-[hsl(var(--text-secondary))] mb-8">
                  Give your children and grandchildren the greatest gift you can offer—
                  the complete story of where they came from and the legacy they carry forward.
                </p>
                <FeatureHighlight
                  icon={<Gift className="h-6 w-6 text-[#FF7F32]" />}
                  title="Family Legacy Tools"
                  description="Create beautiful legacy videos and timeline experiences"
                />
                <motion.div variants={fadeUp} className="mt-6">
                  <Button 
                    variant="outline" 
                    className="bg-white/10 border-[#FF7F32] text-white hover:bg-[#FF7F32] hover:text-white"
                  >
                    <Play className="h-4 w-4 mr-2" />
                    Preview Legacy Video
                  </Button>
                </motion.div>
              </motion.div>
              <motion.div variants={fadeUp}>
                <div className="bg-white/10 rounded-2xl p-8 backdrop-blur-sm border border-white/20">
                  <div className="space-y-6">
                    {[
                      { year: "1950", event: "Great Migration", color: "from-blue-500" },
                      { year: "1975", event: "Family Wedding", color: "from-pink-500" },
                      { year: "1995", event: "Next Generation", color: "from-green-500" },
                      { year: "2024", event: "Legacy Preserved", color: "from-[#FF7F32]" }
                    ].map((milestone, index) => (
                      <div key={index} className="flex items-center gap-4">
                        <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${milestone.color} to-transparent`}></div>
                        <div>
                          <span className="font-semibold text-[#FF7F32]">{milestone.year}</span>
                          <p className="text-white/80">{milestone.event}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Section 9: Join the Movement */}
        <section className="py-20 px-6 bg-gradient-to-r from-[#16213e] to-[#1a1a2e]">
          <div className="max-w-screen-xl mx-auto text-center">
            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-serif mb-8">
                Join the Movement
              </motion.h2>
              <motion.p variants={fadeUp} className="text-lg text-[hsl(var(--text-secondary))] mb-12 max-w-3xl mx-auto">
                Purvaj isn't just an app. It's a movement to preserve the sacred threads 
                that connect us all—one family, one story, one tradition at a time.
              </motion.p>
              
              <motion.div variants={fadeUp} className="mb-12">
                <div className="bg-white/10 rounded-2xl p-8 backdrop-blur-sm border border-white/20 max-w-2xl mx-auto">
                  <div className="flex justify-center items-center space-x-2 mb-4">
                    <img 
                      src={logo} 
                      alt="Purvaj Logo" 
                      className="h-12 w-auto"
                    />
                    <span className="text-2xl font-serif">Purvaj</span>
                  </div>
                  <p className="text-white/70">Every family. Every story. Every tradition.</p>
                </div>
              </motion.div>

              <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-2xl mx-auto">
                <Button size="lg" className="bg-[#FF7F32] hover:bg-[#E67627] text-white px-8 py-3">
                  <TreePine className="h-5 w-5 mr-2" />
                  Start Your Family Tree
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="border-[#FF7F32] text-[#FF7F32] hover:bg-[#FF7F32] hover:text-white px-8 py-3"
                >
                  <Vault className="h-5 w-5 mr-2" />
                  Preserve a Memory Today
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-white/30 text-white hover:bg-white/10 px-8 py-3"
                >
                  <Users className="h-5 w-5 mr-2" />
                  Invite Your Relatives
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </HelmetProvider>
  );
};

export default WhyPurvaj;