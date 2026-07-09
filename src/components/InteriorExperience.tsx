import React from 'react';
import { motion } from 'motion/react';
import { Compass, Sparkles, Flame, Coffee } from 'lucide-react';

export default function InteriorExperience() {
  const highlights = [
    {
      icon: <Compass className="w-5 h-5 text-gold" />,
      title: 'Wada Architecture',
      desc: 'Inspired by traditional Peshwa Wadas with handcarved dark wood pillars and royal arches.'
    },
    {
      icon: <Coffee className="w-5 h-5 text-gold" />,
      title: 'Comfortable Seating',
      desc: 'Generous spacing between large cushioned wooden tables designed explicitly for big families.'
    },
    {
      icon: <Sparkles className="w-5 h-5 text-gold" />,
      title: 'Warm Golden Lighting',
      desc: 'Soft amber bulbs and traditional brass lanterns create a soothing, high-end fine dining vibe.'
    }
  ];

  return (
    <section className="relative py-28 overflow-hidden bg-dark-brown text-cream">
      {/* Parallax Wooden Background Layer */}
      <div className="absolute inset-0 z-0">
        <div 
          className="w-full h-full bg-cover bg-center opacity-30"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=80')`,
            backgroundAttachment: 'fixed'
          }}
        />
        {/* Shading overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-dark-brown via-dark-brown/85 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Block */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <span className="font-marathi text-gold text-lg font-bold tracking-widest block mb-2">
              ।। वास्तू संस्कृती, परंपरा आणि समृद्ध चव ।।
            </span>
            <span className="font-serif text-xs text-gold/80 tracking-[0.3em] uppercase font-bold block mb-4">
              INTERIOR EXPERIENCE
            </span>
            
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-cream font-bold tracking-normal leading-tight mb-6">
              A Warm Heritage Wada Setting For Your Family
            </h2>
            
            <p className="font-sans text-cream/80 text-sm sm:text-base leading-relaxed mb-8 font-light">
              Step inside and feel the royalty. Our dining hall is styled with hand-carved teak wood arches, vintage brass artifacts, and warm lighting that reflects the golden era of Maharashtra. The cosy, heritage-themed interior is crafted to make your family meal memorable, peaceful, and absolutely royal.
            </p>

            {/* Quick stats / bullet highlights */}
            <div className="space-y-6">
              {highlights.map((h, i) => (
                <motion.div
                  key={h.title}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex gap-4 items-start p-4 rounded-xl bg-wood/40 border border-gold/10 hover:border-gold/35 transition-all duration-300"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-maroon/55 border border-gold/30 flex items-center justify-center">
                    {h.icon}
                  </div>
                  <div>
                    <h3 className="font-serif text-base font-bold text-gold">{h.title}</h3>
                    <p className="font-sans text-cream/70 text-xs sm:text-sm mt-0.5 font-light leading-relaxed">
                      {h.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Visual block with geometric gold outlines */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="rounded-2xl overflow-hidden border-2 border-gold/30 shadow-2xl"
              >
                <img
                  src="https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&w=600&q=80"
                  alt="Carved pillars wood detail"
                  className="w-full h-48 md:h-64 object-cover hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: -30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="rounded-2xl overflow-hidden border-2 border-gold/30 shadow-2xl mt-6 lg:mt-12"
              >
                <img
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80"
                  alt="Traditional seating"
                  className="w-full h-48 md:h-64 object-cover hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </div>

            {/* Glowing gold backline framing */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5 h-4/5 border border-dashed border-gold/20 pointer-events-none rounded-full -z-10" />
          </div>

        </div>
      </div>
    </section>
  );
}
