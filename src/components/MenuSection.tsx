import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MENU_ITEMS } from '../data';
import { Search, Flame, Leaf, Sparkles, SlidersHorizontal, UtensilsCrossed } from 'lucide-react';

interface MenuSectionProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  onReserveClick: () => void;
}

export default function MenuSection({ selectedCategory, onCategoryChange, onReserveClick }: MenuSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [onlySpicy, setOnlySpicy] = useState(false);
  const [onlyJain, setOnlyJain] = useState(false);

  // Categories list
  const categories = [
    { id: 'all', label: 'All Dishes', icon: '🍽️' },
    { id: 'starters', label: 'Starters', icon: '🍢' },
    { id: 'khandeshi', label: 'Khandeshi Specials', icon: '🔥' },
    { id: 'paneer', label: 'Paneer Dishes', icon: '🧀' },
    { id: 'main-course', label: 'Main Course', icon: '🍛' },
    { id: 'chinese', label: 'Chinese', icon: '🥢' },
    { id: 'south-indian', label: 'South Indian', icon: '🥞' },
    { id: 'jain', label: 'Satvik Jain', icon: '🥦' },
    { id: 'rice', label: 'Rice Delights', icon: '🍚' },
    { id: 'breads', label: 'Breads & Roti', icon: '🫓' },
    { id: 'desserts', label: 'Desserts', icon: '🍨' },
    { id: 'beverages', label: 'Beverages', icon: '🥛' },
  ];

  // Filter items based on category, search query, and sub-toggles
  const filteredMenuItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // Category filter
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      // Search query filter
      if (
        searchQuery &&
        !item.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !item.marathiName.includes(searchQuery) &&
        !item.description.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false;
      }
      // Spicy toggle
      if (onlySpicy && !item.isSpicy) {
        return false;
      }
      // Jain friendly toggle
      if (onlyJain && !item.isJainFriendly) {
        return false;
      }
      return true;
    });
  }, [selectedCategory, searchQuery, onlySpicy, onlyJain]);

  return (
    <section id="menu" className="py-20 bg-beige/40 relative overflow-hidden">
      {/* Decorative floral circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-maroon/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="font-marathi text-maroon text-base font-bold tracking-widest block mb-1">
            ।। रुचकर भोजन, आग्रहाचे आमंत्रण ।।
          </span>
          <span className="font-serif text-xs text-gold tracking-[0.3em] uppercase font-bold block mb-3">
            ROYAL KITCHEN MENU
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-wood font-bold tracking-normal leading-tight">
            Explore Our Pure Veg Menu
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-4" />
          <p className="font-sans text-dark-brown/75 text-sm sm:text-base mt-4 font-light">
            Every dish is cooked with love, natural farm-fresh ingredients, and our proprietary heritage spice blends to spark pure joy.
          </p>
        </div>

        {/* Search and Quick Filters bar */}
        <div className="bg-[#FFF8F0] border border-gold/20 p-5 md:p-6 rounded-2xl shadow-xl mb-10 max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            
            {/* Search Input */}
            <div className="md:col-span-6 relative">
              <Search className="w-5 h-5 text-gold absolute left-4 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search favorite dishes (e.g., Paneer, Shev Bhaji, Naan)..."
                className="w-full pl-12 pr-4 py-3 bg-beige/50 border border-gold/30 rounded-xl font-sans text-sm text-dark-brown placeholder-dark-brown/50 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
              />
            </div>

            {/* Spicy & Jain Toggles */}
            <div className="md:col-span-6 flex flex-wrap gap-3 justify-start md:justify-end">
              <button
                onClick={() => setOnlySpicy(!onlySpicy)}
                className={`px-4 py-2.5 rounded-xl border font-sans text-xs font-semibold flex items-center space-x-2 transition-all cursor-pointer ${
                  onlySpicy
                    ? 'bg-red-600 border-red-700 text-cream shadow-md'
                    : 'bg-beige/50 border-gold/30 text-dark-brown hover:bg-beige'
                }`}
              >
                <Flame className={`w-4 h-4 ${onlySpicy ? 'text-cream' : 'text-red-500'}`} />
                <span>Spicy Only</span>
              </button>

              <button
                onClick={() => setOnlyJain(!onlyJain)}
                className={`px-4 py-2.5 rounded-xl border font-sans text-xs font-semibold flex items-center space-x-2 transition-all cursor-pointer ${
                  onlyJain
                    ? 'bg-green-700 border-green-800 text-cream shadow-md'
                    : 'bg-beige/50 border-gold/30 text-dark-brown hover:bg-beige'
                }`}
              >
                <Leaf className={`w-4 h-4 ${onlyJain ? 'text-cream' : 'text-green-600'}`} />
                <span>Satvik Jain Only</span>
              </button>

              {(onlySpicy || onlyJain || searchQuery) && (
                <button
                  onClick={() => {
                    setOnlySpicy(false);
                    setOnlyJain(false);
                    setSearchQuery('');
                  }}
                  className="px-4 py-2.5 bg-maroon text-cream rounded-xl text-xs font-sans font-bold hover:bg-wood transition-all"
                >
                  Clear Filters
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Categories Tab Navigation */}
        <div className="flex overflow-x-auto pb-4 mb-12 scrollbar-none gap-2 px-2 max-w-6xl mx-auto -mx-4 md:mx-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onCategoryChange(cat.id)}
              className={`px-5 py-3 rounded-xl font-serif text-sm font-semibold tracking-wide flex items-center space-x-2 whitespace-nowrap cursor-pointer transition-all duration-300 ${
                selectedCategory === cat.id
                  ? 'bg-wood text-gold border border-gold shadow-lg transform -translate-y-0.5'
                  : 'bg-beige/65 border border-gold/10 text-dark-brown hover:bg-beige hover:border-gold/30'
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="max-w-6xl mx-auto">
          <AnimatePresence mode="popLayout">
            {filteredMenuItems.length > 0 ? (
              <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
              >
                {filteredMenuItems.map((item) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    key={item.id}
                    className="flex flex-col sm:flex-row gap-5 p-5 bg-[#FFF8F0] rounded-2xl border border-gold/15 shadow-md hover:shadow-xl hover:border-gold/35 transition-all duration-300"
                  >
                    {/* Food Image */}
                    <div className="w-full sm:w-28 h-28 flex-shrink-0 rounded-xl overflow-hidden bg-wood/5 relative">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      
                      {/* Floating Indicator */}
                      <span className="absolute top-2 left-2 w-4 h-4 bg-[#FFF8F0] border border-green-600 rounded flex items-center justify-center p-0.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-600" />
                      </span>
                    </div>

                    {/* Food Metadata */}
                    <div className="flex-grow flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start gap-4">
                          <div>
                            {/* Marathi & English Titles */}
                            <p className="font-marathi text-xs font-bold text-maroon">
                              {item.marathiName}
                            </p>
                            <h3 className="font-serif text-base font-bold text-wood hover:text-maroon transition-colors">
                              {item.name}
                            </h3>
                          </div>
                          {/* Price Tag */}
                          <div className="flex-shrink-0 text-right">
                            <span className="font-serif text-lg font-black text-wood block">
                              ₹{item.price}
                            </span>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="font-sans text-dark-brown/75 text-xs mt-2 font-light leading-relaxed line-clamp-2">
                          {item.description}
                        </p>
                      </div>

                      {/* Food Badges and booking suggestion */}
                      <div className="flex flex-wrap items-center justify-between mt-4 pt-3 border-t border-gold/10 gap-2">
                        <div className="flex items-center gap-1.5">
                          {item.isPopular && (
                            <span className="text-[9px] font-sans font-bold uppercase bg-gold/25 text-dark-brown px-2 py-0.5 rounded">
                              Bestseller
                            </span>
                          )}
                          {item.isSpicy && (
                            <span className="text-[9px] font-sans font-bold uppercase bg-red-100 text-red-700 px-2 py-0.5 rounded flex items-center gap-0.5">
                              <Flame className="w-2.5 h-2.5" /> Spicy
                            </span>
                          )}
                          {item.isJainFriendly && (
                            <span className="text-[9px] font-sans font-bold uppercase bg-green-100 text-green-700 px-2 py-0.5 rounded">
                              Jain Friendly
                            </span>
                          )}
                        </div>
                        
                        <button
                          onClick={onReserveClick}
                          className="text-[10px] font-serif font-bold tracking-widest text-maroon hover:text-gold uppercase transition-colors flex items-center gap-0.5 cursor-pointer"
                        >
                          <span>Reserve Table</span>
                          <span className="text-gold">✦</span>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16 bg-[#FFF8F0] rounded-2xl border border-dashed border-gold/30 max-w-2xl mx-auto"
              >
                <UtensilsCrossed className="w-12 h-12 text-gold/60 mx-auto mb-4" />
                <h3 className="font-serif text-lg font-bold text-wood">No dishes found matching your selection</h3>
                <p className="font-sans text-dark-brown/70 text-sm mt-2 font-light">
                  Try adjusting your search query, toggles, or category filters.
                </p>
                <button
                  onClick={() => {
                    onCategoryChange('all');
                    setOnlySpicy(false);
                    setOnlyJain(false);
                    setSearchQuery('');
                  }}
                  className="mt-5 px-6 py-2.5 bg-wood text-gold text-xs font-serif font-bold tracking-widest uppercase rounded border border-gold/40 hover:bg-maroon transition-all"
                >
                  View Full Menu
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
