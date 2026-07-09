import React from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, ArrowUp, Send, Facebook, Instagram } from 'lucide-react';

interface FooterProps {
  onScrollToTop: () => void;
}

export default function Footer({ onScrollToTop }: FooterProps) {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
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
    <footer className="wood-texture border-t-2 border-gold relative text-cream overflow-hidden">
      {/* Dark overlay to make readability perfect */}
      <div className="absolute inset-0 bg-[#2F1B14]/95 z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 pt-16 pb-24 md:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 md:gap-14 pb-12 border-b border-gold/15">
          
          {/* Column 1: Restaurant Logo & Tagline */}
          <div className="md:col-span-2 lg:col-span-4 space-y-4">
            <a href="#home" onClick={(e) => handleLinkClick(e, '#home')} className="flex flex-col">
              <span className="font-serif text-2xl font-black tracking-widest text-gold">
                HOTEL MALHAR
              </span>
              <span className="text-[10px] font-sans tracking-[0.3em] text-cream/70 uppercase border-t border-gold/30 pt-0.5 mt-0.5 w-max">
                Authentic Khandeshi Pure Veg
              </span>
            </a>
            
            <p className="font-sans text-xs sm:text-sm text-cream/75 font-light leading-relaxed max-w-sm">
              Savor the legendary taste of traditional Khandeshi and Maharashtrian vegetarian specialties in Bhusawal's most celebrated heritage-themed family restaurant.
            </p>

            {/* Social Media Shortcuts */}
            <div className="flex gap-3 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-cream/10 border border-gold/20 flex items-center justify-center hover:bg-gold hover:text-dark-brown transition-all duration-300 shadow"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-cream/10 border border-gold/20 flex items-center justify-center hover:bg-gold hover:text-dark-brown transition-all duration-300 shadow"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-cream/10 border border-gold/20 flex items-center justify-center hover:bg-gold hover:text-dark-brown transition-all duration-300 shadow"
                aria-label="WhatsApp"
              >
                <span className="text-sm font-bold">W</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-sm font-bold text-gold uppercase tracking-wider border-b border-gold/20 pb-2">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 gap-2 text-xs sm:text-sm font-sans font-light">
              <li>
                <a href="#home" onClick={(e) => handleLinkClick(e, '#home')} className="hover:text-gold transition-colors block py-0.5">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" onClick={(e) => handleLinkClick(e, '#about')} className="hover:text-gold transition-colors block py-0.5">
                  About Story
                </a>
              </li>
              <li>
                <a href="#specialties" onClick={(e) => handleLinkClick(e, '#specialties')} className="hover:text-gold transition-colors block py-0.5">
                  Specialties
                </a>
              </li>
              <li>
                <a href="#menu" onClick={(e) => handleLinkClick(e, '#menu')} className="hover:text-gold transition-colors block py-0.5">
                  Our Menu
                </a>
              </li>
              <li>
                <a href="#gallery" onClick={(e) => handleLinkClick(e, '#gallery')} className="hover:text-gold transition-colors block py-0.5">
                  Photo Gallery
                </a>
              </li>
              <li>
                <a href="#reviews" onClick={(e) => handleLinkClick(e, '#reviews')} className="hover:text-gold transition-colors block py-0.5">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => handleLinkClick(e, '#contact')} className="hover:text-gold transition-colors block py-0.5">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact details brief */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-serif text-sm font-bold text-gold uppercase tracking-wider border-b border-gold/20 pb-2">
              Contact Desk
            </h3>
            <ul className="space-y-3.5 text-xs sm:text-sm font-sans font-light">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <span className="text-cream/80">3297/A/11A, Ganesh Puri, Hanuman Nagar, Bhusawal - 425201, Maharashtra, India</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                <span className="text-cream/80">+91 98765 43210, +91 2582 240108</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                <span className="text-cream/80">info@hotelmalharbhusawal.com</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-gold flex-shrink-0" />
                <span className="text-cream/80">11:00 AM - 11:00 PM (Daily)</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright line with floating scroll button */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-cream/50 gap-4">
          <div className="text-center md:text-left">
            <p>© 2026 Hotel Malhar Bhusawal. All Rights Reserved. Pure Vegetarian Family Restaurant.</p>
            <p className="mt-1">।। आस्वाद खानदेशचा, सन्मान अतिथीचा ।।</p>
          </div>
          
          <button
            onClick={onScrollToTop}
            className="group p-3 rounded-full bg-maroon/50 hover:bg-maroon border border-gold/30 text-gold hover:text-cream transition-all duration-300 shadow cursor-pointer flex items-center justify-center"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4 transform group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
