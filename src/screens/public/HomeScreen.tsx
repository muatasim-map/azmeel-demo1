import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Plane,
  Building2,
  Luggage,
  FileCheck2,
  CarFront,
  Ship,
  ArrowRight,
  Phone,
  MessageCircle,
  CalendarDays,
  MapPin,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { SmartImage } from '../../components/SmartImage';
import { IMG } from '../../data/seed';

export function HomeScreen() {
  const { state, navigate } = useStore();
  const enabledCampaigns = [...state.campaigns]
    .filter((c) => c.enabled)
    .sort((a, b) => a.priority - b.priority);
  const [slideIdx, setSlideIdx] = useState(0);

  const activeCampaign = enabledCampaigns[slideIdx % Math.max(enabledCampaigns.length, 1)];
  const orderedSections = [...state.homepageSections]
    .filter((s) => s.visible)
    .sort((a, b) => a.order - b.order);

  const publishedPackages = state.packages.filter((p) => p.status !== 'Draft');

  const serviceShortcuts = [
    { label: 'Flights', desc: 'Domestic & international', icon: Plane, screen: 'service' as const, param: 'flights' },
    { label: 'Hotels', desc: 'Family suites & villas', icon: Building2, screen: 'service' as const, param: 'hotels' },
    { label: 'Holiday Packages', desc: 'Curated itineraries', icon: Luggage, screen: 'packages' as const },
    { label: 'Visa Assistance', desc: 'Schengen, UK & US', icon: FileCheck2, screen: 'service' as const, param: 'visa-assistance' },
    { label: 'Driving Permits', desc: 'IDP for self-drives', icon: CarFront, screen: 'service' as const, param: 'idp' },
    ...(state.services.find((s) => s.slug === 'cruises')?.showOnHomepage
      ? [{ label: 'Cruises', desc: 'Red Sea & Med', icon: Ship, screen: 'service' as const, param: 'cruises' }]
      : []),
  ];

  return (
    <div>
      {orderedSections.map((section) => {
        if (section.key === 'hero' && activeCampaign) {
          const scrim =
            activeCampaign.overlayTone === 'teal'
              ? 'from-[#083344]/90 via-[#0E7490]/55 to-transparent'
              : activeCampaign.overlayTone === 'charcoal'
              ? 'from-[#0F172A]/90 via-[#0F172A]/50 to-transparent'
              : 'from-[#0E2247]/92 via-[#1A438B]/50 to-transparent';

          return (
            <section key={section.id} className="relative h-[440px] sm:h-[490px] w-full overflow-hidden bg-[#0E2247]">
              <SmartImage
                src={activeCampaign.image}
                alt={activeCampaign.headline}
                className="w-full h-full object-cover"
              />
              <div className={`absolute inset-0 bg-gradient-to-r ${scrim}`} />
              <div className="absolute inset-0 max-w-7xl mx-auto px-4 sm:px-6 flex flex-col justify-center">
                <div className="max-w-2xl text-white">
                  {activeCampaign.badgeText && (
                    <p className="text-xs font-semibold tracking-wide text-[#F58A27] mb-3">
                      {activeCampaign.badgeText}
                    </p>
                  )}
                  <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] mb-4">
                    {activeCampaign.headline}
                  </h1>
                  <p className="text-sm sm:text-base text-white/90 leading-relaxed mb-7 max-w-xl">
                    {activeCampaign.subtitle}
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => navigate(activeCampaign.ctaTarget, activeCampaign.ctaParam)}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#F58A27] hover:bg-[#e07918] text-white text-sm font-bold rounded-lg transition-colors cursor-pointer"
                    >
                      {activeCampaign.ctaLabel}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    {activeCampaign.secondaryCtaLabel && (
                      <button
                        onClick={() => navigate('customized')}
                        className="inline-flex items-center gap-2 px-5 py-3 bg-white/12 hover:bg-white/20 text-white text-sm font-semibold border border-white/25 rounded-lg backdrop-blur-xs transition-colors cursor-pointer"
                      >
                        {activeCampaign.secondaryCtaLabel}
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {enabledCampaigns.length > 1 && (
                <div className="absolute bottom-5 left-0 right-0 max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {enabledCampaigns.map((c, idx) => (
                      <button
                        key={c.id}
                        onClick={() => setSlideIdx(idx)}
                        aria-label={`Show campaign: ${c.name}`}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          idx === slideIdx % enabledCampaigns.length
                            ? 'w-8 bg-[#F58A27]'
                            : 'w-2.5 bg-white/50 hover:bg-white/80'
                        }`}
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setSlideIdx((i) => (i - 1 + enabledCampaigns.length) % enabledCampaigns.length)}
                      className="w-9 h-9 rounded-lg bg-black/30 hover:bg-black/50 text-white flex items-center justify-center cursor-pointer"
                      aria-label="Previous campaign"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setSlideIdx((i) => (i + 1) % enabledCampaigns.length)}
                      className="w-9 h-9 rounded-lg bg-black/30 hover:bg-black/50 text-white flex items-center justify-center cursor-pointer"
                      aria-label="Next campaign"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </section>
          );
        }

        if (section.key === 'services') {
          return (
            <section key={section.id} className="max-w-7xl mx-auto px-4 sm:px-6 -mt-8 relative z-10">
              <div className="bg-white rounded-xl border border-[#CBD5E1] shadow-sm p-3 sm:p-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2">
                {serviceShortcuts.slice(0, section.maxItems).map((s) => {
                  const Icon = s.icon;
                  return (
                    <button
                      key={s.label}
                      onClick={() => navigate(s.screen, s.param)}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#EBF1FA] transition-colors text-left cursor-pointer group"
                    >
                      <span className="w-10 h-10 rounded-lg bg-[#EBF1FA] group-hover:bg-[#1A438B] text-[#1A438B] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                        <Icon className="w-5 h-5" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-[#0F172A] truncate">{s.label}</div>
                        <div className="text-xs text-[#64748B] truncate">{s.desc}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        }

        if (section.key === 'popular_packages') {
          const items = publishedPackages.filter((p) => !p.isCruise).slice(0, section.maxItems);
          return (
            <section key={section.id} className="max-w-7xl mx-auto px-4 sm:px-6 pt-12">
              <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
                    {section.title}
                  </h2>
                  <p className="text-sm text-[#475569] mt-1">{section.subtitle}</p>
                </div>
                <button
                  onClick={() => navigate('packages')}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1A438B] hover:text-[#F58A27] transition-colors cursor-pointer"
                >
                  View all packages
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {items.map((pkg) => (
                  <button
                    key={pkg.id}
                    onClick={() => navigate('package-detail', pkg.slug)}
                    className="group bg-white rounded-xl border border-[#CBD5E1] overflow-hidden text-left hover:border-[#1A438B] hover:shadow-md transition-all cursor-pointer flex flex-col"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#E2E8F0]">
                      <SmartImage
                        src={pkg.coverImage}
                        alt={pkg.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4 flex-1 flex flex-col">
                      <div className="text-xs text-[#64748B] flex items-center gap-1.5 mb-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#1A438B]" />
                        <span>{pkg.country}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{pkg.nights}N/{pkg.days}D</span>
                      </div>
                      <h3 className="text-base font-bold text-[#0F172A] group-hover:text-[#1A438B] transition-colors mb-1">
                        {pkg.title}
                      </h3>
                      <p className="text-xs text-[#475569] line-clamp-2 mb-4 flex-1">{pkg.summary}</p>
                      <div className="pt-3 border-t border-[#E2E8F0] flex items-end justify-between">
                        <div>
                          <div className="text-[11px] text-[#64748B]">Starting from</div>
                          <div className="text-base font-bold font-mono tabular-nums text-[#1A438B]">
                            SAR {pkg.startingPriceSAR.toLocaleString()}
                          </div>
                        </div>
                        <span className="text-xs font-semibold text-[#F58A27] inline-flex items-center gap-1">
                          Details <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          );
        }

        if (section.key === 'special_offers') {
          const promos = [
            { title: 'Dubai Theme Parks & Beach', sub: 'Short weekend break from Riyadh & Dammam', price: 'SAR 2,150', img: IMG.dubai, target: 'package-detail' as const, param: 'dubai-theme-parks-beach' },
            { title: 'AlUla & Red Sea Retreats', sub: 'Winter desert heritage & Jeddah sailings', price: 'SAR 4,000', img: IMG.alula, target: 'package-detail' as const, param: 'red-sea-sailings' },
            { title: 'London Royal Parks & Shopping', sub: 'Zone 1 Hyde Park stay + Bicester Express', price: 'SAR 7,200', img: IMG.londonHero, target: 'destination' as const, param: 'london' },
          ].slice(0, section.maxItems);

          return (
            <section key={section.id} className="max-w-7xl mx-auto px-4 sm:px-6 pt-12">
              <div className="mb-6">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
                  {section.title}
                </h2>
                <p className="text-sm text-[#475569] mt-1">{section.subtitle}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {promos.map((p) => (
                  <button
                    key={p.title}
                    onClick={() => navigate(p.target, p.param)}
                    className="group relative h-64 rounded-xl overflow-hidden text-left cursor-pointer border border-[#CBD5E1]"
                  >
                    <SmartImage src={p.img} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0E2247]/92 via-[#0E2247]/35 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                      <p className="text-xs font-mono tabular-nums text-[#F58A27] font-bold mb-1">
                        From {p.price}
                      </p>
                      <h3 className="text-lg font-bold leading-snug mb-1">{p.title}</h3>
                      <p className="text-xs text-white/80">{p.sub}</p>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          );
        }

        if (section.key === 'destinations') {
          return (
            <section key={section.id} className="max-w-7xl mx-auto px-4 sm:px-6 pt-12">
              <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
                    {section.title}
                  </h2>
                  <p className="text-sm text-[#475569] mt-1">{section.subtitle}</p>
                </div>
                <button
                  onClick={() => navigate('destination', 'london')}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1A438B] hover:text-[#F58A27] transition-colors cursor-pointer"
                >
                  Open London Guide
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                {state.destinations.slice(0, section.maxItems).map((d) => (
                  <button
                    key={d.id}
                    onClick={() => navigate('destination', d.slug)}
                    className="group relative aspect-[3/4] rounded-xl overflow-hidden text-left border border-[#CBD5E1] cursor-pointer"
                  >
                    <SmartImage src={d.heroImage} alt={d.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0E2247]/90 via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                      <div className="text-base font-bold leading-tight">{d.name}</div>
                      <div className="text-xs text-white/80">{d.country}</div>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          );
        }

        if (section.key === 'customized_banner') {
          return (
            <section key={section.id} className="max-w-7xl mx-auto px-4 sm:px-6 pt-12">
              <div className="bg-[#0E2247] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-7 p-8 sm:p-10 text-white flex flex-col justify-center">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#F58A27] mb-3">
                    <CalendarDays className="w-4 h-4" />
                    Tailor-Made Itineraries
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
                    {section.title}
                  </h2>
                  <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-xl mb-6">
                    {section.subtitle}. Tell our Riyadh, Jeddah, or Al Khobar desk your dates, cabin preference, and hotel style for a custom proposal within one business day.
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => navigate('customized')}
                      className="px-5 py-2.5 rounded-lg bg-[#F58A27] hover:bg-[#e07918] text-white text-sm font-bold transition-colors cursor-pointer"
                    >
                      Build a Custom Trip
                    </button>
                    <a
                      href="#assistance"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-semibold border border-white/20 transition-colors"
                    >
                      <Phone className="w-4 h-4" />
                      {state.settings.phone}
                    </a>
                    <a
                      href="#assistance"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      WhatsApp Desk
                    </a>
                  </div>
                </div>
                <div className="lg:col-span-5 min-h-[240px]">
                  <SmartImage src={IMG.customPlanning} alt="Custom travel planning" className="w-full h-full object-cover" />
                </div>
              </div>
            </section>
          );
        }

        return null;
      })}
    </div>
  );
}
