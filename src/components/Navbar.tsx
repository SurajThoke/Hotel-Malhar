import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, Clock, MapPin, Sparkles } from 'lucide-react';

interface NavbarProps {
  onBookTableClick: () => void;
}

export default function Navbar({ onBookTableClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Specialties', href: '#specialties' },
    { name: 'Menu', href: '#menu' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      {/* Top Welcome Bar */}
      <div className="bg-wood text-cream/90 text-xs py-2 px-4 border-b border-gold/20 hidden md:block z-50 relative font-sans">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center space-x-1">
              <MapPin className="w-3.5 h-3.5 text-gold" />
              <span>Ganesh Puri, Hanuman Nagar, Bhusawal</span>
            </span>
            <span className="flex items-center space-x-1">
              <Clock className="w-3.5 h-3.5 text-gold" />
              <span>11:00 AM - 11:00 PM</span>
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1">
              <Phone className="w-3.5 h-3.5 text-gold" />
              <span>+91 98765 43210</span>
            </span>
            <span className="text-gold flex items-center gap-1 text-[11px] font-semibold border border-gold/30 px-2 py-0.5 rounded-full bg-maroon/20">
              <Sparkles className="w-2.5 h-2.5" /> Pure Veg
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header
        className={`fixed left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'top-0 md:top-0 bg-wood shadow-2xl border-b border-gold/30 py-3'
            : 'top-0 md:top-8 bg-transparent md:bg-black/10 py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex justify-between items-center">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="flex flex-col group cursor-pointer"
          >
            <span className="font-serif text-xl md:text-2xl font-bold tracking-widest text-gold drop-shadow-md group-hover:text-cream transition-colors duration-300">
              HOTEL MALHAR
            </span>
            <span className="text-[9px] md:text-[10px] font-sans tracking-[0.3em] text-cream/80 text-center uppercase border-t border-gold/30 pt-0.5 mt-0.5">
              Authentic Khandeshi
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="px-4 py-2 text-sm text-cream/90 hover:text-gold font-sans font-medium transition-all duration-300 relative group"
              >
                {link.name}
                <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />
              </a>
            ))}
          </nav>

          {/* Book Table Call-to-action */}
          <div className="hidden lg:block">
            <button
              onClick={onBookTableClick}
              className="px-6 py-2.5 bg-gradient-to-r from-gold to-yellow-500 hover:from-maroon hover:to-red-900 text-dark-brown hover:text-cream font-serif font-bold text-sm rounded shadow-lg border border-gold/50 transition-all duration-500 transform hover:scale-105 active:scale-95 flex items-center space-x-2"
            >
              <span>BOOK A TABLE</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center space-x-3">
            <button
              onClick={onBookTableClick}
              className="px-4 py-2 bg-gold text-dark-brown font-serif font-bold text-xs rounded border border-gold/50 shadow-md"
            >
              BOOK
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-cream hover:text-gold transition-colors duration-300 bg-wood/50 rounded border border-gold/20"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-wood/95 backdrop-blur-md border-b border-gold/30 absolute top-full left-0 right-0 overflow-hidden"
            >
              <div className="px-4 py-6 flex flex-col space-y-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="py-2 text-base text-cream/90 hover:text-gold border-b border-gold/10 font-sans font-medium transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onBookTableClick();
                  }}
                  className="w-full py-3 bg-gradient-to-r from-gold to-yellow-500 hover:from-maroon hover:to-red-950 text-dark-brown hover:text-cream font-serif font-bold text-sm rounded border border-gold/50 shadow-lg text-center mt-2"
                >
                  RESERVE A TABLE NOW
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
