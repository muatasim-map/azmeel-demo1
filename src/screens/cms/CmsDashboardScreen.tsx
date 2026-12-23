import {
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Plus,
  ExternalLink,
  LayoutTemplate,
  Images,
  FileEdit,
  Globe,
  Luggage,
  Ship,
  PlaneTakeoff,
  Send,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { StatusLabel } from '../../components/StatusText';
import { SmartImage } from '../../components/SmartImage';

export function CmsDashboardScreen() {
  const { state, navigate, setCmsModule, publishAllChanges } = useStore();

  const publishedPackages = state.packages.filter((p) => p.status === 'Published').length;
  const draftPackages = state.packages.filter((p) => p.status === 'Draft');
  const unpublishedPackages = state.packages.filter((p) => p.status === 'Unpublished Changes');
  const unpublishedCampaigns = state.campaigns.filter((c) => c.status === 'Unpublished Changes');
  const unpublishedServices = state.services.filter((s) => s.status === 'Unpublished Changes');

  const totalPending =
    unpublishedPackages.length + unpublishedCampaigns.length + unpublishedServices.length;

  const metrics = [
    { label: 'Holiday Packages', value: state.packages.filter((p) => !p.isCruise).length, sub: `${publishedPackages} published`, onClick: () => { setCmsModule('packages'); navigate('cms-content'); } },
    { label: 'Cruise Voyages', value: state.packages.filter((p) => p.isCruise).length, sub: 'Seasonal visibility', onClick: () => { setCmsModule('cruises'); navigate('cms-content'); } },
    { label: 'Travel Services', value: state.services.length, sub: `${state.services.filter((s) => s.pageActive).length} active pages`, onClick: () => { setCmsModule('services'); navigate('cms-content'); } },
    { label: 'Destinations', value: state.destinations.length, sub: `${state.destinations.filter((d) => d.isTopCity).length} top cities`, onClick: () => { setCmsModule('destinations'); navigate('cms-content'); } },
    { label: 'Customer Inquiries', value: state.inquiries.length, sub: 'Live submissions', onClick: () => navigate('customized') },
  ];

  const attentionItems = [
    ...draftPackages.map((p) => ({
      id: p.id,
      type: 'Missing Required Content',
      title: p.title,
      desc: p.missingFields?.join(' · ') || 'Incomplete itinerary draft ready for editing.',
      action: 'Open Editor',
      onClick: () => navigate('cms-package-editor', p.id),
    })),
    ...unpublishedCampaigns.map((c) => ({
      id: c.id,
      type: 'Campaign Configuration',
      title: c.name,
      desc: 'Headline or visibility modified locally; awaiting website publish.',
      action: 'Review Banner',
      onClick: () => navigate('cms-hero', c.id),
    })),
    ...unpublishedServices.map((s) => ({
      id: s.id,
      type: 'Unpublished Changes',
      title: s.name,
      desc: 'Checklist items updated in Universal Page Editor.',
      action: 'Open Page Editor',
      onClick: () => navigate('cms-page-editor', s.id),
    })),
    ...unpublishedPackages.map((p) => ({
      id: p.id,
      type: 'Unpublished Changes',
      title: p.title,
      desc: 'Package pricing or itinerary changes saved in draft state.',
      action: 'Edit Package',
      onClick: () => navigate('cms-package-editor', p.id),
    })),
  ];

  const overviewModules = [
    { label: 'Holiday Packages', count: `${state.packages.filter((p) => !p.isCruise).length} items`, icon: Luggage, action: () => { setCmsModule('packages'); navigate('cms-content'); } },
    { label: 'Cruise Voyages', count: `${state.packages.filter((p) => p.isCruise).length} items`, icon: Ship, action: () => { setCmsModule('cruises'); navigate('cms-content'); } },
    { label: 'Travel Services', count: `${state.services.length} pages`, icon: PlaneTakeoff, action: () => { setCmsModule('services'); navigate('cms-content'); } },
    { label: 'Countries & Cities', count: `${state.destinations.length} guides`, icon: Globe, action: () => { setCmsModule('destinations'); navigate('cms-content'); } },
  ];

  return (
    <div className="min-h-full">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-white border-b border-[#CBD5E1] px-5 sm:px-6 h-14 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <h1 className="text-base sm:text-lg font-bold text-[#0F172A] truncate">CMS Dashboard</h1>
          <span className="hidden sm:inline text-xs text-[#64748B]">
            Last published {state.settings.lastPublishedAt}
          </span>
        </div>
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={() => navigate('home')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#1A438B] bg-[#EBF1FA] hover:bg-[#DCE7F7] rounded-lg transition-colors cursor-pointer"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            View Website
          </button>
          <button
            onClick={publishAllChanges}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-white bg-[#1A438B] hover:bg-[#0E2247] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <Send className="w-3.5 h-3.5" />
            Publish Changes {totalPending > 0 ? `(${totalPending})` : ''}
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-5 sm:p-6 space-y-6">
        {/* 1. Publication Status Bar + 5 Compact Metrics */}
        <section className="bg-white rounded-xl border border-[#CBD5E1] overflow-hidden">
          <div className="px-5 py-3 bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs">
              {totalPending > 0 ? (
                <>
                  <AlertTriangle className="w-4 h-4 text-[#B45309]" />
                  <span className="font-semibold text-[#0F172A]">
                    {totalPending} unpublished item{totalPending === 1 ? '' : 's'} ready to push live
                  </span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4 text-[#15803D]" />
                  <span className="font-semibold text-[#0F172A]">
                    Public website is up to date with all CMS edits
                  </span>
                </>
              )}
            </div>
            <button
              onClick={() => navigate('cms-homepage')}
              className="text-xs font-semibold text-[#1A438B] hover:text-[#F58A27] cursor-pointer"
            >
              Open Homepage Manager →
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0]">
            {metrics.map((m) => (
              <button
                key={m.label}
                onClick={m.onClick}
                className="p-4 text-left hover:bg-[#F8FAFC] transition-colors cursor-pointer"
              >
                <div className="text-xs font-medium text-[#64748B]">{m.label}</div>
                <div className="text-2xl font-extrabold font-mono tabular-nums text-[#0F172A] mt-1">
                  {m.value}
                </div>
                <div className="text-[11px] text-[#475569] mt-0.5">{m.sub}</div>
              </button>
            ))}
          </div>
        </section>

        {/* 2. Quick Actions */}
        <section>
          <h2 className="text-sm font-bold text-[#0F172A] mb-3">Quick Actions</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <button
              onClick={() => navigate('cms-package-editor', 'pkg-switzerland')}
              className="flex items-center gap-3 p-4 bg-white rounded-xl border border-[#CBD5E1] hover:border-[#1A438B] text-left transition-colors cursor-pointer"
            >
              <span className="w-9 h-9 rounded-lg bg-[#EBF1FA] text-[#1A438B] flex items-center justify-center shrink-0">
                <FileEdit className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <div className="text-xs font-bold text-[#0F172A] truncate">Edit Switzerland Package</div>
                <div className="text-[11px] text-[#64748B] truncate">Day-wise itinerary editor</div>
              </div>
            </button>
            <button
              onClick={() => navigate('cms-homepage')}
              className="flex items-center gap-3 p-4 bg-white rounded-xl border border-[#CBD5E1] hover:border-[#1A438B] text-left transition-colors cursor-pointer"
            >
              <span className="w-9 h-9 rounded-lg bg-[#EBF1FA] text-[#1A438B] flex items-center justify-center shrink-0">
                <LayoutTemplate className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <div className="text-xs font-bold text-[#0F172A] truncate">Homepage Manager</div>
                <div className="text-[11px] text-[#64748B] truncate">Reorder & toggle sections</div>
              </div>
            </button>
            <button
              onClick={() => navigate('cms-hero')}
              className="flex items-center gap-3 p-4 bg-white rounded-xl border border-[#CBD5E1] hover:border-[#1A438B] text-left transition-colors cursor-pointer"
            >
              <span className="w-9 h-9 rounded-lg bg-[#FFF4EB] text-[#B45309] flex items-center justify-center shrink-0">
                <Images className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <div className="text-xs font-bold text-[#0F172A] truncate">Hero Campaigns</div>
                <div className="text-[11px] text-[#64748B] truncate">Seasonal banners & CTAs</div>
              </div>
            </button>
            <button
              onClick={() => { setCmsModule('packages'); navigate('cms-content', 'new'); }}
              className="flex items-center gap-3 p-4 bg-white rounded-xl border border-[#CBD5E1] hover:border-[#1A438B] text-left transition-colors cursor-pointer"
            >
              <span className="w-9 h-9 rounded-lg bg-[#E0F2FE] text-[#0E7490] flex items-center justify-center shrink-0">
                <Plus className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <div className="text-xs font-bold text-[#0F172A] truncate">Create New Package</div>
                <div className="text-[11px] text-[#64748B] truncate">Add to holiday catalogue</div>
              </div>
            </button>
          </div>
        </section>

        {/* 3. Needs Attention */}
        <section className="bg-white rounded-xl border border-[#CBD5E1] overflow-hidden">
          <div className="px-5 py-3.5 border-b border-[#E2E8F0] flex items-center justify-between">
            <h2 className="text-base font-bold text-[#0F172A]">Needs Attention</h2>
            <span className="text-xs font-mono tabular-nums text-[#64748B]">
              {attentionItems.length} item{attentionItems.length === 1 ? '' : 's'}
            </span>
          </div>
          {attentionItems.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#64748B]">
              No pending editorial issues. Everything is published cleanly.
            </div>
          ) : (
            <div className="divide-y divide-[#E2E8F0]">
              {attentionItems.map((item) => (
                <div
                  key={`${item.type}-${item.id}`}
                  className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#F8FAFC]"
                >
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold text-[#B45309] mb-0.5">{item.type}</div>
                    <div className="text-sm font-bold text-[#0F172A] truncate">{item.title}</div>
                    <div className="text-xs text-[#64748B]">{item.desc}</div>
                  </div>
                  <button
                    onClick={item.onClick}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#1A438B] bg-[#EBF1FA] hover:bg-[#1A438B] hover:text-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {item.action}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Main 12-Col Grid: Website Overview + Recent Content */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white rounded-xl border border-[#CBD5E1] overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[#E2E8F0]">
              <h2 className="text-base font-bold text-[#0F172A]">Website Management Overview</h2>
            </div>
            <div className="divide-y divide-[#E2E8F0]">
              {overviewModules.map((mod) => {
                const Icon = mod.icon;
                return (
                  <button
                    key={mod.label}
                    onClick={mod.action}
                    className="w-full px-5 py-3.5 flex items-center justify-between hover:bg-[#F8FAFC] transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-4 h-4 text-[#1A438B]" />
                      <span className="text-sm font-semibold text-[#0F172A]">{mod.label}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-[#64748B] font-mono tabular-nums">
                      <span>{mod.count}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#94A3B8]" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-xl border border-[#CBD5E1] overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[#E2E8F0] flex items-center justify-between">
              <h2 className="text-base font-bold text-[#0F172A]">Recent Content</h2>
              <button
                onClick={() => { setCmsModule('packages'); navigate('cms-content'); }}
                className="text-xs font-semibold text-[#1A438B] hover:underline cursor-pointer"
              >
                View all
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F8FAFC] text-[#64748B] border-b border-[#E2E8F0]">
                  <tr>
                    <th className="py-2.5 px-4 font-semibold">Title</th>
                    <th className="py-2.5 px-4 font-semibold">Duration</th>
                    <th className="py-2.5 px-4 font-semibold">Status</th>
                    <th className="py-2.5 px-4 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {state.packages.slice(0, 5).map((p) => (
                    <tr key={p.id} className="hover:bg-[#F8FAFC]">
                      <td className="py-2.5 px-4 font-semibold text-[#0F172A]">{p.title}</td>
                      <td className="py-2.5 px-4 font-mono tabular-nums text-[#475569]">{p.nights}N/{p.days}D</td>
                      <td className="py-2.5 px-4"><StatusLabel status={p.status} /></td>
                      <td className="py-2.5 px-4 text-right">
                        <button
                          onClick={() => navigate('cms-package-editor', p.id)}
                          className="text-[#1A438B] font-semibold hover:underline cursor-pointer"
                        >
                          Edit
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 6. Seasonal Campaigns Preview */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-[#0F172A]">Seasonal Campaigns</h2>
            <button
              onClick={() => navigate('cms-hero')}
              className="text-xs font-semibold text-[#1A438B] hover:text-[#F58A27] cursor-pointer"
            >
              Manage all banners →
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {state.campaigns.slice(0, 3).map((c) => (
              <button
                key={c.id}
                onClick={() => navigate('cms-hero', c.id)}
                className="group bg-white rounded-xl border border-[#CBD5E1] overflow-hidden text-left hover:border-[#1A438B] transition-all cursor-pointer"
              >
                <div className="aspect-[16/9] bg-[#E2E8F0] overflow-hidden">
                  <SmartImage src={c.image} alt={c.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-4 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#0F172A] truncate">{c.name}</span>
                    <StatusLabel status={c.enabled ? c.status : 'Disabled'} />
                  </div>
                  <p className="text-xs text-[#64748B] font-mono tabular-nums">
                    {c.startDate} → {c.endDate}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
