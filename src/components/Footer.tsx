import { Facebook, Instagram, Phone, Mail, Waves, Heart } from 'lucide-react';

export default function Footer() {
  const handleScrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-brand-primary text-white pt-20 pb-12 px-6 relative overflow-hidden">
      {/* Wave graphical spacer */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-secondary/30 to-transparent" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-white/10 pb-16">
        {/* Brand Column */}
        <div className="md:col-span-4 space-y-4 text-left">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 group text-left cursor-pointer"
          >
            <div className="p-2 bg-white/10 rounded-full text-brand-secondary group-hover:bg-brand-secondary group-hover:text-brand-text transition-colors">
              <Waves className="w-5 h-5" />
            </div>
            <div>
              <span className="font-serif text-xl md:text-2xl font-bold tracking-tight text-brand-bg block">
                The Lake Vibe
              </span>
              <span className="text-[10px] uppercase tracking-widest text-[#FFF]/50 font-sans block -mt-1">
                A Lake Vibe Villa Luxury Sanctuary
              </span>
            </div>
          </button>
          <p className="text-xs sm:text-sm text-[#FFF]/60 leading-relaxed font-sans max-w-sm">
            Experience absolute tranquility in a private 3 BHK villa with a pool overlooking the pristine waters of Pawna Lake. Under the official management of Natural Lake Pawna Resort.
          </p>

          {/* Socials */}
          <div className="flex items-center gap-3 pt-2">
            <a
              href="https://www.instagram.com/naturallakepawna/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-white/5 hover:bg-brand-secondary hover:text-brand-primary rounded-full transition-colors"
              aria-label="Instagram Page link"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://www.facebook.com/naturallakepawna/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-white/5 hover:bg-brand-secondary hover:text-brand-primary rounded-full transition-colors"
              aria-label="Facebook Page link"
            >
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Sitemap Anchor Links */}
        <div className="md:col-span-3 text-left">
          <h4 className="font-serif text-sm uppercase tracking-widest font-black text-brand-secondary mb-4">
            Quick Navigation
          </h4>
          <div className="flex flex-col gap-2.5 text-xs sm:text-sm text-[#FFF]/75 font-sans">
            <button
              onClick={() => handleScrollToSection('about')}
              className="text-left hover:text-brand-secondary transition-colors cursor-pointer"
            >
              About Villa
            </button>
            <button
              onClick={() => handleScrollToSection('amenities')}
              className="text-left hover:text-brand-secondary transition-colors cursor-pointer"
            >
              Luxury Amenities
            </button>
            <button
              onClick={() => handleScrollToSection('gallery')}
              className="text-left hover:text-brand-secondary transition-colors cursor-pointer"
            >
              Aesthetic Gallery
            </button>
            <button
              onClick={() => handleScrollToSection('reviews')}
              className="text-left hover:text-brand-secondary transition-colors cursor-pointer"
            >
              Guest Testimonials
            </button>
            <button
              onClick={() => handleScrollToSection('location')}
              className="text-left hover:text-brand-secondary transition-colors cursor-pointer"
            >
              Map & Coordinate Routes
            </button>
          </div>
        </div>

        {/* Contacts column */}
        <div className="md:col-span-5 text-left space-y-4">
          <h4 className="font-serif text-sm uppercase tracking-widest font-black text-brand-secondary mb-4">
            Authorized Help Desk
          </h4>

          <div className="space-y-3.5 text-xs sm:text-sm text-[#FFF]/80 font-sans">
            <div className="flex gap-3 items-center">
              <Phone className="w-4 h-4 text-brand-secondary" />
              <div>
                <span className="block text-[10px] uppercase text-[#FFF]/55">Stay Bookings</span>
                <a href="tel:+917291013003" className="hover:text-brand-secondary font-bold">
                  +91 72910 13003
                </a>
              </div>
            </div>

            <div className="flex gap-3 items-center">
              <Mail className="w-4 h-4 text-brand-secondary" />
              <div>
                <span className="block text-[10px] uppercase text-[#FFF]/55">Enquiry mail</span>
                <a href="mailto:booking@thelakevibevilla.in" className="hover:text-brand-secondary font-bold">
                  booking@thelakevibevilla.com
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-white/5 space-y-2 text-xs">
            <span className="block uppercase tracking-wider text-[10px] text-brand-secondary">
              Associated Properties
            </span>
            <div className="flex flex-wrap gap-x-4 gap-y-2 font-serif font-semibold italic text-[#FFF]/70">
              <span className="hover:text-brand-secondary font-sans font-medium text-xs not-italic">
                Adjacent Natural Lake Pawna Resort (Complimentary Access Included)
              </span>
              <span className="text-white/20">|</span>
              <span className="hover:text-brand-secondary cursor-pointer" title="Our premium companion villa">
                The Lake Therapy Villa
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Copy Section */}
      <div className="max-w-7xl mx-auto w-full pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-[#FFF]/50 font-sans gap-4">
        <span>
          &copy; {new Date().getFullYear()} The Lake Vibe Private Pool Villa. All rights reserved.
        </span>
        <div className="flex items-center gap-1.5">
          <span>A premium lakeside retreat crafted for unforgettable stays. Built with</span>
          <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400" />
          <span>incorporation.</span>
        </div>
      </div>
    </footer>
  );
}
