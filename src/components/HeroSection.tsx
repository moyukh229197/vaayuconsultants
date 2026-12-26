import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Building2, Route, TrainFront, Waves } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SECTORS } from '../data/consultancyData';

function BridgeIcon({ className, strokeWidth }: { className: string; strokeWidth: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} className={className} aria-hidden="true">
      <path d="M1 16h22M6 21V4m12 17V4M1 13l5-7q6 12 12 0l5 7m-11-1v4" />
    </svg>
  );
}

const slides = SECTORS.map((sector) => {
  switch (sector.id) {
    case 'railways':
      return { ...sector, icon: TrainFront, image: '/images/rail-viaduct.webp', position: '84%' };
    case 'bridges':
      return { ...sector, icon: BridgeIcon, position: '69%' };
    case 'buildings':
      return { ...sector, icon: Building2, position: '48%' };
    case 'water':
      return { ...sector, icon: Waves, position: '76%' };
    default:
      return { ...sector, icon: Route, position: '56%' };
  }
});

const formatIndex = (value: number) => String(value).padStart(2, '0');

export function HeroSection() {
  const [index, setIndex] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const reducedMotion = useReducedMotion();
  const current = slides[index];

  function step(direction: number) {
    setIndex((prev) => (prev + direction + slides.length) % slides.length);
  }

  return (
    <section
      className="hero relative isolate flex flex-col overflow-hidden bg-ink text-white"
      aria-labelledby="hero-title"
      onTouchStart={({ touches }) => {
        touchStart.current = touches.length === 1
          ? { x: touches[0].clientX, y: touches[0].clientY }
          : null;
      }}
      onTouchEnd={({ changedTouches }) => {
        if (!touchStart.current) return;
        const dx = changedTouches[0].clientX - touchStart.current.x;
        const dy = changedTouches[0].clientY - touchStart.current.y;
        if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) step(dx < 0 ? 1 : -1);
        touchStart.current = null;
      }}
    >
      <div className="hero-art absolute inset-x-0 bottom-0 -z-10">
        <AnimatePresence initial={false}>
          <motion.img
            key={current.id}
            src={current.image}
            alt=""
            fetchPriority="high"
            className="absolute inset-0 size-full object-cover"
            style={{ objectPosition: current.position + ' 38%' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.45 }}
          />
        </AnimatePresence>
      </div>

      <div className="site-wrap hero-content flex flex-1 flex-col items-start justify-center">
        <p className="eyebrow">Vaayu Rail &amp; Civil Engineering Consultants</p>
        <h1 id="hero-title" className="hero-title">
          Engineering<br />
          tomorrow’s<br />
          <span className="text-brand">infrastructure.</span>
        </h1>
        <p className="hero-intro text-pretty text-white/90">
          Based in Hyderabad, Vaayu helps clients plan and design railways, bridges, highways, buildings and water infrastructure.
        </p>
        <div className="hero-actions flex gap-3 sm:gap-4">
          <Link to="/services" className="button-primary">
            <span className="max-[390px]:hidden">Explore our services</span>
            <span className="min-[390px]:hidden">Our services</span>
            <ArrowRight size={19} aria-hidden="true" />
          </Link>
          <Link to="/contact" className="button-outline">
            <span className="max-[390px]:hidden">Discuss your project</span>
            <span className="min-[390px]:hidden">Get in touch</span>
            <ArrowUpRight size={19} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div
        className="site-wrap hero-controls flex items-center justify-between"
        role="group"
        aria-roledescription="carousel"
        aria-label="Featured engineering sectors"
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') step(-1);
          if (event.key === 'ArrowRight') step(1);
        }}
      >
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button className="slide-button" type="button" aria-label="Previous sector" onClick={() => step(-1)}>
            <ArrowLeft size={20} aria-hidden="true" />
          </button>
          <button className="slide-button" type="button" aria-label="Next sector" onClick={() => step(1)}>
            <ArrowRight size={20} aria-hidden="true" />
          </button>
          <div aria-hidden="true" className="ml-4 hidden items-center gap-4 font-mono text-sm font-medium sm:flex">
            {formatIndex(index + 1)}
            <span className="h-0.5 w-28 bg-white/35">
              <span
                className="block h-full origin-left bg-brand motion-safe:transition-transform motion-safe:duration-300"
                style={{ transform: `scaleX(${(index + 1) / slides.length})` }}
              />
            </span>
            <span className="text-white/70">{formatIndex(slides.length)}</span>
          </div>
        </div>

        <div aria-live="polite" aria-atomic="true">
          <span className="sr-only">{index + 1} of {slides.length}</span>
          <Link
            to={`/sectors?sector=${current.id}`}
            className="group flex min-h-11 items-center gap-2.5 sm:gap-4"
          >
            <current.icon className="hidden size-8 text-brand sm:block" strokeWidth={1.6} aria-hidden="true" />
            <span className="flex flex-col gap-1 max-sm:items-end">
              <span className="text-[0.6rem] font-bold tracking-[0.18em] text-white/75 uppercase sm:text-[0.66rem]">Featured sector</span>
              <span className="inline-flex items-center gap-2 text-[0.8rem] font-semibold group-hover:underline sm:text-lg">
                {current.name} <ArrowUpRight size={17} aria-hidden="true" />
              </span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
