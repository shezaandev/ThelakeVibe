import { ATTRACTIONS } from '../data';
import { Waves, Shield, Landmark, Compass, Train, Flame } from 'lucide-react';

export default function Nearby() {
  const renderIcon = (type: string) => {
    const iconClass = "w-5 h-5 text-brand-primary";
    switch (type) {
      case 'lake':
        return <Waves className={iconClass} />;
      case 'fort':
        return <Shield className={iconClass} />;
      case 'viewpoint':
        return <Compass className={iconClass} />;
      case 'fun':
        return <Flame className={iconClass} />;
      case 'station':
        return <Train className={iconClass} />;
      default:
        return <Landmark className={iconClass} />;
    }
  };

  return (
    <section className="py-24 bg-brand-card relative overflow-hidden px-6">
      <div className="max-w-7xl mx-auto w-full">
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-primary block mb-3">
            Local Explorations
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter text-brand-text mb-4">
            Scenic Sahyadri Trails, <br />
            <span className="text-brand-secondary italic font-serif text-2xl sm:text-3xl md:text-4xl block mt-1">Right on Our Doorstep</span>
          </h2>
          <div className="w-12 h-0.5 bg-brand-secondary mx-auto mt-4 mb-6" />
          <p className="text-sm sm:text-base text-brand-muted font-sans animate-fade">
            Unravel local mountain history and viewpoints. Located on Chafesar Village Road, the villa places major Lonavala attraction corridors within easy driving range.
          </p>
        </div>

        {/* Attractions Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ATTRACTIONS.map((att) => (
            <div
              key={att.name}
              className="bg-brand-bg p-5 rounded-2xl border border-brand-card/40 shadow-sm flex items-start gap-4 hover:scale-103 hover:shadow transition-all duration-300"
            >
              {/* Left icon box */}
              <div className="p-3 bg-brand-card rounded-xl border border-brand-primary/5 shadow-sm text-brand-primary flex-shrink-0">
                {renderIcon(att.iconType)}
              </div>

              {/* Right content details */}
              <div className="text-left">
                <h3 className="font-serif text-base font-bold text-brand-text mb-1 leading-tight">
                  {att.name}
                </h3>
                <div className="flex flex-wrap gap-x-2 items-center text-xs text-brand-muted font-sans mt-2">
                  <span className="font-bold text-brand-secondary">
                    {att.distance}
                  </span>
                  <span className="text-brand-muted/40">|</span>
                  <span>{att.duration}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
