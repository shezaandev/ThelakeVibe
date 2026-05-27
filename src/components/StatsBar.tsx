import { Star, Home, Users, Compass, Waves } from 'lucide-react';

export default function StatsBar() {
  const stats = [
    { number: '3', label: 'AC Bedrooms', subtitle: 'All Lake Facing', icon: <Home className="w-5 h-5 text-brand-secondary" /> },
    { number: '3', label: 'Modern Baths', subtitle: 'Geysers & Bathtubs', icon: <Compass className="w-5 h-5 text-brand-secondary" /> },
    { number: '14', label: 'Max Guests', subtitle: 'Perfect for Groups', icon: <Users className="w-5 h-5 text-brand-secondary" /> },
    { number: '4.8★', label: 'Google Rating', subtitle: '15+ Guest Reviews', icon: <Star className="w-5 h-5 text-brand-secondary" /> },
    { number: '1 Min', label: 'To Pawna Lake', subtitle: 'Direct Access', icon: <Waves className="w-5 h-5 text-brand-secondary" /> }
  ];

  return (
    <div className="bg-brand-primary text-white py-12 px-6 shadow-xl relative overflow-hidden">
      {/* Background graphic motif */}
      <div className="absolute inset-0 bg-white/[0.02] bg-[radial-gradient(#F5F0E8_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full">
        {/* Horizontal scroll container on mobile, flex grid on desktop */}
        <div className="flex overflow-x-auto md:overflow-x-visible scrollbar-none gap-8 md:gap-4 justify-between items-center pb-4 md:pb-0 select-none snap-x">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="flex-shrink-0 w-[180px] md:w-auto text-center md:flex-1 transition-all duration-300 hover:scale-105 snap-center"
            >
              <div className="flex justify-center mb-2 text-brand-secondary/40">
                <div className="p-2 rounded-full bg-white/5 border border-white/10">
                  {stat.icon}
                </div>
              </div>
              <span className="block font-serif text-3xl md:text-4xl lg:text-5xl font-black text-brand-bg tracking-tight mb-1">
                {stat.number}
              </span>
              <span className="block text-[11px] md:text-xs font-bold uppercase tracking-widest text-[#FFF]/90 font-sans">
                {stat.label}
              </span>
              <span className="block text-[10px] text-brand-bg/60 font-sans mt-0.5">
                {stat.subtitle}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
