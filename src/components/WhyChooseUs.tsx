import React from 'react';
import { motion } from 'motion/react';
import { WHY_CHOOSE_US_CARDS } from '../data';
import { ShieldCheck, Sparkles, Crown, Users, Zap, BadgePercent } from 'lucide-react';

export default function WhyChooseUs() {
  // Map string icon names to Lucide Icon components
  const iconMap: Record<string, React.ReactNode> = {
    ShieldCheck: <ShieldCheck className="w-6 h-6 text-gold" />,
    Sparkles: <Sparkles className="w-6 h-6 text-gold" />,
    Crown: <Crown className="w-6 h-6 text-gold" />,
    Users: <Users className="w-6 h-6 text-gold" />,
    Zap: <Zap className="w-6 h-6 text-gold" />,
    BadgePercent: <BadgePercent className="w-6 h-6 text-gold" />,
  };

  return (
    <section className="py-20 bg-cream relative overflow-hidden">
      {/* Background radial effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-beige/40 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-marathi text-maroon text-base font-bold tracking-widest block mb-1">
            ।। वैशिष्ट्य आमचे, समाधान तुमचे ।।
          </span>
          <span className="font-serif text-xs text-gold tracking-[0.3em] uppercase font-bold block mb-3">
            OUR PROMISE
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-wood font-bold tracking-normal leading-tight">
            Why Choose Hotel Malhar?
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-4" />
          <p className="font-sans text-dark-brown/75 text-sm sm:text-base mt-4 font-light">
            We are dedicated to preserving regional culinary legacies while maintaining strict star-level hygiene, luxury hospitality, and family comfort.
          </p>
        </div>

        {/* Value Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_US_CARDS.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-8 rounded-2xl bg-[#FFF8F0] border border-gold/15 hover:border-gold/45 shadow-lg hover:shadow-xl transition-all duration-300 relative group flex flex-col justify-between"
            >
              <div>
                {/* Icon badge */}
                <div className="w-12 h-12 rounded-xl bg-wood/10 flex items-center justify-center mb-6 group-hover:bg-maroon/20 group-hover:scale-110 transition-all duration-300">
                  {iconMap[card.icon]}
                </div>

                {/* Content */}
                <h3 className="font-serif text-lg font-bold text-wood mb-3 group-hover:text-maroon transition-colors">
                  {card.title}
                </h3>
                <p className="font-sans text-dark-brown/85 text-sm leading-relaxed font-light">
                  {card.description}
                </p>
              </div>

              {/* Decorative side accent lines */}
              <span className="absolute right-6 bottom-6 w-8 h-[1px] bg-gold/35 group-hover:w-16 group-hover:bg-gold transition-all duration-300" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
