import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/sectors', label: 'Sectors' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/about', label: 'About' },
  { to: '/careers', label: 'Careers' },
];

export function VaayuLogo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 sm:gap-3">
      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 shadow-lg shadow-amber-500/20 sm:h-10 sm:w-10">
        <svg
          aria-hidden="true"
          viewBox="0 0 32 32"
          className="h-5 w-5 text-slate-950 sm:h-6 sm:w-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="butt"
          strokeLinejoin="miter"
        >
          {/* Official Vaayu Consultants triangular truss & arch logo */}
          <polygon points="16,4.5 29,26.5 3,26.5" />
          <line x1="16" y1="5.5" x2="16" y2="26.5" />
          <path d="M 6.5 26.5 A 9.5 9.5 0 0 1 25.5 26.5" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-sm font-bold tracking-tight sm:text-base ${
            light ? 'text-white' : 'text-slate-900'
          }`}
        >
          M/S. VAAYU{' '}
          <span className={light ? 'text-amber-400' : 'text-amber-700'}>RAIL &amp; CIVIL</span>
        </span>
        <span
          className={`font-mono text-[8.5px] tracking-[0.06em] uppercase sm:text-[9.5px] sm:tracking-[0.14em] ${
            light ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          Engineering Consultants
        </span>
      </span>
    </span>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  const isDarkHeroRoute = pathname === '/' || pathname === '/services' || pathname === '/sectors';
  const useLightText = isDarkHeroRoute && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <a
        href="#main-content"
        className="visually-hidden focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-amber-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950 focus:shadow-xl"
      >
        Skip to main content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-slate-200/80 bg-white/90 py-3 shadow-sm backdrop-blur-xl'
            : isDarkHeroRoute
              ? 'border-b border-white/10 bg-slate-950/35 py-4 backdrop-blur-md'
              : 'border-b border-slate-200/70 bg-white/85 py-4 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            aria-label="M/s. Vaayu Rail and Civil Engineering Consultants Home"
            className="shrink-0 rounded-lg"
          >
            <VaayuLogo light={useLightText} />
          </Link>

          <nav
            aria-label="Primary"
            className={`hidden items-center gap-1 rounded-2xl px-2 py-1 md:flex ${
              useLightText
                ? 'border border-white/15 bg-slate-950/45 backdrop-blur-md'
                : 'border border-slate-200/80 bg-slate-100/70'
            }`}
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors lg:px-3.5 lg:text-sm ${
                    isActive
                      ? 'text-slate-950'
                      : useLightText
                        ? 'text-slate-200 hover:text-white'
                        : 'text-slate-700 hover:text-slate-950'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 rounded-xl bg-amber-500 shadow-sm"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-md shadow-amber-500/20 transition-all hover:bg-amber-400 sm:inline-flex"
            >
              <span>Request Proposal</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border transition-colors md:hidden ${
                useLightText
                  ? 'border-white/20 bg-white/10 text-white hover:bg-white/20'
                  : 'border-slate-200 bg-white text-slate-900 hover:bg-slate-100'
              }`}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="border-t border-slate-200 bg-white px-4 py-5 shadow-xl md:hidden"
            >
              <nav aria-label="Mobile Primary" className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-amber-50 text-amber-800 ring-1 ring-amber-200'
                          : 'text-slate-700 hover:bg-slate-50 hover:text-slate-950'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                  </NavLink>
                ))}
                <Link
                  to="/contact"
                  className="mt-3 inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-3 text-base font-semibold text-slate-950 hover:bg-amber-400"
                >
                  <span>Request Proposal</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
