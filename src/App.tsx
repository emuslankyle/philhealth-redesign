import { useEffect } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { SiteFooter } from './components/layout/SiteFooter';
import { SiteHeader } from './components/layout/SiteHeader';
import { SkipLink } from './components/layout/SkipLink';
import { AskHenryDrawer } from './components/ui/AskHenryDrawer';
import { AskHenryWidget } from './components/ui/AskHenryWidget';
import { QuickViewModal } from './components/ui/QuickViewModal';
import { FontScaleProvider } from './context/FontScaleContext';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { SupportProvider } from './context/SupportContext';
import { AboutUsPage } from './pages/AboutUsPage';
import { BenefitsPage } from './pages/BenefitsPage';
import { CollectingPartnersAllPage } from './pages/CollectingPartnersAllPage';
import { CollectingPartnersPage } from './pages/CollectingPartnersPage';
import { DownloadsPage } from './pages/DownloadsPage';
import { HomePage } from './pages/HomePage';
import { MembersPage } from './pages/MembersPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { OnlineServicesPage } from './pages/OnlineServicesPage';
import {
  EmployersPage,
  HealthcareProvidersPage,
  ServiceProvidersPage,
} from './pages/PartnerSubPage';
import { PartnersPage } from './pages/PartnersPage';
import { TransparencyPage } from './pages/TransparencyPage';

const routeTitles: Record<string, { en: string; fil: string }> = {
  '/': { en: 'Home | PhilHealth Online Portal', fil: 'Tahanan | PhilHealth Online Portal' },
  '/about': { en: 'About Us | PhilHealth Online Portal', fil: 'Tungkol sa Amin | PhilHealth Online Portal' },
  '/benefits': { en: 'Benefits | PhilHealth Online Portal', fil: 'Mga Benepisyo | PhilHealth Online Portal' },
  '/members': { en: 'Members | PhilHealth Online Portal', fil: 'Mga Miyembro | PhilHealth Online Portal' },
  '/partners': { en: 'Partners | PhilHealth Online Portal', fil: 'Mga Katuwang | PhilHealth Online Portal' },
  '/partners/healthcare-providers': {
    en: 'Healthcare Providers | PhilHealth Partners',
    fil: 'Healthcare Providers | Mga Katuwang ng PhilHealth',
  },
  '/partners/employers': {
    en: 'Employers | PhilHealth Partners',
    fil: 'Mga Employer | Mga Katuwang ng PhilHealth',
  },
  '/partners/service-providers': {
    en: 'Service Providers | PhilHealth Partners',
    fil: 'Service Providers | Mga Katuwang ng PhilHealth',
  },
  '/partners/collecting': {
    en: 'Collecting Partners | PhilHealth Online Portal',
    fil: 'Mga Collecting Partner | PhilHealth Online Portal',
  },
  '/partners/collecting/all': {
    en: 'All 28 Collecting Partners | PhilHealth Online Portal',
    fil: 'Lahat ng 28 Collecting Partners | PhilHealth Online Portal',
  },
  '/online-services': {
    en: 'Online Services | PhilHealth Online Portal',
    fil: 'Serbisyong Online | PhilHealth Online Portal',
  },
  '/downloads': { en: 'Downloads | PhilHealth Online Portal', fil: 'Mga Dokumento | PhilHealth Online Portal' },
  '/transparency': { en: 'Transparency | PhilHealth Online Portal', fil: 'Transparensiya | PhilHealth Online Portal' },
};

function RouteMetaManager() {
  const { pathname, hash } = useLocation();
  const { lang } = useLanguage();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }
    const entry = routeTitles[pathname];
    document.title = entry ? entry[lang] : 'PhilHealth Online Portal';
  }, [pathname, hash, lang]);

  return null;
}

export function App() {
  return (
    <LanguageProvider>
      <FontScaleProvider>
        <SupportProvider>
          <HashRouter>
            <RouteMetaManager />
            <div className="flex min-h-dvh flex-col bg-[var(--color-canvas)] text-[var(--color-ink-primary)]">
              <SkipLink />
              <SiteHeader />

              <main id="main-content" tabIndex={-1} className="w-full flex-1 pb-24">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/about" element={<AboutUsPage />} />
                  <Route path="/benefits" element={<BenefitsPage />} />
                  <Route path="/members" element={<MembersPage />} />
                  <Route path="/partners" element={<PartnersPage />} />
                  <Route path="/partners/healthcare-providers" element={<HealthcareProvidersPage />} />
                  <Route path="/partners/employers" element={<EmployersPage />} />
                  <Route path="/partners/service-providers" element={<ServiceProvidersPage />} />
                  <Route path="/partners/collecting" element={<CollectingPartnersPage />} />
                  <Route path="/partners/collecting/all" element={<CollectingPartnersAllPage />} />
                  <Route path="/online-services" element={<OnlineServicesPage />} />
                  <Route path="/downloads" element={<DownloadsPage />} />
                  <Route path="/transparency" element={<TransparencyPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </main>

              <SiteFooter />
              <AskHenryWidget />
              <AskHenryDrawer />
              <QuickViewModal />
            </div>
          </HashRouter>
        </SupportProvider>
      </FontScaleProvider>
    </LanguageProvider>
  );
}

export default App;
