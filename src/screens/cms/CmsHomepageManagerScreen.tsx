import { useState } from 'react';
import {
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  ExternalLink,
  CheckCircle2,
  Send,
  Layers,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { StatusLabel } from '../../components/StatusText';
import { SmartImage } from '../../components/SmartImage';

export function CmsHomepageManagerScreen() {
  const { state, reorderHomepageSections, updateHomepageSection, navigate, publishAllChanges, notify } = useStore();
  const ordered = [...state.homepageSections].sort((a, b) => a.order - b.order);
  const [selectedId, setSelectedId] = useState<string>(ordered[2]?.id || ordered[0]?.id);
  const [validationOpen, setValidationOpen] = useState(false);

  const selected = ordered.find((s) => s.id === selectedId) || ordered[0];
  const activeHero = state.campaigns.find((c) => c.enabled) || state.campaigns[0];

  const move = (idx: number, dir: -1 | 1) => {
    const next = [...ordered];
    const target = idx + dir;
    if (target < 0 || target >= next.length) return;
    [next[idx], next[target]] = [next[target], next[idx]];
    reorderHomepageSections(next);
    notify('Homepage section order updated.');
  };

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-[#F4F6FA]">
      {/* Persistent Publishing Toolbar */}
      <header className="h-14 bg-white border-b border-[#CBD5E1] px-5 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <h1 className="text-base font-bold text-[#0F172A] truncate">Homepage Manager</h1>
          <button
            onClick={() => setValidationOpen((v) => !v)}
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803D] cursor-pointer"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            Ready to publish
          </button>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => navigate('home')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#1A438B] bg-[#EBF1FA] hover:bg-[#DCE7F7] rounded-lg cursor-pointer"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Open Live Homepage
          </button>
          <button
            onClick={publishAllChanges}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-white bg-[#1A438B] hover:bg-[#0E2247] rounded-lg cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            Publish Homepage
          </button>
        </div>
      </header>

      {validationOpen && (
        <div className="bg-[#F0FDF4] border-b border-[#15803D]/20 px-5 py-2.5 text-xs text-[#166534] flex items-center justify-between shrink-0">
          <span>
            All {ordered.filter((s) => s.visible).length} visible homepage sections pass layout and image validation checks.
          </span>
          <button onClick={() => setValidationOpen(false)} className="font-bold underline cursor-pointer">
            Dismiss
          </button>
        </div>
      )}

      {/* 3-Panel Visual Workspace */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
        {/* Left Panel: Homepage Structure */}
        <aside className="lg:col-span-3 bg-white border-r border-[#CBD5E1] flex flex-col overflow-hidden">
          <div className="px-4 py-3 border-b border-[#E2E8F0] flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#1A438B]" />
            <h2 className="text-sm font-bold text-[#0F172A]">Homepage Structure</h2>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {ordered.map((sec, idx) => {
              const active = sec.id === selected.id;
              return (
                <div
                  key={sec.id}
                  onClick={() => setSelectedId(sec.id)}
                  className={`p-3 rounded-lg border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#EBF1FA] border-[#1A438B]'
                      : 'bg-white border-[#CBD5E1] hover:border-[#94A3B8]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-[11px] font-mono tabular-nums text-[#64748B]">
                        0{idx + 1} · {sec.visible ? 'Visible' : 'Hidden'}
                      </div>
                      <div className="text-xs font-bold text-[#0F172A] truncate mt-0.5">{sec.title}</div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => move(idx, -1)}
                        disabled={idx === 0}
                        className="p-1 rounded hover:bg-white disabled:opacity-30 cursor-pointer"
                        aria-label="Move section up"
                      >
                        <ArrowUp className="w-3.5 h-3.5 text-[#334155]" />
                      </button>
                      <button
                        onClick={() => move(idx, 1)}
                        disabled={idx === ordered.length - 1}
                        className="p-1 rounded hover:bg-white disabled:opacity-30 cursor-pointer"
                        aria-label="Move section down"
                      >
                        <ArrowDown className="w-3.5 h-3.5 text-[#334155]" />
                      </button>
                      <button
                        onClick={() => updateHomepageSection({ ...sec, visible: !sec.visible, status: 'Unpublished Changes' })}
                        className="p-1 rounded hover:bg-white cursor-pointer"
                        aria-label={sec.visible ? 'Hide section' : 'Show section'}
                      >
                        {sec.visible ? <Eye className="w-3.5 h-3.5 text-[#15803D]" /> : <EyeOff className="w-3.5 h-3.5 text-[#94A3B8]" />}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </aside>

        {/* Center Panel: Live Visual Preview */}
        <section className="lg:col-span-6 overflow-y-auto p-5 bg-[#EEF2F7]">
          <div className="bg-white rounded-xl border border-[#CBD5E1] shadow-sm overflow-hidden">
            <div className="px-4 py-2 bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center justify-between text-[11px] text-[#64748B]">
              <span>Live Desktop Homepage Preview</span>
              <span className="font-mono tabular-nums">1280px</span>
            </div>

            <div className="divide-y divide-[#E2E8F0]">
              {ordered.filter((s) => s.visible).map((sec) => {
                const isSelected = sec.id === selected.id;
                return (
                  <div
                    key={sec.id}
                    onClick={() => setSelectedId(sec.id)}
                    className={`p-4 cursor-pointer transition-all relative ${
                      isSelected ? 'ring-2 ring-inset ring-[#1A438B] bg-[#EBF1FA]/20' : 'hover:bg-[#F8FAFC]'
                    }`}
                  >
                    {sec.key === 'hero' && activeHero && (
                      <div className="relative h-44 rounded-lg overflow-hidden bg-[#0E2247]">
                        <SmartImage src={activeHero.image} alt={activeHero.headline} />
                        <div className="absolute inset-0 bg-gradient-to-r from-[#0E2247]/90 via-[#0E2247]/55 to-transparent" />
                        <div className="absolute inset-0 p-5 flex flex-col justify-center text-white max-w-md">
                          <div className="text-[10px] font-semibold text-[#F58A27]">{activeHero.badgeText}</div>
                          <h3 className="text-lg font-extrabold leading-tight mt-1">{activeHero.headline}</h3>
                          <span className="mt-2 inline-block px-3 py-1 bg-[#F58A27] rounded text-[11px] font-bold w-fit">
                            {activeHero.ctaLabel}
                          </span>
                        </div>
                      </div>
                    )}

                    {sec.key === 'services' && (
                      <div>
                        <div className="text-xs font-bold text-[#0F172A] mb-2">{sec.title}</div>
                        <div className="grid grid-cols-5 gap-2">
                          {['Flights', 'Hotels', 'Holidays', 'Visas', 'IDP'].slice(0, sec.maxItems).map((label) => (
                            <div key={label} className="p-2 rounded bg-[#F4F6FA] border border-[#E2E8F0] text-center text-[11px] font-semibold text-[#1A438B]">
                              {label}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {sec.key === 'popular_packages' && (
                      <div>
                        <div className="mb-2.5">
                          <h3 className="text-sm font-bold text-[#0F172A]">{sec.title}</h3>
                          <p className="text-[11px] text-[#64748B]">{sec.subtitle}</p>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                          {state.packages.filter((p) => !p.isCruise && p.status !== 'Draft').slice(0, sec.maxItems).map((p) => (
                            <div key={p.id} className="rounded-lg border border-[#E2E8F0] overflow-hidden bg-white">
                              <div className="aspect-[4/3] bg-[#E2E8F0]">
                                <SmartImage src={p.coverImage} alt={p.title} />
                              </div>
                              <div className="p-2">
                                <div className="text-[11px] font-bold text-[#0F172A] truncate">{p.title}</div>
                                <div className="text-[10px] font-mono tabular-nums text-[#1A438B]">
                                  SAR {p.startingPriceSAR.toLocaleString()}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {sec.key === 'special_offers' && (
                      <div>
                        <h3 className="text-sm font-bold text-[#0F172A] mb-2">{sec.title}</h3>
                        <div className="grid grid-cols-3 gap-2.5">
                          {state.packages.slice(4, 4 + sec.maxItems).map((p) => (
                            <div key={p.id} className="rounded-lg border border-[#E2E8F0] overflow-hidden h-20 relative">
                              <SmartImage src={p.coverImage} alt={p.title} />
                              <div className="absolute inset-0 bg-[#0E2247]/65 flex items-end p-2 text-white text-[10px] font-bold">
                                {p.title}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {sec.key === 'destinations' && (
                      <div>
                        <h3 className="text-sm font-bold text-[#0F172A] mb-2">{sec.title}</h3>
                        <div className="grid grid-cols-5 gap-2">
                          {state.destinations.slice(0, sec.maxItems).map((d) => (
                            <div key={d.id} className="h-20 rounded-lg overflow-hidden relative">
                              <SmartImage src={d.heroImage} alt={d.name} />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent flex items-end p-1.5 text-white text-[10px] font-bold">
                                {d.name}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {sec.key === 'customized_banner' && (
                      <div className="p-4 rounded-lg bg-[#0E2247] text-white">
                        <div className="text-xs font-bold">{sec.title}</div>
                        <div className="text-[11px] text-white/75 mt-0.5">{sec.subtitle}</div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Right Panel: Contextual Section Inspector */}
        <aside className="lg:col-span-3 bg-white border-l border-[#CBD5E1] p-4 overflow-y-auto space-y-5">
          <div>
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-[11px] font-semibold text-[#64748B]">Selected Section</span>
              <StatusLabel status={selected.status} />
            </div>
            <h2 className="text-base font-bold text-[#0F172A]">{selected.title}</h2>
          </div>

          <div className="space-y-4">
            <label className="flex items-center justify-between p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] cursor-pointer">
              <span className="text-xs font-semibold text-[#0F172A]">Visible on Homepage</span>
              <input
                type="checkbox"
                checked={selected.visible}
                onChange={(e) =>
                  updateHomepageSection({ ...selected, visible: e.target.checked, status: 'Unpublished Changes' })
                }
                className="w-4 h-4 accent-[#1A438B]"
              />
            </label>

            <div>
              <label className="block text-xs font-bold text-[#334155] mb-1">Section Title</label>
              <input
                type="text"
                value={selected.title}
                onChange={(e) =>
                  updateHomepageSection({ ...selected, title: e.target.value, status: 'Unpublished Changes' })
                }
                className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#334155] mb-1">Supporting Subtitle</label>
              <textarea
                rows={3}
                value={selected.subtitle}
                onChange={(e) =>
                  updateHomepageSection({ ...selected, subtitle: e.target.value, status: 'Unpublished Changes' })
                }
                className="w-full px-3 py-2 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-bold text-[#334155]">Items Displayed</label>
                <span className="font-mono tabular-nums text-xs font-bold text-[#1A438B]">{selected.maxItems}</span>
              </div>
              <input
                type="range"
                min={1}
                max={6}
                value={selected.maxItems}
                onChange={(e) =>
                  updateHomepageSection({ ...selected, maxItems: Number(e.target.value), status: 'Unpublished Changes' })
                }
                className="w-full accent-[#1A438B]"
              />
            </div>
          </div>

          {selected.key === 'hero' && (
            <button
              onClick={() => navigate('cms-hero')}
              className="w-full px-3 py-2 text-xs font-bold text-[#1A438B] bg-[#EBF1FA] hover:bg-[#DCE7F7] rounded-lg cursor-pointer"
            >
              Manage Slides in Hero Banners →
            </button>
          )}
        </aside>
      </div>
    </div>
  );
}
