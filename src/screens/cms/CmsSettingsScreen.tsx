import { useState } from 'react';
import {
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  RotateCcw,
  Send,
  Info,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { StatusLabel } from '../../components/StatusText';
import { SmartImage } from '../../components/SmartImage';

type SettingsTab = 'navigation' | 'availability' | 'general';

export function CmsSettingsScreen({ initialTab }: { initialTab?: string }) {
  const { state, updateNavItems, updateService, updateSettings, navigate, publishAllChanges, resetDemoData, notify } = useStore();
  const [tab, setTab] = useState<SettingsTab>(
    initialTab === 'general' ? 'general' : initialTab === 'availability' ? 'availability' : 'navigation'
  );
  const [selectedNavId, setSelectedNavId] = useState<string>('nav-7'); // Cruises seasonal default

  const orderedNav = [...state.navItems].sort((a, b) => a.order - b.order);
  const selectedNav = orderedNav.find((n) => n.id === selectedNavId) || orderedNav[0];

  const moveNav = (idx: number, dir: -1 | 1) => {
    const next = [...orderedNav];
    const target = idx + dir;
    if (target < 0 || target >= next.length) return;
    [next[idx], next[target]] = [next[target], next[idx]];
    updateNavItems(next);
    notify('Navigation order updated — live in public header.');
  };

  const toggleNavVisibility = (id: string) => {
    const next = orderedNav.map((item) => (item.id === id ? { ...item, visible: !item.visible } : item));
    updateNavItems(next);
    notify('Header navigation visibility updated.');
  };

  return (
    <div className="min-h-full flex flex-col bg-[#F4F6FA]">
      <header className="sticky top-0 z-30 h-14 bg-white border-b border-[#CBD5E1] px-5 flex items-center justify-between gap-4">
        <h1 className="text-base sm:text-lg font-bold text-[#0F172A]">Navigation & Website Settings</h1>
        <div className="flex items-center gap-2">
          <button
            onClick={resetDemoData}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#475569] border border-[#CBD5E1] hover:bg-[#F8FAFC] rounded-lg cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Demo Data
          </button>
          <button
            onClick={publishAllChanges}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-white bg-[#1A438B] hover:bg-[#0E2247] rounded-lg cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" /> Save & Publish
          </button>
        </div>
      </header>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12">
        {/* Secondary Settings Sidebar */}
        <aside className="lg:col-span-3 xl:col-span-2 bg-white border-r border-[#CBD5E1] p-3 space-y-1">
          {[
            { id: 'navigation' as const, label: 'Navigation Management' },
            { id: 'availability' as const, label: 'Service Availability' },
            { id: 'general' as const, label: 'General Settings' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-semibold cursor-pointer ${
                tab === item.id ? 'bg-[#EBF1FA] text-[#1A438B]' : 'text-[#334155] hover:bg-[#F4F6FA]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </aside>

        {/* Main Configuration Workspace */}
        <div className="lg:col-span-9 xl:col-span-10 p-5 sm:p-6 space-y-6">
          {tab === 'navigation' && (
            <>
              {/* Live Public Website Header Preview */}
              <div className="bg-white rounded-xl border border-[#CBD5E1] overflow-hidden shadow-xs">
                <div className="px-4 py-2 bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center justify-between text-xs text-[#64748B]">
                  <span className="font-semibold text-[#0F172A]">Live Public Header Preview</span>
                  <button onClick={() => navigate('home')} className="text-[#1A438B] font-semibold hover:underline cursor-pointer">
                    Open Website →
                  </button>
                </div>
                <div className="bg-[#0E2247] text-white text-[11px] px-4 py-1.5 flex items-center justify-between">
                  <span>{state.settings.officeCities}</span>
                  <span className="font-mono tabular-nums">{state.settings.phone}</span>
                </div>
                <div className="px-4 py-3 flex items-center justify-between gap-4 overflow-x-auto">
                  <img src="/azmeel-logo.svg" alt="Flyazmeel" className="h-7 shrink-0" />
                  <div className="flex items-center gap-4 text-xs font-semibold text-[#334155]">
                    {orderedNav.filter((n) => n.visible).map((n) => (
                      <span key={n.id} className="whitespace-nowrap">{n.label}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Navigation Table + Contextual Panel */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
                <div className="xl:col-span-8 bg-white rounded-xl border border-[#CBD5E1] overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#64748B]">
                      <tr>
                        <th className="py-3 px-3 font-semibold">Order</th>
                        <th className="py-3 px-3 font-semibold">Navigation Label</th>
                        <th className="py-3 px-3 font-semibold">Linked Page</th>
                        <th className="py-3 px-3 font-semibold">Nav Status</th>
                        <th className="py-3 px-3 font-semibold text-right">Controls</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0]">
                      {orderedNav.map((item, idx) => {
                        const active = item.id === selectedNav.id;
                        return (
                          <tr
                            key={item.id}
                            onClick={() => setSelectedNavId(item.id)}
                            className={`cursor-pointer ${active ? 'bg-[#EBF1FA]/60' : 'hover:bg-[#F8FAFC]'}`}
                          >
                            <td className="py-2.5 px-3 font-mono tabular-nums text-[#64748B]">
                              0{idx + 1}
                            </td>
                            <td className="py-2.5 px-3 font-bold text-[#0F172A]">{item.label}</td>
                            <td className="py-2.5 px-3 font-mono text-[#475569]">{item.path}</td>
                            <td className="py-2.5 px-3">
                              <StatusLabel status={item.visible ? 'Visible' : 'Hidden'} />
                            </td>
                            <td className="py-2.5 px-3 text-right whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                              <button
                                onClick={() => moveNav(idx, -1)}
                                disabled={idx === 0}
                                className="p-1 hover:bg-white rounded disabled:opacity-30 cursor-pointer"
                                aria-label="Move up"
                              >
                                <ArrowUp className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => moveNav(idx, 1)}
                                disabled={idx === orderedNav.length - 1}
                                className="p-1 hover:bg-white rounded disabled:opacity-30 cursor-pointer"
                                aria-label="Move down"
                              >
                                <ArrowDown className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => toggleNavVisibility(item.id)}
                                className="p-1 hover:bg-white rounded cursor-pointer ml-1"
                                aria-label="Toggle visibility"
                              >
                                {item.visible ? (
                                  <Eye className="w-3.5 h-3.5 text-[#15803D]" />
                                ) : (
                                  <EyeOff className="w-3.5 h-3.5 text-[#94A3B8]" />
                                )}
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Contextual Seasonal Configuration Panel */}
                <aside className="xl:col-span-4 bg-white rounded-xl border border-[#CBD5E1] p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-base font-bold text-[#0F172A]">{selectedNav.label}</h2>
                    <StatusLabel status={selectedNav.visible ? 'Visible' : 'Hidden'} />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#334155] mb-1">Display Label</label>
                    <input
                      type="text"
                      value={selectedNav.label}
                      onChange={(e) =>
                        updateNavItems(orderedNav.map((n) => (n.id === selectedNav.id ? { ...n, label: e.target.value } : n)))
                      }
                      className="w-full px-3 py-2 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                    />
                  </div>
                  <label className="flex items-center justify-between p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] cursor-pointer">
                    <span className="text-xs font-semibold text-[#0F172A]">Show in Header Navigation</span>
                    <input
                      type="checkbox"
                      checked={selectedNav.visible}
                      onChange={() => toggleNavVisibility(selectedNav.id)}
                      className="w-4 h-4 accent-[#1A438B]"
                    />
                  </label>
                  <div className="p-3.5 rounded-lg bg-[#FFF4EB] border border-[#F58A27]/30 flex items-start gap-2 text-xs text-[#7C2D12]">
                    <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#B45309]" />
                    <p className="leading-relaxed">
                      {selectedNav.seasonalNote ||
                        'Hiding a link removes it from the top header bar only. Direct URLs and underlying content remain active.'}
                    </p>
                  </div>
                </aside>
              </div>
            </>
          )}

          {tab === 'availability' && (
            <div className="bg-white rounded-xl border border-[#CBD5E1] overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#64748B]">
                  <tr>
                    <th className="py-3 px-4 font-semibold">Travel Service</th>
                    <th className="py-3 px-4 font-semibold">Dedicated Page</th>
                    <th className="py-3 px-4 font-semibold">Homepage Shortcut</th>
                    <th className="py-3 px-4 font-semibold">Content State</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {state.services.map((s) => (
                    <tr key={s.id} className="hover:bg-[#F8FAFC]">
                      <td className="py-3 px-4 font-bold text-[#0F172A]">{s.name}</td>
                      <td className="py-3 px-4">
                        <label className="inline-flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={s.pageActive}
                            onChange={(e) => updateService({ ...s, pageActive: e.target.checked })}
                            className="accent-[#1A438B]"
                          />
                          <span>{s.pageActive ? 'Active' : 'Inactive'}</span>
                        </label>
                      </td>
                      <td className="py-3 px-4">
                        <label className="inline-flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={s.showOnHomepage}
                            onChange={(e) => updateService({ ...s, showOnHomepage: e.target.checked })}
                            className="accent-[#1A438B]"
                          />
                          <span>{s.showOnHomepage ? 'Visible' : 'Hidden'}</span>
                        </label>
                      </td>
                      <td className="py-3 px-4"><StatusLabel status={s.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === 'general' && (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
              <div className="bg-white rounded-xl border border-[#CBD5E1] p-5 space-y-4">
                <h2 className="text-base font-bold text-[#0F172A]">Contact Information</h2>
                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1">Brand Name</label>
                  <input
                    type="text"
                    value={state.settings.brandName}
                    onChange={(e) => updateSettings({ ...state.settings, brandName: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1">Office Cities</label>
                  <input
                    type="text"
                    value={state.settings.officeCities}
                    onChange={(e) => updateSettings({ ...state.settings, officeCities: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#334155] mb-1">Phone Number</label>
                    <input
                      type="text"
                      value={state.settings.phone}
                      onChange={(e) => updateSettings({ ...state.settings, phone: e.target.value })}
                      className="w-full px-3 py-2 text-xs font-mono tabular-nums bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#334155] mb-1">WhatsApp Support</label>
                    <input
                      type="text"
                      value={state.settings.whatsapp}
                      onChange={(e) => updateSettings({ ...state.settings, whatsapp: e.target.value })}
                      className="w-full px-3 py-2 text-xs font-mono tabular-nums bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1">Corporate Login Redirect URL</label>
                  <input
                    type="url"
                    value={state.settings.corporateLoginUrl}
                    onChange={(e) => updateSettings({ ...state.settings, corporateLoginUrl: e.target.value })}
                    className="w-full px-3 py-2 text-xs font-mono bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                  />
                </div>
              </div>

              <div className="bg-white rounded-xl border border-[#CBD5E1] p-5 space-y-4">
                <h2 className="text-base font-bold text-[#0F172A]">Global SEO & Social Sharing</h2>
                <div className="aspect-[16/9] rounded-lg overflow-hidden bg-[#E2E8F0]">
                  <SmartImage src={state.settings.defaultOgImage} alt="Default Social Sharing" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1">Default Meta Title</label>
                  <input
                    type="text"
                    value={state.settings.defaultSeoTitle}
                    onChange={(e) => updateSettings({ ...state.settings, defaultSeoTitle: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1">Default Meta Description</label>
                  <textarea
                    rows={2}
                    value={state.settings.defaultSeoDescription}
                    onChange={(e) => updateSettings({ ...state.settings, defaultSeoDescription: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
