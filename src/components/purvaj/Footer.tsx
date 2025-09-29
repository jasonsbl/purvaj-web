import React from "react";
import { Link } from "react-router-dom";
import logo from "@/assets/432637e9-9065-4be1-b2e1-cca4a7a7ca7a.png";

const Footer: React.FC = () => {
  return (
    <footer className="bg-[hsl(var(--body-white))] text-[hsl(var(--text-secondary))] px-6 py-6 border-t border-[hsl(var(--muted))]">
      <div className="max-w-screen-xl mx-auto">
        <div className="flex items-center justify-between flex-wrap gap-4">
          {/* Left side: Logo + Copyright */}
          <div className="flex items-center gap-3">
            <img 
              src={logo}
              alt="Purvaj Logo" 
              className="h-9 w-auto"
            />
            <span className="text-sm">© {new Date().getFullYear()} Purvaj. All rights reserved.</span>
          </div>
          
          {/* Right side: Navigation Links */}
          <nav className="flex items-center gap-4 flex-wrap">
            <Link 
              to="/#hero" 
              className="text-sm text-[hsl(var(--text-secondary))] hover:text-[hsl(var(--accent-saffron))] transition-colors duration-200"
            >
              Top
            </Link>
            <Link 
              to="/blog" 
              className="text-sm text-[hsl(var(--text-secondary))] hover:text-[hsl(var(--accent-saffron))] transition-colors duration-200"
            >
              Blogs
            </Link>
            <Link 
              to="/privacy-policy" 
              className="text-sm text-[hsl(var(--text-secondary))] hover:text-[hsl(var(--accent-saffron))] transition-colors duration-200"
            >
              Privacy Policy
            </Link>
            <Link 
              to="/cookie-policy" 
              className="text-sm text-[hsl(var(--text-secondary))] hover:text-[hsl(var(--accent-saffron))] transition-colors duration-200"
            >
              Cookie Policy
            </Link>
            <Link 
              to="/terms-and-conditions" 
              className="text-sm text-[hsl(var(--text-secondary))] hover:text-[hsl(var(--accent-saffron))] transition-colors duration-200"
            >
              Terms & Conditions
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;