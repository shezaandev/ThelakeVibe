import { useState, useEffect } from 'react';
import { Menu, X, ExternalLink, Waves } from 'lucide-react';

interface NavbarProps {
  onOpenBookingModal?: () => void;
}

export default function Navbar({ onOpenBookingModal }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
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

  const menuItems = [
    { label: 'About', id: 'about' },
    { label: 'Amenities', id: 'amenities' },
    { label: 'Gallery', id: 'gallery' },
    { label: 'Reviews', id: 'reviews' },
    { label: 'Location', id: 'location' }
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 h-20 flex items-center ${isScrolled
          ? 'bg-brand-bg/95 backdrop-blur-md shadow-md border-b border-brand-card/30'
          : 'bg-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto w-full px-6 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2 text-left group"
          id="nav-logo"
        >
          <div className="p-2 bg-brand-primary/10 rounded-full text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-all duration-300">
            <Waves className="w-5 h-5" />
          </div>
          <div>
            <span className="font-serif text-xl md:text-2xl font-bold tracking-tight text-brand-text block line-height-none">
              The Lake Vibe
            </span>
            <span className="text-[10px] uppercase tracking-widest text-brand-muted font-sans block -mt-1">
              Private Pool Villa
            </span>
          </div>
        </button>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="text-sm font-medium tracking-wide text-brand-text hover:text-brand-primary transition-all duration-200 cursor-pointer relative py-1 group"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-primary transition-all duration-350 group-hover:w-full" />
            </button>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="https://wa.me/919923925571?text=Hi%2C%20I%27m%20interested%20in%20booking%20The%20Lake%20Vibe%20villa%20at%20Pawna%20Lake.%20Please%20share%20availability%20and%20pricing."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-brand-primary text-white text-xs md:text-sm font-semibold uppercase tracking-wider px-6 py-3 rounded-md hover:bg-brand-primary/95 transition-all duration-300 shadow-sm border border-brand-primary/10 cursor-pointer hover:shadow hover:-translate-y-0.5"
          >
            Book Now <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-brand-text hover:text-brand-primary transition-colors cursor-pointer"
          aria-label="Toggle menu"
          id="mobile-menu-toggle"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer (Overlay and Sidebar) */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300"
            onClick={() => setIsMobileMenuOpen(false)}
          />

          {/* Drawer Content */}
          <div className="relative ml-auto w-4/5 max-w-sm bg-brand-bg h-full p-8 shadow-2xl flex flex-col justify-between transition-transform duration-300 border-l border-brand-card">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-brand-card">
                <span className="font-serif text-lg font-bold text-brand-text">
                  Navigation
                </span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1 rounded-full bg-brand-card/50 text-brand-text"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex flex-col gap-6 mt-8">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="text-left text-base font-semibold tracking-wide text-brand-text hover:text-brand-primary py-2 border-b border-brand-card/40 cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4 mt-auto">
              <a
                href="https://wa.me/919923925571?text=Hi%2C%20I%27m%20interested%20in%20booking%20The%20Lake%20Vibe%20villa%20at%20Pawna%20Lake.%20Please%20share%20availability%20and%20pricing."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-brand-primary text-white text-sm font-semibold uppercase tracking-wider py-4 rounded-md text-center hover:bg-brand-primary/90 transition-all cursor-pointer"
              >
                Book Stay Direct <ExternalLink className="w-4 h-4" />
              </a>
              <div className="text-center text-xs text-brand-muted">
                📞 +91 9923925571
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
