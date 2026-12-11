import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Compass,
  Cpu,
  Globe2,
  Layers,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  OFFICES,
  PROJECTS,
  SECTORS,
  SERVICES,
  STATS,
  type ProjectItem,
} from '../data/consultancyData';
import {
  AnimatedCounter,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';
import { HeroSection } from '../components/HeroSection';
import { BorderBeam, SpotlightCard } from '../components/TwentyFirstUI';
import { ProjectModal } from '../components/ProjectModal';

export function HomePage() {
  const [activeSectorId, setActiveSectorId] = useState(SECTORS[0].id);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const prefersReduced = useReducedMotion();

  const activeSector = SECTORS.find((s) => s.id === activeSectorId) ?? SECTORS[0];

  return (
    <>
      {/* 1. 21st.dev-INSPIRED HERO WITH BACKGROUND BEAMS, SPOTLIGHT, FLIPWORDS & BENTO PREVIEW */}
      <HeroSection />

      {/* 2. TELEMETRY STATS BAR */}
      <section className="relative z-20 border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
            {STATS.map((stat, idx) => (
              <Reveal key={stat.id} delay={idx * 0.05} yOffset={12}>
                <div className="border-l-2 border-amber-500 pl-4">
                  <div className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="mt-1 text-sm font-semibold text-slate-800">{stat.label}</div>
                  <div className="mt-0.5 text-xs text-slate-500">{stat.sublabel}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ABOUT SNAPSHOT / PROJECT-FIRST ETHOS */}
      <section className="bg-blueprint-grid-light bg-slate-50 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <span className="font-mono text-xs font-semibold tracking-widest text-amber-700 uppercase">
                01 / Our Engineering Ethos
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Every Corridor &amp; Structure Deserves Precision Beyond Compliance.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-600">
                Modeled on benchmark multidisciplinary consultancy standards, Vaayu Consultants integrates
                geotechnical foresight, structural resilience, and digital twin automation from day
                one. Our 2,400+ specialists operate across 26 Indian states, turning complex terrain and
                dense urban constraints into enduring public assets.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  {
                    icon: ShieldCheck,
                    title: 'ISO 9001 & 19650 Certified',
                    desc: 'Strict QA/QC gates and clash-free Common Data Environments.',
                  },
                  {
                    icon: Compass,
                    title: 'Project-First Lifecycle',
                    desc: 'Single-window accountability from DPR to commissioning.',
                  },
                ].map((feature) => (
                  <SpotlightCard
                    key={feature.title}
                    className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
                  >
                    <feature.icon className="h-5 w-5 text-amber-600" aria-hidden="true" />
                    <h3 className="mt-2.5 font-display text-sm font-bold text-slate-900">
                      {feature.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{feature.desc}</p>
                  </SpotlightCard>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 hover:text-amber-700"
                >
                  <span>Discover Vaayu Consultants’ Leadership &amp; Governance</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-xl">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-slate-900">
                  <img
                    src="/images/sector-bridges.jpg"
                    alt="Monumental long-span steel arch and cable-stayed bridge spanning a mountain river gorge"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                  <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <span className="font-mono text-[11px] tracking-wider text-amber-400 uppercase">
                        Signature Structural Practice
                      </span>
                      <p className="mt-0.5 font-display text-lg font-bold text-white">
                        Long-Span Bridges, Viaducts &amp; Deep Foundations
                      </p>
                    </div>
                    <span className="rounded-lg bg-slate-950/80 px-3 py-1.5 font-mono text-xs text-sky-300 backdrop-blur-md">
                      IRC:112 • Eurocode
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE SECTORS SHOWCASE */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs font-semibold tracking-widest text-amber-700 uppercase">
                02 / Multidisciplinary Domains
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Civil Construction Sectors We Engineer
              </h2>
            </div>
            <Link
              to="/sectors"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700 hover:text-amber-800"
            >
              <span>Explore all sector specifications</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            {/* Sector selector list */}
            <div
              role="tablist"
              aria-label="Civil engineering sectors"
              className="flex flex-col gap-2.5 lg:col-span-4"
            >
              {SECTORS.map((sector, index) => {
                const isSelected = sector.id === activeSector.id;
                return (
                  <button
                    key={sector.id}
                    type="button"
                    role="tab"
                    id={`tab-${sector.id}`}
                    aria-selected={isSelected}
                    aria-controls={`panel-${sector.id}`}
                    onClick={() => setActiveSectorId(sector.id)}
                    className={`group relative flex items-center justify-between rounded-xl border p-4 text-left transition-all ${
                      isSelected
                        ? 'border-slate-900 bg-slate-900 text-white shadow-lg'
                        : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-slate-300 hover:bg-white'
                    }`}
                  >
                    <div>
                      <span
                        className={`font-mono text-[11px] uppercase ${
                          isSelected ? 'text-amber-400' : 'text-slate-400'
                        }`}
                      >
                        0{index + 1} / SECTOR
                      </span>
                      <div className="mt-0.5 font-display text-base font-bold">
                        {sector.shortName}
                      </div>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 transition-transform ${
                        isSelected
                          ? 'translate-x-0 text-amber-400'
                          : '-translate-x-1 text-slate-400 group-hover:translate-x-0'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Sector detail panel */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSector.id}
                  role="tabpanel"
                  id={`panel-${activeSector.id}`}
                  aria-labelledby={`tab-${activeSector.id}`}
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm"
                >
                  <div className="relative aspect-[16/8] w-full overflow-hidden bg-slate-900">
                    <img
                      src={activeSector.image}
                      alt={activeSector.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6">
                      <h3 className="font-display text-2xl font-bold text-white">
                        {activeSector.name}
                      </h3>
                      <p className="mt-1 text-sm text-slate-200">{activeSector.tagline}</p>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8">
                    <div className="grid gap-4 border-b border-slate-200 pb-6 sm:grid-cols-3">
                      {activeSector.stats.map((st) => (
                        <div key={st.label}>
                          <div className="font-mono text-lg font-bold text-slate-900">
                            {st.value}
                          </div>
                          <div className="text-xs text-slate-500">{st.label}</div>
                        </div>
                      ))}
                    </div>

                    <p className="mt-6 text-sm leading-relaxed text-slate-600">
                      {activeSector.description}
                    </p>

                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      {activeSector.capabilities.slice(0, 4).map((cap) => (
                        <div key={cap} className="flex items-start gap-2 text-sm text-slate-700">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
                            aria-hidden="true"
                          />
                          <span>{cap}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
                      <div className="flex flex-wrap gap-2">
                        {activeSector.codes.map((code) => (
                          <span
                            key={code}
                            className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs text-slate-700"
                          >
                            {code}
                          </span>
                        ))}
                      </div>
                      <Link
                        to={`/sectors?sector=${activeSector.id}`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-amber-500 hover:text-slate-950"
                      >
                        <span>Deep Dive</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SERVICES LIFECYCLE MATRIX WITH 21st.dev SPOTLIGHT CARDS */}
      <section className="border-y border-slate-200 bg-slate-50 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <span className="font-mono text-xs font-semibold tracking-widest text-amber-700 uppercase">
              03 / End-to-End Consultancy
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              From Concept Feasibility to Authority’s Engineer
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Six integrated engineering divisions covering the entire civil infrastructure
              lifecycle with unified BIM &amp; QA governance.
            </p>
          </Reveal>

          <StaggerContainer className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((svc) => (
              <StaggerItem key={svc.id}>
                <SpotlightCard
                  spotlightColor="rgba(217, 119, 6, 0.13)"
                  className="group h-full rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/70 hover:shadow-lg"
                >
                  <article className="flex h-full flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-semibold text-amber-700">
                          {svc.code}
                        </span>
                        <span className="rounded-full bg-slate-100 px-2.5 py-1 font-mono text-[11px] text-slate-600">
                          {svc.stage}
                        </span>
                      </div>
                      <h3 className="mt-4 font-display text-xl font-bold text-slate-900 group-hover:text-amber-700">
                        {svc.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{svc.summary}</p>
                      <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-xs text-slate-600">
                        {svc.deliverables.slice(0, 3).map((del) => (
                          <li key={del} className="flex items-center gap-2">
                            <span
                              className="h-1.5 w-1.5 rounded-full bg-sky-500"
                              aria-hidden="true"
                            />
                            <span>{del}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-1.5 pt-2">
                      {svc.tools.slice(0, 3).map((tool) => (
                        <span
                          key={tool}
                          className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-700"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </article>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <div className="mt-10 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-xs transition-colors hover:border-slate-900 hover:bg-slate-900 hover:text-white"
            >
              <span>Inspect Full Consultancy Matrix</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. 21st.dev BENTO GRID: BIM & DIGITAL ENGINEERING SPOTLIGHT */}
      <section className="relative overflow-hidden bg-obsidian py-20 text-white lg:py-24">
        <div
          aria-hidden="true"
          className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-35"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-widest text-sky-400 uppercase">
                <Cpu className="h-4 w-4" aria-hidden="true" />
                Digital Engineering &amp; BIM Bento
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Clash-Free Digital Twins Before Concrete Meets Steel.
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-amber-400 hover:text-amber-300"
            >
              <span>Explore ISO 19650 Stack</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-5 lg:grid-cols-12">
            {/* Large Bento Feature Card with BorderBeam */}
            <Reveal className="lg:col-span-7">
              <div className="relative h-full overflow-hidden rounded-2xl border border-sky-500/25 bg-slate-900/75 p-4 shadow-2xl">
                <BorderBeam duration={10} />
                <img
                  src="/images/bim-digital.jpg"
                  alt="3D Building Information Modeling digital twin wireframe of a multi-level bridge interchange"
                  loading="lazy"
                  className="aspect-[16/9] w-full rounded-xl object-cover"
                />
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-2 pb-1">
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">
                      Federated 3D Interchange &amp; Structural Wireframe
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                      Zero-clash LOD 400 coordination across Civil 3D, OpenBridge, Revit, and
                      Navisworks.
                    </p>
                  </div>
                  <span className="rounded-lg border border-sky-400/30 bg-sky-500/10 px-3 py-1 font-mono text-xs text-sky-300">
                    ISO 19650-2 CDE
                  </span>
                </div>
              </div>
            </Reveal>

            {/* Right Stack of Bento Spotlight Tiles */}
            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              {[
                {
                  icon: Layers,
                  badge: 'PARAMETRIC BIM',
                  title: 'Automated Bridge & Alignment Families',
                  text: 'Dynamic rebar detailing, precast segment geometry, and superelevation modeling in OpenRoads & Civil 3D.',
                  glow: 'rgba(14, 165, 233, 0.16)',
                },
                {
                  icon: Globe2,
                  badge: 'AERIAL LIDAR & GIS',
                  title: 'Sub-Centimeter Corridor Mapping',
                  text: 'Drone photogrammetry and utility conflict registries accelerating DPR alignment approvals.',
                  glow: 'rgba(245, 158, 11, 0.16)',
                },
                {
                  icon: Activity,
                  badge: '4D/5D TELEMETRY',
                  title: 'Primavera Schedule & BOQ Sync',
                  text: 'Live earned-value dashboards linking 3D structural pours directly to cost and milestone certification.',
                  glow: 'rgba(16, 185, 129, 0.16)',
                },
              ].map((tile) => (
                <SpotlightCard
                  key={tile.title}
                  spotlightColor={tile.glow}
                  className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5"
                >
                  <div className="flex items-center justify-between">
                    <tile.icon className="h-5 w-5 text-sky-400" aria-hidden="true" />
                    <span className="font-mono text-[10px] tracking-wider text-amber-400 uppercase">
                      {tile.badge}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-base font-bold text-white">{tile.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{tile.text}</p>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. FEATURED MARQUEE PROJECTS */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs font-semibold tracking-widest text-amber-700 uppercase">
                04 / Proven Track Record
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Landmark Infrastructure Delivered
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700 hover:text-amber-800"
            >
              <span>Browse all projects</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <StaggerContainer className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.slice(0, 6).map((project) => (
              <StaggerItem key={project.id}>
                <SpotlightCard
                  spotlightColor="rgba(245, 158, 11, 0.1)"
                  className="group h-full rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <article className="flex h-full flex-col overflow-hidden">
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                      <div className="absolute top-3 left-3 flex items-center gap-2">
                        <span className="rounded-full bg-slate-950/80 px-3 py-1 font-mono text-[11px] font-medium text-amber-400 backdrop-blur-md">
                          {project.sectorLabel}
                        </span>
                      </div>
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
                        <h3 className="font-display text-lg font-bold text-slate-900">
                          {project.title}
                        </h3>
                        <p className="mt-2 line-clamp-2 text-sm text-slate-600">{project.summary}</p>
                      </div>
                      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                        <span className="font-mono text-xs text-slate-500">
                          {project.status} • {project.year}
                        </span>
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="-my-2 inline-flex min-h-[44px] items-center gap-1 px-2 text-xs font-semibold text-amber-700 hover:text-amber-800"
                        >
                          <span>Case Study</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 8. PAN-INDIA FOOTPRINT & CTA */}
      <section className="border-t border-slate-200 bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-obsidian to-slate-900 p-8 text-white shadow-2xl sm:p-12">
            <BorderBeam duration={12} />
            <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="font-mono text-xs font-semibold tracking-widest text-amber-400 uppercase">
                  Partner With M/s. Vaayu Rail &amp; Civil Engineering Consultants
                </span>
                <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
                  Ready to Engineer Your Next Infrastructure Milestone?
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  Connect with our sector directors for DPR proposals, proof-checking mandates,
                  BIM coordination, or Authority’s Engineer assignments across India’s national
                  highways, metro networks, and urban infrastructure corridors.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                  >
                    <span>Submit Tender / RFP Inquiry</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/careers"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/15"
                  >
                    <Building2 className="h-4 w-4" aria-hidden="true" />
                    <span>Join Our 2,400+ Engineers</span>
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-5">
                {OFFICES.map((office) => (
                  <div
                    key={office.id}
                    className="rounded-xl border border-white/10 bg-white/5 p-3.5 backdrop-blur-sm"
                  >
                    <div className="font-display text-sm font-bold text-white">{office.city}</div>
                    <div className="mt-0.5 text-[11px] text-slate-400">{office.country}</div>
                    <div className="mt-2 font-mono text-[10px] text-sky-300">
                      {office.coordinates}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}
