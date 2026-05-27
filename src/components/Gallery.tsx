import React, { useState, useMemo } from 'react';
import { GALLERY_ITEMS } from '../data';
import { ChevronLeft, ChevronRight, X, Maximize2, Compass } from 'lucide-react';
import { GalleryItem } from '../types';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'pool' | 'bedrooms' | 'views' | 'common'>('all');
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);

  const displayedItems = useMemo(() => {
    if (activeFilter === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter(it => it.category === activeFilter);
  }, [activeFilter]);

  const filterTabs = [
    { label: 'All Photos', value: 'all' },
    { label: 'Pool Deck', value: 'pool' },
    { label: 'Bedrooms', value: 'bedrooms' },
    { label: 'Lakeside Views', value: 'views' },
    { label: 'Common Areas', value: 'common' }
  ];

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedPhoto !== null) {
      const nextIdx = (selectedPhoto + 1) % displayedItems.length;
      setSelectedPhoto(nextIdx);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedPhoto !== null) {
      const prevIdx = (selectedPhoto - 1 + displayedItems.length) % displayedItems.length;
      setSelectedPhoto(prevIdx);
    }
  };

  return (
    <section id="gallery" className="py-24 bg-brand-bg relative overflow-hidden px-6">
      <div className="max-w-7xl mx-auto w-full">
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-primary block mb-3">
            Aesthetic Highlights
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter text-brand-text mb-4">
            The Lake Vibe <br />
            <span className="text-brand-secondary italic font-serif text-2xl sm:text-3xl md:text-4xl block mt-1">In Every Single Frame</span>
          </h2>
          <div className="w-12 h-0.5 bg-brand-secondary mx-auto mt-4 mb-6" />
          <p className="text-sm sm:text-base text-brand-muted font-sans">
            Glimpse the rustic allure and modern style. Move through the filters below to explore each corner of our holiday estate.
          </p>
        </div>

        {/* Filter categories */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {filterTabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => {
                setActiveFilter(tab.value as any);
                setSelectedPhoto(null);
              }}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 border cursor-pointer ${
                activeFilter === tab.value
                  ? 'bg-brand-primary text-white border-brand-primary'
                  : 'bg-brand-card hover:bg-brand-card/90 text-brand-muted border-brand-card/30'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Masonry Styled Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:auto-rows-[250px]">
          {displayedItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setSelectedPhoto(index)}
              className={`relative overflow-hidden rounded-2xl cursor-pointer group shadow border border-brand-card/50 flex flex-col justify-end p-6 ${item.aspectRatio}`}
            >
              {/* Actual placeholder image */}
              <img 
                src={item.imageSrc}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              {/* Gradient overlay lens */}
              <div
                className="absolute inset-0 opacity-20 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none"
                style={{
                  background: `linear-gradient(135deg, ${item.gradientFrom} 0%, ${item.gradientTo} 100%)`
                }}
              />

              {/* Shimmer water ripple sub-effect on pool images */}
              {item.category === 'pool' && (
                <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-40 pointer-events-none transition-opacity duration-500 animate-shimmer bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.4)_50%,transparent_100%)] bg-[length:200%_100%]" />
              )}

              {/* Glassmorphism gradient filter overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-text/90 via-brand-text/30 to-transparent opacity-90 transition-opacity duration-300" />

              {/* Icon corner on hover */}
              <div className="absolute top-4 right-4 p-2 bg-white/10 backdrop-blur-md rounded-full text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-90 group-hover:scale-100">
                <Maximize2 className="w-4 h-4" />
              </div>

              {/* Text content metadata */}
              <div className="relative z-10 text-white translate-y-2 group-hover:translate-y-0 transition-transform duration-300 text-left">
                <span className="inline-block text-[9px] uppercase font-black tracking-widest text-brand-secondary bg-brand-bg/95 px-2.5 py-1 rounded-full mb-2 border border-brand-secondary/10">
                  ✦ {item.category}
                </span>
                <h3 className="font-serif text-lg font-bold tracking-tight text-white leading-tight">
                  {item.title}
                </h3>
                <p className="text-[11px] text-white/70 font-sans tracking-wide mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 leading-none">
                  Click to inspect setting details
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto !== null && displayedItems[selectedPhoto] && (
        <div
          className="fixed inset-0 z-50 bg-brand-text/95 backdrop-blur-md flex items-center justify-center p-6"
          onClick={() => setSelectedPhoto(null)}
        >
          {/* Close button */}
          <button
            onClick={() => setSelectedPhoto(null)}
            className="absolute top-6 right-6 p-2 rounded-full bg-white/10 text-white hover:bg-white/25 transition-colors cursor-pointer"
            aria-label="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Navigation Controls */}
          <button
            onClick={handlePrev}
            className="absolute left-6 p-3 rounded-full bg-white/10 text-white hover:bg-white/25 transition-all cursor-pointer"
            aria-label="Previous photo"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Large Card Preview */}
          <div
            className="w-full max-w-4xl max-h-[80vh] rounded-3xl overflow-hidden shadow-2xl relative border border-white/10 flex flex-col md:flex-row text-left"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Aspect image visual gradient frame */}
            <div className="flex-1 min-h-[300px] md:min-h-[500px] relative flex flex-col justify-end p-8 overflow-hidden">
              <img 
                src={displayedItems[selectedPhoto].imageSrc}
                alt={displayedItems[selectedPhoto].title}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/10 pointer-events-none" />

              {/* Label details */}
              <div className="relative z-10 bg-brand-text/80 backdrop-blur border border-white/10 p-5 rounded-2xl text-white max-w-sm mt-auto shadow-sm">
                <span className="text-[10px] uppercase font-bold tracking-widest text-brand-secondary block mb-1">
                  ✦ Premium Retreat Highlight
                </span>
                <span className="font-serif text-lg font-bold block leading-tight">
                  {displayedItems[selectedPhoto].title}
                </span>
              </div>
            </div>

            {/* Description details panels */}
            <div className="w-full md:w-[320px] bg-brand-bg p-8 flex flex-col justify-between border-t md:border-t-0 md:border-l border-brand-card/50">
              <div>
                <span className="text-[10px] uppercase font-extrabold tracking-wider text-brand-primary bg-brand-primary/10 px-3 py-1 rounded-full">
                  {displayedItems[selectedPhoto].category} section
                </span>

                <h4 className="font-serif text-xl font-bold text-brand-text mt-4 mb-3">
                  Property Aesthetics
                </h4>

                <p className="text-xs sm:text-sm text-brand-muted leading-relaxed font-sans mb-6">
                  {displayedItems[selectedPhoto].category === 'pool' && 
                    "Experience your private swimming pool positioned perfectly on the edge to merge seamlessly with the misty skies of Pawna Lake. Beautifully lit at night by custom copper lanterns."}
                  {displayedItems[selectedPhoto].category === 'bedrooms' && 
                    "Our bedrooms combine air-conditioning, soft premium bedding, custom colored yellow throw pillows, and wide sliding glass balconies framing direct lake and Sahyadri morning views."}
                  {displayedItems[selectedPhoto].category === 'views' && 
                    "Settle into panoramic terraces with completely unobstructed morning horizons. Experience golden hours that paint Pawna Lake in glorious amber sunset hues."}
                  {displayedItems[selectedPhoto].category === 'common' && 
                    "Indulge in spacious high-ceiling rustic dining areas alongside cozy lounge suites, complete with DTH flat screens and complimentary JBL audio setups for ambient parties."}
                </p>

                <div className="space-y-2 border-t border-brand-card/40 pt-4">
                  <div className="flex justify-between text-xs font-bold font-sans uppercase text-brand-primary">
                    <span>Caretaker Service</span>
                    <span>Complimentary</span>
                  </div>
                  <div className="flex justify-between text-xs font-bold font-sans uppercase text-brand-primary">
                    <span>Capacity Spec</span>
                    <span>12 - 14 Guests</span>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <a
                  href="https://wa.me/919923925571?text=Hi%2C%20I%27m%20interested%20in%20booking%20The%20Lake%20Vibe%20villa%20at%20Pawna%20Lake.%20Please%20share%20availability%20and%20pricing."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center bg-brand-primary text-white text-xs font-bold uppercase tracking-wider py-3 rounded-lg hover:bg-brand-primary/95 transition-colors"
                >
                  Book This Setting Now
                </a>
              </div>
            </div>
          </div>

          <button
            onClick={handleNext}
            className="absolute right-6 p-3 rounded-full bg-white/10 text-white hover:bg-white/25 transition-all cursor-pointer"
            aria-label="Next photo"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
}
