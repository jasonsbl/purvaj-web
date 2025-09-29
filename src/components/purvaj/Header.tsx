import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Menu } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import MobileMenu from "./MobileMenu";
import logo from "@/assets/432637e9-9065-4be1-b2e1-cca4a7a7ca7a.png";

const navItems = [
  { href: "/discover-your-journey", label: "Discover", type: "route" },
  { href: "/why-purvaj", label: "Why Purvaj", type: "route" },
  { href: "/community", label: "Community", type: "route" },
  { href: "/mission", label: "Mission", type: "route" },
  { href: "/blog", label: "Blogs", type: "route" },
];

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDarkBackground, setIsDarkBackground] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 80);
      
      // Check if we're on a special page or over hero section
      if (location.pathname === '/why-purvaj') {
        setIsDarkBackground(true); // Why Purvaj page - use white text
      } else {
        const heroSection = document.querySelector('#hero') as HTMLElement;
        
        if (heroSection && scrollY < heroSection.offsetHeight) {
          setIsDarkBackground(true); // Hero section - use white text
        } else {
          setIsDarkBackground(false); // All other sections - use black text
        }
      }
    };
    
    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Call once on mount
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header 
        className="fixed top-4 inset-x-0 z-50"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="mx-auto max-w-screen-xl backdrop-blur-[20px] transition-all duration-500 border border-white/10 bg-white/5 hover:bg-white/8 rounded-xl">
          <div className="px-4 sm:px-6 lg:px-8 flex items-center justify-between h-[75px]">
            <Link 
              to="/" 
              className="flex items-center gap-3 focus:outline-none focus:ring-2 focus:ring-accent"
              aria-label="Purvaj home"
            >
              <img
                src={logo}
                alt="Purvaj logo – tree with family silhouettes"
                className="h-14 w-auto"
                loading="eager"
                decoding="async"
                width="56"
                height="56"
              />
            </Link>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-5" role="navigation" aria-label="Main navigation">
              {navItems.map((item) => (
                item.type === "route" ? (
                  <Link
                    key={item.href}
                    to={item.href}
                    className="relative text-sm font-normal transition-all duration-500 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-gradient-to-r after:from-[hsl(var(--accent-saffron))] after:to-[hsl(var(--accent-gold))] after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100 focus:outline-none focus:ring-2 focus:ring-accent rounded px-3 py-2 text-white/90 hover:text-white"
                    style={{ 
                      minHeight: '44px', 
                      minWidth: '44px'
                    }}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    key={item.href}
                    href={item.href}
                    className="relative text-sm font-normal transition-all duration-500 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-gradient-to-r after:from-[hsl(var(--accent-saffron))] after:to-[hsl(var(--accent-gold))] after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100 focus:outline-none focus:ring-2 focus:ring-accent rounded px-3 py-2 text-white/90 hover:text-white"
                    style={{ 
                      minHeight: '44px', 
                      minWidth: '44px'
                    }}
                  >
                    {item.label}
                  </a>
                )
              ))}
            </nav>
            
            {/* Desktop CTA */}
            <div className="hidden md:block ml-6">
              <Button variant="saffronHero" asChild className="text-sm px-6 py-3 font-normal shadow-xl">
                <Link to="/why-purvaj" aria-label="Let's Begin">Let's Begin</Link>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-2 transition-all duration-500 focus:outline-none focus:ring-2 focus:ring-accent hover:bg-white/20"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label="Open navigation menu"
              style={{ minWidth: '44px', minHeight: '44px' }}
            >
              <Menu className="h-6 w-6 text-white/90" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        navItems={navItems}
      />
    </>
  );
};

export default Header;
