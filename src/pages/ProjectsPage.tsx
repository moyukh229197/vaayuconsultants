import { useMemo, useState } from 'react';
import { ArrowUpRight, MapPin, Search } from 'lucide-react';
import { motion } from 'motion/react';
import { PROJECTS, SECTORS, type ProjectItem } from '../data/consultancyData';
import { Reveal } from '../components/MotionPrimitives';
import { ProjectModal } from '../components/ProjectModal';

export function ProjectsPage() {
  const [sectorFilter, setSectorFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [query, setQuery] = useState<string>('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesSector = sectorFilter === 'all' || project.sectorId === sectorFilter;
      const matchesStatus = statusFilter === 'all' || project.status === statusFilter;
      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.location.toLowerCase().includes(q) ||
        project.sectorLabel.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q);
      return matchesSector && matchesStatus && matchesQuery;
    });
  }, [sectorFilter, statusFilter, query]);

  const filterOptions = [
    { id: 'all', label: 'All Sectors' },
    ...SECTORS.map((s) => ({ id: s.id, label: s.shortName })),
  ];

  return (
    <>
      <section className="border-b border-slate-200 bg-white pt-32 pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <span className="font-mono text-xs font-semibold tracking-widest text-amber-700 uppercase">
              Portfolio &amp; Case Studies
            </span>
            <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Signature Infrastructure Projects
            </h1>
            <p className="mt-3 max-w-2xl text-base text-slate-600">
              Filter our representative engineering engagements across highways, high-speed rail,
              signature bridges, commercial towers, and pumped storage hydro.
            </p>
          </Reveal>

          <div className="mt-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by sector">
              {filterOptions.map((opt) => {
                const active = sectorFilter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSectorFilter(opt.id)}
                    className={`relative rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                      active
                        ? 'text-slate-950'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="project-filter-pill"
                        className="absolute inset-0 rounded-xl bg-amber-500"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{opt.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              <search className="relative w-full sm:w-64">
                <label htmlFor="project-search" className="visually-hidden">
                  Search projects by title or location
                </label>
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="project-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search corridor, bridge, city..."
                  className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:bg-white focus:outline-none"
                />
              </search>

              <label htmlFor="status-filter" className="visually-hidden">
                Filter by project status
              </label>
              <select
                id="status-filter"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium leading-normal text-slate-700 focus:border-amber-500 focus:bg-white focus:outline-none sm:w-auto"
              >
                <option value="all">All Statuses</option>
                <option value="Completed">Completed</option>
                <option value="Ongoing">Ongoing</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 font-mono text-xs text-slate-500" aria-live="polite">
            Showing {filteredProjects.length} of {PROJECTS.length} featured engineering mandates
          </div>

          {filteredProjects.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
              <p className="font-display text-lg font-bold text-slate-900">
                No matching projects found
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Try clearing the search query or switching sector filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSectorFilter('all');
                  setStatusFilter('all');
                  setQuery('');
                }}
                className="mt-4 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-500 hover:text-slate-950"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 rounded-full bg-slate-950/80 px-3 py-1 font-mono text-[11px] font-medium text-amber-400 backdrop-blur-md">
                      {project.sectorLabel}
                    </span>
                    <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between text-xs text-slate-200">
                      <span className="flex items-center gap-1 font-medium">
                        <MapPin className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                        {project.location}
                      </span>
                      <span className="rounded bg-white/15 px-2 py-0.5 font-mono text-[11px] backdrop-blur-md">
                        {project.keyMetricValue}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="font-mono text-[11px] text-slate-500 uppercase">
                        {project.role}
                      </div>
                      <h2 className="mt-1.5 font-display text-lg font-bold text-slate-900">
                        {project.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                          project.status === 'Completed'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-sky-50 text-sky-700'
                        }`}
                      >
                        {project.status} • {project.year}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="-my-2 inline-flex min-h-[44px] items-center gap-1 px-2 text-xs font-semibold text-amber-700 hover:text-amber-800"
                      >
                        <span>Inspect Case Study</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}
