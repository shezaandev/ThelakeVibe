import { useEffect, useRef, useState } from 'react';
import { MapPin, Shield, Calendar, Heart, Waves, Sunset } from 'lucide-react';

export default function About() {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (domRef.current) {
      observer.observe(domRef.current);
    }
    return () => {
      if (domRef.current) observer.disconnect();
    };
  }, []);

  return (
    <section
      id="about"
      ref={domRef}
      className="py-24 px-6 max-w-7xl mx-auto w-full relative overflow-hidden"
    >
      <div
        className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center transition-all duration-1000 transform ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'
        }`}
      >
        {/* Left Column: Story & Details */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          <div className="flex items-center gap-2 mb-4">
            <span className="h-[2px] w-8 bg-brand-primary rounded" />
            <span className="text-xs font-bold uppercase tracking-widest text-brand-primary font-sans">
              Welcome to Lakeside Tranquility
            </span>
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter text-brand-text mb-6 leading-none">
            Where the Village <br />
            <span className="text-brand-secondary italic font-serif text-3xl sm:text-4xl md:text-5xl block mt-2">
              Meets the Majestic View
            </span>
          </h2>

          <div className="space-y-6 text-brand-muted font-sans text-base leading-relaxed max-w-xl">
            <p className="font-medium text-brand-text text-lg">
              The villa combines the rustic allure of a cozy village retreat with high-comfort, stylish modern interiors.
            </p>
            <p>
              Nestled directly on the tranquil shores of Pawna Lake near Lonavala, every room frames the majestic Alpine Sahyadri backdrop. Wake up to misty blue horizons, feel the cool mountain breeze, and step straight down to the shoreline in under 60 seconds.
            </p>
            <p>
              Whether it&apos;s your morning espresso by your private sparkling pool, endless afternoon laughs on the lakefront, or late-night barbecues with ambient lights — this property is custom-built for absolute relaxation.
            </p>
          </div>

          {/* Address Pill */}
          <div className="mt-8 p-1.5 pr-6 bg-brand-card hover:bg-brand-card/85 transition-all duration-300 rounded-full flex items-center gap-3 border border-brand-primary/10 shadow-sm">
            <div className="p-2.5 bg-brand-primary text-white rounded-full">
              <MapPin className="w-4 h-4" />
            </div>
            <div className="text-left">
              <span className="block text-xs uppercase font-extrabold tracking-wider text-brand-primary">
                Lonavala Getaway
              </span>
              <span className="block text-sm font-semibold text-brand-text font-sans">
                Chafesar Village Road, Pawna, MH 410401
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Beautiful Layered Interactive Placeholder */}
        <div className="lg:col-span-5 relative mt-8 lg:mt-0">
          {/* Main vertical layout card with elegant visual gradient styling resembling Pawna */}
          <div className="relative rounded-2xl overflow-hidden aspect-[3/4] shadow-2xl bg-brand-card border border-brand-card/50 flex flex-col justify-end p-8 group">
            <img 
              src="/images/about-villa-layout.jpg"
              alt="Villa Lakeside Vista Placeholder"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-brand-primary/5 pointer-events-none" />

            {/* Floating glass overlay label */}
            <div className="absolute top-6 left-6 right-6 bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 text-white">
              <span className="block text-[10px] uppercase font-bold tracking-widest text-[#FFF]/80 mb-1">
                Lakeside Gateway corridor
              </span>
              <span className="block text-sm font-serif font-bold italic">
                ~2 Hours from Mumbai · ~1 Hour from Pune
              </span>
            </div>

            {/* Content box at bottom */}
            <div className="relative z-10 text-brand-text bg-brand-bg/95 backdrop-blur shadow-lg p-6 rounded-xl border border-brand-card">
              <h3 className="font-serif text-lg font-bold text-brand-primary mb-2 flex items-center gap-2">
                <Sunset className="w-5 h-5 text-brand-secondary" />
                Scenic sahya backdrop
              </h3>
              <p className="text-xs text-brand-muted leading-relaxed font-sans font-medium">
                Our premium property features uninterrupted, floor-to-ceiling vistas of Pawna Lake. Built to accommodate up to 14 guests comfortably with dedicated caretakers.
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-brand-card/40 pt-3 text-[11px] font-bold text-brand-primary/80 uppercase tracking-wider">
                <span>✦ Private property</span>
                <span>✦ Pet friendly</span>
              </div>
            </div>
          </div>

          {/* Overlapping back accent card */}
          <div className="absolute -top-6 -left-6 w-full h-full rounded-2xl border-2 border-dashed border-brand-secondary/30 -z-10 pointer-events-none" />

          {/* Small floating badge */}
          <div className="absolute -bottom-4 -left-4 bg-brand-secondary text-white font-sans text-xs font-bold py-3 px-5 rounded-lg shadow-lg rotate-3 flex items-center gap-2">
            <Heart className="w-4 h-4 fill-white" />
            <span>1-Min to Water</span>
          </div>
        </div>
      </div>
    </section>
  );
}
