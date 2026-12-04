import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2, FileCode2, MapPin } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PROJECTS, SECTORS, type ProjectItem } from '../data/consultancyData';
import { Reveal } from '../components/MotionPrimitives';
import { ProjectModal } from '../components/ProjectModal';

export function SectorsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSector = searchParams.get('sector');
  const [selectedId, setSelectedId] = useState<string>(
    SECTORS.some((s) => s.id === initialSector) ? (initialSector as string) : SECTORS[0].id
  );
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const param = searchParams.get('sector');
    if (param && SECTORS.some((s) => s.id === param)) {
      setSelectedId(param);
    }
  }, [searchParams]);

  const activeSector = SECTORS.find((s) => s.id === selectedId) ?? SECTORS[0];
  const relatedProjects = PROJECTS.filter((p) => p.sectorId === activeSector.id);

  const handleSelect = (id: string) => {
    setSelectedId(id);
    setSearchParams({ sector: id });
  };

  return (
    <>
      <section className="relative overflow-hidden bg-obsidian pt-32 pb-20 text-white">
        <div aria-hidden="true" className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <span className="font-mono text-xs font-semibold tracking-widest text-amber-400 uppercase">
              Civil Engineering Domains
            </span>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Sectors We Engineer
            </h1>
            <p className="mt-4 max-w-2xl text-base text-slate-300">
              Specialized technical directorates delivering DPRs, structural designs, and site
              supervision across core transportation, urban, and energy infrastructure.
            </p>
          </Reveal>

          {/* Horizontal scrollable sector pills */}
          <div
            role="tablist"
            aria-label="Engineering sectors"
            className="mt-10 flex flex-wrap gap-2.5"
          >
            {SECTORS.map((sector) => {
              const isSelected = sector.id === activeSector.id;
              return (
                <button
                  key={sector.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(sector.id)}
                  className={`relative rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                    isSelected
                      ? 'text-slate-950'
                      : 'border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="sectors-page-tab-bg"
                      className="absolute inset-0 rounded-xl bg-amber-500"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{sector.shortName}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSector.id}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-12"
            >
              <div className="grid gap-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <div className="overflow-hidden rounded-2xl bg-slate-900">
                    <img
                      src={activeSector.image}
                      alt={activeSector.imageAlt}
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                  <div className="mt-6 grid grid-cols-3 gap-4">
                    {activeSector.stats.map((st) => (
                      <div
                        key={st.label}
                        className="rounded-xl border border-slate-200 bg-slate-50 p-3.5"
                      >
                        <div className="font-mono text-base font-bold text-slate-900 sm:text-lg">
                          {st.value}
                        </div>
                        <div className="mt-0.5 text-[11px] text-slate-500">{st.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col justify-between lg:col-span-6">
                  <div>
                    <h2 className="font-display text-3xl font-bold text-slate-900">
                      {activeSector.name}
                    </h2>
                    <p className="mt-2 text-base font-medium text-amber-700">
                      {activeSector.tagline}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-slate-600">
                      {activeSector.description}
                    </p>

                    <h3 className="mt-7 font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase">
                      Core Design &amp; Consultancy Scope
                    </h3>
                    <ul className="mt-3 space-y-2.5">
                      {activeSector.capabilities.map((cap) => (
                        <li key={cap} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
                            aria-hidden="true"
                          />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7">
                      <h3 className="flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase">
                        <FileCode2 className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
                        Governing Standards &amp; Codes
                      </h3>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {activeSector.codes.map((code) => (
                          <span
                            key={code}
                            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-medium text-slate-700"
                          >
                            {code}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 border-t border-slate-100 pt-6">
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      <span>Discuss a {activeSector.shortName} Mandate</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>

              {relatedProjects.length > 0 && (
                <div>
                  <h3 className="font-display text-2xl font-bold text-slate-900">
                    Representative {activeSector.shortName} Projects
                  </h3>
                  <div className="mt-6 grid gap-6 md:grid-cols-2">
                    {relatedProjects.map((project) => (
                      <article
                        key={project.id}
                        className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
                      >
                        <div>
                          <div className="flex items-center justify-between text-xs text-slate-500">
                            <span className="flex items-center gap-1 font-medium text-slate-700">
                              <MapPin className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                              {project.location}
                            </span>
                            <span className="font-mono font-semibold text-sky-700">
                              {project.keyMetricValue}
                            </span>
                          </div>
                          <h4 className="mt-3 font-display text-xl font-bold text-slate-900">
                            {project.title}
                          </h4>
                          <p className="mt-2 text-sm text-slate-600">{project.summary}</p>
                        </div>
                        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                          <span className="font-mono text-xs text-slate-500">{project.role}</span>
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 hover:text-amber-800"
                          >
                            <span>View Case Study</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}
