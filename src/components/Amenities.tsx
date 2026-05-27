import { useState, useMemo } from 'react';
import { AMENITIES } from '../data';
import { 
  Waves, 
  Home, 
  Music, 
  Utensils, 
  Wifi, 
  Heart, 
  Sparkles, 
  Car, 
  Coffee, 
  Zap, 
  UserCheck,
  CheckCircle2
} from 'lucide-react';

export default function Amenities() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'core' | 'comfort' | 'leisure'>('all');

  const filteredAmenities = useMemo(() => {
    if (selectedCategory === 'all') return AMENITIES;
    return AMENITIES.filter(am => am.category === selectedCategory);
  }, [selectedCategory]);

  const renderIcon = (id: string) => {
    const iconClass = "w-6 h-6 text-brand-primary group-hover:text-brand-secondary transition-colors duration-300";
    switch (id) {
      case 'pool':
        return <Waves className={iconClass} />;
      case 'bedrooms':
        return <Home className={iconClass} />;
      case 'jbl':
        return <Music className={iconClass} />;
      case 'kitchen':
        return <Utensils className={iconClass} />;
      case 'wifi':
        return <Wifi className={iconClass} />;
      case 'pets':
        return <Heart className={iconClass} />;
      case 'lights':
        return <Sparkles className={iconClass} />;
      case 'resort':
        return <CheckCircle2 className={iconClass} />;
      case 'parking':
        return <Car className={iconClass} />;
      case 'meals':
        return <Coffee className={iconClass} />;
      case 'backup':
        return <Zap className={iconClass} />;
      case 'caretaker':
        return <UserCheck className={iconClass} />;
      default:
        return <Sparkles className={iconClass} />;
    }
  };

  const categories = [
    { label: 'All Offerings', value: 'all' },
    { label: 'Core Essentials', value: 'core' },
    { label: 'Comfort & Service', value: 'comfort' },
    { label: 'Leisure & Ambiance', value: 'leisure' }
  ];

  return (
    <section id="amenities" className="py-24 bg-brand-bg relative overflow-hidden">
      {/* Visual top accent border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-secondary/30 to-transparent" />

      <div className="max-w-7xl mx-auto w-full px-6">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-primary block mb-3">
            Your Premium Retreat
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter text-brand-text mb-4">
            Everything You Need, <br />
            <span className="text-brand-secondary italic font-serif text-2xl sm:text-3xl md:text-4xl block mt-1">Nothing You Don&apos;t</span>
          </h2>
          <div className="w-12 h-0.5 bg-brand-secondary mx-auto mt-4 mb-6" />
          <p className="text-sm sm:text-base text-brand-muted font-sans">
            Curated to provide absolute peace of mind while placing you in perfect alignment with Pawna Lake&apos;s natural elements.
          </p>
        </div>

        {/* Filter Categories */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value as any)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 border cursor-pointer ${
                selectedCategory === cat.value
                  ? 'bg-brand-primary text-white border-brand-primary shadow-sm'
                  : 'bg-brand-card hover:bg-brand-card/90 text-brand-muted border-brand-card/40 hover:text-brand-text'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* 4-column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredAmenities.map((am) => (
            <div
              key={am.id}
              className="group bg-brand-card hover:bg-brand-card/90 p-6 rounded-xl border border-brand-card/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-brand-primary/30 flex flex-col justify-between"
            >
              <div>
                {/* Icon Circle */}
                <div className="w-12 h-12 rounded-lg bg-brand-bg/90 shadow-sm border border-brand-primary/5 flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-105 group-hover:shadow group-hover:bg-brand-primary/10">
                  {renderIcon(am.id)}
                </div>

                <h3 className="font-serif text-base sm:text-lg font-bold text-brand-text mb-2 transition-colors duration-300 group-hover:text-brand-primary">
                  {am.title}
                </h3>
                <p className="text-xs sm:text-sm text-brand-muted leading-relaxed font-sans font-medium">
                  {am.description}
                </p>
              </div>

              {/* Accent check pill */}
              <div className="mt-4 flex items-center justify-end text-[9px] uppercase tracking-widest font-extrabold text-brand-secondary/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                ✦ {am.category}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
