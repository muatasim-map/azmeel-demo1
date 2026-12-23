import {
  ChevronRight,
  Plane,
  Banknote,
  Languages,
  Calendar,
  ShieldCheck,
  Clock,
  ArrowRight,
  Sun,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { SmartImage } from '../../components/SmartImage';

export function DestinationDetailScreen({ slug }: { slug?: string }) {
  const { state, navigate } = useStore();
  const dst =
    state.destinations.find((d) => d.slug === slug || d.id === slug) ||
    state.destinations.find((d) => d.slug === 'london') ||
    state.destinations[0];

  const matchingPackages = state.packages.filter(
    (p) =>
      p.status !== 'Draft' &&
      (p.country.toLowerCase().includes(dst.country.toLowerCase()) ||
        p.destination.toLowerCase().includes(dst.name.toLowerCase()))
  );
  const displayPackages = matchingPackages.length > 0 ? matchingPackages : state.packages.filter((p) => p.status !== 'Draft').slice(0, 3);
  const relatedDestinations = state.destinations.filter((d) => d.slug !== dst.slug).slice(0, 3);

  return (
    <div>
      {/* Breadcrumb Bar */}
      <div className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center gap-2 text-xs text-[#64748B]">
          <button onClick={() => navigate('home')} className="hover:text-[#1A438B] cursor-pointer">Home</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span>Destinations</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-semibold text-[#0F172A]">{dst.name}</span>
        </div>
      </div>

      {/* 01 — Immersive Panoramic Destination Hero */}
      <section className="relative h-[340px] sm:h-[400px] overflow-hidden bg-[#0E2247]">
        <SmartImage src={dst.heroImage} alt={dst.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E2247]/92 via-[#0E2247]/45 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 max-w-7xl mx-auto px-4 sm:px-6 pb-8 text-white">
          <p className="text-xs font-semibold text-[#F58A27] mb-1.5">
            {dst.country} · {dst.region}
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-2">{dst.name}</h1>
          <p className="text-sm sm:text-base text-white/90 max-w-2xl leading-relaxed">{dst.tagline}</p>
        </div>
      </section>

      {/* 02 — Quick Destination Information Bar */}
      <div className="bg-white border-b border-[#CBD5E1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 text-xs">
          <div className="flex items-start gap-2.5">
            <Plane className="w-4 h-4 text-[#1A438B] shrink-0 mt-0.5" />
            <div>
              <div className="text-[#64748B]">Flight Time</div>
              <div className="font-bold text-[#0F172A]">{dst.flightDuration}</div>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Calendar className="w-4 h-4 text-[#0E7490] shrink-0 mt-0.5" />
            <div>
              <div className="text-[#64748B]">Best Months</div>
              <div className="font-bold text-[#0F172A]">{dst.bestMonths}</div>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
            <div>
              <div className="text-[#64748B]">Visa Entry</div>
              <div className="font-bold text-[#0F172A]">{dst.visaSummary}</div>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Banknote className="w-4 h-4 text-[#F58A27] shrink-0 mt-0.5" />
            <div>
              <div className="text-[#64748B]">Currency</div>
              <div className="font-bold text-[#0F172A]">{dst.currency}</div>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Languages className="w-4 h-4 text-[#1A438B] shrink-0 mt-0.5" />
            <div>
              <div className="text-[#64748B]">Language</div>
              <div className="font-bold text-[#0F172A]">{dst.language}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-12">
        {/* 03 — Overview & Why Visit */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-7">
          <div className="lg:col-span-6 space-y-3">
            <h2 className="text-2xl font-bold text-[#0F172A]">Why Visit {dst.name}</h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">{dst.overview}</p>
          </div>
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {dst.whyVisit.map((w) => (
              <div key={w.title} className="bg-white rounded-xl border border-[#CBD5E1] p-4">
                <h3 className="text-sm font-bold text-[#0F172A] mb-1.5">{w.title}</h3>
                <p className="text-xs text-[#475569] leading-relaxed">{w.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Popular Neighbourhoods */}
        <section>
          <h2 className="text-2xl font-bold text-[#0F172A] mb-5">Popular Neighbourhoods to Stay</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {dst.neighborhoods.map((n) => (
              <div key={n.name} className="bg-white rounded-xl border border-[#CBD5E1] overflow-hidden">
                <div className="aspect-[16/10] bg-[#E2E8F0]">
                  <SmartImage src={n.image} alt={n.name} />
                </div>
                <div className="p-4">
                  <h3 className="text-base font-bold text-[#0F172A]">{n.name}</h3>
                  <p className="text-xs text-[#475569] mt-1">{n.vibe}</p>
                  <p className="text-xs font-semibold text-[#1A438B] mt-2">Best for: {n.bestFor}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 04 — Top Attractions */}
        <section>
          <h2 className="text-2xl font-bold text-[#0F172A] mb-5">Top Attractions & Places to Visit</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {dst.attractions.map((a) => (
              <div key={a.name} className="bg-white rounded-xl border border-[#CBD5E1] overflow-hidden flex flex-col">
                <div className="aspect-[4/3] bg-[#E2E8F0]">
                  <SmartImage src={a.image} alt={a.name} />
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <div className="text-[11px] text-[#64748B] flex items-center gap-1.5 mb-1">
                    <span>{a.district}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {a.duration}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-[#0F172A] mb-1">{a.name}</h3>
                  <p className="text-xs text-[#475569] leading-relaxed">{a.note}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 05 — Experiences & 06 — Best Time to Visit */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-7">
          <div className="lg:col-span-6">
            <h2 className="text-xl font-bold text-[#0F172A] mb-4">Popular Experiences & Things to Do</h2>
            <div className="space-y-3">
              {dst.experiences.map((ex) => (
                <div key={ex.title} className="bg-white rounded-xl border border-[#CBD5E1] p-4 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-[#0F172A]">{ex.title}</h3>
                    <p className="text-xs text-[#475569] mt-0.5">{ex.summary}</p>
                  </div>
                  <span className="text-[11px] font-semibold text-[#0E7490] whitespace-nowrap shrink-0">
                    {ex.season}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <h2 className="text-xl font-bold text-[#0F172A] mb-4">Best Time to Visit {dst.name}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {dst.seasons.map((s) => (
                <div key={s.season} className="bg-white rounded-xl border border-[#CBD5E1] p-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-bold text-[#0F172A] flex items-center gap-1.5">
                      <Sun className="w-4 h-4 text-[#F58A27]" />
                      {s.season}
                    </span>
                    <span className="text-xs font-mono tabular-nums text-[#64748B]">{s.months}</span>
                  </div>
                  <div className="text-xs font-mono tabular-nums font-bold text-[#1A438B] mb-1">{s.weather}</div>
                  <p className="text-xs text-[#475569] leading-relaxed">{s.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 07 — Available Holiday Packages */}
        <section>
          <div className="flex items-end justify-between gap-4 mb-5">
            <h2 className="text-2xl font-bold text-[#0F172A]">Holiday Packages Featuring {dst.name}</h2>
            <button onClick={() => navigate('packages')} className="text-xs font-bold text-[#1A438B] hover:text-[#F58A27] cursor-pointer">
              View all packages
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {displayPackages.map((pkg) => (
              <button
                key={pkg.id}
                onClick={() => navigate('package-detail', pkg.slug)}
                className="group bg-white rounded-xl border border-[#CBD5E1] overflow-hidden text-left hover:border-[#1A438B] transition-all cursor-pointer flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#E2E8F0]">
                  <SmartImage src={pkg.coverImage} alt={pkg.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <div className="text-xs text-[#64748B] font-mono tabular-nums mb-1">{pkg.nights}N/{pkg.days}D · {pkg.country}</div>
                  <h3 className="text-base font-bold text-[#0F172A] group-hover:text-[#1A438B] mb-2">{pkg.title}</h3>
                  <div className="mt-auto pt-3 border-t border-[#E2E8F0] flex items-center justify-between">
                    <span className="text-base font-bold font-mono tabular-nums text-[#1A438B]">
                      SAR {pkg.startingPriceSAR.toLocaleString()}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#F58A27]" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 08 — Practical Travel Info & 09 — Related Destinations */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-7">
          <div className="lg:col-span-5 bg-white rounded-xl border border-[#CBD5E1] p-6">
            <h2 className="text-lg font-bold text-[#0F172A] mb-4">Practical Travel Information</h2>
            <dl className="divide-y divide-[#E2E8F0] text-xs">
              {dst.practicalInfo.map((info) => (
                <div key={info.label} className="py-3 flex flex-col gap-1">
                  <dt className="font-bold text-[#0F172A]">{info.label}</dt>
                  <dd className="text-[#475569]">{info.value}</dd>
                </div>
              ))}
              <div className="py-3 flex flex-col gap-1">
                <dt className="font-bold text-[#0F172A]">Time Zone</dt>
                <dd className="text-[#475569] font-mono tabular-nums">{dst.timeZone}</dd>
              </div>
            </dl>
          </div>
          <div className="lg:col-span-7">
            <h2 className="text-lg font-bold text-[#0F172A] mb-4">Explore Related Destinations</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {relatedDestinations.map((rd) => (
                <button
                  key={rd.id}
                  onClick={() => navigate('destination', rd.slug)}
                  className="group relative aspect-[3/4] rounded-xl overflow-hidden text-left border border-[#CBD5E1] cursor-pointer"
                >
                  <SmartImage src={rd.heroImage} alt={rd.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E2247]/90 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <div className="text-base font-bold">{rd.name}</div>
                    <div className="text-xs text-white/80">{rd.country}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
