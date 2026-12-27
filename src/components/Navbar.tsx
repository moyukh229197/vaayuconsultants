import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/sectors', label: 'Sectors' },
  { to: '/projects', label: 'Projects' },
  { to: '/careers', label: 'Careers' },
];

export function VaayuLogo() {
  return (
    <span className="inline-flex items-center gap-2.5 align-middle">
      <svg
        aria-hidden="true"
        viewBox="0 0 32 30"
        className="w-10 text-brand sm:w-12"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.3"
      >
        <polygon points="16,2.5 30,27 2,27" />
        <path d="M16 4v23M6.5 27a9.5 9.5 0 0 1 19 0" />
      </svg>
      <span className="flex flex-col items-center gap-1 font-display leading-none uppercase">
        <span className="text-[1.45rem] font-bold tracking-[0.1em] sm:text-[1.75rem]">Vaayu</span>
        <span className="font-sans text-[0.52rem] font-semibold tracking-[0.24em] sm:text-[0.61rem]">
          Consultants
        </span>
      </span>
    </span>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const desktop = window.matchMedia('(min-width: 64rem)');
    const close = () => setMobileOpen(false);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close();
        toggleRef.current?.focus();
      }
    };
    desktop.addEventListener('change', close);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      desktop.removeEventListener('change', close);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const solid = scrolled || mobileOpen;
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-brand focus:px-4 focus:py-3 focus:text-slate-950"
      >
        Skip to main content
      </a>
      {mobileOpen && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
      <header
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setMobileOpen(false);
        }}
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
          solid ? 'border-slate-200 bg-white text-ink shadow-sm' : 'border-white/20 bg-linear-to-b from-ink/25 to-ink/5 text-white'
        }`}
      >
        <div className="site-wrap flex h-[72px] items-center justify-between lg:grid lg:h-[88px] lg:grid-cols-[1fr_auto_1fr]">
          <Link
            to="/"
            className="justify-self-start"
            onClick={() => setMobileOpen(false)}
          >
            <VaayuLogo />
            <span className="sr-only"> home</span>
          </Link>

          <nav aria-label="Primary" className="hidden gap-[clamp(1.5rem,2.6vw,3rem)] lg:flex">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end
                className="nav-link relative py-3 text-[0.9375rem] font-semibold"
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2 justify-self-end sm:gap-5">
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="button-primary hidden min-h-11 px-5 text-sm min-[375px]:inline-flex max-sm:gap-1.5 max-sm:px-3 max-sm:text-xs"
            >
              Contact Us <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="grid size-11 place-items-center lg:hidden"
            >
              {mobileOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        <nav
          id="mobile-nav-drawer"
          hidden={!mobileOpen}
          aria-label="Mobile"
          className="max-h-[calc(100dvh-73px)] overflow-auto overscroll-contain border-t border-slate-200 lg:hidden"
        >
          <div className="site-wrap divide-y divide-slate-100 pb-4">
            {[...NAV_LINKS, { to: '/contact', label: 'Contact Us' }].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between py-4 font-semibold aria-[current=page]:text-amber-700"
              >
                {item.label}
                <ArrowUpRight size={17} aria-hidden="true" />
              </NavLink>
            ))}
          </div>
        </nav>
      </header>
    </>
  );
}
