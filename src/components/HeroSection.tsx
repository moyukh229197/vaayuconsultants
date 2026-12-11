import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Compass, Layers, ShieldCheck } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { SECTORS } from '../data/consultancyData';
import {
  BackgroundBeams,
  BlurFade,
  BorderBeam,
  FlipWords,
  InfiniteMarquee,
  ShimmerBadge,
} from './TwentyFirstUI';

const HERO_QUICK_SECTORS = SECTORS.slice(0, 4);

const MARQUEE_CODES = [
  { code: 'IRC:112 / IRC:37', title: 'Highways & Prestressed Bridges' },
  { code: 'ISO 19650-2', title: 'Federated BIM Common Data Environment' },
  { code: 'MoRTH / IRC:SP:84', title: 'National Expressway & NHAI Specs' },
  { code: 'IS 456 / IS 1893', title: 'Seismic & Structural Concrete Design' },
  { code: 'RDSO / IRS', title: 'High-Speed Rail & Metro Viaducts' },
  { code: 'NBCC / IGBC', title: 'Tall Buildings & Green Urban Campuses' },
  { code: 'CWC / CPHEEO', title: 'Pumped Hydro & Urban Water Security' },
  { code: 'EUROCODE / AASHTO', title: 'Benchmark Structural Reference Codes' },
];

export function HeroSection() {
  const [spotlight, setSpotlight] = useState({ x: 50, y: 40, active: false });
  const [previewId, setPreviewId] = useState(HERO_QUICK_SECTORS[0].id);
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);

  const activePreview =
    HERO_QUICK_SECTORS.find((s) => s.id === previewId) ?? HERO_QUICK_SECTORS[0];

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, active: true });
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
      className="relative flex min-h-[94dvh] flex-col justify-between overflow-hidden bg-obsidian pt-24 text-white"
    >
      {/* Background Photo with Scroll Parallax */}
      <motion.div
        style={prefersReduced ? undefined : { y: bgY }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        <img
          src="/images/hero-infrastructure.jpg"
          alt="Multi-lane cable-stayed bridge and sweeping elevated highway interchange at twilight"
          fetchPriority="high"
          loading="eager"
          width={1920}
          height={1080}
          className="h-full w-full object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/85 to-obsidian/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/60" />
      </motion.div>

      {/* Blueprint Grid + Cursor Spotlight + Animated Beams */}
      <div
        aria-hidden="true"
        className="bg-blueprint-grid pointer-events-none absolute inset-0 z-[1] opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] transition-opacity duration-500"
        style={{
          opacity: spotlight.active ? 1 : 0.45,
          background: `radial-gradient(650px circle at ${spotlight.x}% ${spotlight.y}%, rgba(14, 165, 233, 0.16), rgba(245, 158, 11, 0.08) 40%, transparent 72%)`,
        }}
      />
      <BackgroundBeams className="z-[3]" />

      {/* Main Split Hero Content */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Kinetic Headline & Shimmer CTAs */}
          <div className="lg:col-span-7">
            <BlurFade delay={0.02} yOffset={10}>
              <ShimmerBadge>
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400" />
                </span>
                <span>M/S. VAAYU RAIL &amp; CIVIL ENGINEERING CONSULTANTS</span>
              </ShimmerBadge>
            </BlurFade>

            <BlurFade delay={0.1} yOffset={16}>
              <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl xl:text-6xl xl:leading-[1.06]">
                Engineering Infrastructure That{' '}
                <span className="block sm:mt-1">
                  <FlipWords
                    words={[
                      'Shapes Horizons.',
                      'Connects Expressways.',
                      'Powers High-Speed Rail.',
                      'Spans Iconic Rivers.',
                    ]}
                  />
                </span>
              </h1>
            </BlurFade>

            <BlurFade delay={0.18} yOffset={16}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                From bankable DPRs and 320 km/h rail viaducts to long-span cable-stayed bridges
                and net-zero towers, M/s. Vaayu Rail and Civil Engineering Consultants delivers ISO
                19650 BIM precision across 26 Indian states.
              </p>
            </BlurFade>

            <BlurFade delay={0.26} yOffset={16}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                {/* 21st.dev Shimmer Primary CTA */}
                <Link
                  to="/sectors"
                  className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-amber-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-xl shadow-amber-500/25 transition-all hover:-translate-y-0.5 hover:bg-amber-400"
                >
                  <span
                    aria-hidden="true"
                    className="vaayu-shimmer-sweep pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent"
                  />
                  <span className="relative z-10">Explore Engineering Sectors</span>
                  <ArrowRight
                    className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-slate-900/65 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-sky-400/50 hover:bg-slate-900/90"
                >
                  <span>Request Consultancy</span>
                  <ArrowUpRight className="h-4 w-4 text-sky-400" aria-hidden="true" />
                </Link>
              </div>
            </BlurFade>

            {/* Compact Trust Pills */}
            <BlurFade delay={0.34} yOffset={12}>
              <div className="mt-9 flex flex-wrap items-center gap-5 border-t border-white/10 pt-6 text-xs text-slate-300">
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-amber-400" aria-hidden="true" />
                  <span>ISO 9001 &amp; 19650 Certified</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <Compass className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span>680+ Mega Projects Delivered</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <Layers className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  <span>2,400+ Engineers Across India</span>
                </span>
              </div>
            </BlurFade>
          </div>

          {/* Right Column: 21st.dev Floating Interactive Bento Card with BorderBeam */}
          <BlurFade delay={0.2} yOffset={22} className="lg:col-span-5">
            <div className="relative rounded-2xl border border-white/15 bg-slate-900/75 p-4 shadow-2xl shadow-black/50 backdrop-blur-xl sm:p-5">
              <BorderBeam duration={9} />

              {/* Header + Interactive Mini Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
                <span className="font-mono text-[11px] font-semibold tracking-wider text-sky-300 uppercase">
                  Live Discipline Preview
                </span>
                <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                  LOD 400 • READY
                </span>
              </div>

              <div
                role="tablist"
                aria-label="Hero sector preview"
                className="grid grid-cols-2 gap-1.5 rounded-xl border border-white/10 bg-slate-950/70 p-1 sm:grid-cols-4"
              >
                {HERO_QUICK_SECTORS.map((item) => {
                  const active = item.id === activePreview.id;
                  const shortLabel =
                    item.id === 'highways'
                      ? 'Highways'
                      : item.id === 'railways'
                        ? 'Rail & Metro'
                        : item.id === 'buildings'
                          ? 'Buildings'
                          : 'Bridges';
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setPreviewId(item.id)}
                      className={`relative min-h-[44px] rounded-lg px-2 py-2.5 text-center font-mono text-[11px] font-medium transition-colors sm:min-h-0 sm:py-1.5 ${
                        active ? 'text-slate-950' : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="hero-preview-tab-bg"
                          className="absolute inset-0 rounded-lg bg-amber-400"
                          transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                        />
                      )}
                      <span className="relative z-10">{shortLabel}</span>
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Preview Visual & Telemetry */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePreview.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="mt-3.5"
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-slate-950">
                    <img
                      src={activePreview.image}
                      alt={activePreview.imageAlt}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <div className="font-display text-lg font-bold text-white">
                        {activePreview.shortName}
                      </div>
                      <p className="mt-0.5 line-clamp-1 text-xs text-slate-300">
                        {activePreview.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2.5">
                    {activePreview.stats.slice(0, 2).map((st) => (
                      <div
                        key={st.label}
                        className="rounded-xl border border-white/10 bg-slate-950/60 p-3"
                      >
                        <div className="font-mono text-sm font-bold text-amber-400">
                          {st.value}
                        </div>
                        <div className="mt-0.5 text-[11px] text-slate-400">{st.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
                    <div className="flex gap-1.5">
                      {activePreview.codes.slice(0, 2).map((code) => (
                        <span
                          key={code}
                          className="rounded border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-sky-300"
                        >
                          {code}
                        </span>
                      ))}
                    </div>
                    <Link
                      to={`/sectors?sector=${activePreview.id}`}
                      className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-amber-400 hover:text-amber-300"
                    >
                      <span>Specs</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </BlurFade>
        </div>
      </div>

      {/* Bottom Infinite Engineering Standards Marquee */}
      <div className="relative z-10 w-full">
        <InfiniteMarquee items={MARQUEE_CODES} label="Engineering standards and design codes" />
      </div>
    </section>
  );
}
