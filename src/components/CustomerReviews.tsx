import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { REVIEWS } from '../data';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

export default function CustomerReviews() {
  const [activeIndex, setActiveIndex] = useState(0);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const resetTimeout = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  useEffect(() => {
    resetTimeout();
    timeoutRef.current = setTimeout(
      () =>
        setActiveIndex((prevIndex) =>
          prevIndex === REVIEWS.length - 1 ? 0 : prevIndex + 1
        ),
      5000
    );

    return () => {
      resetTimeout();
    };
  }, [activeIndex]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? REVIEWS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === REVIEWS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="reviews" className="py-20 bg-beige overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-[4px] bg-gradient-to-r from-transparent via-gold to-transparent" />
      
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        
        {/* Google Reviews Aggregated Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col items-center">
          <span className="font-marathi text-maroon text-base font-bold tracking-widest block mb-1">
            ।। ग्राहकांचे मनोगत, आमचे यश ।।
          </span>
          <span className="font-serif text-xs text-gold tracking-[0.3em] uppercase font-bold block mb-3">
            GUEST REVIEWS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-wood font-bold tracking-normal leading-tight">
            Loved By Families
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mt-4 mb-6" />

          {/* Google Star Badge */}
          <div className="flex flex-col items-center bg-[#FFF8F0] px-6 py-4 rounded-2xl border border-gold/20 shadow-lg">
            <div className="flex items-center text-amber-500 gap-1 mb-1">
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
            </div>
            <p className="font-serif text-lg font-black text-wood">
              Google Verified Rating: <span className="text-maroon">4.8 / 5.0</span>
            </p>
            <p className="font-sans text-xs text-dark-brown/60 mt-0.5 font-light">
              Based on over 5,000+ happy guest reviews on Google maps
            </p>
          </div>
        </div>

        {/* Carousel Testimonials */}
        <div className="relative min-h-[320px] md:min-h-[260px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="w-full max-w-3xl bg-[#FFF8F0] rounded-3xl border-2 border-gold/30 shadow-xl p-8 md:p-12 relative flex flex-col md:flex-row items-center gap-8"
            >
              {/* Quote Mark Decoration */}
              <Quote className="absolute right-8 top-8 w-16 h-16 text-gold/15 rotate-180" />

              {/* Customer Photo Grid Frame */}
              <div className="relative flex-shrink-0">
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-gold shadow-md">
                  <img
                    src={REVIEWS[activeIndex].image}
                    alt={REVIEWS[activeIndex].name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                {/* Traditional motif absolute positioning */}
                <span className="absolute -bottom-1 -right-1 bg-maroon text-gold rounded-full w-7 h-7 flex items-center justify-center font-bold text-sm shadow border border-gold/30">
                  ★
                </span>
              </div>

              {/* Review Comment Text */}
              <div className="flex-grow text-center md:text-left">
                {/* Rating */}
                <div className="flex justify-center md:justify-start text-amber-500 gap-0.5 mb-3">
                  {Array.from({ length: REVIEWS[activeIndex].rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <p className="font-sans text-dark-brown/90 text-sm md:text-base italic leading-relaxed font-light mb-5">
                  "{REVIEWS[activeIndex].comment}"
                </p>

                <div>
                  <h4 className="font-serif text-base font-bold text-wood">
                    {REVIEWS[activeIndex].name}
                  </h4>
                  <p className="font-sans text-[11px] md:text-xs text-maroon font-semibold tracking-wider uppercase mt-0.5">
                    {REVIEWS[activeIndex].location} <span className="text-dark-brown/40">|</span> {REVIEWS[activeIndex].date}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Carousel Arrow Buttons */}
          <button
            onClick={handlePrev}
            className="absolute -left-2 md:-left-16 top-1/2 -translate-y-1/2 p-2 rounded-full border border-gold/30 bg-cream text-wood hover:bg-maroon hover:text-cream shadow-md transition-all duration-300 cursor-pointer hidden sm:block"
            aria-label="Previous Review"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={handleNext}
            className="absolute -right-2 md:-right-16 top-1/2 -translate-y-1/2 p-2 rounded-full border border-gold/30 bg-cream text-wood hover:bg-maroon hover:text-cream shadow-md transition-all duration-300 cursor-pointer hidden sm:block"
            aria-label="Next Review"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Carousel Dots Indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {REVIEWS.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeIndex === index ? 'bg-maroon w-8' : 'bg-gold/40'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
