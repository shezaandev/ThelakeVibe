import { useEffect, useState } from 'react';
import { Star, ArrowDown, Shield, Compass, Users, Waves, Play, Sparkles } from 'lucide-react';

export default function Hero() {
  const [animatedIn, setAnimatedIn] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedIn(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const handleScrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = aboutSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div
      className="relative min-h-screen flex flex-col justify-between overflow-hidden pt-20"
      style={{
        background: 'linear-gradient(160deg, #F5F0E8 0%, #EDE8DC 60%, #C8B884 100%)'
      }}
    >
      {/* 8% opacity grain noise overlay */}
      <div 
        className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-8"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto w-full px-6 md:px-12 flex-grow flex flex-col justify-center relative z-20 py-12">
        {/* Asymmetric Header Block */}
        <div className="relative w-full flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 mb-12 sm:mb-16">
          <div 
            className={`transform transition-all duration-1000 ease-out flex-1 ${
              animatedIn ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
            }`}
          >
            <span className="text-xs font-bold tracking-[0.2em] text-brand-primary uppercase font-sans bg-brand-primary/10 backdrop-blur-sm px-4 py-1.5 rounded-full border border-brand-primary/10 inline-block mb-6">
              ✦ The Ultimate Lakeside Sanctuary
            </span>
            
            <h1 className="font-serif italic text-6xl sm:text-7xl md:text-[110px] lg:text-[140px] leading-[0.85] tracking-tighter text-brand-primary select-none text-left">
              Wake up <br />
              <span className="md:ml-24 not-italic font-bold text-brand-primary block mt-2 sm:mt-0">
                to the Lake
              </span>
            </h1>
          </div>

          {/* Right Aligned Muted Description & Rating Badge */}
          <div 
            className={`lg:max-w-[400px] flex flex-col items-start lg:items-end lg:text-right mt-6 lg:mt-16 transform transition-all duration-1000 ease-out delay-200 ${
              animatedIn ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
            }`}
          >
            <div className="bg-brand-secondary text-white px-4 py-1.5 text-[10px] uppercase tracking-[0.2em] font-bold rounded-lg shadow-sm mb-4 inline-flex items-center gap-1.5 self-start lg:self-end">
              <Star className="w-3 h-3 fill-white" /> 4.8 ★ Google Rated
            </div>
            <p className="text-sm sm:text-base text-brand-muted leading-relaxed font-sans font-medium">
              A private 3 BHK luxury pool villa on the scenic shores of Pawna Lake, Lonavala. Built for group weekend getaways, cozy sunset soirées, and unhurried country living.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 self-start lg:self-end">
              <a
                href="https://wa.me/919923925571?text=Hi%2C%20I%27m%20interested%20in%20booking%20The%20Lake%20Vibe%20villa%20at%20Pawna%20Lake.%20Please%20share%20availability%20and%20pricing."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-brand-primary text-white text-xs font-bold uppercase tracking-widest px-6 py-3.5 rounded-full shadow-md hover:bg-brand-primary/95 hover:-translate-y-0.5 transition-all duration-300"
              >
                Book Your Stay
              </a>
              <button
                onClick={handleScrollToAbout}
                className="bg-[#EDE8DC] text-brand-text border border-brand-primary/10 text-xs font-bold uppercase tracking-widest px-6 py-3.5 rounded-full hover:bg-brand-primary/5 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              >
                Explore Details
              </button>
            </div>
          </div>
        </div>

        {/* Bento Grid Features Layout replacing typical cards */}
        <div 
          className={`grid grid-cols-1 md:grid-cols-12 gap-6 w-full transform transition-all duration-1000 ease-out delay-300 ${
            animatedIn ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
          }`}
        >
          {/* Main Visual Block */}
          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="relative bg-brand-card rounded-2xl overflow-hidden group min-h-[180px] flex flex-col justify-end p-6 border border-brand-primary/5 shadow-sm">
              <img 
                src="/images/hero-pool-bento.jpg"
                alt="Signature Private Infinite Pool Placeholder"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-brand-primary/10 pointer-events-none" />
              <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-30 pointer-events-none transition-opacity duration-500 animate-shimmer bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.4)_50%,transparent_100%)] bg-[length:200%_100%]" />
              <div className="relative z-10 text-white text-left">
                <p className="text-[10px] uppercase tracking-[0.15em] opacity-80 mb-1">Signature Feature</p>
                <h3 className="font-serif text-2xl font-bold leading-tight flex items-center gap-2">
                  <Waves className="w-5 h-5" /> Private Infinite Pool
                </h3>
              </div>
            </div>

            {/* Features spec info block */}
            <div className="bg-brand-primary rounded-2xl p-6 flex flex-col justify-between text-white shadow-md text-left">
              <div className="grid grid-cols-2 gap-y-4 gap-x-2">
                <div>
                  <p className="text-[9px] uppercase tracking-[0.1em] opacity-60 mb-0.5">VILLA SPEC</p>
                  <p className="text-lg font-serif font-black text-brand-bg">3 AC BHKs</p>
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-[0.1em] opacity-60 mb-0.5">CAPACITY</p>
                  <p className="text-lg font-serif font-black text-brand-bg">Up to 14 Guests</p>
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-[0.1em] opacity-60 mb-0.5">LOCATION</p>
                  <p className="text-base font-serif font-bold text-brand-bg">Pawna Lakefront</p>
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-[0.1em] opacity-60 mb-0.5">CORRIDOR</p>
                  <p className="text-base font-serif font-bold text-brand-bg">2 hrs Mumbai</p>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-4 pt-4 border-t border-white/10">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-[9px] uppercase tracking-widest text-[#FFF]/80 font-bold">
                  Direct Discount: 5%–30% Off StayFlexi
                </span>
              </div>
            </div>
          </div>

          {/* Quick Perks Side Panel */}
          <div className="md:col-span-4 bg-brand-card rounded-2xl p-6 border border-brand-primary/10 flex flex-col justify-between shadow-sm text-left">
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.15em] font-extrabold text-brand-secondary mb-4 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> GUEST AMBIANCE HIGHLIGHTS
              </h4>
              <div className="space-y-4">
                <div className="border-b border-brand-primary/5 pb-3">
                  <p className="text-xs italic leading-relaxed text-brand-text mb-1">
                    &ldquo;JBL Speakers, fully functional kitchen and sunset pool views... evening lights look magic.&rdquo;
                  </p>
                  <p className="text-[9px] uppercase font-bold text-brand-muted">— Ritu Tiwari, Verified Guest</p>
                </div>
                <div>
                  <p className="text-xs italic leading-relaxed text-brand-text mb-1">
                    &ldquo;Mesmerizing property... perfect for special group gatherings.&rdquo;
                  </p>
                  <p className="text-[9px] uppercase font-bold text-brand-muted">— Gautam Jagasia, Verified Guest</p>
                </div>
              </div>
            </div>
            
            <div className="pt-4 mt-4 border-t border-brand-primary/5">
              <div className="flex flex-wrap gap-1.5">
                <span className="px-2 py-1 bg-white text-[9px] uppercase tracking-wider rounded-md border border-brand-primary/10 text-brand-primary font-bold">JBL Sound</span>
                <span className="px-2 py-1 bg-white text-[9px] uppercase tracking-wider rounded-md border border-brand-primary/10 text-brand-primary font-bold">Pet Friendly</span>
                <span className="px-2 py-1 bg-white text-[9px] uppercase tracking-wider rounded-md border border-brand-primary/10 text-brand-primary font-bold">Free Wi-Fi</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave SVG separator */}
      <div className="relative w-full overflow-hidden leading-none z-10">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block w-full h-[50px] md:h-[90px] fill-brand-bg animate-wave-flow"
        >
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,57.12,18.3,90.13,26.33,178.6,47.83,257.69,63.15,321.39,56.44Z"></path>
        </svg>
        <button
          onClick={handleScrollToAbout}
          className="absolute bottom-2 left-1/2 -translate-x-1/2 p-2 rounded-full bg-brand-bg shadow border border-brand-card text-brand-primary animate-bounce-slow cursor-pointer z-35"
          aria-label="Scroll down"
        >
          <ArrowDown className="w-5 h-5" />
        </button>
      </div>

      <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

