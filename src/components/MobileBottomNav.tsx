import React from 'react';
import { Phone, CalendarCheck, BookOpen, MessageCircle } from 'lucide-react';

interface MobileBottomNavProps {
  onBookClick: () => void;
  onMenuClick: () => void;
}

export default function MobileBottomNav({ onBookClick, onMenuClick }: MobileBottomNavProps) {
  const handleCall = () => {
    window.location.href = 'tel:+919876543210';
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/919876543210?text=Namaste%20Hotel%20Malhar,%20I%20would%20like%20to%20inquire%20about%20booking%20a%20table.', '_blank');
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-wood border-t border-gold/30 shadow-2xl block lg:hidden pb-safe font-sans">
      <div className="grid grid-cols-4 items-center">
        
        {/* Call Action */}
        <button
          onClick={handleCall}
          className="flex flex-col items-center justify-center py-2.5 text-cream/80 hover:text-gold active:bg-maroon/20 border-r border-gold/10 transition-colors"
        >
          <Phone className="w-5 h-5 mb-1" />
          <span className="text-[10px] font-medium tracking-wide uppercase">Call Now</span>
        </button>

        {/* Menu Action */}
        <button
          onClick={onMenuClick}
          className="flex flex-col items-center justify-center py-2.5 text-cream/80 hover:text-gold active:bg-maroon/20 border-r border-gold/10 transition-colors"
        >
          <BookOpen className="w-5 h-5 mb-1" />
          <span className="text-[10px] font-medium tracking-wide uppercase">Our Menu</span>
        </button>

        {/* Book Table Action */}
        <button
          onClick={onBookClick}
          className="flex flex-col items-center justify-center py-2.5 bg-gradient-to-b from-gold/90 to-yellow-600 text-dark-brown active:from-maroon active:to-red-950 active:text-cream border-r border-gold/10 transition-colors"
        >
          <CalendarCheck className="w-5 h-5 mb-1" />
          <span className="text-[10px] font-bold tracking-wide uppercase">Book Table</span>
        </button>

        {/* WhatsApp Chat Action */}
        <button
          onClick={handleWhatsApp}
          className="flex flex-col items-center justify-center py-2.5 text-cream/80 hover:text-green-400 active:bg-maroon/20 transition-colors"
        >
          <MessageCircle className="w-5 h-5 mb-1" />
          <span className="text-[10px] font-medium tracking-wide uppercase">WhatsApp</span>
        </button>

      </div>
    </div>
  );
}
