import { lazy, Suspense, useLayoutEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { COMPANY } from './data/consultancyData';
import { ProjectsPage } from './pages/ProjectsPage';

const SectorsPage = lazy(() =>
  import('./pages/SectorsPage').then((m) => ({ default: m.SectorsPage }))
);
const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const CareersPage = lazy(() =>
  import('./pages/CareersPage').then((m) => ({ default: m.CareersPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);

function RouteFallback() {
  return (
    <div className="flex min-h-[60dvh] items-center justify-center bg-ink pt-24">
      <div className="font-mono text-xs tracking-widest text-white uppercase">
        Loading…
      </div>
    </div>
  );
}

const pageTitles: Record<string, string> = {
  '/': 'Rail & Civil Engineering',
  '/about': 'About us',
  '/sectors': 'Engineering sectors',
  '/services': 'Services',
  '/projects': 'Amaravati road network | Ongoing project',
  '/careers': 'Careers',
  '/contact': 'Contact us',
};

function RouteEffects() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    document.title = `${pageTitles[pathname] ?? pageTitles['/']} | Vaayu Consultants`;
    document.querySelector<HTMLLinkElement>('link[rel="canonical"]')!.href =
      `https://${COMPANY.domain}${pathname in pageTitles ? pathname : '/'}`;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <RouteEffects />
        <div className="flex min-h-dvh flex-col bg-slate-50 text-slate-900">
          <Navbar />
          <main id="main-content" className="flex-1">
            <Suspense fallback={<RouteFallback />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/sectors" element={<SectorsPage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/projects/*" element={<ProjectsPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/careers" element={<CareersPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
