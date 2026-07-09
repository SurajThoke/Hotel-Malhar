import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, MessageCircle, ArrowUp } from 'lucide-react';

export default function FloatingActions() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/919876543210?text=Namaste%20Hotel%20Malhar,%20I%20would%20like%20to%20reserve%20a%20table.', '_blank');
  };

  const handleCall = () => {
    window.location.href = 'tel:+919876543210';
  };

  return (
    <div className="fixed bottom-24 right-6 z-30 hidden lg:flex flex-col gap-3 font-sans">
      <AnimatePresence>
        
        {/* Call Sticky button */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={handleCall}
          className="p-3.5 bg-wood text-gold hover:text-cream hover:bg-maroon rounded-full shadow-2xl border border-gold/45 cursor-pointer hover:scale-110 active:scale-95 transition-all group relative"
          aria-label="Call Hotel Malhar"
        >
          <Phone className="w-5 h-5" />
          <span className="absolute right-full mr-2.5 top-1/2 -translate-y-1/2 px-2.5 py-1 bg-wood border border-gold/30 rounded text-gold text-[10px] font-bold tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow">
            Call Restaurant
          </span>
        </motion.button>

        {/* WhatsApp Sticky button */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={handleWhatsApp}
          className="p-3.5 bg-green-600 text-cream hover:bg-green-700 rounded-full shadow-2xl border border-green-400 cursor-pointer hover:scale-110 active:scale-95 transition-all group relative"
          aria-label="Chat via WhatsApp"
        >
          <MessageCircle className="w-5 h-5 fill-current" />
          <span className="absolute right-full mr-2.5 top-1/2 -translate-y-1/2 px-2.5 py-1 bg-wood border border-gold/30 rounded text-gold text-[10px] font-bold tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow">
            WhatsApp Chat
          </span>
        </motion.button>

        {/* Scroll To Top sticky button */}
        {isVisible && (
          <motion.button
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            onClick={scrollToTop}
            className="p-3.5 bg-[#FFF8F0] border border-gold text-wood hover:bg-maroon hover:text-cream rounded-full shadow-2xl cursor-pointer hover:scale-110 active:scale-95 transition-all group relative"
            aria-label="Scroll to Top"
          >
            <ArrowUp className="w-5 h-5" />
            <span className="absolute right-full mr-2.5 top-1/2 -translate-y-1/2 px-2.5 py-1 bg-wood border border-gold/30 rounded text-gold text-[10px] font-bold tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow">
              Scroll To Top
            </span>
          </motion.button>
        )}

      </AnimatePresence>
    </div>
  );
}
