import { useState, useMemo } from 'react';
import { 
  Calendar, 
  Users, 
  ChefHat, 
  Sparkles, 
  AlertCircle, 
  ChevronDown, 
  ChevronUp, 
  Check, 
  ShieldCheck, 
  ArrowRight,
  Sparkle
} from 'lucide-react';

export default function BookingSection() {
  // Calculator State
  const [nights, setNights] = useState<number>(1);
  const [guests, setGuests] = useState<number>(8);
  const [dayType, setDayType] = useState<'weekday' | 'weekend'>('weekday');
  const [mealPlan, setMealPlan] = useState<'none' | 'veg' | 'nonveg'>('none');
  const [hasPet, setHasPet] = useState<boolean>(false);

  // Accordion status
  const [isCancellationOpen, setIsCancellationOpen] = useState(false);
  const [isHouseRulesOpen, setIsHouseRulesOpen] = useState(false);

  // Fee Calculations
  const calculations = useMemo(() => {
    const baseRatePerNight = dayType === 'weekday' ? 14999 : 21999;
    
    // Extra guest charges above 8 guests: ₹1500 per extra guest per night
    const extraGuests = Math.max(0, guests - 8);
    const extraGuestCharge = extraGuests * 1500 * nights;
    
    const roomSubtotal = (baseRatePerNight * nights) + extraGuestCharge;
    
    // Direct booking discount (variable based on number of nights to encourage longer stays!)
    const discountPercentage = nights === 1 ? 10 : nights <= 3 ? 15 : 20; 
    const directDiscount = Math.round(roomSubtotal * (discountPercentage / 100));

    // Meals package charges: Veg (1200/guest/day), NonVeg (1500/guest/day)
    let mealCharge = 0;
    if (mealPlan === 'veg') {
      mealCharge = 1200 * guests * nights;
    } else if (mealPlan === 'nonveg') {
      mealCharge = 1500 * guests * nights;
    }

    const refundablePetDeposit = hasPet ? 2000 : 0;
    
    const totalEstimate = roomSubtotal - directDiscount + mealCharge;

    return {
      baseRatePerNight,
      extraGuestCharge,
      roomSubtotal,
      discountPercentage,
      directDiscount,
      mealCharge,
      refundablePetDeposit,
      totalEstimate
    };
  }, [nights, guests, dayType, mealPlan, hasPet]);

  const rulesList = [
    'Check-in: 1:00 PM | Check-out: 10:00 AM',
    'Up to 14 guests maximum capacity (3 AC Bedrooms)',
    'Unmarried couple groups welcome with valid photo IDs',
    'IDs accepted: Aadhaar, Passport, Driving License (No PAN cards)',
    'Pet-friendly: ₹2,000 fully refundable security deposit at check-in',
    'Gala catering & outdoor BBQ available upon advance notice',
    'Alcohol permitted (guests should carry state-approved permits/licenses)'
  ];

  return (
    <section id="booking" className="py-24 bg-brand-bg relative overflow-hidden px-6">
      {/* Decorative gradient accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-brand-secondary/5 rounded-full blur-[140px] -z-10" />

      <div className="max-w-7xl mx-auto w-full">
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-primary block mb-3">
            Reservations Engine
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter text-brand-text mb-4">
            Plan Your Getaway <br />
            <span className="text-brand-secondary italic font-serif text-2xl sm:text-3xl md:text-4xl block mt-1">With Direct Booking Discounts</span>
          </h2>
          <div className="w-12 h-0.5 bg-brand-secondary mx-auto mt-4 mb-6" />
          <p className="text-sm sm:text-base text-brand-muted font-sans animate-fade">
            Skip aggregate booking channel markup commissions. Reserve directly through StayFlexi to secure an immediate 5% to 30% discount on standard pricing.
          </p>
        </div>

        {/* 2-Column Booking Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start text-left">
          {/* Left Column: Booking checklist and calculator input triggers */}
          <div className="lg:col-span-7 space-y-8">
            {/* Direct Booking advantages highlights badge */}
            <div className="bg-brand-primary/5 p-6 rounded-2xl border border-brand-primary/10 flex items-start gap-4">
              <div className="p-3 bg-brand-primary text-white rounded-full flex-shrink-0">
                <Sparkle className="w-5 h-5 animate-spin" style={{ animationDuration: '6s' }} />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-brand-primary mb-1">
                  Private Stay Perks Included
                </h3>
                <p className="text-xs sm:text-sm text-brand-muted font-sans leading-relaxed">
                  Every direct booking automatically includes complimentary high-speed Wi-Fi, full access to the natural resort adjacent to us, and caretaker support.
                </p>
              </div>
            </div>

            {/* Price Estimate Calculator Form */}
            <div className="bg-brand-card p-6 md:p-8 rounded-3xl border border-brand-card/40 shadow-sm space-y-6">
              <h3 className="font-serif text-xl font-bold text-brand-text border-b border-brand-bg pb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-brand-secondary" />
                Stay Cost Estimator
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Number of Nights */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-brand-muted mb-2 font-sans">
                    Nights count ({nights} night{nights > 1 ? 's' : ''})
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="7"
                    value={nights}
                    onChange={(e) => setNights(Number(e.target.value))}
                    className="w-full h-1.5 bg-brand-bg rounded-lg appearance-none cursor-pointer accent-brand-primary"
                  />
                  <div className="flex justify-between text-[11px] text-brand-muted/70 mt-1.5">
                    <span>1 Night</span>
                    <span>3 Nights</span>
                    <span>7 Nights</span>
                  </div>
                </div>

                {/* Number of Guests */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-brand-muted mb-2 font-sans">
                    Number of Guests ({guests} persons)
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="14"
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full h-1.5 bg-brand-bg rounded-lg appearance-none cursor-pointer accent-brand-primary"
                  />
                  <div className="flex justify-between text-[11px] text-brand-muted/70 mt-1.5">
                    <span>1 Guest</span>
                    <span>8 Guests (Base)</span>
                    <span>14 Max Capacity</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Weekday vs Weekend */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-brand-muted mb-2 font-sans">
                    Date bracket
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setDayType('weekday')}
                      className={`py-2 px-3 text-xs font-bold rounded-lg uppercase tracking-wider border cursor-pointer transition-colors ${
                        dayType === 'weekday'
                          ? 'bg-brand-primary text-white border-brand-primary'
                          : 'bg-brand-bg text-brand-muted border-brand-card hover:bg-brand-bg/90'
                      }`}
                    >
                      Weekday
                    </button>
                    <button
                      onClick={() => setDayType('weekend')}
                      className={`py-2 px-3 text-xs font-bold rounded-lg uppercase tracking-wider border cursor-pointer transition-colors ${
                        dayType === 'weekend'
                          ? 'bg-brand-primary text-white border-brand-primary'
                          : 'bg-brand-bg text-brand-muted border-brand-card hover:bg-brand-bg/90'
                      }`}
                    >
                      Weekend
                    </button>
                  </div>
                </div>

                {/* Meals Preference */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-brand-muted mb-2 font-sans">
                    Meal Packages (Optional)
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    <button
                      onClick={() => setMealPlan('none')}
                      className={`py-2 px-2 text-[10px] font-bold rounded-lg uppercase tracking-wider border cursor-pointer ${
                        mealPlan === 'none'
                          ? 'bg-brand-primary text-white border-brand-primary'
                          : 'bg-brand-bg text-brand-muted border-brand-card hover:bg-[#EAE5D7]'
                      }`}
                    >
                      None
                    </button>
                    <button
                      onClick={() => setMealPlan('veg')}
                      className={`py-2 px-2 text-[10px] font-bold rounded-lg uppercase tracking-wider border cursor-pointer ${
                        mealPlan === 'veg'
                          ? 'bg-brand-primary text-white border-brand-primary'
                          : 'bg-brand-bg text-brand-muted border-brand-card hover:bg-[#EAE5D7]'
                      }`}
                    >
                      Veg Pack
                    </button>
                    <button
                      onClick={() => setMealPlan('nonveg')}
                      className={`py-2 px-2 text-[10px] font-bold rounded-lg uppercase tracking-wider border cursor-pointer ${
                        mealPlan === 'nonveg'
                          ? 'bg-brand-primary text-white border-brand-primary'
                          : 'bg-brand-bg text-brand-muted border-brand-card hover:bg-[#EAE5D7]'
                      }`}
                    >
                      Non-Veg
                    </button>
                  </div>
                </div>
              </div>

              {/* Pets Toggle */}
              <div className="pt-4 border-t border-brand-bg/50 flex items-center justify-between">
                <div className="text-left">
                  <span className="block text-xs font-bold uppercase text-brand-text font-sans">
                    Hosting furry pets?
                  </span>
                  <span className="block text-[11px] text-brand-muted">
                    Refundable deposit of ₹2,000 collected at check-in
                  </span>
                </div>
                <button
                  onClick={() => setHasPet(!hasPet)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 pointer-events-auto cursor-pointer ${
                    hasPet ? 'bg-brand-primary' : 'bg-brand-bg border border-brand-text/10'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 ${
                      hasPet ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Check-In and Booking Rules Checklist */}
            <div className="space-y-4">
              <h4 className="font-serif text-lg font-bold text-brand-text">
                Know Before You Book
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {rulesList.map((rule, idx) => (
                  <div key={idx} className="flex gap-2 items-start text-xs sm:text-sm text-brand-muted">
                    <Check className="w-4 h-4 text-brand-primary flex-shrink-0 mt-0.5" strokeWidth={3} />
                    <span>{rule}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: High contrast direct checkout card & accordions */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-brand-primary text-white p-8 rounded-3xl shadow-xl relative overflow-hidden flex flex-col justify-between">
              {/* Gold light burst motif */}
              <div className="absolute -top-16 -right-16 w-48 h-48 bg-brand-secondary/30 rounded-full blur-2xl pointer-events-none" />

              <div>
                <span className="text-[10px] uppercase font-black tracking-widest text-brand-secondary bg-white/10 px-3 py-1 rounded-full border border-white/10 inline-block mb-4">
                  ✦ STAYFLEXI DIRECT BOOKING CORRIDOR
                </span>

                <h3 className="font-serif text-2xl font-black text-brand-bg tracking-tight mb-2">
                  Stay Summary Estimate
                </h3>
                <p className="text-xs text-brand-bg/80 font-sans mb-6">
                  Estimate generated according to {guests} guests across {nights} night{nights > 1 ? 's' : ''}.
                </p>

                {/* Ledger entries */}
                <div className="space-y-3.5 border-t border-white/10 pt-4 text-xs font-sans">
                  <div className="flex justify-between">
                    <span className="text-brand-bg/70">
                      Standard rent ({nights} night{nights > 1 ? 's' : ''} @ ₹{calculations.baseRatePerNight.toLocaleString()})
                    </span>
                    <span>
                      ₹{(calculations.baseRatePerNight * nights).toLocaleString()}
                    </span>
                  </div>

                  {calculations.extraGuestCharge > 0 && (
                    <div className="flex justify-between">
                      <span className="text-brand-bg/70">
                        Extra occupancy tariff (above 8 guests)
                      </span>
                      <span>
                        ₹{calculations.extraGuestCharge.toLocaleString()}
                      </span>
                    </div>
                  )}

                  {calculations.mealCharge > 0 && (
                    <div className="flex justify-between text-brand-secondary/90 font-bold">
                      <span className="flex items-center gap-1">
                        <ChefHat className="w-3.5 h-3.5" />
                        Meal catering package ({mealPlan === 'veg' ? 'Veg' : 'Non-Veg'})
                      </span>
                      <span>
                        + ₹{calculations.mealCharge.toLocaleString()}
                      </span>
                    </div>
                  )}

                  {calculations.directDiscount > 0 && (
                    <div className="flex justify-between text-yellow-400 font-bold">
                      <span>
                        Direct Website Savings ({calculations.discountPercentage}% flat discount)
                      </span>
                      <span>
                        - ₹{calculations.directDiscount.toLocaleString()}
                      </span>
                    </div>
                  )}

                  {calculations.refundablePetDeposit > 0 && (
                    <div className="flex justify-between text-brand-bg/60 italic">
                      <span>Refundable pet deposit (at check-in)</span>
                      <span>₹{calculations.refundablePetDeposit.toLocaleString()} (Refunded)</span>
                    </div>
                  )}
                </div>

                {/* Est and CTA */}
                <div className="border-t border-white/10 mt-6 pt-5 flex items-end justify-between">
                  <div>
                    <span className="block text-[10px] uppercase font-bold tracking-widest text-[#FFF]/60">
                      Estimated stay cost
                    </span>
                    <span className="text-3xl md:text-4xl font-extrabold text-brand-bg font-serif">
                      ₹{calculations.totalEstimate.toLocaleString()}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-green-300 bg-white/5 px-2 py-0.5 rounded border border-white/10 block font-bold uppercase">
                      Save ₹{calculations.directDiscount.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-white/5">
                <a
                  href="https://wa.me/919923925571?text=Hi%2C%20I%27m%20interested%20in%20booking%20The%20Lake%20Vibe%20villa%20at%20Pawna%20Lake.%20Please%20share%20availability%20and%20pricing."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-brand-secondary text-brand-text text-sm font-bold uppercase tracking-widest py-4 px-6 rounded-xl flex items-center justify-center gap-3 shadow hover:bg-yellow-400 hover:scale-101 hover:shadow-lg transition-all duration-300"
                >
                  Confirm Your Booking <ArrowRight className="w-4 h-4 text-brand-text" />
                </a>
              </div>
            </div>

            {/* Accordions */}
            <div className="space-y-2 font-sans text-xs sm:text-sm text-brand-text">
              {/* Cancellation Policy */}
              <div className="bg-brand-card rounded-xl border border-brand-card/40 overflow-hidden">
                <button
                  onClick={() => setIsCancellationOpen(!isCancellationOpen)}
                  className="w-full flex items-center justify-between p-4 font-bold text-left text-brand-text cursor-pointer hover:bg-brand-card/70"
                >
                  <span className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-brand-primary" />
                    Refund & Cancellation Guidelines
                  </span>
                  {isCancellationOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                {isCancellationOpen && (
                  <div className="p-4 bg-white/40 border-t border-brand-bg text-xs leading-relaxed text-brand-muted space-y-2">
                    <p className="font-semibold text-brand-primary">Direct Website Peace-of-Mind Terms:</p>
                    <ul className="list-disc pl-4 space-y-1">
                      <li><strong>100% Refund</strong> issued if cancelled 15+ days prior to scheduled check-in.</li>
                      <li><strong>50% Refund</strong> issued if cancelled between 7 and 14 days prior to check-in.</li>
                      <li><strong>No refund / No retention credit</strong> available inside of 7 days before reservation date.</li>
                      <li>Standard check-in occurs at 1:00 PM, custom late check-out might be requested through caretakers subject to schedule availability.</li>
                    </ul>
                  </div>
                )}
              </div>

              {/* House Rules */}
              <div className="bg-brand-card rounded-xl border border-brand-card/40 overflow-hidden">
                <button
                  onClick={() => setIsHouseRulesOpen(!isHouseRulesOpen)}
                  className="w-full flex items-center justify-between p-4 font-bold text-left text-brand-text cursor-pointer hover:bg-brand-card/70"
                >
                  <span className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-brand-secondary" />
                    Official Guest Terms & Guard Rules
                  </span>
                  {isHouseRulesOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                {isHouseRulesOpen && (
                  <div className="p-4 bg-white/40 border-t border-brand-bg text-xs leading-relaxed text-brand-muted space-y-2">
                    <ul className="list-disc pl-4 space-y-1.5">
                      <li><strong>Loud music restriction:</strong> JBL volume should align with local quiet zone laws inside Maharashtra after 10:00 PM. Indoor listening is completely unrestricted.</li>
                      <li><strong>Swimming details:</strong> Pool usage requires proper swimwear. Swimming at night is strictly prohibited except with warden authorization. No glassware allowed by the pool deck.</li>
                      <li><strong>Refundable pet deposits:</strong> ₹2,000 refundable guard deposits are securely processed by the on-premises caretaker at check-in check of credentials.</li>
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
