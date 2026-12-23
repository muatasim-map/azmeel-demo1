import { useState, useMemo } from 'react';
import {
  Search,
  Plus,
  LayoutGrid,
  List,
  Trash2,
  FileEdit,
  ExternalLink,
  X,
  Image as ImageIcon,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { StatusLabel } from '../../components/StatusText';
import { SmartImage } from '../../components/SmartImage';
import { MediaLibraryModal } from '../../components/MediaLibraryModal';
import { HolidayPackage } from '../../types';
import { IMG } from '../../data/seed';

export function CmsContentManagerScreen({ openCreate }: { openCreate?: boolean }) {
  const {
    state,
    cmsModule,
    navigate,
    updatePackage,
    createPackage,
    deletePackage,
    notify,
  } = useStore();

  const [query, setQuery] = useState('');
  const [regionFilter, setRegionFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');
  const [selectedId, setSelectedId] = useState<string>(state.packages[0]?.id || '');
  const [bulkSelected, setBulkSelected] = useState<string[]>([]);
  const [mediaOpen, setMediaOpen] = useState(false);

  const isPackagesLike = cmsModule === 'packages' || cmsModule === 'cruises' || cmsModule === 'offers' || cmsModule === 'collections';

  const moduleTitles: Record<string, string> = {
    packages: 'Holiday Packages',
    cruises: 'Cruises',
    services: 'Travel Services',
    destinations: 'Countries & Cities',
    'top-cities': 'Top 10 Cities',
    offers: 'Seasonal Offers',
    collections: 'Holiday Collections',
    guides: 'Travel Guides',
    media: 'Media Library',
  };

  const filteredPackages = useMemo(() => {
    const q = query.trim().toLowerCase();
    return state.packages.filter((p) => {
      if (cmsModule === 'cruises' && !p.isCruise) return false;
      if (cmsModule === 'packages' && p.isCruise) return false;
      const matchQ = !q || p.title.toLowerCase().includes(q) || p.country.toLowerCase().includes(q);
      const matchReg = regionFilter === 'All' || p.region === regionFilter;
      const matchStatus = statusFilter === 'All' || p.status === statusFilter;
      return matchQ && matchReg && matchStatus;
    });
  }, [state.packages, cmsModule, query, regionFilter, statusFilter]);

  const activePackage =
    state.packages.find((p) => p.id === selectedId) || filteredPackages[0] || state.packages[0];

  const handleCreateNewPackage = () => {
    const id = `pkg-${Date.now()}`;
    const newPkg: HolidayPackage = {
      id,
      slug: `new-holiday-${Date.now().toString().slice(-4)}`,
      title: cmsModule === 'cruises' ? 'New Seasonal Cruise' : 'New Holiday Package',
      destination: 'To be assigned',
      country: 'Europe',
      region: cmsModule === 'cruises' ? 'Cruises' : 'Europe',
      collection: 'Family',
      nights: 5,
      days: 6,
      startingPriceSAR: 4200,
      priceNote: 'Per person on twin sharing',
      departureCity: 'Riyadh · Jeddah',
      bestSeason: 'Year-round',
      coverImage: IMG.alpineHero,
      gallery: [IMG.alpineHero],
      summary: 'Draft package ready for itinerary and hotel details.',
      overview: 'Update this overview in the Package & Itinerary Editor.',
      highlights: ['4-star accommodation with breakfast'],
      itinerary: [
        { id: `${id}-d1`, dayNumber: 1, title: 'Arrival & Hotel Transfer', location: 'City Centre', description: 'Private airport meet-and-greet.', activities: ['Airport transfer'] },
      ],
      inclusions: ['Daily breakfast'],
      exclusions: ['International flights'],
      travelInfo: { visaNote: 'Check embassy rules.', flightNote: 'Quoted separately.', hotelStandard: '4★', cancellationNote: 'Flexible terms.' },
      hotelSummary: '4★ Central Hotel',
      transportSummary: 'Private Transfers',
      status: 'Draft',
      featured: false,
      isCruise: cmsModule === 'cruises',
      updatedAt: new Date().toISOString().slice(0, 10),
      seoTitle: 'New Holiday Package — Azmeel Travels',
      seoDescription: 'Curated package draft.',
    };
    createPackage(newPkg);
    setSelectedId(id);
    notify('Draft created. Opening editor...');
    navigate('cms-package-editor', id);
  };

  if (openCreate) {
    // Allow user to click button cleanly without render-time side effect
  }

  const toggleBulk = (id: string) => {
    setBulkSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleBulkPublish = () => {
    bulkSelected.forEach((id) => {
      const p = state.packages.find((x) => x.id === id);
      if (p) updatePackage({ ...p, status: 'Published' });
    });
    notify(`${bulkSelected.length} package(s) marked Published.`);
    setBulkSelected([]);
  };

  return (
    <div className="min-h-full flex flex-col bg-[#F4F6FA]">
      {/* Persistent Module Header Bar */}
      <header className="sticky top-0 z-30 h-14 bg-white border-b border-[#CBD5E1] px-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <h1 className="text-base sm:text-lg font-bold text-[#0F172A] truncate">
            {moduleTitles[cmsModule] || 'Content Manager'}
          </h1>
          <span className="hidden sm:inline text-xs text-[#64748B] font-mono tabular-nums">
            {isPackagesLike ? filteredPackages.length : cmsModule === 'services' ? state.services.length : cmsModule === 'media' ? state.media.length : state.destinations.length} records
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {isPackagesLike && (
            <button
              onClick={handleCreateNewPackage}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-white bg-[#1A438B] hover:bg-[#0E2247] rounded-lg cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add {cmsModule === 'cruises' ? 'Cruise' : 'Package'}
            </button>
          )}
        </div>
      </header>

      <div className="p-5 flex-1">
        {/* Specialized Views for Non-Package Modules */}
        {cmsModule === 'services' && (
          <div className="bg-white rounded-xl border border-[#CBD5E1] overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#64748B]">
                <tr>
                  <th className="py-3 px-4 font-semibold">Service Page</th>
                  <th className="py-3 px-4 font-semibold">URL Path</th>
                  <th className="py-3 px-4 font-semibold">Checklist Items</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                  <th className="py-3 px-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {state.services.map((s) => (
                  <tr key={s.id} className="hover:bg-[#F8FAFC]">
                    <td className="py-3 px-4 font-bold text-[#0F172A]">{s.name}</td>
                    <td className="py-3 px-4 font-mono text-[#475569]">/services/{s.slug}</td>
                    <td className="py-3 px-4 font-mono tabular-nums text-[#475569]">{s.checklistItems.length}</td>
                    <td className="py-3 px-4"><StatusLabel status={s.status} /></td>
                    <td className="py-3 px-4 text-right space-x-3">
                      <button
                        onClick={() => navigate('service', s.slug)}
                        className="text-[#475569] hover:text-[#1A438B] font-semibold cursor-pointer"
                      >
                        View
                      </button>
                      <button
                        onClick={() => navigate('cms-page-editor', s.id)}
                        className="text-[#1A438B] font-bold hover:underline cursor-pointer"
                      >
                        Edit Content
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {(cmsModule === 'destinations' || cmsModule === 'top-cities') && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {state.destinations
              .filter((d) => (cmsModule === 'top-cities' ? d.isTopCity : true))
              .map((d) => (
                <div key={d.id} className="bg-white rounded-xl border border-[#CBD5E1] overflow-hidden flex flex-col">
                  <div className="aspect-[16/9] bg-[#E2E8F0]">
                    <SmartImage src={d.heroImage} alt={d.name} />
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h3 className="text-base font-bold text-[#0F172A]">{d.name}</h3>
                      <StatusLabel status={d.status} />
                    </div>
                    <p className="text-xs text-[#64748B] mb-3">{d.country} · {d.flightDuration}</p>
                    <button
                      onClick={() => navigate('destination', d.slug)}
                      className="mt-auto inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold text-[#1A438B] bg-[#EBF1FA] hover:bg-[#1A438B] hover:text-white rounded-lg transition-colors cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      View Destination Guide
                    </button>
                  </div>
                </div>
              ))}
          </div>
        )}

        {cmsModule === 'guides' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {state.guides.map((g) => (
              <div key={g.id} className="bg-white rounded-xl border border-[#CBD5E1] overflow-hidden">
                <div className="aspect-[16/10] bg-[#E2E8F0]">
                  <SmartImage src={g.image} alt={g.title} />
                </div>
                <div className="p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#64748B]">
                    <span>{g.category}</span>
                    <StatusLabel status={g.status} />
                  </div>
                  <h3 className="text-sm font-bold text-[#0F172A]">{g.title}</h3>
                  <p className="text-xs text-[#475569]">{g.summary}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {cmsModule === 'media' && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {state.media.map((m) => (
              <div key={m.id} className="bg-white rounded-xl border border-[#CBD5E1] overflow-hidden">
                <div className="aspect-[4/3] bg-[#E2E8F0]">
                  <SmartImage src={m.url} alt={m.alt} />
                </div>
                <div className="p-3">
                  <div className="text-xs font-bold text-[#0F172A] truncate">{m.title}</div>
                  <div className="text-[11px] font-mono tabular-nums text-[#64748B] mt-0.5">
                    {m.category} · {m.dimensions}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Primary Packages / Cruises Workspace (Table + Quick Edit Drawer) */}
        {isPackagesLike && (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
            <div className="xl:col-span-8 space-y-4">
              {/* Filter Bar */}
              <div className="bg-white rounded-xl border border-[#CBD5E1] p-3 flex flex-wrap items-center gap-3">
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search title or country..."
                    className="w-full pl-9 pr-3 py-1.5 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                  />
                </div>
                <select
                  value={regionFilter}
                  onChange={(e) => setRegionFilter(e.target.value)}
                  className="px-2.5 py-1.5 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                >
                  <option value="All">All Regions</option>
                  <option value="Europe">Europe</option>
                  <option value="Asia">Asia</option>
                  <option value="Middle East">Middle East</option>
                  <option value="Caucasus">Caucasus</option>
                  <option value="Cruises">Cruises</option>
                </select>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-2.5 py-1.5 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                >
                  <option value="All">All Statuses</option>
                  <option value="Published">Published</option>
                  <option value="Draft">Draft</option>
                  <option value="Unpublished Changes">Unpublished Changes</option>
                </select>
                <div className="flex items-center gap-1 bg-[#EEF2F7] p-0.5 rounded-lg">
                  <button
                    onClick={() => setViewMode('table')}
                    className={`p-1.5 rounded-md cursor-pointer ${viewMode === 'table' ? 'bg-white text-[#1A438B] shadow-xs' : 'text-[#64748B]'}`}
                    aria-label="Table view"
                  >
                    <List className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-1.5 rounded-md cursor-pointer ${viewMode === 'grid' ? 'bg-white text-[#1A438B] shadow-xs' : 'text-[#64748B]'}`}
                    aria-label="Grid view"
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {bulkSelected.length > 0 && (
                <div className="bg-[#0E2247] text-white px-4 py-2.5 rounded-xl flex items-center justify-between text-xs">
                  <span>{bulkSelected.length} selected</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleBulkPublish}
                      className="px-3 py-1 rounded bg-[#F58A27] text-white font-bold cursor-pointer"
                    >
                      Mark Published
                    </button>
                    <button onClick={() => setBulkSelected([])} className="text-white/75 hover:text-white cursor-pointer">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {viewMode === 'table' ? (
                <div className="bg-white rounded-xl border border-[#CBD5E1] overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#64748B]">
                      <tr>
                        <th className="py-3 px-3 w-8"></th>
                        <th className="py-3 px-3 font-semibold">Package</th>
                        <th className="py-3 px-3 font-semibold">Duration</th>
                        <th className="py-3 px-3 font-semibold text-right">Starting Price</th>
                        <th className="py-3 px-3 font-semibold">Status</th>
                        <th className="py-3 px-3 font-semibold text-right">Edit</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0]">
                      {filteredPackages.map((p) => {
                        const selected = activePackage?.id === p.id;
                        return (
                          <tr
                            key={p.id}
                            onClick={() => setSelectedId(p.id)}
                            className={`cursor-pointer transition-colors ${selected ? 'bg-[#EBF1FA]/60' : 'hover:bg-[#F8FAFC]'}`}
                          >
                            <td className="py-2.5 px-3" onClick={(e) => e.stopPropagation()}>
                              <input
                                type="checkbox"
                                checked={bulkSelected.includes(p.id)}
                                onChange={() => toggleBulk(p.id)}
                                className="accent-[#1A438B]"
                              />
                            </td>
                            <td className="py-2.5 px-3">
                              <div className="flex items-center gap-3">
                                <div className="w-12 h-9 rounded overflow-hidden shrink-0 bg-[#E2E8F0]">
                                  <SmartImage src={p.coverImage} alt={p.title} />
                                </div>
                                <div className="min-w-0">
                                  <div className="font-bold text-[#0F172A] truncate">{p.title}</div>
                                  <div className="text-[11px] text-[#64748B] truncate">{p.country} · {p.collection}</div>
                                </div>
                              </div>
                            </td>
                            <td className="py-2.5 px-3 font-mono tabular-nums text-[#475569]">
                              {p.nights}N/{p.days}D
                            </td>
                            <td className="py-2.5 px-3 font-mono tabular-nums text-right font-bold text-[#1A438B]">
                              SAR {p.startingPriceSAR.toLocaleString()}
                            </td>
                            <td className="py-2.5 px-3"><StatusLabel status={p.status} /></td>
                            <td className="py-2.5 px-3 text-right" onClick={(e) => e.stopPropagation()}>
                              <button
                                onClick={() => navigate('cms-package-editor', p.id)}
                                className="text-[#1A438B] font-bold hover:underline cursor-pointer"
                              >
                                Full Editor
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredPackages.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setSelectedId(p.id)}
                      className={`bg-white rounded-xl border overflow-hidden text-left transition-all cursor-pointer ${
                        activePackage?.id === p.id ? 'border-[#1A438B] ring-2 ring-[#1A438B]/20' : 'border-[#CBD5E1]'
                      }`}
                    >
                      <div className="aspect-[16/10] bg-[#E2E8F0]">
                        <SmartImage src={p.coverImage} alt={p.title} />
                      </div>
                      <div className="p-3.5">
                        <div className="text-xs font-bold text-[#0F172A] truncate">{p.title}</div>
                        <div className="flex items-center justify-between mt-1.5">
                          <span className="text-xs font-mono tabular-nums text-[#1A438B] font-bold">
                            SAR {p.startingPriceSAR.toLocaleString()}
                          </span>
                          <StatusLabel status={p.status} />
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Edit Drawer */}
            {activePackage && (
              <aside className="xl:col-span-4 bg-white rounded-xl border border-[#CBD5E1] p-5 space-y-4 sticky top-[72px]">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[11px] font-semibold text-[#64748B]">Quick Edit Drawer</div>
                    <h2 className="text-base font-bold text-[#0F172A]">{activePackage.title}</h2>
                  </div>
                  <StatusLabel status={activePackage.status} />
                </div>

                <div className="relative aspect-[16/9] rounded-lg overflow-hidden bg-[#E2E8F0]">
                  <SmartImage src={activePackage.coverImage} alt={activePackage.title} />
                  <button
                    onClick={() => setMediaOpen(true)}
                    className="absolute bottom-2 right-2 px-2.5 py-1.5 rounded-lg bg-black/65 hover:bg-black/80 text-white text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <ImageIcon className="w-3 h-3" /> Change Cover
                  </button>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-[#334155] mb-1">Package Title</label>
                    <input
                      type="text"
                      value={activePackage.title}
                      onChange={(e) => updatePackage({ ...activePackage, title: e.target.value, status: 'Unpublished Changes' })}
                      className="w-full px-3 py-2 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#334155] mb-1">Starting Price (SAR)</label>
                      <input
                        type="number"
                        value={activePackage.startingPriceSAR}
                        onChange={(e) =>
                          updatePackage({ ...activePackage, startingPriceSAR: Number(e.target.value), status: 'Unpublished Changes' })
                        }
                        className="w-full px-3 py-2 text-xs font-mono tabular-nums bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#334155] mb-1">Status</label>
                      <select
                        value={activePackage.status}
                        onChange={(e) =>
                          updatePackage({ ...activePackage, status: e.target.value as HolidayPackage['status'] })
                        }
                        className="w-full px-2.5 py-2 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                      >
                        <option value="Published">Published</option>
                        <option value="Unpublished Changes">Unpublished Changes</option>
                        <option value="Draft">Draft</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E2E8F0] flex flex-col gap-2">
                  <button
                    onClick={() => navigate('cms-package-editor', activePackage.id)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#1A438B] hover:bg-[#0E2247] text-white text-xs font-bold cursor-pointer"
                  >
                    <FileEdit className="w-3.5 h-3.5" />
                    Open Package & Itinerary Editor
                  </button>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => navigate('package-detail', activePackage.slug)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-[#CBD5E1] text-xs font-semibold text-[#334155] hover:bg-[#F8FAFC] cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5" /> View Live
                    </button>
                    <button
                      onClick={() => {
                        if (state.packages.length <= 1) return;
                        deletePackage(activePackage.id);
                        notify('Package deleted.', 'info');
                      }}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-[#FCA5A5] text-xs font-semibold text-[#DC2626] hover:bg-[#FEF2F2] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Delete
                    </button>
                  </div>
                </div>
              </aside>
            )}
          </div>
        )}
      </div>

      {activePackage && (
        <MediaLibraryModal
          open={mediaOpen}
          onClose={() => setMediaOpen(false)}
          currentUrl={activePackage.coverImage}
          onSelect={(url) => {
            updatePackage({ ...activePackage, coverImage: url, status: 'Unpublished Changes' });
            notify('Cover image updated.');
          }}
        />
      )}
    </div>
  );
}
