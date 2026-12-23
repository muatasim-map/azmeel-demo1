import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  CmsState,
  ScreenId,
  HolidayPackage,
  HeroCampaign,
  HomepageSection,
  TravelServicePage,
  NavMenuItem,
  SiteSettings,
  InquiryRecord,
  CmsModuleId,
  DestinationGuide,
  MediaAsset,
} from '../types';
import { INITIAL_STATE } from '../data/seed';

const STORAGE_KEY = 'azmeel_travels_cms_v1';

interface NavigationState {
  screen: ScreenId;
  param?: string;
}

interface ToastMessage {
  id: number;
  message: string;
  tone: 'success' | 'info' | 'warning';
}

interface StoreContextValue {
  state: CmsState;
  nav: NavigationState;
  cmsModule: CmsModuleId;
  setCmsModule: (mod: CmsModuleId) => void;
  navigate: (screen: ScreenId, param?: string) => void;
  notify: (message: string, tone?: 'success' | 'info' | 'warning') => void;
  toasts: ToastMessage[];
  dismissToast: (id: number) => void;

  // Mutations synced live between CMS and Public site
  updatePackage: (pkg: HolidayPackage) => void;
  createPackage: (pkg: HolidayPackage) => void;
  deletePackage: (id: string) => void;
  updateCampaign: (camp: HeroCampaign) => void;
  createCampaign: (camp: HeroCampaign) => void;
  deleteCampaign: (id: string) => void;
  reorderHomepageSections: (sections: HomepageSection[]) => void;
  updateHomepageSection: (section: HomepageSection) => void;
  updateService: (srv: TravelServicePage) => void;
  updateDestination: (dst: DestinationGuide) => void;
  updateNavItems: (items: NavMenuItem[]) => void;
  updateSettings: (settings: SiteSettings) => void;
  addMediaAsset: (asset: MediaAsset) => void;
  addInquiry: (inquiry: Omit<InquiryRecord, 'id' | 'createdAt'>) => void;
  publishAllChanges: () => void;
  resetDemoData: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function loadInitialState(): CmsState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as CmsState;
      if (parsed && Array.isArray(parsed.packages) && parsed.packages.length > 0 && parsed.settings) {
        return parsed;
      }
    }
  } catch {
    // ignore storage errors
  }
  return INITIAL_STATE;
}

function parseHash(): NavigationState {
  const hash = window.location.hash.replace(/^#\/?/, '').trim();
  if (!hash) return { screen: 'packages' };
  const [screen, param] = hash.split('/');
  const validScreens: ScreenId[] = [
    'home',
    'packages',
    'package-detail',
    'service',
    'customized',
    'destination',
    'cms-dashboard',
    'cms-homepage',
    'cms-hero',
    'cms-content',
    'cms-package-editor',
    'cms-page-editor',
    'cms-settings',
  ];
  if (validScreens.includes(screen as ScreenId)) {
    return { screen: screen as ScreenId, param: param ? decodeURIComponent(param) : undefined };
  }
  return { screen: 'packages' };
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<CmsState>(loadInitialState);
  const [nav, setNav] = useState<NavigationState>(parseHash);
  const [cmsModule, setCmsModule] = useState<CmsModuleId>('packages');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state]);

  useEffect(() => {
    const onHash = () => setNav(parseHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigate = useCallback((screen: ScreenId, param?: string) => {
    const hash = param ? `#/${screen}/${encodeURIComponent(param)}` : `#/${screen}`;
    if (window.location.hash !== hash) {
      window.location.hash = hash;
    }
    setNav({ screen, param });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const notify = useCallback((message: string, tone: 'success' | 'info' | 'warning' = 'success') => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev.slice(-3), { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const updatePackage = useCallback((pkg: HolidayPackage) => {
    setState((prev) => ({
      ...prev,
      packages: prev.packages.map((p) => (p.id === pkg.id ? pkg : p)),
    }));
  }, []);

  const createPackage = useCallback((pkg: HolidayPackage) => {
    setState((prev) => ({
      ...prev,
      packages: [pkg, ...prev.packages],
    }));
  }, []);

  const deletePackage = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      packages: prev.packages.filter((p) => p.id !== id),
    }));
  }, []);

  const updateCampaign = useCallback((camp: HeroCampaign) => {
    setState((prev) => ({
      ...prev,
      campaigns: prev.campaigns.map((c) => (c.id === camp.id ? camp : c)),
    }));
  }, []);

  const createCampaign = useCallback((camp: HeroCampaign) => {
    setState((prev) => ({
      ...prev,
      campaigns: [...prev.campaigns, camp],
    }));
  }, []);

  const deleteCampaign = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      campaigns: prev.campaigns.filter((c) => c.id !== id),
    }));
  }, []);

  const reorderHomepageSections = useCallback((sections: HomepageSection[]) => {
    setState((prev) => ({
      ...prev,
      homepageSections: sections.map((s, idx) => ({ ...s, order: idx + 1 })),
    }));
  }, []);

  const updateHomepageSection = useCallback((section: HomepageSection) => {
    setState((prev) => ({
      ...prev,
      homepageSections: prev.homepageSections.map((s) => (s.id === section.id ? section : s)),
    }));
  }, []);

  const updateService = useCallback((srv: TravelServicePage) => {
    setState((prev) => ({
      ...prev,
      services: prev.services.map((s) => (s.id === srv.id ? srv : s)),
    }));
  }, []);

  const updateDestination = useCallback((dst: DestinationGuide) => {
    setState((prev) => ({
      ...prev,
      destinations: prev.destinations.map((d) => (d.id === dst.id ? dst : d)),
    }));
  }, []);

  const updateNavItems = useCallback((items: NavMenuItem[]) => {
    setState((prev) => ({
      ...prev,
      navItems: items.map((item, idx) => ({ ...item, order: idx + 1 })),
    }));
  }, []);

  const updateSettings = useCallback((settings: SiteSettings) => {
    setState((prev) => ({
      ...prev,
      settings,
    }));
  }, []);

  const addMediaAsset = useCallback((asset: MediaAsset) => {
    setState((prev) => ({
      ...prev,
      media: [asset, ...prev.media],
    }));
  }, []);

  const addInquiry = useCallback((inquiry: Omit<InquiryRecord, 'id' | 'createdAt'>) => {
    const rec: InquiryRecord = {
      ...inquiry,
      id: `INQ-${Math.floor(10000 + Math.random() * 89999)}`,
      createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
    };
    setState((prev) => ({
      ...prev,
      inquiries: [rec, ...prev.inquiries],
    }));
  }, []);

  const publishAllChanges = useCallback(() => {
    const now = new Date();
    const stamp = `${now.toISOString().slice(0, 10)} ${now.toTimeString().slice(0, 5)} AST`;
    setState((prev) => ({
      ...prev,
      packages: prev.packages.map((p) => (p.status === 'Unpublished Changes' ? { ...p, status: 'Published' } : p)),
      campaigns: prev.campaigns.map((c) => (c.status === 'Unpublished Changes' ? { ...c, status: 'Published' } : c)),
      homepageSections: prev.homepageSections.map((s) =>
        s.status === 'Unpublished Changes' ? { ...s, status: 'Published' } : s
      ),
      services: prev.services.map((s) => (s.status === 'Unpublished Changes' ? { ...s, status: 'Published' } : s)),
      settings: { ...prev.settings, lastPublishedAt: stamp },
    }));
    notify('All unpublished changes are now live on the public website.');
  }, [notify]);

  const resetDemoData = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState(INITIAL_STATE);
    notify('Demo data restored to original defaults.', 'info');
  }, [notify]);

  return (
    <StoreContext.Provider
      value={{
        state,
        nav,
        cmsModule,
        setCmsModule,
        navigate,
        notify,
        toasts,
        dismissToast,
        updatePackage,
        createPackage,
        deletePackage,
        updateCampaign,
        createCampaign,
        deleteCampaign,
        reorderHomepageSections,
        updateHomepageSection,
        updateService,
        updateDestination,
        updateNavItems,
        updateSettings,
        addMediaAsset,
        addInquiry,
        publishAllChanges,
        resetDemoData,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
