import React from 'react';
import { motion } from 'motion/react';
import { SPECIALTIES } from '../data';
import { Sparkles, ArrowRight } from 'lucide-react';

interface SignatureSpecialtiesProps {
  onCategorySelect: (category: string) => void;
}

export default function SignatureSpecialties({ onCategorySelect }: SignatureSpecialtiesProps) {
  
  const handleSpecialtyClick = (specialtyId: string) => {
    let categoryKey = 'all';
    
    // Map specialty to menu category
    switch (specialtyId) {
      case 'khandeshi':
        categoryKey = 'khandeshi';
        break;
      case 'thali':
        categoryKey = 'main-course'; // thali belongs to main course/popular
        break;
      case 'paneer':
        categoryKey = 'paneer';
        break;
      case 'punjabi':
        categoryKey = 'punjabi';
        break;
      case 'south-indian':
        categoryKey = 'south-indian';
        break;
      case 'jain-food':
        categoryKey = 'jain';
        break;
    }
    
    onCategorySelect(categoryKey);
    
    // Smooth scroll to menu
    const menuSection = document.querySelector('#menu');
    if (menuSection) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = menuSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="specialties" className="py-20 bg-beige relative overflow-hidden">
      {/* Visual background accents */}
      <div className="absolute top-0 left-0 right-0 h-[6px] bg-gradient-to-r from-transparent via-gold to-transparent" />
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-marathi text-maroon text-base font-bold tracking-widest block mb-1">
            ।। स्वाद अनमोल, परंपरा अखंड ।।
          </span>
          <span className="font-serif text-xs text-gold tracking-[0.3em] uppercase font-bold block mb-3">
            ROYAL SIGNATURES
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-wood font-bold tracking-normal leading-tight">
            Our Signature Specialties
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-4" />
          <p className="font-sans text-dark-brown/75 text-sm sm:text-base mt-4 font-light">
            Dive into handpicked curated culinary experiences representing the authentic soul of Maharashtrian culture and modern North Indian heritage.
          </p>
        </div>

        {/* Specialties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SPECIALTIES.map((spec, index) => (
            <motion.div
              key={spec.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onClick={() => handleSpecialtyClick(spec.id)}
              className="group cursor-pointer rounded-2xl overflow-hidden border-2 border-gold/40 hover:border-gold bg-[#FFF8F0] shadow-xl hover:shadow-[0_15px_35px_rgba(74,44,32,0.15)] transition-all duration-500 flex flex-col justify-between"
            >
              {/* Image Container with Custom Badge */}
              <div className="relative overflow-hidden aspect-[4/3] w-full">
                <img
                  src={spec.image}
                  alt={spec.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 filter saturate-95 group-hover:saturate-100"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-brown/85 via-dark-brown/20 to-transparent" />
                
                {/* Traditional tag badge */}
                <div className="absolute top-4 left-4 py-1 px-3 bg-maroon/90 text-gold text-[10px] font-sans uppercase tracking-widest rounded border border-gold/30 font-semibold flex items-center space-x-1 shadow-md">
                  <Sparkles className="w-3 h-3" />
                  <span>{spec.tag}</span>
                </div>
                
                {/* Marathi Subtitle floating near title */}
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                  <div>
                    <span className="font-marathi text-gold text-sm font-bold block mb-0.5">
                      {spec.marathiTitle}
                    </span>
                    <h3 className="font-serif text-lg md:text-xl text-cream font-bold drop-shadow-md">
                      {spec.title}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Text Card Content */}
              <div className="p-6 flex-grow flex flex-col justify-between bg-gradient-to-b from-[#FFF8F0] to-[#F6EFE7]">
                <p className="font-sans text-dark-brown/80 text-xs sm:text-sm leading-relaxed mb-6 font-light">
                  {spec.description}
                </p>

                {/* Animated Call-to-action button */}
                <div className="flex items-center text-maroon hover:text-wood font-serif text-xs font-bold tracking-widest uppercase transition-colors">
                  <span className="mr-2 group-hover:text-gold transition-colors">EXPLORE THIS MENU</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
