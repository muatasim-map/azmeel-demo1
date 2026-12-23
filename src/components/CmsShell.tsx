import React, { useState } from 'react';
import {
  LayoutDashboard,
  LayoutTemplate,
  Images,
  Menu as MenuIcon,
  Luggage,
  Ship,
  PlaneTakeoff,
  Globe,
  Building2,
  Tag,
  Bookmark,
  BookOpen,
  Image as ImageIcon,
  Settings,
  ExternalLink,
  PanelLeftClose,
  PanelLeftOpen,
  FileEdit,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CmsModuleId, ScreenId } from '../types';

interface NavGroup {
  heading: string;
  items: {
    id: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    screen: ScreenId;
    module?: CmsModuleId;
    param?: string;
    badge?: string;
  }[];
}

export function CmsShell({ children }: { children: React.ReactNode }) {
  const { nav, cmsModule, setCmsModule, navigate, state } = useStore();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileDrawer, setMobileDrawer] = useState(false);

  const attentionCount =
    state.packages.filter((p) => p.status !== 'Published').length +
    state.campaigns.filter((c) => c.status === 'Unpublished Changes').length +
    state.services.filter((s) => s.status === 'Unpublished Changes').length;

  const groups: NavGroup[] = [
    {
      heading: 'Overview',
      items: [
        { id: 'dash', label: 'Dashboard', icon: LayoutDashboard, screen: 'cms-dashboard', badge: attentionCount > 0 ? String(attentionCount) : undefined },
      ],
    },
    {
      heading: 'Website Structure',
      items: [
        { id: 'home-mgr', label: 'Homepage Manager', icon: LayoutTemplate, screen: 'cms-homepage' },
        { id: 'hero-mgr', label: 'Hero Banners', icon: Images, screen: 'cms-hero' },
        { id: 'nav-mgr', label: 'Navigation', icon: MenuIcon, screen: 'cms-settings', param: 'navigation' },
      ],
    },
    {
      heading: 'Content Management',
      items: [
        { id: 'mod-packages', label: 'Holiday Packages', icon: Luggage, screen: 'cms-content', module: 'packages' },
        { id: 'mod-pkg-edit', label: 'Itinerary Editor', icon: FileEdit, screen: 'cms-package-editor', param: 'pkg-switzerland' },
        { id: 'mod-cruises', label: 'Cruises', icon: Ship, screen: 'cms-content', module: 'cruises' },
        { id: 'mod-services', label: 'Travel Services', icon: PlaneTakeoff, screen: 'cms-content', module: 'services' },
        { id: 'mod-visa-edit', label: 'Page Editor (Visa)', icon: BookOpen, screen: 'cms-page-editor', param: 'srv-visa' },
        { id: 'mod-dest', label: 'Countries & Cities', icon: Globe, screen: 'cms-content', module: 'destinations' },
        { id: 'mod-top', label: 'Top 10 Cities', icon: Building2, screen: 'cms-content', module: 'top-cities' },
        { id: 'mod-offers', label: 'Seasonal Offers', icon: Tag, screen: 'cms-content', module: 'offers' },
        { id: 'mod-collections', label: 'Collections', icon: Bookmark, screen: 'cms-content', module: 'collections' },
        { id: 'mod-guides', label: 'Travel Guides', icon: BookOpen, screen: 'cms-content', module: 'guides' },
        { id: 'mod-media', label: 'Media Library', icon: ImageIcon, screen: 'cms-content', module: 'media' },
      ],
    },
    {
      heading: 'System',
      items: [
        { id: 'settings', label: 'Website Settings', icon: Settings, screen: 'cms-settings', param: 'general' },
      ],
    },
  ];

  const isItemActive = (item: NavGroup['items'][0]) => {
    if (item.module) {
      return nav.screen === 'cms-content' && cmsModule === item.module;
    }
    if (item.id === 'nav-mgr') {
      return nav.screen === 'cms-settings' && (nav.param === 'navigation' || !nav.param);
    }
    if (item.id === 'settings') {
      return nav.screen === 'cms-settings' && nav.param === 'general';
    }
    return nav.screen === item.screen;
  };

  const handleClick = (item: NavGroup['items'][0]) => {
    if (item.module) setCmsModule(item.module);
    navigate(item.screen, item.param);
    setMobileDrawer(false);
  };

  const SidebarContent = (
    <div className="flex flex-col h-full bg-[#0E2247] text-white">
      <div className="h-14 px-3.5 flex items-center justify-between border-b border-white/10 shrink-0">
        <button
          onClick={() => navigate('cms-dashboard')}
          className="flex items-center gap-2.5 min-w-0 cursor-pointer"
        >
          <span className="w-7 h-7 rounded-md bg-[#F58A27] text-white font-display font-extrabold text-sm flex items-center justify-center shrink-0">
            A
          </span>
          {!collapsed && (
            <span className="font-display font-bold text-sm tracking-tight truncate">
              Azmeel CMS
            </span>
          )}
        </button>
        <button
          onClick={() => setCollapsed((v) => !v)}
          className="hidden lg:flex p-1.5 rounded-md text-white/65 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
        </button>
        <button
          onClick={() => setMobileDrawer(false)}
          className="lg:hidden p-1.5 rounded-md text-white/65 hover:text-white"
          aria-label="Close sidebar"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto py-3 px-2 space-y-5">
        {groups.map((g) => (
          <div key={g.heading}>
            {!collapsed && (
              <div className="px-2.5 mb-1.5 text-[11px] font-semibold text-white/45 tracking-wide">
                {g.heading}
              </div>
            )}
            <div className="space-y-0.5">
              {g.items.map((item) => {
                const Icon = item.icon;
                const active = isItemActive(item);
                return (
                  <button
                    key={item.id}
                    onClick={() => handleClick(item)}
                    title={collapsed ? item.label : undefined}
                    className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1A438B] text-white'
                        : 'text-white/75 hover:text-white hover:bg-white/8'
                    } ${collapsed ? 'justify-center' : ''}`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#F58A27]' : 'text-white/60'}`} />
                    {!collapsed && (
                      <>
                        <span className="truncate flex-1 text-left">{item.label}</span>
                        {item.badge && (
                          <span className="text-[11px] font-mono tabular-nums px-1.5 py-0.5 rounded bg-[#F58A27] text-white font-bold">
                            {item.badge}
                          </span>
                        )}
                      </>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="p-2.5 border-t border-white/10 space-y-1 shrink-0">
        <button
          onClick={() => navigate('home')}
          className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer ${
            collapsed ? 'justify-center' : ''
          }`}
        >
          <ExternalLink className="w-4 h-4 text-[#F58A27] shrink-0" />
          {!collapsed && <span>View Website</span>}
        </button>
        {!collapsed && (
          <div className="px-2.5 pt-2 flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-[#1A438B] border border-white/20 text-[11px] font-bold flex items-center justify-center shrink-0">
              TA
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold truncate">Tariq Al-Mansour</p>
              <p className="text-[11px] text-white/55 truncate">Content Administrator</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#F4F6FA] text-[#0F172A]">
      {/* Desktop Persistent Sidebar */}
      <aside
        className={`hidden lg:block shrink-0 sticky top-0 h-screen transition-[width] duration-200 ${
          collapsed ? 'w-16' : 'w-60'
        }`}
      >
        {SidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileDrawer && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-64 h-full shadow-2xl">{SidebarContent}</div>
          <div className="flex-1 bg-black/45" onClick={() => setMobileDrawer(false)} />
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Mobile CMS Top Strip */}
        <div className="lg:hidden h-12 bg-[#0E2247] text-white px-4 flex items-center justify-between">
          <button
            onClick={() => setMobileDrawer(true)}
            className="inline-flex items-center gap-2 text-sm font-semibold"
          >
            <MenuIcon className="w-4 h-4" />
            Azmeel CMS
          </button>
          <button
            onClick={() => navigate('home')}
            className="text-xs font-semibold text-[#F58A27] inline-flex items-center gap-1"
          >
            View Site
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>
        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
  );
}
