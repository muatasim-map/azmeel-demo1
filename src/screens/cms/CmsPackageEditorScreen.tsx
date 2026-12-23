import { useState } from 'react';
import {
  ChevronDown,
  Plus,
  Trash2,
  ExternalLink,
  Send,
  Image as ImageIcon,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { StatusLabel } from '../../components/StatusText';
import { SmartImage } from '../../components/SmartImage';
import { MediaLibraryModal } from '../../components/MediaLibraryModal';
import { ItineraryDay } from '../../types';

type EditorSection =
  | 'overview'
  | 'media'
  | 'pricing'
  | 'highlights'
  | 'itinerary'
  | 'inclusions'
  | 'seo';

export function CmsPackageEditorScreen({ packageId }: { packageId?: string }) {
  const { state, updatePackage, navigate, publishAllChanges, notify } = useStore();
  const pkg =
    state.packages.find((p) => p.id === packageId || p.slug === packageId) ||
    state.packages.find((p) => p.id === 'pkg-switzerland') ||
    state.packages[0];

  const [section, setSection] = useState<EditorSection>('itinerary');
  const [expandedDay, setExpandedDay] = useState<string>(pkg.itinerary[1]?.id || pkg.itinerary[0]?.id || '');
  const [mediaTarget, setMediaTarget] = useState<'cover' | string | null>(null);

  const durationMatch = pkg.itinerary.length === pkg.days;

  const updateDay = (dayId: string, patch: Partial<ItineraryDay>) => {
    updatePackage({
      ...pkg,
      status: 'Unpublished Changes',
      itinerary: pkg.itinerary.map((d) => (d.id === dayId ? { ...d, ...patch } : d)),
    });
  };

  const addDay = () => {
    const nextNum = pkg.itinerary.length + 1;
    const newDay: ItineraryDay = {
      id: `day-${Date.now()}`,
      dayNumber: nextNum,
      title: `Day ${nextNum} Activities`,
      location: pkg.destination,
      description: 'Describe key excursions, travel pacing, and highlights for this day.',
      activities: ['Morning sightseeing'],
    };
    updatePackage({
      ...pkg,
      status: 'Unpublished Changes',
      itinerary: [...pkg.itinerary, newDay],
    });
    setExpandedDay(newDay.id);
    notify(`Added Day ${nextNum} to itinerary.`);
  };

  const removeDay = (dayId: string) => {
    const next = pkg.itinerary
      .filter((d) => d.id !== dayId)
      .map((d, i) => ({ ...d, dayNumber: i + 1 }));
    updatePackage({ ...pkg, status: 'Unpublished Changes', itinerary: next });
    notify('Itinerary day removed.', 'info');
  };

  const navSections: { id: EditorSection; label: string; count?: string }[] = [
    { id: 'overview', label: 'Package Overview' },
    { id: 'media', label: 'Media & Gallery', count: String(pkg.gallery.length) },
    { id: 'pricing', label: 'Pricing & Quote Display' },
    { id: 'highlights', label: 'Package Highlights', count: String(pkg.highlights.length) },
    { id: 'itinerary', label: 'Day-wise Itinerary', count: `${pkg.itinerary.length}/${pkg.days}` },
    { id: 'inclusions', label: 'Inclusions & Exclusions' },
    { id: 'seo', label: 'SEO & Publication' },
  ];

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-[#F4F6FA]">
      {/* Persistent Editing Toolbar */}
      <header className="h-14 bg-white border-b border-[#CBD5E1] px-5 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <h1 className="text-base font-bold text-[#0F172A] truncate">{pkg.title}</h1>
          <StatusLabel status={pkg.status} />
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <select
            value={pkg.id}
            onChange={(e) => navigate('cms-package-editor', e.target.value)}
            className="hidden md:block text-xs font-semibold bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg px-2.5 py-1.5"
            aria-label="Switch package"
          >
            {state.packages.map((p) => (
              <option key={p.id} value={p.id}>{p.title}</option>
            ))}
          </select>
          <button
            onClick={() => navigate('package-detail', pkg.slug)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#1A438B] bg-[#EBF1FA] hover:bg-[#DCE7F7] rounded-lg cursor-pointer"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            View Live A03
          </button>
          <button
            onClick={publishAllChanges}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-white bg-[#1A438B] hover:bg-[#0E2247] rounded-lg cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            Publish
          </button>
        </div>
      </header>

      {/* 3-Panel Editing Workspace */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
        {/* Left Panel: Package Sections */}
        <aside className="lg:col-span-3 bg-white border-r border-[#CBD5E1] p-3 overflow-y-auto space-y-1">
          <div className="px-2.5 py-1.5 text-[11px] font-semibold text-[#64748B]">Package Sections</div>
          {navSections.map((s) => (
            <button
              key={s.id}
              onClick={() => setSection(s.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                section === s.id ? 'bg-[#EBF1FA] text-[#1A438B]' : 'text-[#334155] hover:bg-[#F4F6FA]'
              }`}
            >
              <span>{s.label}</span>
              {s.count && (
                <span className="font-mono tabular-nums text-[11px] opacity-75">{s.count}</span>
              )}
            </button>
          ))}
        </aside>

        {/* Center Panel: Active Section Editor */}
        <section className="lg:col-span-6 overflow-y-auto p-5 sm:p-6 space-y-5">
          {section === 'itinerary' && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-[#0F172A]">Day-wise Itinerary</h2>
                  <p className="text-xs text-[#64748B]">Edits sync immediately with the public package details page.</p>
                </div>
                <button
                  onClick={addDay}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-white bg-[#1A438B] hover:bg-[#0E2247] rounded-lg cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Day
                </button>
              </div>

              {/* Duration Match Strip */}
              <div
                className={`px-4 py-2.5 rounded-lg border text-xs flex items-center gap-2 ${
                  durationMatch
                    ? 'bg-[#F0FDF4] border-[#15803D]/25 text-[#166534]'
                    : 'bg-[#FFF4EB] border-[#F58A27]/35 text-[#7C2D12]'
                }`}
              >
                {durationMatch ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <AlertTriangle className="w-4 h-4 shrink-0" />}
                <span>
                  {durationMatch
                    ? `Itinerary matches package duration (${pkg.itinerary.length} of ${pkg.days} days configured).`
                    : `Duration mismatch: ${pkg.itinerary.length} days added, package expects ${pkg.days} days.`}
                </span>
              </div>

              <div className="space-y-3">
                {pkg.itinerary.map((day) => {
                  const open = expandedDay === day.id;
                  return (
                    <div key={day.id} className="bg-white rounded-xl border border-[#CBD5E1] overflow-hidden">
                      <button
                        onClick={() => setExpandedDay(open ? '' : day.id)}
                        className={`w-full px-4 py-3 flex items-center justify-between gap-3 text-left cursor-pointer ${
                          open ? 'bg-[#EBF1FA]/70' : 'hover:bg-[#F8FAFC]'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="px-2 py-0.5 rounded bg-[#1A438B] text-white text-xs font-mono font-bold tabular-nums shrink-0">
                            Day {String(day.dayNumber).padStart(2, '0')}
                          </span>
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-[#0F172A] truncate">{day.title}</div>
                            <div className="text-[11px] text-[#64748B] truncate">{day.location}</div>
                          </div>
                        </div>
                        <ChevronDown className={`w-4 h-4 text-[#475569] shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
                      </button>

                      {open && (
                        <div className="p-4 border-t border-[#E2E8F0] space-y-4">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-[11px] font-bold text-[#334155] mb-1">Day Heading</label>
                              <input
                                type="text"
                                value={day.title}
                                onChange={(e) => updateDay(day.id, { title: e.target.value })}
                                className="w-full px-3 py-2 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                              />
                            </div>
                            <div>
                              <label className="block text-[11px] font-bold text-[#334155] mb-1">Location / Route</label>
                              <input
                                type="text"
                                value={day.location}
                                onChange={(e) => updateDay(day.id, { location: e.target.value })}
                                className="w-full px-3 py-2 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-[11px] font-bold text-[#334155] mb-1">Description</label>
                            <textarea
                              rows={3}
                              value={day.description}
                              onChange={(e) => updateDay(day.id, { description: e.target.value })}
                              className="w-full px-3 py-2 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                            />
                          </div>

                          <div className="flex items-center gap-3">
                            <div className="w-24 h-16 rounded-lg overflow-hidden bg-[#E2E8F0] shrink-0">
                              <SmartImage src={day.image || pkg.coverImage} alt={day.title} />
                            </div>
                            <button
                              onClick={() => setMediaTarget(day.id)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#1A438B] bg-[#EBF1FA] hover:bg-[#DCE7F7] rounded-lg cursor-pointer"
                            >
                              <ImageIcon className="w-3.5 h-3.5" />
                              {day.image ? 'Change Day Photo' : 'Attach Day Photo'}
                            </button>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div>
                              <label className="block text-[11px] font-bold text-[#334155] mb-1">Meals</label>
                              <input
                                type="text"
                                value={day.meals || ''}
                                onChange={(e) => updateDay(day.id, { meals: e.target.value })}
                                placeholder="Daily breakfast"
                                className="w-full px-2.5 py-1.5 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                              />
                            </div>
                            <div>
                              <label className="block text-[11px] font-bold text-[#334155] mb-1">Transport</label>
                              <input
                                type="text"
                                value={day.transport || ''}
                                onChange={(e) => updateDay(day.id, { transport: e.target.value })}
                                placeholder="Train / Private car"
                                className="w-full px-2.5 py-1.5 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                              />
                            </div>
                            <div>
                              <label className="block text-[11px] font-bold text-[#334155] mb-1">Stay</label>
                              <input
                                type="text"
                                value={day.stay || ''}
                                onChange={(e) => updateDay(day.id, { stay: e.target.value })}
                                placeholder="4★ Hotel"
                                className="w-full px-2.5 py-1.5 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                              />
                            </div>
                          </div>

                          <div className="flex justify-end pt-2 border-t border-[#E2E8F0]">
                            <button
                              onClick={() => removeDay(day.id)}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#DC2626] hover:underline cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" /> Remove Day
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {section === 'overview' && (
            <div className="bg-white rounded-xl border border-[#CBD5E1] p-5 space-y-4">
              <h2 className="text-lg font-bold text-[#0F172A]">Package Overview</h2>
              <div>
                <label className="block text-xs font-bold text-[#334155] mb-1">Package Title</label>
                <input
                  type="text"
                  value={pkg.title}
                  onChange={(e) => updatePackage({ ...pkg, title: e.target.value, status: 'Unpublished Changes' })}
                  className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1">Destination</label>
                  <input
                    type="text"
                    value={pkg.destination}
                    onChange={(e) => updatePackage({ ...pkg, destination: e.target.value, status: 'Unpublished Changes' })}
                    className="w-full px-3 py-2 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1">Country</label>
                  <input
                    type="text"
                    value={pkg.country}
                    onChange={(e) => updatePackage({ ...pkg, country: e.target.value, status: 'Unpublished Changes' })}
                    className="w-full px-3 py-2 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#334155] mb-1">Card Summary</label>
                <textarea
                  rows={2}
                  value={pkg.summary}
                  onChange={(e) => updatePackage({ ...pkg, summary: e.target.value, status: 'Unpublished Changes' })}
                  className="w-full px-3 py-2 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#334155] mb-1">Full Overview</label>
                <textarea
                  rows={4}
                  value={pkg.overview}
                  onChange={(e) => updatePackage({ ...pkg, overview: e.target.value, status: 'Unpublished Changes' })}
                  className="w-full px-3 py-2 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                />
              </div>
            </div>
          )}

          {section === 'media' && (
            <div className="bg-white rounded-xl border border-[#CBD5E1] p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-[#0F172A]">Media & Gallery</h2>
                <button
                  onClick={() => setMediaTarget('cover')}
                  className="px-3 py-1.5 text-xs font-bold text-white bg-[#1A438B] rounded-lg cursor-pointer"
                >
                  Replace Cover Image
                </button>
              </div>
              <div className="aspect-[16/9] rounded-xl overflow-hidden bg-[#E2E8F0]">
                <SmartImage src={pkg.coverImage} alt={pkg.title} />
              </div>
              <div className="grid grid-cols-3 gap-3">
                {pkg.gallery.map((g, i) => (
                  <div key={i} className="aspect-[4/3] rounded-lg overflow-hidden bg-[#E2E8F0]">
                    <SmartImage src={g} alt={`${pkg.title} gallery ${i + 1}`} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {section === 'pricing' && (
            <div className="bg-white rounded-xl border border-[#CBD5E1] p-5 space-y-4">
              <h2 className="text-lg font-bold text-[#0F172A]">Pricing & Quote Display</h2>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1">Starting Price (SAR)</label>
                  <input
                    type="number"
                    value={pkg.startingPriceSAR}
                    onChange={(e) =>
                      updatePackage({ ...pkg, startingPriceSAR: Number(e.target.value), status: 'Unpublished Changes' })
                    }
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1">Nights</label>
                  <input
                    type="number"
                    value={pkg.nights}
                    onChange={(e) =>
                      updatePackage({ ...pkg, nights: Number(e.target.value), status: 'Unpublished Changes' })
                    }
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1">Days</label>
                  <input
                    type="number"
                    value={pkg.days}
                    onChange={(e) =>
                      updatePackage({ ...pkg, days: Number(e.target.value), status: 'Unpublished Changes' })
                    }
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#334155] mb-1">Price Note</label>
                <input
                  type="text"
                  value={pkg.priceNote}
                  onChange={(e) => updatePackage({ ...pkg, priceNote: e.target.value, status: 'Unpublished Changes' })}
                  className="w-full px-3 py-2 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                />
              </div>
            </div>
          )}

          {section === 'highlights' && (
            <div className="bg-white rounded-xl border border-[#CBD5E1] p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-[#0F172A]">Package Highlights</h2>
                <button
                  onClick={() => updatePackage({ ...pkg, highlights: [...pkg.highlights, 'New highlight item'], status: 'Unpublished Changes' })}
                  className="px-3 py-1.5 text-xs font-bold text-[#1A438B] bg-[#EBF1FA] rounded-lg cursor-pointer"
                >
                  + Add Highlight
                </button>
              </div>
              {pkg.highlights.map((h, i) => (
                <div key={i} className="flex gap-2">
                  <input
                    type="text"
                    value={h}
                    onChange={(e) => {
                      const next = [...pkg.highlights];
                      next[i] = e.target.value;
                      updatePackage({ ...pkg, highlights: next, status: 'Unpublished Changes' });
                    }}
                    className="flex-1 px-3 py-2 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                  />
                  <button
                    onClick={() =>
                      updatePackage({
                        ...pkg,
                        highlights: pkg.highlights.filter((_, idx) => idx !== i),
                        status: 'Unpublished Changes',
                      })
                    }
                    className="p-2 text-[#64748B] hover:text-[#DC2626] cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {section === 'inclusions' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl border border-[#CBD5E1] p-4 space-y-2.5">
                <h3 className="text-sm font-bold text-[#15803D]">Inclusions</h3>
                {pkg.inclusions.map((inc, i) => (
                  <input
                    key={i}
                    type="text"
                    value={inc}
                    onChange={(e) => {
                      const next = [...pkg.inclusions];
                      next[i] = e.target.value;
                      updatePackage({ ...pkg, inclusions: next, status: 'Unpublished Changes' });
                    }}
                    className="w-full px-3 py-1.5 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                  />
                ))}
              </div>
              <div className="bg-white rounded-xl border border-[#CBD5E1] p-4 space-y-2.5">
                <h3 className="text-sm font-bold text-[#B45309]">Exclusions</h3>
                {pkg.exclusions.map((exc, i) => (
                  <input
                    key={i}
                    type="text"
                    value={exc}
                    onChange={(e) => {
                      const next = [...pkg.exclusions];
                      next[i] = e.target.value;
                      updatePackage({ ...pkg, exclusions: next, status: 'Unpublished Changes' });
                    }}
                    className="w-full px-3 py-1.5 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                  />
                ))}
              </div>
            </div>
          )}

          {section === 'seo' && (
            <div className="bg-white rounded-xl border border-[#CBD5E1] p-5 space-y-4">
              <h2 className="text-lg font-bold text-[#0F172A]">SEO & Publication</h2>
              <div>
                <label className="block text-xs font-bold text-[#334155] mb-1">SEO Title</label>
                <input
                  type="text"
                  value={pkg.seoTitle}
                  onChange={(e) => updatePackage({ ...pkg, seoTitle: e.target.value, status: 'Unpublished Changes' })}
                  className="w-full px-3 py-2 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#334155] mb-1">Meta Description</label>
                <textarea
                  rows={3}
                  value={pkg.seoDescription}
                  onChange={(e) => updatePackage({ ...pkg, seoDescription: e.target.value, status: 'Unpublished Changes' })}
                  className="w-full px-3 py-2 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                />
              </div>
            </div>
          )}
        </section>

        {/* Right Panel: Live Card Preview */}
        <aside className="lg:col-span-3 bg-white border-l border-[#CBD5E1] p-4 overflow-y-auto space-y-4">
          <div className="text-xs font-bold text-[#0F172A]">Live Public Card Preview</div>
          <div className="rounded-xl border border-[#CBD5E1] overflow-hidden">
            <div className="aspect-[4/3] bg-[#E2E8F0]">
              <SmartImage src={pkg.coverImage} alt={pkg.title} />
            </div>
            <div className="p-3.5 space-y-1.5">
              <div className="text-[11px] text-[#64748B] font-mono tabular-nums">
                {pkg.country} · {pkg.nights}N/{pkg.days}D
              </div>
              <div className="text-sm font-bold text-[#0F172A]">{pkg.title}</div>
              <p className="text-xs text-[#475569] line-clamp-2">{pkg.summary}</p>
              <div className="pt-2 border-t border-[#E2E8F0] font-mono tabular-nums text-sm font-extrabold text-[#1A438B]">
                SAR {pkg.startingPriceSAR.toLocaleString()}
              </div>
            </div>
          </div>
          <div className="p-3.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-xs space-y-1.5">
            <div className="flex justify-between">
              <span className="text-[#64748B]">Days added</span>
              <span className="font-mono tabular-nums font-bold">{pkg.itinerary.length} / {pkg.days}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748B]">Highlights</span>
              <span className="font-mono tabular-nums font-bold">{pkg.highlights.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748B]">Last updated</span>
              <span className="font-mono tabular-nums">{pkg.updatedAt}</span>
            </div>
          </div>
        </aside>
      </div>

      <MediaLibraryModal
        open={mediaTarget !== null}
        onClose={() => setMediaTarget(null)}
        currentUrl={mediaTarget === 'cover' ? pkg.coverImage : undefined}
        onSelect={(url) => {
          if (mediaTarget === 'cover') {
            updatePackage({ ...pkg, coverImage: url, status: 'Unpublished Changes' });
          } else if (mediaTarget) {
            updateDay(mediaTarget, { image: url });
          }
          notify('Photo attached.');
        }}
      />
    </div>
  );
}
