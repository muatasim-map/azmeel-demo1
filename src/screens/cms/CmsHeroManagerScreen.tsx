import { useState } from 'react';
import {
  Plus,
  Image as ImageIcon,
  Send,
  ExternalLink,
  Trash2,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { StatusLabel } from '../../components/StatusText';
import { SmartImage } from '../../components/SmartImage';
import { MediaLibraryModal } from '../../components/MediaLibraryModal';
import { HeroCampaign, ScreenId } from '../../types';
import { IMG } from '../../data/seed';

export function CmsHeroManagerScreen({ initialId }: { initialId?: string }) {
  const { state, updateCampaign, createCampaign, deleteCampaign, navigate, publishAllChanges, notify } = useStore();
  const [selectedId, setSelectedId] = useState<string>(initialId || state.campaigns[0]?.id);
  const [filter, setFilter] = useState<'all' | 'enabled' | 'draft'>('all');
  const [mediaOpen, setMediaOpen] = useState(false);

  const filtered = state.campaigns.filter((c) => {
    if (filter === 'enabled') return c.enabled;
    if (filter === 'draft') return c.status === 'Draft' || !c.enabled;
    return true;
  });

  const selected = state.campaigns.find((c) => c.id === selectedId) || state.campaigns[0];

  const handleAddCampaign = () => {
    const camp: HeroCampaign = {
      id: `camp-${Date.now()}`,
      name: 'New Seasonal Campaign',
      headline: 'Discover Autumn Escapes From Saudi Arabia',
      subtitle: 'Curated flights, boutique stays, and private tours tailored for your dates.',
      ctaLabel: 'Explore Packages',
      ctaTarget: 'packages',
      image: IMG.alpineHero,
      startDate: '2026-09-15',
      endDate: '2026-12-01',
      status: 'Draft',
      enabled: false,
      priority: state.campaigns.length + 1,
      overlayTone: 'navy',
      badgeText: 'New Campaign',
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    createCampaign(camp);
    setSelectedId(camp.id);
    notify('New draft campaign added.');
  };

  const scrim =
    selected.overlayTone === 'teal'
      ? 'from-[#083344]/90 via-[#0E7490]/55 to-transparent'
      : selected.overlayTone === 'charcoal'
      ? 'from-[#0F172A]/90 via-[#0F172A]/50 to-transparent'
      : 'from-[#0E2247]/92 via-[#1A438B]/50 to-transparent';

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-[#F4F6FA]">
      <header className="h-14 bg-white border-b border-[#CBD5E1] px-5 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <h1 className="text-base font-bold text-[#0F172A] truncate">Hero & Seasonal Campaign Manager</h1>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleAddCampaign}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#1A438B] bg-[#EBF1FA] hover:bg-[#DCE7F7] rounded-lg cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            New Campaign
          </button>
          <button
            onClick={() => navigate('home')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#334155] border border-[#CBD5E1] hover:bg-[#F8FAFC] rounded-lg cursor-pointer"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Preview Site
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

      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
        {/* 1. Left Panel: Campaign Library */}
        <aside className="lg:col-span-3 bg-white border-r border-[#CBD5E1] flex flex-col overflow-hidden">
          <div className="p-3 border-b border-[#E2E8F0] space-y-2.5">
            <h2 className="text-sm font-bold text-[#0F172A]">Campaign Library</h2>
            <div className="flex gap-1 bg-[#EEF2F7] p-1 rounded-lg">
              {(['all', 'enabled', 'draft'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`flex-1 py-1 text-[11px] font-semibold rounded-md capitalize cursor-pointer ${
                    filter === f ? 'bg-white text-[#1A438B] shadow-xs' : 'text-[#64748B]'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {filtered.map((c) => {
              const active = c.id === selected.id;
              return (
                <button
                  key={c.id}
                  onClick={() => setSelectedId(c.id)}
                  className={`w-full p-2.5 rounded-lg border text-left transition-colors cursor-pointer ${
                    active ? 'bg-[#EBF1FA] border-[#1A438B]' : 'bg-white border-[#CBD5E1] hover:border-[#94A3B8]'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <div className="w-14 h-10 rounded overflow-hidden shrink-0 bg-[#E2E8F0]">
                      <SmartImage src={c.image} alt={c.name} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-[#0F172A] truncate">{c.name}</div>
                      <div className="mt-0.5">
                        <StatusLabel status={c.enabled ? c.status : c.status === 'Draft' ? 'Draft' : 'Disabled'} />
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* 2. Center Panel: Full-Width Desktop Banner Preview */}
        <section className="lg:col-span-6 overflow-y-auto p-5 bg-[#EEF2F7] space-y-4">
          <div className="bg-white rounded-xl border border-[#CBD5E1] overflow-hidden shadow-sm">
            <div className="px-4 py-2.5 bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center justify-between text-xs">
              <span className="font-semibold text-[#334155]">Full-Width Banner Preview (1280px Desktop)</span>
              <button
                onClick={() => setMediaOpen(true)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A438B] hover:text-[#F58A27] cursor-pointer"
              >
                <ImageIcon className="w-3.5 h-3.5" />
                Replace Banner Image
              </button>
            </div>
            <div className="relative h-[320px] sm:h-[360px] bg-[#0E2247] overflow-hidden">
              <SmartImage src={selected.image} alt={selected.headline} />
              <div className={`absolute inset-0 bg-gradient-to-r ${scrim}`} />
              <div className="absolute inset-0 p-8 flex flex-col justify-center text-white max-w-xl">
                {selected.badgeText && (
                  <p className="text-xs font-semibold text-[#F58A27] mb-2">{selected.badgeText}</p>
                )}
                <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight mb-3">
                  {selected.headline}
                </h2>
                <p className="text-xs sm:text-sm text-white/90 leading-relaxed mb-5">
                  {selected.subtitle}
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <span className="px-4 py-2 rounded-lg bg-[#F58A27] text-white text-xs font-bold">
                    {selected.ctaLabel}
                  </span>
                  {selected.secondaryCtaLabel && (
                    <span className="px-4 py-2 rounded-lg bg-white/15 border border-white/25 text-white text-xs font-semibold">
                      {selected.secondaryCtaLabel}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-[#CBD5E1] p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="text-[#475569]">
              Campaign Window: <strong className="font-mono tabular-nums text-[#0F172A]">{selected.startDate}</strong> to{' '}
              <strong className="font-mono tabular-nums text-[#0F172A]">{selected.endDate}</strong>
            </div>
            <StatusLabel status={selected.enabled ? selected.status : 'Disabled (Stored & Reusable)'} />
          </div>
        </section>

        {/* 3. Right Panel: Configuration */}
        <aside className="lg:col-span-3 bg-white border-l border-[#CBD5E1] p-4 overflow-y-auto space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-[#0F172A]">Campaign Settings</h2>
            {state.campaigns.length > 1 && (
              <button
                onClick={() => {
                  deleteCampaign(selected.id);
                  setSelectedId(state.campaigns.find((c) => c.id !== selected.id)?.id || '');
                  notify('Campaign removed.', 'info');
                }}
                className="p-1.5 text-[#64748B] hover:text-[#DC2626] cursor-pointer"
                aria-label="Delete campaign"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>

          <label className="flex items-center justify-between p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] cursor-pointer">
            <div>
              <div className="text-xs font-bold text-[#0F172A]">Enabled in Carousel</div>
              <div className="text-[11px] text-[#64748B]">Shown on public homepage</div>
            </div>
            <input
              type="checkbox"
              checked={selected.enabled}
              onChange={(e) =>
                updateCampaign({ ...selected, enabled: e.target.checked, status: 'Unpublished Changes' })
              }
              className="w-4 h-4 accent-[#1A438B]"
            />
          </label>

          <div>
            <label className="block text-xs font-bold text-[#334155] mb-1">Internal Name</label>
            <input
              type="text"
              value={selected.name}
              onChange={(e) => updateCampaign({ ...selected, name: e.target.value, status: 'Unpublished Changes' })}
              className="w-full px-3 py-2 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#334155] mb-1">Kicker Label</label>
            <input
              type="text"
              value={selected.badgeText || ''}
              onChange={(e) => updateCampaign({ ...selected, badgeText: e.target.value, status: 'Unpublished Changes' })}
              className="w-full px-3 py-2 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#334155] mb-1">Headline</label>
            <textarea
              rows={2}
              value={selected.headline}
              onChange={(e) => updateCampaign({ ...selected, headline: e.target.value, status: 'Unpublished Changes' })}
              className="w-full px-3 py-2 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#334155] mb-1">Subtitle</label>
            <textarea
              rows={3}
              value={selected.subtitle}
              onChange={(e) => updateCampaign({ ...selected, subtitle: e.target.value, status: 'Unpublished Changes' })}
              className="w-full px-3 py-2 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
            />
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-xs font-bold text-[#334155] mb-1">CTA Label</label>
              <input
                type="text"
                value={selected.ctaLabel}
                onChange={(e) => updateCampaign({ ...selected, ctaLabel: e.target.value, status: 'Unpublished Changes' })}
                className="w-full px-2.5 py-2 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#334155] mb-1">Destination</label>
              <select
                value={selected.ctaTarget}
                onChange={(e) => updateCampaign({ ...selected, ctaTarget: e.target.value as ScreenId, status: 'Unpublished Changes' })}
                className="w-full px-2 py-2 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
              >
                <option value="packages">Holiday Packages</option>
                <option value="customized">Customized Holidays</option>
                <option value="destination">Destination Guide</option>
                <option value="service">Travel Service</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#334155] mb-1">Overlay Scrim Tone</label>
            <div className="flex gap-1.5">
              {(['navy', 'teal', 'charcoal'] as const).map((tone) => (
                <button
                  key={tone}
                  onClick={() => updateCampaign({ ...selected, overlayTone: tone, status: 'Unpublished Changes' })}
                  className={`flex-1 py-1.5 text-xs font-semibold rounded-lg border capitalize cursor-pointer ${
                    selected.overlayTone === tone
                      ? 'border-[#1A438B] bg-[#EBF1FA] text-[#1A438B]'
                      : 'border-[#CBD5E1] text-[#475569]'
                  }`}
                >
                  {tone}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-xs font-bold text-[#334155] mb-1">Start Date</label>
              <input
                type="date"
                value={selected.startDate}
                onChange={(e) => updateCampaign({ ...selected, startDate: e.target.value })}
                className="w-full px-2 py-1.5 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg font-mono tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#334155] mb-1">End Date</label>
              <input
                type="date"
                value={selected.endDate}
                onChange={(e) => updateCampaign({ ...selected, endDate: e.target.value })}
                className="w-full px-2 py-1.5 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg font-mono tabular-nums"
              />
            </div>
          </div>
        </aside>
      </div>

      <MediaLibraryModal
        open={mediaOpen}
        onClose={() => setMediaOpen(false)}
        currentUrl={selected.image}
        onSelect={(url) => {
          updateCampaign({ ...selected, image: url, status: 'Unpublished Changes' });
          notify('Banner image updated.');
        }}
      />
    </div>
  );
}
