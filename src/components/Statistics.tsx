import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { RESTAURANT_STATS } from '../data';

interface StatCounterProps {
  value: number;
  suffix: string;
}

function StatCounter({ value, suffix }: StatCounterProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) return;

    // Simple smooth count animation duration
    const totalDuration = 2000;
    const incrementTime = Math.max(Math.floor(totalDuration / end), 15);
    
    const timer = setInterval(() => {
      start += Math.ceil(end / 100);
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <span className="font-serif text-3xl sm:text-4xl md:text-5xl font-black text-gold">
      {count}
      {suffix}
    </span>
  );
}

export default function Statistics() {
  return (
    <section className="bg-wood py-16 relative overflow-hidden">
      {/* Decorative Traditional Border Patterns */}
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 items-center text-center">
          {RESTAURANT_STATS.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex flex-col items-center justify-center p-6 bg-maroon/20 rounded-2xl border border-gold/15 backdrop-blur-sm"
            >
              {/* Counter Display */}
              <div className="mb-2">
                <StatCounter value={stat.value} suffix={stat.suffix} />
              </div>
              
              {/* Stat label */}
              <span className="font-sans text-cream/90 text-xs sm:text-sm font-medium tracking-wide uppercase mt-1">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
