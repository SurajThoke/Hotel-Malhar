import React from 'react';
import { motion } from 'motion/react';
import { Leaf, Users, HeartHandshake, ShieldCheck, Soup, Flame } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: <Leaf className="w-5 h-5 text-gold" />,
      title: '100% Pure Vegetarian',
      marathi: 'शुद्ध शाकाहारी',
      desc: 'Committed strictly to vegetarian preparation, maintaining pristine kitchen hygiene and authentic satvik guidelines.'
    },
    {
      icon: <Soup className="w-5 h-5 text-gold" />,
      title: 'Traditional Recipes',
      marathi: 'पारंपारिक पाककृती',
      desc: 'Our spice blends (masalas) are crafted in-house using authentic, century-old Khandeshi and Maharashtrian methods.'
    },
    {
      icon: <Users className="w-5 h-5 text-gold" />,
      title: 'Perfect Family Dining',
      marathi: 'कौटुंबिक वातावरण',
      desc: 'A spacious, welcoming heritage layout designed explicitly to make family gatherings comfortable, memorable, and warm.'
    },
    {
      icon: <HeartHandshake className="w-5 h-5 text-gold" />,
      title: 'Royal Hospitality',
      marathi: 'शाही आदरातिथ्य',
      desc: 'Every guest is welcomed with traditional Maratha greeting customs and served with deep respect and care.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-[#FFF8F0] relative overflow-hidden">
      {/* Decorative background flourishes */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-beige/40 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gold/5 rounded-full blur-2xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Interactive Image Stack with gold framing */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative z-10 rounded-2xl overflow-hidden border-4 border-gold shadow-2xl group"
            >
              <img
                src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80"
                alt="Family Dining Heritage Experience"
                className="w-full h-[300px] sm:h-[400px] lg:h-[450px] object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-brown/80 via-transparent to-transparent" />
              
              {/* Overlaid Banner inside Image */}
              <div className="absolute bottom-6 left-6 right-6 p-4 glass-wood rounded-xl border border-gold/30">
                <p className="font-serif text-gold text-sm tracking-widest uppercase">Our Core Philosophy</p>
                <p className="font-sans text-cream text-xs mt-1 font-light">
                  "Atithi Devo Bhava" - The guest is truly God. Serving pristine food since years.
                </p>
              </div>
            </motion.div>

            {/* Decorative Golden Outline behind the image */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border-4 border-dashed border-maroon/20 rounded-2xl -z-10" />
            
            {/* Small Floating Seal */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
              className="absolute -top-6 -right-6 w-20 h-20 bg-maroon rounded-full border-2 border-gold shadow-xl flex flex-col items-center justify-center p-2 text-center z-20"
            >
              <span className="text-[8px] font-sans text-gold/80 uppercase tracking-widest font-bold">Pure Veg</span>
              <span className="text-[10px] font-serif text-cream font-bold">100%</span>
              <span className="text-[8px] font-sans text-gold/80 uppercase tracking-widest font-bold">Authentic</span>
            </motion.div>
          </div>

          {/* Right Column: Narrative content */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Subheading in Golden and Marathi */}
            <div className="flex flex-col mb-4">
              <span className="font-marathi text-maroon text-lg font-bold tracking-widest mb-1">
                ।। आमची परंपरा - आमची चव ।।
              </span>
              <span className="font-serif text-sm text-gold tracking-[0.25em] uppercase font-semibold">
                OUR HERITAGE STORY
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-wood font-bold tracking-normal leading-tight mb-6">
              A Hidden Maharashtrian Heritage Dining Experience
            </h2>

            <p className="font-sans text-dark-brown/95 text-base leading-relaxed mb-6 font-light">
              Welcome to <strong className="font-semibold text-wood">Hotel Malhar</strong>, Bhusawal's premier destination for pure vegetarian heritage culinary excellence. Established with a vision to blend rich Maharashtrian culture with luxury royal hospitality, we invite families to gather and experience dining the way it was meant to be.
            </p>

            <p className="font-sans text-dark-brown/90 text-sm sm:text-base leading-relaxed mb-8 font-light">
              We specialize in bringing you the true flavors of <strong className="font-semibold text-maroon">Khandesh</strong>. Our chefs source local farm-fresh ingredients daily to prepare authentic Khandeshi Shev Bhaji, traditional roasted Vangyache Bharit, and clay-oven baked Kalna Bhakri. Our legacy is built on hygiene, authenticity, and bringing smiles to thousands of families.
            </p>

            {/* Quick Values Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {values.map((v, idx) => (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="flex space-x-3 p-4 bg-beige/65 rounded-xl border border-gold/15 shadow-sm hover:border-gold/30 hover:bg-beige transition-all duration-300"
                >
                  <div className="flex-shrink-0 w-9 h-9 bg-wood/10 rounded-lg flex items-center justify-center">
                    {v.icon}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <h3 className="font-serif text-sm font-bold text-wood">{v.title}</h3>
                      <span className="font-marathi text-[10px] bg-maroon/10 text-maroon px-1.5 py-0.5 rounded">
                        {v.marathi}
                      </span>
                    </div>
                    <p className="font-sans text-dark-brown/80 text-xs mt-1 leading-relaxed">
                      {v.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
