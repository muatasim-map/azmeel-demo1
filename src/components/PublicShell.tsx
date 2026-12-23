import React, { useState } from 'react';
import {
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  Menu,
  X,
  LayoutDashboard,
  Mail,
  ArrowUpRight,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function PublicShell({ children }: { children: React.ReactNode }) {
  const { state, nav, navigate } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const visibleNav = [...state.navItems]
    .filter((i) => i.visible)
    .sort((a, b) => a.order - b.order);

  const isActive = (targetScreen: string, targetParam?: string) => {
    if (nav.screen !== targetScreen) return false;
    if (targetParam) return nav.param === targetParam;
    return true;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6FA] text-[#0F172A]">
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#CBD5E1] shadow-xs">
        {/* Utility Contact Bar matching Stitch A02–A06 */}
        <div className="bg-[#0E2247] text-[#F8FAFC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-1.5 flex items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-5 min-w-0">
              <span className="inline-flex items-center gap-1.5 font-medium whitespace-nowrap shrink-0">
                <MapPin className="w-3.5 h-3.5 text-[#F58A27]" aria-hidden="true" />
                {state.settings.officeCities}
              </span>
              <span className="hidden lg:inline-flex items-center gap-1.5 text-white/85 whitespace-nowrap shrink-0">
                <Clock className="w-3.5 h-3.5 text-[#F58A27]" aria-hidden="true" />
                {state.settings.hours}
              </span>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <a
                href="#assistance"
                className="hidden sm:inline-flex items-center gap-1.5 font-mono tabular-nums text-white hover:text-[#F58A27] transition-colors whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                {state.settings.phone}
              </a>
              <button
                onClick={() => navigate('cms-dashboard')}
                className="inline-flex items-center gap-1.5 font-semibold text-[#F58A27] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                <LayoutDashboard className="w-3.5 h-3.5" aria-hidden="true" />
                CMS Admin
              </button>
            </div>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-6">
          <button
            onClick={() => navigate('home')}
            className="shrink-0 flex items-center cursor-pointer focus-visible:outline-[#1A438B]"
            aria-label="Azmeel Travels Home"
          >
            <img
              src="/azmeel-logo.svg"
              alt="Flyazmeel — Azmeel Travels"
              className="h-9 sm:h-10 w-auto object-contain"
            />
          </button>

          <nav className="hidden xl:flex items-center gap-5" aria-label="Main navigation">
            {visibleNav.map((item) => {
              const active = isActive(item.targetScreen, item.targetParam);
              return (
                <button
                  key={item.id}
                  onClick={() => navigate(item.targetScreen, item.targetParam)}
                  className={`text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 border-b-2 ${
                    active
                      ? 'text-[#1A438B] border-[#F58A27]'
                      : 'text-[#334155] border-transparent hover:text-[#1A438B]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => navigate('destination', 'london')}
              className="hidden md:inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold text-[#1A438B] bg-[#EBF1FA] hover:bg-[#DCE7F7] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              London Guide
            </button>
            <button
              onClick={() => navigate('customized')}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1A438B] hover:bg-[#0E2247] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              Plan a Trip
            </button>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="xl:hidden p-2 rounded-lg text-[#0F172A] hover:bg-[#EEF2F7] transition-colors cursor-pointer"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileOpen && (
          <div className="xl:hidden border-t border-[#CBD5E1] bg-white px-4 py-3 space-y-1">
            {visibleNav.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  navigate(item.targetScreen, item.targetParam);
                  setMobileOpen(false);
                }}
                className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                  isActive(item.targetScreen, item.targetParam)
                    ? 'bg-[#EBF1FA] text-[#1A438B]'
                    : 'text-[#334155] hover:bg-[#F4F6FA]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-2 mt-2 border-t border-[#E2E8F0] flex flex-wrap gap-2">
              <button
                onClick={() => {
                  navigate('destination', 'london');
                  setMobileOpen(false);
                }}
                className="px-3 py-2 text-xs font-semibold text-[#1A438B] bg-[#EBF1FA] rounded-lg"
              >
                Destination: London
              </button>
              <button
                onClick={() => {
                  navigate('cms-dashboard');
                  setMobileOpen(false);
                }}
                className="px-3 py-2 text-xs font-semibold text-white bg-[#0E2247] rounded-lg"
              >
                Open CMS Admin
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Shared Footer matching Stitch A02–A06 */}
      <footer id="assistance" className="bg-[#0E2247] text-[#F8FAFC] mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <img
              src="/azmeel-logo-white.svg"
              alt="Flyazmeel — Azmeel Travels"
              className="h-9 w-auto object-contain"
            />
            <p className="text-sm text-white/75 leading-relaxed">
              {state.settings.tagline}
            </p>
            <div className="pt-1 flex items-center gap-2 text-xs text-white/70">
              <MapPin className="w-4 h-4 text-[#F58A27] shrink-0" />
              <span>{state.settings.officeCities}</span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white mb-4">Travel Services</h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              {state.services.filter((s) => s.pageActive).map((s) => (
                <li key={s.id}>
                  <button
                    onClick={() => navigate('service', s.slug)}
                    className="hover:text-[#F58A27] transition-colors cursor-pointer"
                  >
                    {s.name}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => navigate('customized')}
                  className="hover:text-[#F58A27] transition-colors cursor-pointer"
                >
                  Customized Holidays
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white mb-4">Popular Destinations</h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <button
                  onClick={() => navigate('package-detail', 'swiss-alpine-explorer')}
                  className="hover:text-[#F58A27] transition-colors cursor-pointer"
                >
                  Switzerland (Lucerne & Interlaken)
                </button>
              </li>
              {state.destinations.slice(0, 4).map((d) => (
                <li key={d.id}>
                  <button
                    onClick={() => navigate('destination', d.slug)}
                    className="hover:text-[#F58A27] transition-colors cursor-pointer"
                  >
                    {d.name}, {d.country}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white mb-4">Direct Travel Desk</h3>
            <div className="space-y-3 text-sm text-white/80">
              <div className="flex items-center gap-2 font-mono tabular-nums text-xs">
                <Phone className="w-4 h-4 text-[#F58A27] shrink-0" />
                <span>{state.settings.phone}</span>
              </div>
              <div className="flex items-center gap-2 font-mono tabular-nums text-xs">
                <MessageCircle className="w-4 h-4 text-[#4ADE80] shrink-0" />
                <span>{state.settings.whatsapp}</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <Mail className="w-4 h-4 text-[#F58A27] shrink-0" />
                <span>{state.settings.email}</span>
              </div>
              <div className="pt-3 flex flex-col gap-2">
                <button
                  onClick={() => navigate('cms-dashboard')}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors cursor-pointer"
                >
                  <LayoutDashboard className="w-3.5 h-3.5 text-[#F58A27]" />
                  Open Azmeel CMS
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/60">
            <span>{state.settings.footerCopyright}</span>
            <span>Synced with CMS · Last published {state.settings.lastPublishedAt}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
