import { StoreProvider, useStore } from './context/StoreContext';
import { PublicShell } from './components/PublicShell';
import { CmsShell } from './components/CmsShell';
import { ToastStack } from './components/StatusText';

import { HomeScreen } from './screens/public/HomeScreen';
import { PackagesListingScreen } from './screens/public/PackagesListingScreen';
import { PackageDetailScreen } from './screens/public/PackageDetailScreen';
import { ServiceDetailScreen } from './screens/public/ServiceDetailScreen';
import { CustomizedHolidaysScreen } from './screens/public/CustomizedHolidaysScreen';
import { DestinationDetailScreen } from './screens/public/DestinationDetailScreen';

import { CmsDashboardScreen } from './screens/cms/CmsDashboardScreen';
import { CmsHomepageManagerScreen } from './screens/cms/CmsHomepageManagerScreen';
import { CmsHeroManagerScreen } from './screens/cms/CmsHeroManagerScreen';
import { CmsContentManagerScreen } from './screens/cms/CmsContentManagerScreen';
import { CmsPackageEditorScreen } from './screens/cms/CmsPackageEditorScreen';
import { CmsPageEditorScreen } from './screens/cms/CmsPageEditorScreen';
import { CmsSettingsScreen } from './screens/cms/CmsSettingsScreen';

function AppRouter() {
  const { nav } = useStore();
  const isCms = nav.screen.startsWith('cms-');

  if (isCms) {
    return (
      <CmsShell>
        {nav.screen === 'cms-dashboard' && <CmsDashboardScreen />}
        {nav.screen === 'cms-homepage' && <CmsHomepageManagerScreen />}
        {nav.screen === 'cms-hero' && <CmsHeroManagerScreen initialId={nav.param} />}
        {nav.screen === 'cms-content' && <CmsContentManagerScreen openCreate={nav.param === 'new'} />}
        {nav.screen === 'cms-package-editor' && <CmsPackageEditorScreen packageId={nav.param} />}
        {nav.screen === 'cms-page-editor' && <CmsPageEditorScreen serviceId={nav.param} />}
        {nav.screen === 'cms-settings' && <CmsSettingsScreen initialTab={nav.param} />}
      </CmsShell>
    );
  }

  return (
    <PublicShell>
      {nav.screen === 'home' && <HomeScreen />}
      {nav.screen === 'packages' && <PackagesListingScreen initialRegion={nav.param} />}
      {nav.screen === 'package-detail' && <PackageDetailScreen slug={nav.param} />}
      {nav.screen === 'service' && <ServiceDetailScreen slug={nav.param} />}
      {nav.screen === 'customized' && <CustomizedHolidaysScreen />}
      {nav.screen === 'destination' && <DestinationDetailScreen slug={nav.param} />}
    </PublicShell>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AppRouter />
      <ToastStack />
    </StoreProvider>
  );
}
