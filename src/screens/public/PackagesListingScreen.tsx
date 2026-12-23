import { useState, useMemo } from 'react';
import {
  ChevronRight,
  Search,
  MapPin,
  Clock,
  SlidersHorizontal,
  ArrowRight,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { SmartImage } from '../../components/SmartImage';
import { IMG } from '../../data/seed';

export function PackagesListingScreen({ initialRegion }: { initialRegion?: string }) {
  const { state, navigate } = useStore();
  const [search, setSearch] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<string>(initialRegion || 'All');
  const [selectedDuration, setSelectedDuration] = useState<string>('All');
  const [selectedCollection, setSelectedCollection] = useState<string>('All');
  const [maxPrice, setMaxPrice] = useState<number>(10000);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'duration'>('featured');

  const regions = ['All', 'Europe', 'Middle East', 'Asia', 'Caucasus', 'Cruises'];
  const collections = ['All', 'Family', 'Honeymoon', 'City Break', 'Luxury', 'Winter'];
  const durations = [
    { label: 'All Durations', value: 'All' },
    { label: 'Short (3–4 Nights)', value: 'short' },
    { label: 'Classic (5–6 Nights)', value: 'classic' },
    { label: 'Extended (7+ Nights)', value: 'long' },
  ];

  const publishedPackages = useMemo(
    () => state.packages.filter((p) => p.status !== 'Draft'),
    [state.packages]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return publishedPackages
      .filter((p) => {
        const matchQ =
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.country.toLowerCase().includes(q) ||
          p.destination.toLowerCase().includes(q);
        const matchRegion = selectedRegion === 'All' || p.region === selectedRegion;
        const matchCol = selectedCollection === 'All' || p.collection === selectedCollection;
        const matchPrice = p.startingPriceSAR <= maxPrice;
        const matchDur =
          selectedDuration === 'All' ||
          (selectedDuration === 'short' && p.nights <= 4) ||
          (selectedDuration === 'classic' && p.nights >= 5 && p.nights <= 6) ||
          (selectedDuration === 'long' && p.nights >= 7);
        return matchQ && matchRegion && matchCol && matchPrice && matchDur;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.startingPriceSAR - b.startingPriceSAR;
        if (sortBy === 'price-desc') return b.startingPriceSAR - a.startingPriceSAR;
        if (sortBy === 'duration') return b.nights - a.nights;
        return Number(b.featured) - Number(a.featured);
      });
  }, [publishedPackages, search, selectedRegion, selectedCollection, maxPrice, selectedDuration, sortBy]);

  const resetFilters = () => {
    setSearch('');
    setSelectedRegion('All');
    setSelectedDuration('All');
    setSelectedCollection('All');
    setMaxPrice(10000);
    setSortBy('featured');
  };

  return (
    <div>
      {/* Breadcrumb Bar */}
      <div className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center gap-2 text-xs text-[#64748B]">
          <button onClick={() => navigate('home')} className="hover:text-[#1A438B] cursor-pointer">
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-semibold text-[#0F172A]">Holiday Packages</span>
        </div>
      </div>

      {/* Destination-Led Promotional Banner */}
      <section className="relative h-[260px] sm:h-[300px] overflow-hidden bg-[#0E2247]">
        <SmartImage src={IMG.alpineHero} alt="Scenic alpine lake and mountain holiday destination" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E2247]/92 via-[#0E2247]/65 to-[#0E2247]/20" />
        <div className="absolute inset-0 max-w-7xl mx-auto px-4 sm:px-6 flex flex-col justify-center text-white">
          <p className="text-xs font-semibold text-[#F58A27] mb-2">
            Departures from Riyadh · Jeddah · Al Khobar
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3 max-w-2xl">
            Holiday Packages Worldwide
          </h1>
          <p className="text-sm sm:text-base text-white/85 max-w-xl leading-relaxed">
            Compare curated itineraries across Switzerland, Georgia, Bali, Turkey, London, and the Maldives—with visa support and flexible hotel upgrades.
          </p>
        </div>
      </section>

      {/* Holiday Category Shortcuts */}
      <div className="bg-white border-b border-[#CBD5E1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-2 overflow-x-auto">
          {collections.map((col) => (
            <button
              key={col}
              onClick={() => setSelectedCollection(col)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCollection === col
                  ? 'bg-[#1A438B] text-white'
                  : 'bg-[#F4F6FA] text-[#334155] hover:bg-[#EBF1FA] hover:text-[#1A438B]'
              }`}
            >
              {col === 'All' ? 'All Collections' : `${col} Holidays`}
            </button>
          ))}
        </div>
      </div>

      {/* Main Catalogue: Filter Sidebar + Package Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Left Filter Sidebar */}
        <aside className="lg:col-span-3 bg-white rounded-xl border border-[#CBD5E1] p-5 space-y-6 lg:sticky lg:top-[128px]">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-[#0F172A] flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#1A438B]" />
              Filter Packages
            </h2>
            <button
              onClick={resetFilters}
              className="text-xs font-semibold text-[#1A438B] hover:text-[#F58A27] inline-flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              Reset
            </button>
          </div>

          <div>
            <label htmlFor="pkg-search" className="block text-xs font-bold text-[#334155] mb-2">
              Search Destination
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="pkg-search"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Switzerland, Bali, London..."
                className="w-full pl-9 pr-3 py-2 text-sm bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
              />
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold text-[#334155] mb-2">Region</h3>
            <div className="space-y-1.5">
              {regions.map((region) => (
                <button
                  key={region}
                  onClick={() => setSelectedRegion(region)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    selectedRegion === region
                      ? 'bg-[#EBF1FA] text-[#1A438B] font-bold'
                      : 'text-[#475569] hover:bg-[#F4F6FA]'
                  }`}
                >
                  <span>{region === 'All' ? 'All Regions' : region}</span>
                  <span className="font-mono tabular-nums text-[11px] opacity-75">
                    {region === 'All'
                      ? publishedPackages.length
                      : publishedPackages.filter((p) => p.region === region).length}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold text-[#334155] mb-2">Duration</h3>
            <div className="space-y-1.5">
              {durations.map((d) => (
                <button
                  key={d.value}
                  onClick={() => setSelectedDuration(d.value)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    selectedDuration === d.value
                      ? 'bg-[#EBF1FA] text-[#1A438B] font-bold'
                      : 'text-[#475569] hover:bg-[#F4F6FA]'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-bold text-[#334155]">Starting Price</h3>
              <span className="text-xs font-mono tabular-nums font-bold text-[#1A438B]">
                ≤ SAR {maxPrice.toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min={2000}
              max={10000}
              step={250}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#1A438B]"
            />
            <div className="flex justify-between text-[11px] font-mono tabular-nums text-[#64748B] mt-1">
              <span>SAR 2,000</span>
              <span>SAR 10,000</span>
            </div>
          </div>

          {/* Advisor Note */}
          <div className="p-4 rounded-xl bg-[#FFF4EB] border border-[#F58A27]/30 space-y-2">
            <h3 className="text-xs font-bold text-[#7C2D12]">Want a different hotel or dates?</h3>
            <p className="text-xs text-[#7C2D12]/85 leading-relaxed">
              Every holiday can be tailored with business-class flights, connecting rooms, or multi-city rail.
            </p>
            <button
              onClick={() => navigate('customized')}
              className="mt-1 inline-flex items-center gap-1.5 text-xs font-bold text-[#B45309] hover:text-[#7C2D12] cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Request Custom Itinerary
            </button>
          </div>
        </aside>

        {/* Right Package Listing */}
        <div className="lg:col-span-9 space-y-5">
          {/* Results & Sorting Bar */}
          <div className="bg-white rounded-xl border border-[#CBD5E1] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm text-[#334155]">
              Showing <span className="font-bold font-mono tabular-nums text-[#0F172A]">{filtered.length}</span> holiday packages
            </div>
            <div className="flex items-center gap-2">
              <label htmlFor="sort-pkg" className="text-xs font-semibold text-[#64748B]">
                Sort by
              </label>
              <select
                id="sort-pkg"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="text-xs font-semibold bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg px-3 py-1.5 text-[#0F172A]"
              >
                <option value="featured">Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="duration">Longest Duration</option>
              </select>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="bg-white rounded-xl border border-[#CBD5E1] p-12 text-center">
              <p className="text-base font-bold text-[#0F172A] mb-1">No packages match your filters</p>
              <p className="text-sm text-[#64748B] mb-5">Try expanding your price ceiling or switching regions.</p>
              <button
                onClick={resetFilters}
                className="px-4 py-2 text-xs font-semibold bg-[#1A438B] text-white rounded-lg cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map((pkg) => (
                <article
                  key={pkg.id}
                  className="bg-white rounded-xl border border-[#CBD5E1] overflow-hidden flex flex-col hover:border-[#1A438B] hover:shadow-md transition-all group"
                >
                  <button
                    onClick={() => navigate('package-detail', pkg.slug)}
                    className="relative aspect-[4/3] overflow-hidden bg-[#E2E8F0] block text-left cursor-pointer"
                  >
                    <SmartImage
                      src={pkg.coverImage}
                      alt={pkg.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </button>
                  <div className="p-4 flex-1 flex flex-col">
                    <div className="flex items-center gap-1.5 text-xs text-[#64748B] mb-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#1A438B] shrink-0" />
                      <span className="truncate">{pkg.country}</span>
                      <span aria-hidden="true">·</span>
                      <span>{pkg.collection}</span>
                    </div>
                    <h3 className="text-base font-bold text-[#0F172A] group-hover:text-[#1A438B] transition-colors leading-snug mb-1.5">
                      <button
                        onClick={() => navigate('package-detail', pkg.slug)}
                        className="text-left cursor-pointer"
                      >
                        {pkg.title}
                      </button>
                    </h3>
                    <p className="text-xs text-[#475569] leading-relaxed line-clamp-2 mb-3 flex-1">
                      {pkg.summary}
                    </p>
                    <div className="flex items-center gap-3 text-xs text-[#475569] mb-4 font-mono tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#0E7490]" />
                        {pkg.nights}N / {pkg.days}D
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-sans truncate">{pkg.bestSeason}</span>
                    </div>
                    <div className="pt-3 border-t border-[#E2E8F0] flex items-end justify-between gap-2">
                      <div>
                        <div className="text-[11px] text-[#64748B]">Starting from</div>
                        <div className="text-lg font-bold font-mono tabular-nums text-[#1A438B] leading-tight">
                          SAR {pkg.startingPriceSAR.toLocaleString()}
                        </div>
                      </div>
                      <button
                        onClick={() => navigate('package-detail', pkg.slug)}
                        className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold rounded-lg bg-[#EBF1FA] text-[#1A438B] hover:bg-[#1A438B] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        View Package
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Custom Package CTA */}
          <div className="bg-white rounded-xl border border-[#CBD5E1] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <div className="hidden sm:block w-24 h-16 rounded-lg overflow-hidden shrink-0">
                <SmartImage src={IMG.customPlanning} alt="Custom travel planning" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#0F172A]">Need a tailored family or honeymoon package?</h3>
                <p className="text-xs text-[#475569] mt-0.5">
                  Combine cities like London + Paris or Switzerland + Italy with custom hotels and flights.
                </p>
              </div>
            </div>
            <button
              onClick={() => navigate('customized')}
              className="px-4 py-2.5 text-xs font-bold rounded-lg bg-[#F58A27] hover:bg-[#e07918] text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Customize Holiday
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
