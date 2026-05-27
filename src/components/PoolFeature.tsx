import { Waves, Heart, Sparkles, HelpCircle } from 'lucide-react';

export default function PoolFeature() {
  const handleScrollToBooking = () => {
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = bookingSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-24 px-6 bg-brand-card relative overflow-hidden">
      {/* Decorative floral/nature accents */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-brand-secondary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Shimmering Water Pool Card Visual */}
        <div className="order-2 lg:order-1 lg:col-span-5 relative">
          <div className="relative overflow-hidden rounded-3xl aspect-square shadow-2xl bg-brand-pool flex flex-col justify-between p-8 border border-white/20 select-none group">
            <img 
              src="/images/pool-vista-feature.jpg"
              alt="Pool Deck Evening Ambiance Placeholder"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-brand-primary/5 pointer-events-none" />

            {/* Micro ripple light rays layout */}
            <div className="absolute inset-0 bg-white/5 opacity-40 mix-blend-overlay pointer-events-none" />

            {/* Glowing lantern string lights */}
            <div className="absolute top-0 left-0 right-0 p-4 flex justify-between pointer-events-none">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div className="w-1 h-6 bg-[#333]/40" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-300 shadow-lg shadow-yellow-500/80 animate-pulse" />
                </div>
              ))}
            </div>

            {/* Card Content Top */}
            <div className="relative z-10 pt-8">
              <span className="text-[10px] uppercase font-bold tracking-widest text-brand-bg bg-brand-primary/40 px-3 py-1 rounded-full border border-white/20 inline-block mb-3">
                ✦ Outstanding Review Highlight
              </span>
              <h3 className="font-serif text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-tight">
                “Evening time is very beautiful with all the lights and the lake view.”
              </h3>
            </div>

            {/* Card Content Bottom */}
            <div className="relative z-10 bg-brand-bg/95 p-5 rounded-2xl border border-brand-card shadow shadow-brand-text/10 flex items-center gap-4">
              <div className="p-3 bg-brand-pool text-white rounded-full">
                <Waves className="w-5 h-5 animate-pulse" />
              </div>
              <div className="text-left">
                <span className="block text-xs uppercase font-extrabold tracking-wider text-brand-pool">
                  Water Temperature
                </span>
                <span className="block text-sm font-bold text-brand-text">
                  Ambient Lake Breeze Infused
                </span>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-6 -right-6 w-full h-full rounded-3xl border-2 border-brand-pool/20 -z-10 pointer-events-none" />
        </div>

        {/* Right Column: Dynamic Narrative Content */}
        <div className="order-1 lg:order-2 lg:col-span-7 flex flex-col items-start text-left">
          <div className="flex items-center gap-2 mb-4">
            <span className="h-[2px] w-8 bg-brand-primary rounded" />
            <span className="text-xs font-bold uppercase tracking-widest text-brand-primary font-sans">
              The Hero Feature
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter text-brand-text mb-6">
            Your Private Pool.<br />
            <span className="text-brand-pool italic font-serif text-2xl sm:text-3xl md:text-4xl block mt-1">Pawna&apos;s Endless View.</span>
          </h2>

          <p className="font-sans text-base sm:text-lg text-brand-text/95 mb-6 leading-relaxed max-w-xl">
            Whether you&apos;re hosting a landmark birthday, celebrating your anniversary, or simply gathering your favourite people under one roof — the pool deck is where lifelong memories are made.
          </p>

          <p className="font-sans text-xs sm:text-sm text-brand-muted mb-8 leading-relaxed max-w-xl">
            Watch the sun dip behind Tung Fort, casting long golden reflection bars on the water. With no surrounding crowds and absolute village tranquility, you are free to unwind completely. Play your favourite acoustic tracks on the JBL sound system, step out onto the lush deck chairs, and let time fade away recursively.
          </p>

          <div className="flex flex-wrap gap-4 items-center mb-8">
            <div className="flex items-center gap-2 text-xs font-bold font-sans uppercase text-brand-primary bg-brand-primary/5 px-4 py-2 rounded-lg border border-brand-primary/10">
              <Sparkles className="w-4 h-4 text-brand-secondary" />
              <span>Complimentary JBL Speakers</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold font-sans uppercase text-brand-primary bg-brand-primary/5 px-4 py-2 rounded-lg border border-brand-primary/10">
              <Heart className="w-4 h-4 text-brand-primary" strokeWidth={3} />
              <span>Beautiful Soft Evening Lights</span>
            </div>
          </div>

          <button
            onClick={handleScrollToBooking}
            className="bg-brand-primary text-white text-xs md:text-sm font-bold uppercase tracking-wider px-8 py-4 rounded-md shadow-md hover:bg-brand-primary/95 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
          >
            Check Calendar & Availability
          </button>
        </div>
      </div>
    </section>
  );
}
