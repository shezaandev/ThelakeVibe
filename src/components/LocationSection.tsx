import { MapPin, Compass, Car, Train, Clock, ArrowUpRight } from 'lucide-react';

export default function LocationSection() {
  const directions = [
    {
      title: 'Drive from Pune',
      description: 'Approximately 1 hour (45 km) via the Kamshet routes. Quiet asphalt paths leading straight to Pawna Lake.',
      icon: <Car className="w-4 h-4 text-brand-primary" />
    },
    {
      title: 'Drive from Mumbai',
      description: 'Around 2 hours (110 km) via the Mumbai-Pune Expressway, exiting at Lonavala or Kamshet for scenic village lanes.',
      icon: <Car className="w-4 h-4 text-brand-primary" />
    },
    {
      title: 'Transit via Lonavala Station',
      description: 'Located 24 km away. Direct private local taxis can be arranged straight to Chafesar Village Road.',
      icon: <Train className="w-4 h-4 text-brand-primary" />
    }
  ];

  return (
    <section id="location" className="py-24 bg-brand-bg relative overflow-hidden px-6">
      {/* Divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-secondary/30 to-transparent" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Coordinates details & Address */}
        <div className="lg:col-span-5 text-left space-y-8">
          <div className="flex items-center gap-2">
            <span className="h-[2px] w-8 bg-brand-primary rounded" />
            <span className="text-xs font-bold uppercase tracking-widest text-brand-primary font-sans">
              Estate Location
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter text-brand-text">
            On the Quiet Shores <br />
            <span className="text-brand-secondary italic font-serif text-2xl sm:text-3xl md:text-4xl block mt-1">Of Pawna Lake</span>
          </h2>

          <div className="space-y-4">
            <div className="bg-brand-card p-5 rounded-2xl border border-brand-card/40 shadow-sm flex items-start gap-4">
              <div className="p-3 bg-brand-primary text-white rounded-xl shadow-sm">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-base font-bold text-brand-text mb-1 leading-tight">
                  Official Landmark Address
                </h3>
                <p className="text-xs sm:text-sm text-brand-muted font-sans leading-relaxed">
                  The Lake Vibe Villa, Chafesar Village Road, Pawna, Lonavala, Maharashtra 410401, India.
                </p>
                <a
                  href="https://search.google.com/local/writereview?placeid=ChIJb1ItBAAD6DsRA0cfVYoQhIo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-brand-primary hover:text-brand-primary/80 font-bold uppercase tracking-widest mt-3 cursor-pointer"
                >
                  Get Route Directions <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Travel checkpoint directions cards */}
          <div className="space-y-4 pt-4 border-t border-brand-card">
            <h4 className="font-serif text-sm uppercase tracking-widest font-black text-brand-secondary mb-3">
              Route Highlights
            </h4>
            
            <div className="space-y-4">
              {directions.map((dir, idx) => (
                <div key={idx} className="flex gap-3 items-start">
                  <div className="p-1.5 bg-brand-primary/5 rounded-lg text-brand-primary mt-0.5 border border-brand-primary/10">
                    {dir.icon}
                  </div>
                  <div>
                    <h5 className="text-xs sm:text-sm font-bold font-sans text-brand-text">
                      {dir.title}
                    </h5>
                    <p className="text-[11px] sm:text-xs text-brand-muted leading-relaxed font-sans mt-0.5">
                      {dir.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Embedded Google map iframe */}
        <div className="lg:col-span-7 relative h-[400px] sm:h-[480px] rounded-3xl overflow-hidden shadow-2xl border-4 border-brand-card">
          <iframe
            src="https://maps.google.com/maps?q=the+lake+vibe&t=m&z=14&output=embed&iwloc=near"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="The Lake Vibe Villa Embedded Location Map"
            className="grayscale contrast-[1.05] brightness-95"
          ></iframe>

          {/* Floating travel distance warnings */}
          <div className="absolute bottom-6 left-6 right-6 bg-brand-bg/95 backdrop-blur shadow-xl p-4 rounded-2xl border border-brand-card flex items-center justify-between text-left gap-4 font-sans text-xs">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-brand-primary/10 text-brand-primary rounded-xl">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <span className="block font-bold text-brand-text">Prime Access corridor</span>
                <span className="block text-[11px] text-brand-muted">1 Minute walking descent to Pawna Lake</span>
              </div>
            </div>
            <span className="text-[10px] bg-brand-secondary text-white px-3 py-1 rounded font-bold uppercase tracking-widest hidden sm:inline-block">
              1-MIN WALK TO LAKE
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
