import { useState } from 'react';
import {
  ChevronRight,
  ChevronDown,
  MapPin,
  CalendarDays,
  Building2,
  Plane,
  Sparkles,
  CheckCircle2,
  Send,
  ArrowRight,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { SmartImage } from '../../components/SmartImage';
import { IMG } from '../../data/seed';

export function CustomizedHolidaysScreen() {
  const { state, navigate, addInquiry, notify } = useStore();
  const [selectedStyle, setSelectedStyle] = useState('Family Holidays');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Form state
  const [destination, setDestination] = useState('Switzerland & Italy');
  const [duration, setDuration] = useState('8 Nights / 9 Days');
  const [hotelTier, setHotelTier] = useState('4★ Family / Connecting Rooms');
  const [travelers, setTravelers] = useState(4);
  const [travelDate, setTravelDate] = useState('2026-07-20');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const styles = [
    { name: 'Family Holidays', img: IMG.familyHoliday, desc: 'Connecting rooms, stroller-friendly pacing & kid activities.' },
    { name: 'Honeymoon Packages', img: IMG.bali, desc: 'Private pool villas, scenic transfers & romantic stays.' },
    { name: 'Adventure Holidays', img: IMG.adventureHoliday, desc: 'Alpine glaciers, Caucasus peaks & coastal excursions.' },
    { name: 'Beach Holidays', img: IMG.maldives, desc: 'Calm turquoise lagoons & half-board island sanctuaries.' },
    { name: 'Group Tours', img: IMG.medTerrace, desc: 'Coordinated flights, private coaches & multi-family blocks.' },
  ];

  const customizableElements = [
    { icon: MapPin, title: 'Destinations', desc: 'Combine two or more countries like Georgia + Azerbaijan or London + Paris.' },
    { icon: CalendarDays, title: 'Travel Duration', desc: 'Any trip length from a 4-night long weekend to a 3-week summer loop.' },
    { icon: Building2, title: 'Hotels & Villas', desc: 'Choose 4★ central city hotels, connecting suites, or private pool villas.' },
    { icon: Plane, title: 'Flights & Transport', desc: 'Direct flights, business cabins, private drivers, or panoramic rail passes.' },
    { icon: Sparkles, title: 'Experiences', desc: 'Private guides, theme park fast-tracks, cruises, and mountain cable cars.' },
  ];

  const inspiration = [
    { title: 'Georgia & Azerbaijan Twin-Country', meta: '8N/9D · Private SUV', img: IMG.baku, target: 'package-detail' as const, param: 'georgia-caucasus-escape' },
    { title: 'Swiss Alps & Lake Como Loop', meta: '9N/10D · Rail + Chauffeur', img: IMG.switzerland, target: 'package-detail' as const, param: 'swiss-alpine-explorer' },
    { title: 'London & Paris Eurostar Family', meta: '8N/9D · Zone 1 + Disneyland', img: IMG.paris, target: 'destination' as const, param: 'paris' },
  ];

  const faqs = [
    { q: 'How quickly will I receive my tailored proposal?', a: 'Our Riyadh, Jeddah, and Al Khobar advisors send an initial itemized proposal with hotel and transfer options within one business day.' },
    { q: 'Can I book flights separately or bundle them?', a: 'Either works. We can quote land-only packages with airport transfers or bundle live airline fares from RUH, JED, or DMM.' },
    { q: 'Is visa support included with customized holidays?', a: 'Yes, once you confirm an itinerary, our team issues embassy-ready hotel vouchers and shares a tailored document checklist.' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !email.includes('@')) {
      notify('Please complete your name, valid email, and phone number.', 'warning');
      return;
    }
    addInquiry({
      type: 'customized',
      subject: `${selectedStyle} · ${destination} (${duration})`,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      travelers,
      travelDate,
      notes: `${hotelTier} — ${notes}`.trim(),
    });
    setSubmitted(true);
    notify('Custom itinerary brief submitted successfully.');
  };

  return (
    <div>
      {/* Breadcrumb Bar */}
      <div className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center gap-2 text-xs text-[#64748B]">
          <button onClick={() => navigate('home')} className="hover:text-[#1A438B] cursor-pointer">Home</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-semibold text-[#0F172A]">Customized Holiday Packages</span>
        </div>
      </div>

      {/* 01 — Promotional Hero */}
      <section className="relative h-[320px] sm:h-[360px] overflow-hidden bg-[#0E2247]">
        <SmartImage src={IMG.medTerrace} alt="Mediterranean coastal terrace overlooking turquoise bay" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E2247]/92 via-[#0E2247]/65 to-transparent" />
        <div className="absolute inset-0 max-w-7xl mx-auto px-4 sm:px-6 flex flex-col justify-center text-white">
          <p className="text-xs font-semibold text-[#F58A27] mb-2">Tailor-Made Travel Desk</p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight max-w-2xl mb-3">
            Customized Holiday Packages, Built Around Your Dates
          </h1>
          <p className="text-sm sm:text-base text-white/85 max-w-xl leading-relaxed mb-6">
            Mix destinations, hotel tiers, private drivers, and scenic trains into one seamless itinerary designed by our Saudi-based travel specialists.
          </p>
          <div>
            <a
              href="#custom-request-form"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#F58A27] hover:bg-[#e07918] text-white text-sm font-bold transition-colors"
            >
              Start Custom Request
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-12">
        {/* 02 — Holiday Categories */}
        <section>
          <div className="mb-5">
            <h2 className="text-2xl font-bold text-[#0F172A]">Customize Any Holiday Style</h2>
            <p className="text-sm text-[#475569] mt-1">Select a travel style below to pre-fill your custom trip brief.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {styles.map((st) => {
              const active = selectedStyle === st.name;
              return (
                <button
                  key={st.name}
                  onClick={() => setSelectedStyle(st.name)}
                  className={`group rounded-xl overflow-hidden text-left border-2 transition-all bg-white cursor-pointer flex flex-col ${
                    active ? 'border-[#1A438B] shadow-md' : 'border-[#CBD5E1] hover:border-[#1A438B]/60'
                  }`}
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#E2E8F0]">
                    <SmartImage src={st.img} alt={st.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <div className="p-3.5 flex-1">
                    <h3 className={`text-sm font-bold mb-1 ${active ? 'text-[#1A438B]' : 'text-[#0F172A]'}`}>{st.name}</h3>
                    <p className="text-xs text-[#64748B] leading-snug">{st.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 03 — What You Can Customize (5 Elements) */}
        <section>
          <h2 className="text-2xl font-bold text-[#0F172A] mb-5">Every Part of Your Trip, Your Way</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {customizableElements.map((el) => {
              const Icon = el.icon;
              return (
                <div key={el.title} className="bg-white rounded-xl border border-[#CBD5E1] p-5">
                  <div className="w-9 h-9 rounded-lg bg-[#EBF1FA] text-[#1A438B] flex items-center justify-center mb-3">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-bold text-[#0F172A] mb-1">{el.title}</h3>
                  <p className="text-xs text-[#475569] leading-relaxed">{el.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Form + Representative Inspiration */}
        <section id="custom-request-form" className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          <div className="lg:col-span-7 bg-white rounded-xl border border-[#CBD5E1] p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#0F172A] mb-1">Request a Custom Itinerary Proposal</h2>
            <p className="text-xs text-[#64748B] mb-5">
              Style selected: <strong className="text-[#1A438B]">{selectedStyle}</strong> · Advisors respond from {state.settings.officeCities}
            </p>

            {submitted ? (
              <div className="p-6 rounded-xl bg-[#F0FDF4] border border-[#15803D]/25 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-[#15803D] mx-auto" />
                <h3 className="text-lg font-bold text-[#14532D]">Your Custom Brief is Saved</h3>
                <p className="text-sm text-[#166534] max-w-md mx-auto">
                  We received your request for <strong>{destination}</strong> ({duration}) for {travelers} travellers. Our advisor will send a tailored proposal to {email}.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-4 py-2 text-xs font-bold text-[#15803D] border border-[#15803D]/30 rounded-lg hover:bg-[#DCFCE7] cursor-pointer"
                >
                  Create another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#334155] mb-1">Preferred Destination(s)</label>
                    <input
                      type="text"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#334155] mb-1">Duration</label>
                    <select
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                    >
                      <option>4 Nights / 5 Days</option>
                      <option>6 Nights / 7 Days</option>
                      <option>8 Nights / 9 Days</option>
                      <option>10–14 Nights</option>
                      <option>15+ Nights</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#334155] mb-1">Departure Date</label>
                    <input
                      type="date"
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg font-mono tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#334155] mb-1">Travellers</label>
                    <input
                      type="number"
                      min={1}
                      max={30}
                      value={travelers}
                      onChange={(e) => setTravelers(Number(e.target.value))}
                      className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg font-mono tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#334155] mb-1">Hotel Preference</label>
                    <select
                      value={hotelTier}
                      onChange={(e) => setHotelTier(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                    >
                      <option>4★ Family / Connecting Rooms</option>
                      <option>5★ Luxury & Central</option>
                      <option>Private Pool Villas</option>
                      <option>Value 3★–4★</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#334155] mb-1">Full Name</label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#334155] mb-1">Email</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#334155] mb-1">Phone / WhatsApp</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+966 5X XXX XXXX"
                      className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg font-mono tabular-nums"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1">Special Requests & Notes</label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Mention preferred airlines, child ages, visa needs, halal dining, or private driver requests..."
                    className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#1A438B] hover:bg-[#0E2247] text-white text-sm font-bold transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Submit Custom Trip Brief
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-xl border border-[#CBD5E1] p-5 space-y-4">
              <h3 className="text-base font-bold text-[#0F172A]">Inspiration Itineraries</h3>
              {inspiration.map((item) => (
                <button
                  key={item.title}
                  onClick={() => navigate(item.target, item.param)}
                  className="w-full flex items-center gap-3.5 p-2 rounded-lg hover:bg-[#F4F6FA] transition-colors text-left cursor-pointer"
                >
                  <div className="w-20 h-16 rounded-lg overflow-hidden shrink-0 bg-[#E2E8F0]">
                    <SmartImage src={item.img} alt={item.title} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-bold text-[#0F172A] truncate">{item.title}</div>
                    <div className="text-xs text-[#64748B]">{item.meta}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#F58A27] shrink-0" />
                </button>
              ))}
            </div>

            <div className="bg-white rounded-xl border border-[#CBD5E1] p-5 space-y-2.5">
              <h3 className="text-base font-bold text-[#0F172A] mb-2">Common Questions</h3>
              {faqs.map((f, idx) => {
                const open = openFaq === idx;
                return (
                  <div key={idx} className="border border-[#E2E8F0] rounded-lg overflow-hidden">
                    <button
                      onClick={() => setOpenFaq(open ? null : idx)}
                      className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left text-xs font-bold text-[#0F172A] cursor-pointer hover:bg-[#F8FAFC]"
                    >
                      <span>{f.q}</span>
                      <ChevronDown className={`w-3.5 h-3.5 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
                    </button>
                    {open && (
                      <div className="px-3.5 pb-3 text-xs text-[#475569] leading-relaxed border-t border-[#E2E8F0] pt-2">
                        {f.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
