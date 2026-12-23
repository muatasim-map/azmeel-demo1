import { useState } from 'react';
import {
  ChevronRight,
  ChevronDown,
  MapPin,
  Clock,
  Calendar,
  Building2,
  TrainFront,
  CheckCircle2,
  XCircle,
  Phone,
  MessageCircle,
  Plane,
  ShieldCheck,
  ArrowRight,
  Send,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { SmartImage } from '../../components/SmartImage';

export function PackageDetailScreen({ slug }: { slug?: string }) {
  const { state, navigate, addInquiry, notify } = useStore();
  const pkg =
    state.packages.find((p) => p.slug === slug || p.id === slug) ||
    state.packages.find((p) => p.slug === 'swiss-alpine-explorer') ||
    state.packages[0];

  const [expandedDays, setExpandedDays] = useState<number[]>([1, 2]);
  const [selectedImage, setSelectedImage] = useState<number>(0);

  // Sticky inquiry form
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [travelers, setTravelers] = useState(2);
  const [travelDate, setTravelDate] = useState('2026-07-15');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const toggleDay = (num: number) => {
    setExpandedDays((prev) => (prev.includes(num) ? prev.filter((d) => d !== num) : [...prev, num]));
  };

  const expandAll = () => setExpandedDays(pkg.itinerary.map((d) => d.dayNumber));
  const collapseAll = () => setExpandedDays([]);

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !email.includes('@')) {
      notify('Please enter your name, valid email, and phone number.', 'warning');
      return;
    }
    addInquiry({
      type: 'package',
      subject: `${pkg.title} (${pkg.nights}N/${pkg.days}D)`,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      travelers,
      travelDate,
      notes: notes.trim(),
    });
    setSubmitted(true);
    notify('Inquiry submitted. An advisor will contact you shortly.');
  };

  const gallery = pkg.gallery.length > 0 ? pkg.gallery : [pkg.coverImage];
  const related = state.packages.filter((p) => p.id !== pkg.id && p.status !== 'Draft').slice(0, 3);

  return (
    <div>
      {/* Breadcrumb Bar */}
      <div className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center gap-2 text-xs text-[#64748B] flex-wrap">
          <button onClick={() => navigate('home')} className="hover:text-[#1A438B] cursor-pointer">Home</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <button onClick={() => navigate('packages')} className="hover:text-[#1A438B] cursor-pointer">Holiday Packages</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-semibold text-[#0F172A]">{pkg.title}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-7">
        {/* Title Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] mb-1.5">
              <span className="inline-flex items-center gap-1 font-semibold text-[#1A438B]">
                <MapPin className="w-3.5 h-3.5" />
                {pkg.destination}, {pkg.country}
              </span>
              <span aria-hidden="true">·</span>
              <span>{pkg.collection} Collection</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{pkg.nights} Nights / {pkg.days} Days</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              {pkg.title}
            </h1>
          </div>
          <div className="md:text-right shrink-0">
            <div className="text-xs text-[#64748B]">Starting from</div>
            <div className="text-2xl sm:text-3xl font-extrabold font-mono tabular-nums text-[#1A438B]">
              SAR {pkg.startingPriceSAR.toLocaleString()}
            </div>
            <div className="text-[11px] text-[#64748B]">{pkg.priceNote}</div>
          </div>
        </div>

        {/* Destination Image Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
          <div className="lg:col-span-8 aspect-[16/10] lg:h-[420px] lg:aspect-auto rounded-xl overflow-hidden bg-[#E2E8F0]">
            <SmartImage
              src={gallery[selectedImage] || pkg.coverImage}
              alt={pkg.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-4 grid grid-cols-3 lg:grid-cols-2 gap-3">
            {gallery.slice(0, 4).map((url, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImage(idx)}
                className={`rounded-xl overflow-hidden border-2 transition-all h-24 lg:h-[204px] cursor-pointer ${
                  selectedImage === idx ? 'border-[#1A438B]' : 'border-transparent hover:border-[#CBD5E1]'
                }`}
              >
                <SmartImage src={url} alt={`${pkg.title} photo ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Quick Package Information Strip */}
        <div className="bg-white rounded-xl border border-[#CBD5E1] p-4 grid grid-cols-2 lg:grid-cols-4 gap-4 divide-y lg:divide-y-0 lg:divide-x divide-[#E2E8F0]">
          <div className="flex items-start gap-3 pt-2 lg:pt-0">
            <Clock className="w-5 h-5 text-[#1A438B] shrink-0 mt-0.5" />
            <div>
              <div className="text-[11px] font-semibold text-[#64748B]">Duration</div>
              <div className="text-sm font-bold text-[#0F172A] font-mono tabular-nums">{pkg.nights} Nights / {pkg.days} Days</div>
            </div>
          </div>
          <div className="flex items-start gap-3 pt-2 lg:pt-0 lg:pl-4">
            <Calendar className="w-5 h-5 text-[#0E7490] shrink-0 mt-0.5" />
            <div>
              <div className="text-[11px] font-semibold text-[#64748B]">Best Season</div>
              <div className="text-sm font-bold text-[#0F172A]">{pkg.bestSeason}</div>
            </div>
          </div>
          <div className="flex items-start gap-3 pt-2 lg:pt-0 lg:pl-4">
            <Building2 className="w-5 h-5 text-[#1A438B] shrink-0 mt-0.5" />
            <div>
              <div className="text-[11px] font-semibold text-[#64748B]">Accommodation</div>
              <div className="text-sm font-bold text-[#0F172A]">{pkg.hotelSummary}</div>
            </div>
          </div>
          <div className="flex items-start gap-3 pt-2 lg:pt-0 lg:pl-4">
            <TrainFront className="w-5 h-5 text-[#F58A27] shrink-0 mt-0.5" />
            <div>
              <div className="text-[11px] font-semibold text-[#64748B]">Transport</div>
              <div className="text-sm font-bold text-[#0F172A]">{pkg.transportSummary}</div>
            </div>
          </div>
        </div>

        {/* Main 8 Col Content + 4 Col Sticky Contact Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          <div className="lg:col-span-8 space-y-6">
            {/* Overview */}
            <section className="bg-white rounded-xl border border-[#CBD5E1] p-6">
              <h2 className="text-xl font-bold text-[#0F172A] mb-3">Package Overview</h2>
              <p className="text-sm sm:text-[15px] text-[#334155] leading-relaxed">{pkg.overview}</p>
            </section>

            {/* Highlights */}
            <section className="bg-white rounded-xl border border-[#CBD5E1] p-6">
              <h2 className="text-xl font-bold text-[#0F172A] mb-4">Main Holiday Highlights</h2>
              <ul className="space-y-2.5">
                {pkg.highlights.map((h, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[#334155]">
                    <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Day-by-Day Itinerary */}
            <section className="bg-white rounded-xl border border-[#CBD5E1] p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div>
                  <h2 className="text-xl font-bold text-[#0F172A]">Day-by-Day Itinerary</h2>
                  <p className="text-xs text-[#64748B] mt-0.5 font-mono tabular-nums">
                    {pkg.itinerary.length} scheduled days · Updated {pkg.updatedAt}
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <button onClick={expandAll} className="text-[#1A438B] hover:underline cursor-pointer">
                    Expand all
                  </button>
                  <span className="text-[#CBD5E1]">|</span>
                  <button onClick={collapseAll} className="text-[#64748B] hover:text-[#0F172A] cursor-pointer">
                    Collapse all
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {pkg.itinerary.map((day) => {
                  const open = expandedDays.includes(day.dayNumber);
                  return (
                    <div key={day.id} className="border border-[#CBD5E1] rounded-xl overflow-hidden">
                      <button
                        onClick={() => toggleDay(day.dayNumber)}
                        className={`w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                          open ? 'bg-[#EBF1FA]/70' : 'bg-white hover:bg-[#F8FAFC]'
                        }`}
                        aria-expanded={open}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="px-2.5 py-1 rounded-md bg-[#1A438B] text-white text-xs font-bold font-mono tabular-nums shrink-0">
                            Day {String(day.dayNumber).padStart(2, '0')}
                          </span>
                          <div className="min-w-0">
                            <h3 className="text-sm font-bold text-[#0F172A] truncate">{day.title}</h3>
                            <p className="text-xs text-[#64748B] truncate">{day.location}</p>
                          </div>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-[#475569] shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
                        />
                      </button>

                      {open && (
                        <div className="p-4 bg-white border-t border-[#E2E8F0] space-y-4">
                          <div className={`grid grid-cols-1 ${day.image ? 'md:grid-cols-12' : ''} gap-4`}>
                            <div className={day.image ? 'md:col-span-8' : ''}>
                              <p className="text-sm text-[#334155] leading-relaxed">{day.description}</p>
                              {day.activities.length > 0 && (
                                <ul className="mt-3 space-y-1.5">
                                  {day.activities.map((a, idx) => (
                                    <li key={idx} className="flex items-start gap-2 text-xs text-[#334155]">
                                      <span className="w-1.5 h-1.5 rounded-full bg-[#F58A27] mt-1.5 shrink-0" />
                                      <span>{a}</span>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                            {day.image && (
                              <div className="md:col-span-4 aspect-[4/3] rounded-lg overflow-hidden bg-[#E2E8F0]">
                                <SmartImage src={day.image} alt={day.title} />
                              </div>
                            )}
                          </div>
                          {(day.meals || day.transport || day.stay) && (
                            <div className="pt-3 border-t border-[#E2E8F0] flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-[#475569]">
                              {day.meals && <span><strong className="text-[#0F172A]">Meals:</strong> {day.meals}</span>}
                              {day.transport && <span><strong className="text-[#0F172A]">Transport:</strong> {day.transport}</span>}
                              {day.stay && <span><strong className="text-[#0F172A]">Stay:</strong> {day.stay}</span>}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Inclusions & Exclusions */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-white rounded-xl border border-[#CBD5E1] p-5">
                <h3 className="text-base font-bold text-[#0F172A] flex items-center gap-2 mb-3">
                  <CheckCircle2 className="w-5 h-5 text-[#15803D]" />
                  Package Inclusions
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-[#334155]">
                  {pkg.inclusions.map((inc, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D] shrink-0 mt-1" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white rounded-xl border border-[#CBD5E1] p-5">
                <h3 className="text-base font-bold text-[#0F172A] flex items-center gap-2 mb-3">
                  <XCircle className="w-5 h-5 text-[#B45309]" />
                  Package Exclusions
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-[#334155]">
                  {pkg.exclusions.map((exc, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <XCircle className="w-3.5 h-3.5 text-[#B45309] shrink-0 mt-1" />
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Important Travel Info */}
            <section className="bg-white rounded-xl border border-[#CBD5E1] p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#0F172A]">Important Travel Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-3.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
                  <div className="font-bold text-[#0F172A] flex items-center gap-1.5 mb-1">
                    <ShieldCheck className="w-4 h-4 text-[#1A438B]" /> Visa Requirements
                  </div>
                  <p className="text-[#475569] leading-relaxed">{pkg.travelInfo.visaNote}</p>
                </div>
                <div className="p-3.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
                  <div className="font-bold text-[#0F172A] flex items-center gap-1.5 mb-1">
                    <Plane className="w-4 h-4 text-[#0E7490]" /> Flight Connections
                  </div>
                  <p className="text-[#475569] leading-relaxed">{pkg.travelInfo.flightNote}</p>
                </div>
              </div>
              <div className="p-4 rounded-lg bg-[#EBF1FA] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-bold text-[#0E2247]">Need Schengen Visa Assistance?</h3>
                  <p className="text-xs text-[#334155]">Review our document checklist and appointment support guide.</p>
                </div>
                <button
                  onClick={() => navigate('service', 'visa-assistance')}
                  className="px-3.5 py-2 text-xs font-bold rounded-lg bg-[#1A438B] text-white hover:bg-[#0E2247] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Open Visa Guide
                </button>
              </div>
            </section>
          </div>

          {/* Sticky Right Contact Panel */}
          <aside id="contact-panel" className="lg:col-span-4 lg:sticky lg:top-[128px] space-y-4">
            <div className="bg-white rounded-xl border border-[#CBD5E1] shadow-sm p-5">
              <div className="pb-4 mb-4 border-b border-[#E2E8F0]">
                <div className="text-xs font-semibold text-[#64748B]">Request a Live Quote</div>
                <div className="text-2xl font-extrabold font-mono tabular-nums text-[#1A438B] mt-0.5">
                  SAR {pkg.startingPriceSAR.toLocaleString()}
                </div>
                <div className="text-[11px] text-[#64748B]">Starting price per person · Flights quoted on request</div>
              </div>

              {submitted ? (
                <div className="p-4 rounded-lg bg-[#F0FDF4] border border-[#15803D]/25 text-center space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-[#15803D] mx-auto" />
                  <h3 className="text-sm font-bold text-[#14532D]">Quote Request Received</h3>
                  <p className="text-xs text-[#166534]">
                    Thank you, {fullName}. Our desk will reach out with live room & flight pricing for {travelDate}.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-semibold text-[#15803D] underline cursor-pointer mt-1"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleInquiry} className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#334155] mb-1">Full Name</label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Omar Al-Harbi"
                      className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-semibold text-[#334155] mb-1">Travel Date</label>
                      <input
                        type="date"
                        value={travelDate}
                        onChange={(e) => setTravelDate(e.target.value)}
                        className="w-full px-2.5 py-2 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg font-mono tabular-nums"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#334155] mb-1">Travellers</label>
                      <input
                        type="number"
                        min={1}
                        max={20}
                        value={travelers}
                        onChange={(e) => setTravelers(Number(e.target.value))}
                        className="w-full px-2.5 py-2 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg font-mono tabular-nums"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#334155] mb-1">Email</label>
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
                    <label className="block text-xs font-semibold text-[#334155] mb-1">Phone / WhatsApp</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+966 5X XXX XXXX"
                      className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg font-mono tabular-nums"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#334155] mb-1">Preferences (optional)</label>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Add flights, connecting rooms, or Jungfraujoch upgrade..."
                      className="w-full px-3 py-2 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#1A438B] hover:bg-[#0E2247] text-white text-sm font-bold rounded-lg transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    Request Quote
                  </button>
                </form>
              )}

              <div className="pt-4 mt-4 border-t border-[#E2E8F0] space-y-2">
                <a
                  href="#assistance"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-xs font-bold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp Support
                </a>
                <a
                  href="#assistance"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-[#CBD5E1] text-[#0F172A] hover:bg-[#F8FAFC] text-xs font-semibold font-mono tabular-nums transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#1A438B]" />
                  {state.settings.phone}
                </a>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Packages */}
        <section className="pt-6 border-t border-[#CBD5E1]">
          <h2 className="text-xl font-bold text-[#0F172A] mb-5">Related Holiday Packages</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {related.map((r) => (
              <button
                key={r.id}
                onClick={() => navigate('package-detail', r.slug)}
                className="group bg-white rounded-xl border border-[#CBD5E1] overflow-hidden text-left hover:border-[#1A438B] transition-all cursor-pointer flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#E2E8F0]">
                  <SmartImage src={r.coverImage} alt={r.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-4 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-[#0F172A] truncate group-hover:text-[#1A438B]">{r.title}</h3>
                    <p className="text-xs text-[#64748B] font-mono tabular-nums mt-0.5">
                      {r.nights}N/{r.days}D · From SAR {r.startingPriceSAR.toLocaleString()}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#F58A27] shrink-0" />
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
