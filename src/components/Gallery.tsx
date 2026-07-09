import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_ITEMS } from '../data';
import { Maximize2, X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';

export default function Gallery() {
  const [selectedCat, setSelectedCat] = useState<string>('all');
  const [activeImageIdx, setActiveImageIdx] = useState<number | null>(null);

  const categories = [
    { id: 'all', label: 'All Photos' },
    { id: 'food', label: 'Signature Food' },
    { id: 'interior', label: 'Royal Interior' },
    { id: 'family-dining', label: 'Family Moments' },
    { id: 'special-events', label: 'Events & Parties' },
    { id: 'kitchen', label: 'Our Kitchen' },
  ];

  // Filter gallery items
  const filteredGallery = GALLERY_ITEMS.filter((item) =>
    selectedCat === 'all' ? true : item.category === selectedCat
  );

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeImageIdx !== null) {
      const prevIdx = (activeImageIdx - 1 + filteredGallery.length) % filteredGallery.length;
      setActiveImageIdx(prevIdx);
    }
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeImageIdx !== null) {
      const nextIdx = (activeImageIdx + 1) % filteredGallery.length;
      setActiveImageIdx(nextIdx);
    }
  };

  return (
    <section id="gallery" className="py-20 bg-[#FFF8F0] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="font-marathi text-maroon text-base font-bold tracking-widest block mb-1">
            ।। सौंदर्य आणि परंपरा, चित्रांच्या रूपात ।।
          </span>
          <span className="font-serif text-xs text-gold tracking-[0.3em] uppercase font-bold block mb-3">
            PHOTO GALLERY
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-wood font-bold tracking-normal leading-tight">
            Our Restaurant Gallery
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-4" />
          <p className="font-sans text-dark-brown/75 text-sm sm:text-base mt-4 font-light">
            Take a visual tour through our heritage wooden seating, hygienic preparations, happy families, and delicious vegetarian delicacies.
          </p>
        </div>

        {/* Gallery Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCat(cat.id);
                setActiveImageIdx(null);
              }}
              className={`px-4 py-2 rounded-lg font-serif text-xs sm:text-sm font-semibold tracking-wider transition-all duration-300 cursor-pointer ${
                selectedCat === cat.id
                  ? 'bg-maroon text-gold border border-gold/30 shadow-md'
                  : 'bg-beige/50 border border-gold/10 text-dark-brown hover:bg-beige'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Pinterest Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6 [column-fill:_balance] mx-auto">
          {filteredGallery.map((item, idx) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              onClick={() => setActiveImageIdx(idx)}
              className="break-inside-avoid relative rounded-2xl overflow-hidden border border-gold/20 shadow-md hover:shadow-2xl cursor-zoom-in group bg-beige/30"
            >
              {/* Aspect-ratios vary depending on index to simulate masonry look */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500 rounded-2xl"
                referrerPolicy="no-referrer"
              />
              
              {/* Overlay on Hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark-brown/90 via-dark-brown/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                <span className="text-[10px] font-sans font-bold uppercase text-gold tracking-widest mb-1 bg-maroon/80 px-2 py-0.5 rounded w-max">
                  {item.category === 'family-dining' ? 'Family Dining' : item.category === 'special-events' ? 'Special Events' : item.category}
                </span>
                <h3 className="font-serif text-sm font-bold text-cream mb-2 line-clamp-1">{item.title}</h3>
                <div className="flex items-center text-gold gap-1 text-[11px] font-sans">
                  <Maximize2 className="w-3 h-3" />
                  <span>Click to view full screen</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox Modal Carousel */}
        <AnimatePresence>
          {activeImageIdx !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveImageIdx(null)}
              className="fixed inset-0 bg-black/95 z-50 flex flex-col items-center justify-center p-4 md:p-8"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveImageIdx(null)}
                className="absolute top-4 right-4 md:top-8 md:right-8 text-cream hover:text-gold p-2 bg-wood/50 hover:bg-wood/80 rounded-full border border-gold/20 transition-all cursor-pointer"
                aria-label="Close Lightbox"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Navigation Controls */}
              <button
                onClick={handlePrevImage}
                className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-cream hover:text-gold p-3 bg-wood/50 hover:bg-wood/80 rounded-full border border-gold/20 transition-all cursor-pointer"
                aria-label="Previous Image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                onClick={handleNextImage}
                className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-cream hover:text-gold p-3 bg-wood/50 hover:bg-wood/80 rounded-full border border-gold/20 transition-all cursor-pointer"
                aria-label="Next Image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Main Image Container */}
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.95 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-4xl max-h-[80vh] flex flex-col items-center"
              >
                <img
                  src={filteredGallery[activeImageIdx].image}
                  alt={filteredGallery[activeImageIdx].title}
                  className="max-w-full max-h-[70vh] object-contain rounded-xl border border-gold/40 shadow-2xl"
                  referrerPolicy="no-referrer"
                />

                {/* Subtext info */}
                <div className="mt-4 text-center">
                  <span className="text-[10px] font-sans font-bold uppercase text-gold tracking-widest bg-maroon/60 px-2 py-0.5 rounded border border-gold/20">
                    {filteredGallery[activeImageIdx].category.toUpperCase()}
                  </span>
                  <h3 className="font-serif text-cream text-lg md:text-xl font-bold mt-2">
                    {filteredGallery[activeImageIdx].title}
                  </h3>
                  <p className="font-sans text-cream/60 text-xs mt-1">
                    Photo {activeImageIdx + 1} of {filteredGallery.length}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
