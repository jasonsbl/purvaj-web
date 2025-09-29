import React, { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Link } from "react-router-dom";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: Array<{ href: string; label: string; type: string }>;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose, navItems }) => {
  const firstFocusableRef = useRef<HTMLButtonElement>(null);
  const lastFocusableRef = useRef<HTMLAnchorElement | null>(null);

  // Focus management and body scroll lock
  useEffect(() => {
    if (isOpen) {
      // Lock body scroll
      document.body.style.overflow = 'hidden';
      
      // Focus the close button
      firstFocusableRef.current?.focus();
      
      // Handle escape key
      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          onClose();
        }
      };
      
      document.addEventListener('keydown', handleEscape);
      
      return () => {
        document.body.style.overflow = '';
        document.removeEventListener('keydown', handleEscape);
      };
    }
  }, [isOpen, onClose]);

  // Focus trap
  const handleTabKey = (e: KeyboardEvent) => {
    if (e.key !== 'Tab') return;

    if (e.shiftKey) {
      // Shift + Tab
      if (document.activeElement === firstFocusableRef.current) {
        e.preventDefault();
        lastFocusableRef.current?.focus();
      }
    } else {
      // Tab
      if (document.activeElement === lastFocusableRef.current) {
        e.preventDefault();
        firstFocusableRef.current?.focus();
      }
    }
  };

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleTabKey);
      return () => document.removeEventListener('keydown', handleTabKey);
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/50 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
          />
          
          {/* Mobile Menu */}
          <motion.div
            role="dialog"
            aria-label="Mobile navigation menu"
            aria-modal="true"
            className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-background shadow-xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            style={{
              paddingTop: 'env(safe-area-inset-top)',
              paddingBottom: 'env(safe-area-inset-bottom)',
              paddingLeft: 'env(safe-area-inset-left)',
              paddingRight: 'env(safe-area-inset-right)',
            }}
          >
            <div className="flex flex-col h-full p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-8">
                <img
                  src={`${import.meta.env.BASE_URL}lovable-uploads/432637e9-9065-4be1-b2e1-cca4a7a7ca7a.png`}
                  alt="Purvaj logo"
                  className="h-8 w-auto"
                />
                <button
                  ref={firstFocusableRef}
                  onClick={onClose}
                  className="p-2 hover:bg-muted transition-colors focus:outline-none focus:ring-2 focus:ring-accent"
                  aria-label="Close navigation menu"
                  style={{ minWidth: '44px', minHeight: '44px' }}
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              {/* Navigation */}
              <nav className="flex-1">
                <ul className="space-y-2">
                  {navItems.map((item, index) => (
                    <li key={item.href}>
                      {item.type === "route" ? (
                        <Link
                          ref={index === navItems.length - 1 ? lastFocusableRef : undefined}
                          to={item.href}
                          onClick={onClose}
                          className="block px-4 py-3 text-lg font-medium text-foreground hover:bg-muted transition-colors focus:outline-none focus:ring-2 focus:ring-accent"
                          style={{ minHeight: '44px' }}
                        >
                          {item.label}
                        </Link>
                      ) : (
                        <a
                          ref={index === navItems.length - 1 ? lastFocusableRef : undefined}
                          href={item.href}
                          onClick={onClose}
                          className="block px-4 py-3 text-lg font-medium text-foreground hover:bg-muted transition-colors focus:outline-none focus:ring-2 focus:ring-accent"
                          style={{ minHeight: '44px' }}
                        >
                          {item.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>

              {/* CTA Button */}
              <div className="mt-8">
                <Link
                  to="/why-purvaj"
                  onClick={onClose}
                  className="block w-full px-6 py-3 bg-accent text-accent-foreground font-medium text-center hover:bg-accent/90 transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
                  style={{ minHeight: '44px' }}
                >
                  Why Purvaj Matters
                </Link>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;