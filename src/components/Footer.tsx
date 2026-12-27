import { Link, useLocation } from 'react-router-dom';
import { ArrowDownToLine, ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY, SECTORS } from '../data/consultancyData';
import { VaayuLogo } from './Navbar';

const companyLinks = [
  { label: 'About Vaayu', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Sectors', to: '/sectors' },
  { label: 'Projects', to: '/projects' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' },
];

export function Footer() {
  const { pathname } = useLocation();
  const backToTop = () => window.scrollTo({ top: 0 });
  return (
    <footer className="bg-obsidian text-sm leading-relaxed text-slate-300">
      <div className="site-wrap">
        {pathname !== '/contact' && (
          <div className="flex flex-wrap items-center justify-between gap-6 border-b border-white/20 py-10 lg:py-14">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Have a project in mind?</h2>
            <Link to="/contact" className="button-primary">
              Discuss your project <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        )}
        <div className="grid gap-x-6 gap-y-10 py-12 sm:grid-cols-2 lg:grid-cols-[1fr_0.85fr_0.6fr_1.2fr] lg:py-16">
          <div>
            <Link to="/" onClick={backToTop} className="inline-block text-white">
              <VaayuLogo />
            </Link>
            <p className="mt-5 max-w-60">{COMPANY.name}</p>
            <div className="mt-3 flex flex-col items-start">
              <a className="text-link" href={COMPANY.brochure} download>
                Brochure (PDF) <ArrowDownToLine size={16} aria-hidden="true" />
              </a>
              <a className="text-link" href={COMPANY.profile} download>
                Company profile (PDF) <ArrowDownToLine size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div>
            <h2 className="mb-4 text-lg font-semibold text-white">Sectors</h2>
            <ul className="space-y-2.5">
              {SECTORS.map((sector) => (
                <li key={sector.id}>
                  <Link to={`/sectors?sector=${sector.id}`} onClick={backToTop} className="hover:text-brand">
                    {sector.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-4 text-lg font-semibold text-white">Company</h2>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} onClick={backToTop} className="hover:text-brand">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0">
            <h2 className="mb-4 text-lg font-semibold text-white">Registered office</h2>
            <address className="space-y-4 not-italic">
              <p className="flex gap-3">
                <MapPin className="mt-1 size-4 shrink-0 text-brand" aria-hidden="true" />
                {COMPANY.address}
              </p>
              <a href={`tel:${COMPANY.phone.replaceAll(' ', '')}`} className="flex gap-3 hover:text-white">
                <Phone className="mt-1 size-4 shrink-0 text-brand" aria-hidden="true" />
                {COMPANY.phone}
              </a>
              <a href={`mailto:${COMPANY.email}`} className="flex gap-3 [overflow-wrap:anywhere] hover:text-white">
                <Mail className="mt-1 size-4 shrink-0 text-brand" aria-hidden="true" />
                {COMPANY.email}
              </a>
            </address>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/20 py-5 text-xs text-slate-300">
          <p>© {new Date().getFullYear()} {COMPANY.name}</p>
          <a href={`https://${COMPANY.domain}`} className="hover:text-brand">{COMPANY.domain}</a>
          <p>Infrastructure images are illustrative.</p>
          <a href="#main-content" className="flex min-h-11 items-center gap-2 font-semibold hover:text-brand">
            Back to top <ArrowUp size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
