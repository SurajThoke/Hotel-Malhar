import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown, Sparkles, Star } from 'lucide-react';

interface HeroProps {
  onExploreMenuClick: () => void;
  onBookTableClick: () => void;
}

export default function Hero({ onExploreMenuClick, onBookTableClick }: HeroProps) {
  // Generate random values for golden particles
  const particles = Array.from({ length: 18 }).map((_, i) => ({
    id: i,
    size: Math.random() * 4 + 2,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    delay: Math.random() * 6,
    duration: Math.random() * 8 + 6,
  }));

  const handleScrollDown = () => {
    const nextSection = document.querySelector('#about');
    if (nextSection) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = nextSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark-brown select-none pt-12 md:pt-20"
    >
      {/* Immersive background with a deep rich vignette overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=90"
          alt="Hotel Malhar Heritage Ambience"
          className="w-full h-full object-cover opacity-35 scale-105"
          referrerPolicy="no-referrer"
        />
        {/* Gradients to blend background into deep maroon and dark wood colors */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#2F1B14] via-[#2F1B14]/75 to-[#4A2C20]/60 z-0" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-[#150a06]/95 z-0" />
      </div>

      {/* Floating Golden Particles Effect */}
      <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-gold/60"
            style={{
              width: p.size,
              height: p.size,
              left: p.left,
              top: p.top,
              boxShadow: '0 0 10px #D4AF37, 0 0 20px #D4AF37',
            }}
            animate={{
              y: [0, -120, -240],
              x: [0, Math.random() * 40 - 20, Math.random() * 80 - 40],
              opacity: [0, 0.8, 0],
              scale: [1, 1.5, 0.5],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Hero Content Box */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 text-center mt-8 md:mt-16 flex flex-col items-center">
        {/* Animated Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-6 flex items-center space-x-2 bg-maroon/40 border border-gold/40 px-4 py-1.5 rounded-full backdrop-blur-sm shadow-xl"
        >
          <Sparkles className="w-4 h-4 text-gold animate-pulse" />
          <span className="text-gold font-sans font-semibold tracking-[0.2em] text-xs md:text-sm uppercase">
            A hidden Maharashtrian heritage dining experience
          </span>
        </motion.div>

        {/* Brand Name */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative flex flex-col items-center mb-4"
        >
          {/* Decorative Royal Mandala Border */}
          <div className="absolute -top-10 w-24 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent" />
          <h1 className="font-serif text-4xl sm:text-7xl md:text-8xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-b from-yellow-100 via-gold to-yellow-500 drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] text-center">
            HOTEL MALHAR
          </h1>
          <div className="absolute -bottom-2 w-36 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent" />
        </motion.div>

        {/* Subtitle Slogans */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="font-serif text-xl sm:text-2xl md:text-3xl text-cream tracking-[0.15em] mb-2 drop-shadow-md"
        >
          Authentic Taste of Maharashtra
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="flex items-center space-x-1.5 mb-6"
        >
          <div className="h-[1px] w-6 bg-gold/60" />
          <div className="flex text-gold space-x-0.5">
            <Star className="w-3.5 h-3.5 fill-current" />
            <Star className="w-3.5 h-3.5 fill-current" />
            <Star className="w-3.5 h-3.5 fill-current" />
            <Star className="w-3.5 h-3.5 fill-current" />
            <Star className="w-3.5 h-3.5 fill-current" />
          </div>
          <span className="font-serif text-xs md:text-sm text-gold tracking-widest uppercase">
            Serving Happiness Since 2011
          </span>
          <div className="h-[1px] w-6 bg-gold/60" />
        </motion.div>

        {/* Description Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="max-w-2xl text-cream/80 text-sm sm:text-base md:text-lg leading-relaxed mb-10 font-sans font-light tracking-wide px-2"
        >
          Experience authentic vegetarian delicacies prepared with traditional recipes and served with warm Maharashtrian hospitality in Bhusawal's finest heritage-themed dining destination.
        </motion.p>

        {/* Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 w-full sm:w-auto"
        >
          <button
            onClick={onExploreMenuClick}
            className="group px-8 py-4 bg-gradient-to-r from-gold to-yellow-500 hover:from-maroon hover:to-red-900 text-dark-brown hover:text-cream font-serif font-bold tracking-widest text-sm rounded shadow-[0_10px_30px_rgba(212,175,55,0.3)] hover:shadow-[0_10px_30px_rgba(110,44,44,0.4)] border border-gold/50 hover:border-gold transition-all duration-500 transform hover:-translate-y-1"
          >
            EXPLORE MENU
          </button>
          
          <button
            onClick={onBookTableClick}
            className="group px-8 py-4 bg-transparent hover:bg-gold/10 text-gold font-serif font-bold tracking-widest text-sm rounded border-2 border-gold/80 hover:border-gold shadow-lg transition-all duration-500 transform hover:-translate-y-1 flex items-center justify-center space-x-2"
          >
            <span>RESERVE TABLE</span>
          </button>
        </motion.div>
      </div>

      {/* Decorative Traditional Border Wave on Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-cream to-transparent z-20" />

      {/* Floating Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        onClick={handleScrollDown}
        className="absolute bottom-6 cursor-pointer z-30 flex flex-col items-center group text-gold/80 hover:text-gold"
      >
        <span className="font-serif text-[10px] tracking-[0.3em] uppercase mb-1">Scroll down</span>
        <ChevronDown className="w-5 h-5" />
      </motion.div>
    </section>
  );
}
