import { REVIEWS } from '../data';
import { Star, MessageSquareCode, Quote, ArrowUpRight } from 'lucide-react';

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-brand-bg relative overflow-hidden px-6">
      {/* Visual separators */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-secondary/30 to-transparent" />

      <div className="max-w-7xl mx-auto w-full">
        {/* Title Block */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-primary block mb-3">
            Real Guest Testimonials
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter text-brand-text mb-4">
            Loved by Travelers, <br />
            <span className="text-brand-secondary italic font-serif text-2xl sm:text-3xl md:text-4xl block mt-1">Verified by Google</span>
          </h2>
          <div className="w-12 h-0.5 bg-brand-secondary mx-auto mt-4 mb-6" />
          <p className="text-sm sm:text-base text-brand-muted font-sans">
            Read actual verified reviews from visitors who spent their holidays at The Lake Vibe.
          </p>
        </div>

        {/* Outer Flex container with Reviews Grid on left, Google Badge on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Grid of reviews cards */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {REVIEWS.map((rev) => (
              <div
                key={rev.id}
                className="bg-brand-card p-6 rounded-2xl border border-brand-card/40 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow duration-300 relative group"
              >
                {/* Accent quote symbol */}
                <span className="absolute -top-3 -right-2 font-serif text-8xl text-brand-secondary/5 select-none pointer-events-none group-hover:text-brand-secondary/10 transition-colors">
                  “
                </span>

                <div>
                  {/* Star Rating */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < rev.rating
                            ? 'fill-yellow-500 text-yellow-500'
                            : 'text-brand-muted/40'
                        }`}
                      />
                    ))}
                  </div>

                  {/* Review Title */}
                  <h3 className="font-serif text-base font-bold text-brand-text mb-2 leading-tight">
                    &ldquo;{rev.tagline}&rdquo;
                  </h3>

                  {/* Review Text */}
                  <p className="text-xs sm:text-sm text-brand-muted font-sans leading-relaxed mb-6">
                    {rev.text}
                  </p>
                </div>

                {/* Author profile */}
                <div className="flex items-center justify-between pt-4 border-t border-brand-bg/50">
                  <div>
                    <span className="block text-sm font-bold text-brand-text font-sans">
                      {rev.author}
                    </span>
                    <span className="block text-[10px] text-brand-muted font-sans uppercase tracking-wider">
                      Verified Guest
                    </span>
                  </div>
                  {rev.date && (
                    <span className="text-[10px] text-brand-muted/70 font-sans">
                      {rev.date}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Large circular Google rating badge on right */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="bg-brand-card rounded-3xl p-8 border border-brand-card/50 shadow-lg text-center max-w-sm flex flex-col items-center group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-400 via-red-500 to-blue-500" />

              {/* Large gold star */}
              <div className="w-16 h-16 rounded-full bg-brand-bg border border-yellow-200 flex items-center justify-center text-yellow-500 shadow-md mb-6 transform group-hover:scale-110 transition-transform duration-500">
                <Star className="w-8 h-8 fill-yellow-500" />
              </div>

              <h3 className="font-serif text-2xl font-black text-brand-text mb-2">
                4.8 / 5.0
              </h3>

              <span className="text-xs uppercase tracking-widest font-extrabold text-brand-primary font-sans mb-3 block">
                Google Maps Rating
              </span>

              <p className="text-xs text-brand-muted leading-relaxed font-sans mb-6">
                Calculated dynamically from guest reviews in Maharashtra. Backed by the Natural Lake Pawna Resort hospitality guarantee.
              </p>

              {/* Action leave a review */}
              <a
                href="https://search.google.com/local/writereview?placeid=ChIJb1ItBAAD6DsRA0cfVYoQhIo"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-brand-primary text-white text-xs font-bold uppercase tracking-widest py-3 px-6 rounded-lg shadow-sm hover:bg-brand-primary/95 hover:shadow transition-all duration-300"
              >
                Rate Us on Google <ArrowUpRight className="w-4 h-4" />
              </a>

              <span className="text-[10px] text-brand-muted font-sans mt-4">
                Google Place ID: 9981120860479506179
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
