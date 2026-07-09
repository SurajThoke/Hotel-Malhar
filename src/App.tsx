import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Utensils } from 'lucide-react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import SignatureSpecialties from './components/SignatureSpecialties';
import FeaturedDishes from './components/FeaturedDishes';
import MenuSection from './components/MenuSection';
import Gallery from './components/Gallery';
import InteriorExperience from './components/InteriorExperience';
import CustomerReviews from './components/CustomerReviews';
import Statistics from './components/Statistics';
import WhyChooseUs from './components/WhyChooseUs';
import ReservationForm from './components/ReservationForm';
import Footer from './components/Footer';
import MobileBottomNav from './components/MobileBottomNav';
import FloatingActions from './components/FloatingActions';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    // Elegant loading screen timeout
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  const scrollToSection = (selector: string) => {
    const element = document.querySelector(selector);
    if (element) {
      const offset = 80; // offset of sticky header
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

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <>
      {/* Immersive Splash Loading screen */}
      <AnimatePresence>
        {loading && (
          <motion.div
            key="splash-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="fixed inset-0 bg-wood z-50 flex flex-col items-center justify-center text-center px-4"
          >
            {/* Spinning Mandala Motif */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              className="relative w-24 h-24 mb-6 flex items-center justify-center"
            >
              <div className="absolute inset-0 border-4 border-dashed border-gold/40 rounded-full" />
              <div className="absolute w-16 h-16 border-4 border-double border-gold rounded-full flex items-center justify-center">
                <Utensils className="w-6 h-6 text-gold" />
              </div>
            </motion.div>

            {/* Glowing Brand Title */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <h1 className="font-serif text-3xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-yellow-100 to-gold tracking-widest uppercase">
                Hotel Malhar
              </h1>
              <p className="font-marathi text-gold/80 text-sm tracking-wider mt-2">
                ।। अतिथी देवो भव: ।।
              </p>
              <div className="flex items-center justify-center space-x-1.5 mt-4 text-cream/60 font-sans text-[10px] tracking-[0.3em] uppercase">
                <Sparkles className="w-3 h-3 text-gold animate-pulse" />
                <span>Serving Happiness Since Years</span>
                <Sparkles className="w-3 h-3 text-gold animate-pulse" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main App Canvas */}
      {!loading && (
        <div className="min-h-screen bg-cream selection:bg-maroon selection:text-gold relative">
          
          {/* Header */}
          <Navbar onBookTableClick={() => scrollToSection('#contact')} />

          {/* Body Content */}
          <main>
            {/* Hero */}
            <Hero
              onExploreMenuClick={() => scrollToSection('#menu')}
              onBookTableClick={() => scrollToSection('#contact')}
            />

            {/* About Narrative */}
            <About />

            {/* Signature Specialties */}
            <SignatureSpecialties onCategorySelect={handleCategorySelect} />

            {/* Featured Delicacies */}
            <FeaturedDishes onReserveClick={() => scrollToSection('#contact')} />

            {/* Wada Interior Showcase */}
            <InteriorExperience />

            {/* Full Interactive Menu */}
            <MenuSection
              selectedCategory={selectedCategory}
              onCategoryChange={handleCategorySelect}
              onReserveClick={() => scrollToSection('#contact')}
            />

            {/* Pinterest Photo Wall */}
            <Gallery />

            {/* Sliding Testimonials */}
            <CustomerReviews />

            {/* Numbers counter */}
            <Statistics />

            {/* Values grids */}
            <WhyChooseUs />

            {/* Booking Slip Form */}
            <ReservationForm />
          </main>

          {/* Footer block */}
          <Footer onScrollToTop={scrollToTop} />

          {/* Desktop/Sticky Floating Actions */}
          <FloatingActions />

          {/* Mobile Bottom Bar navigation */}
          <MobileBottomNav
            onBookClick={() => scrollToSection('#contact')}
            onMenuClick={() => scrollToSection('#menu')}
          />

        </div>
      )}
    </>
  );
}
