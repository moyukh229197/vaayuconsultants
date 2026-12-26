import { Link } from 'react-router-dom';
import { SERVICES } from '../data/consultancyData';

const illustrations: Record<string, React.ReactNode> = {
  railway: (
    <>
      <rect x="11" y="5" width="34" height="36" rx="8" />
      <path d="M16 15h24v12H16zM28 15v12M18 41l-8 10m28-10 8 10M14 47h28" />
      <path stroke="currentColor" d="M23 10h10M17 34h5m12 0h5M13 28l6 2h18l6-2" />
    </>
  ),
  civil: (
    <>
      <path d="M3 34h50v5H3zM12 34V9h4v25m24 0V9h4v25M12 39v8m4-8v8m24-8v8m4-8v8M4 48q4-3 8 0t8 0 8 0 8 0 8 0 8 0" />
      <path stroke="currentColor" d="M3 28q6-3 9-13m4 0q12 20 24 0m4 0q3 10 9 13M6 27v6m15-11v11m7-8v8m7-11v11m15-6v6" />
    </>
  ),
  buildings: (
    <>
      <path d="M3 50h50M9 50V12l21-7v45m0-33 17 5v28M16 50V39h7v11" />
      <path stroke="currentColor" d="M15 17h3m4 0h3m-10 7h3m4 0h3m-10 7h3m4 0h3m11-4h5m-5 7h5m-5 7h5" />
    </>
  ),
  water: (
    <>
      <path d="M4 40q6-5 12 0t12 0 12 0 12 0M4 48q6-5 12 0t12 0 12 0 12 0" />
      <path stroke="currentColor" d="M28 4c-4 7-11 13-11 20a11 11 0 0 0 22 0c0-7-7-13-11-20ZM22 24q0 5 5 6" />
    </>
  ),
  planning: (
    <>
      <path d="M5 5v45h45zM13 25v17h17zM5 17h4M5 25h4M5 33h4M5 41h4" />
      <path stroke="currentColor" d="m23 22 17-17q2-2 4 0l4 4q2 2 0 4L31 30l-10 2zM37 8l8 8M23 22l8 8" />
    </>
  ),
  advisory: (
    <>
      <path d="M19 9h-8v41h34V9h-8M19 9a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v5H19zM28 24h10M28 36h10" />
      <path stroke="currentColor" d="m17 23 3 3 4-5m-7 14 3 3 4-5" />
    </>
  ),
};

export function Capabilities() {
  return (
    <nav aria-label="Core engineering capabilities" className="border-b border-slate-200 bg-white">
      <div className="site-wrap grid grid-cols-2 gap-y-7 py-6 sm:grid-cols-3 xl:min-h-[clamp(8rem,17svh,11rem)] xl:grid-cols-6">
        {SERVICES.map((service) => (
          <Link
            key={service.id}
            to={`/services?service=${service.id}`}
            className="group flex flex-col items-center gap-2.5 border-slate-200 px-1 text-center max-sm:even:border-l sm:max-xl:[&:not(:nth-child(3n+1))]:border-l xl:justify-center xl:not-first:border-l"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 56 56"
              className="size-10 shrink-0 stroke-ink text-amber-600 sm:size-11"
              fill="none"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {illustrations[service.id]}
            </svg>
            <span className="flex flex-col gap-1">
              <span className="font-display text-base leading-tight font-bold tracking-tight text-balance group-hover:text-amber-800 sm:text-lg xl:text-[clamp(1rem,1.22vw,1.125rem)]">
                {service.title}
              </span>
              <span className="text-xs text-balance text-slate-600">{service.subtitle}</span>
            </span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
