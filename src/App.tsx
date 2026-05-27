import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import StatsBar from './components/StatsBar';
import Amenities from './components/Amenities';
import PoolFeature from './components/PoolFeature';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import Nearby from './components/Nearby';
import BookingSection from './components/BookingSection';
import LocationSection from './components/LocationSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-brand-bg text-brand-text font-sans antialiased overflow-x-hidden selection:bg-brand-primary selection:text-white relative">
      {/* Absolute top grid background layer */}
      <div className="absolute top-0 left-0 right-0 h-[2000px] bg-white/[0.015] bg-[radial-gradient(#C8B884_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none -z-10" />

      {/* Navigation Header */}
      <Navbar />

      {/* Main Single-Page Structure */}
      <main>
        <Hero />
        
        <About />
        
        <StatsBar />
        
        <Amenities />
        
        <PoolFeature />
        
        <Gallery />
        
        <Reviews />
        
        <Nearby />
        
        <BookingSection />
        
        <LocationSection />
      </main>

      {/* Branded Footer */}
      <Footer />
    </div>
  );
}
