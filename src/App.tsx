import { useLayoutEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { AboutPage } from './pages/AboutPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';
import { SectorsPage } from './pages/SectorsPage';
import { ServicesPage } from './pages/ServicesPage';
import { pageMetadata } from './seo';

export function App() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    const { title, description, url, openGraph } = pageMetadata(pathname);
    document.title = title;
    document.querySelector<HTMLLinkElement>('link[rel="canonical"]')!.href = url;
    document.querySelector<HTMLMetaElement>('meta[name="description"]')!.content = description;
    for (const [property, value] of Object.entries(openGraph)) {
      const meta = document.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);
      if (meta) meta.content = value;
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-dvh flex-col bg-slate-50 text-slate-900">
        <Navbar />
        <main id="main-content" className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/sectors" element={<SectorsPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
