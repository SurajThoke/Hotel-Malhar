import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MENU_ITEMS } from '../data';
import { Star, Heart, Flame, ShieldAlert, Sparkles, ShoppingBag } from 'lucide-react';

interface FeaturedDishesProps {
  onReserveClick: () => void;
}

export default function FeaturedDishes({ onReserveClick }: FeaturedDishesProps) {
  // Let's filter the exact list of requested featured items
  const featuredIds = ['p1', 'm3', 's1', 'm1', 't1', 'r1', 'b1', 'b2'];
  const featuredDishes = MENU_ITEMS.filter((item) => featuredIds.includes(item.id));

  // Maintain local favorites state
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section className="py-20 bg-cream relative overflow-hidden">
      {/* Visual decorative accents */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-maroon/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-gold/10 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14">
          <div className="max-w-xl">
            <span className="font-marathi text-maroon text-base font-bold tracking-widest block mb-1">
              ।। रुचकर आणि चवदार मेजवानी ।।
            </span>
            <span className="font-serif text-xs text-gold tracking-[0.3em] uppercase font-bold block mb-3">
              GUEST FAVORITES
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-wood font-bold tracking-normal leading-tight">
              Our Featured Delicacies
            </h2>
            <p className="font-sans text-dark-brown/75 text-sm sm:text-base mt-3 font-light">
              Savor our most loved and celebrated dishes that have earned Hotel Malhar its legendary status in Bhusawal.
            </p>
          </div>
          <div className="mt-6 md:mt-0">
            <button
              onClick={onReserveClick}
              className="px-6 py-3 bg-wood hover:bg-maroon text-cream font-serif font-bold text-xs tracking-widest uppercase rounded border border-gold/40 shadow-md transition-colors duration-300"
            >
              BOOK A TABLE TO ENJOY
            </button>
          </div>
        </div>

        {/* Dishes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredDishes.map((dish, index) => {
            const isFav = !!favorites[dish.id];
            return (
              <motion.div
                key={dish.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative flex flex-col justify-between rounded-2xl overflow-hidden bg-beige border border-gold/20 shadow-lg hover:shadow-[0_15px_30px_rgba(74,44,32,0.12)] transition-all duration-300 hover:-translate-y-1"
              >
                {/* Image Section */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-wood/10">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-[0.98] contrast-[1.02]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                  {/* Hot / Special Badges */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                    {dish.isPopular && (
                      <span className="py-0.5 px-2 bg-gold text-dark-brown text-[9px] font-sans font-bold uppercase tracking-wider rounded shadow-md">
                        Bestseller
                      </span>
                    )}
                    {dish.isSpicy && (
                      <span className="py-0.5 px-2 bg-red-600 text-cream text-[9px] font-sans font-bold uppercase tracking-wider rounded shadow-md flex items-center gap-0.5">
                        <Flame className="w-2.5 h-2.5" /> Spicy
                      </span>
                    )}
                    {dish.isJainFriendly && (
                      <span className="py-0.5 px-2 bg-green-600 text-cream text-[9px] font-sans font-bold uppercase tracking-wider rounded shadow-md">
                        Jain Friendly
                      </span>
                    )}
                  </div>

                  {/* Favorites Animation Heart Button */}
                  <button
                    onClick={() => toggleFavorite(dish.id)}
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-cream/90 backdrop-blur-sm shadow-md flex items-center justify-center text-maroon hover:bg-cream hover:scale-110 active:scale-90 transition-all duration-300 group/fav"
                    aria-label="Add to favorites"
                  >
                    <AnimatePresence mode="wait">
                      {isFav ? (
                        <motion.div
                          key="fav-active"
                          initial={{ scale: 0.5, rotate: -45 }}
                          animate={{ scale: [1.3, 0.9, 1], rotate: 0 }}
                          exit={{ scale: 0.5 }}
                          transition={{ duration: 0.3 }}
                        >
                          <Heart className="w-4.5 h-4.5 fill-red-600 text-red-600" />
                        </motion.div>
                      ) : (
                        <motion.div
                          key="fav-inactive"
                          initial={{ scale: 0.8 }}
                          animate={{ scale: 1 }}
                          exit={{ scale: 0.8 }}
                          transition={{ duration: 0.2 }}
                        >
                          <Heart className="w-4.5 h-4.5 text-maroon group-hover/fav:fill-maroon/20" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </div>

                {/* Content Section */}
                <div className="p-5 flex-grow flex flex-col justify-between">
                  <div>
                    {/* Rating & Category */}
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] uppercase tracking-widest font-bold text-gold bg-wood/10 px-2 py-0.5 rounded">
                        {dish.category === 'khandeshi' ? 'Khandeshi' : dish.category}
                      </span>
                      <div className="flex items-center text-amber-500 gap-0.5">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        <span className="text-xs font-bold text-dark-brown">{dish.rating}</span>
                      </div>
                    </div>

                    {/* Titles */}
                    <h3 className="font-marathi text-sm font-bold text-maroon mb-0.5">
                      {dish.marathiName}
                    </h3>
                    <h4 className="font-serif text-base font-bold text-wood leading-snug mb-2">
                      {dish.name}
                    </h4>
                    
                    {/* Description */}
                    <p className="font-sans text-dark-brown/70 text-xs leading-relaxed font-light line-clamp-2 mb-4">
                      {dish.description}
                    </p>
                  </div>

                  {/* Pricing and Quick CTA */}
                  <div className="flex items-center justify-between pt-3 border-t border-gold/15">
                    <span className="font-serif text-base font-black text-wood">
                      ₹{dish.price}
                    </span>
                    <button
                      onClick={onReserveClick}
                      className="text-[10px] font-serif font-bold tracking-widest text-maroon hover:text-wood uppercase flex items-center gap-1 group/btn"
                    >
                      <span>ORDER NOW</span>
                      <ShoppingBag className="w-3.5 h-3.5 text-gold group-hover/btn:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
