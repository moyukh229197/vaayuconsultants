import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Pause, Play } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

/**
 * 21st.dev / Magic UI inspired BlurFade text & block entrance
 */
export function BlurFade({
  children,
  className = '',
  delay = 0,
  yOffset = 14,
  duration = 0.55,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
  duration?: number;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={
        prefersReduced
          ? { opacity: 1 }
          : { opacity: 0, y: yOffset, filter: 'blur(8px)' }
      }
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * 21st.dev / Aceternity UI inspired rotating FlipWords
 */
export function FlipWords({
  words,
  intervalMs = 3000,
  className = '',
}: {
  words: string[];
  intervalMs?: number;
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  // Rotate words cleanly via interval when motion is allowed
  useEffect(() => {
    if (prefersReduced || words.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [prefersReduced, words.length, intervalMs]);

  if (prefersReduced) {
    return <span className={className}>{words[0]}</span>;
  }

  return (
    <span className={`relative inline-grid min-h-[1.15em] align-bottom ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[index]}
          initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -14, filter: 'blur(4px)' }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="col-start-1 row-start-1 inline-block bg-gradient-to-r from-amber-400 via-amber-200 to-sky-300 bg-clip-text text-transparent"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/**
 * 21st.dev / Kokonut & Aceternity inspired Architectural Background Beams
 * Geometrically modeled after cable-stay bridge cables & curved highway trajectories.
 */
export function BackgroundBeams({ className = '' }: { className?: string }) {
  const prefersReduced = useReducedMotion();

  const paths = [
    'M -120 520 Q 320 140 840 310 T 1640 120',
    'M -80 620 Q 420 240 940 380 T 1680 210',
    'M 60 720 Q 520 300 1060 440 T 1740 310',
    'M 220 780 Q 680 340 1160 220 T 1760 80',
    'M -160 360 Q 360 460 820 180 T 1620 420',
  ];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 1600 800"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full opacity-65"
      >
        <defs>
          <linearGradient id="beam-grad-amber" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0" />
            <stop offset="45%" stopColor="#F59E0B" stopOpacity="0.85" />
            <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="beam-grad-cyan" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0" />
            <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </linearGradient>
        </defs>

        {paths.map((d, idx) => (
          <g key={d}>
            <path d={d} stroke="rgba(148, 163, 184, 0.14)" strokeWidth="1" />
            {!prefersReduced && (
              <motion.path
                d={d}
                stroke={idx % 2 === 0 ? 'url(#beam-grad-amber)' : 'url(#beam-grad-cyan)'}
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeDasharray="180 1400"
                initial={{ strokeDashoffset: 1580 }}
                animate={{ strokeDashoffset: -1580 }}
                transition={{
                  duration: 7 + idx * 1.4,
                  repeat: Infinity,
                  ease: 'linear',
                  delay: idx * 0.8,
                }}
              />
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}

/**
 * 21st.dev BorderBeam — animated light trace around a featured container
 */
export function BorderBeam({
  duration = 8,
  className = '',
}: {
  duration?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className={`vaayu-border-beam-ring pointer-events-none absolute inset-0 rounded-[inherit] ${className}`}
    >
      <div
        className="vaayu-border-beam absolute -inset-[100%] opacity-90"
        style={{ animationDuration: `${duration}s` }}
      />
    </div>
  );
}

/**
 * 21st.dev SpotlightCard — cursor-tracking radial spotlight glow on hover
 */
export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(245, 158, 11, 0.14)',
}: {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCoords((prev) => ({ ...prev, active: false }))}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${coords.x}px ${coords.y}px, ${spotlightColor}, transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/**
 * 21st.dev ShimmerBadge — subtle sweeping sheen pill for Hero eyebrow
 */
export function ShimmerBadge({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-sky-400/30 bg-slate-900/80 px-4 py-1.5 font-mono text-xs tracking-wider text-sky-200 shadow-lg shadow-sky-950/50 backdrop-blur-md ${className}`}
    >
      <span
        aria-hidden="true"
        className="vaayu-shimmer-sweep pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent"
      />
      {children}
    </div>
  );
}

/**
 * 21st.dev Infinite Marquee with WCAG 2.2.2 Pause/Play control
 */
export function InfiniteMarquee({
  items,
  label = 'Engineering standards and codes',
}: {
  items: { code: string; title: string }[];
  label?: string;
}) {
  const [paused, setPaused] = useState(false);

  return (
    <div className="relative flex items-center gap-3 border-t border-white/10 bg-slate-950/65 px-4 py-3 backdrop-blur-md">
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? `Play ${label} ticker` : `Pause ${label} ticker`}
        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-300 transition-colors hover:bg-amber-500 hover:text-slate-950 sm:h-8 sm:w-8"
      >
        {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
      </button>

      <div
        className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
        aria-label={label}
      >
        <div
          className={`vaayu-marquee-track flex w-max gap-6 ${
            paused ? '[animation-play-state:paused]' : ''
          }`}
        >
          {[...items, ...items].map((item, idx) => (
            <div
              key={`${item.code}-${idx}`}
              className="flex shrink-0 items-center gap-2 whitespace-nowrap"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" aria-hidden="true" />
              <span className="font-mono text-xs font-semibold text-amber-300">{item.code}</span>
              <span className="text-xs text-slate-400">{item.title}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
