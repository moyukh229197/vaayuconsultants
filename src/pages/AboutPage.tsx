import { Award, Compass, Globe2, ShieldCheck, Users2 } from 'lucide-react';
import { OFFICES, STATS } from '../data/consultancyData';
import { AnimatedCounter, Reveal, StaggerContainer, StaggerItem } from '../components/MotionPrimitives';

const LEADERSHIP = [
  {
    name: 'Tharaka Devi Vara Prasad Doppasani',
    role: 'Founder, Proprietor & Principal Civil/Rail Consultant',
    tenure: 'Leadership & Governance • Hyderabad Registered Office',
    focus: 'Railway alignments, highway DPRs, bridge engineering & multidisciplinary consultancy',
  },
  {
    name: 'Ananya Deshmukh',
    role: 'Executive Director — Highways & Mobility',
    tenure: '22+ yrs • M.Tech Transportation',
    focus: 'Greenfield expressways, multi-level interchanges & ITS architecture',
  },
  {
    name: 'Vikramaditya Nair',
    role: 'Chief Digital & BIM Officer',
    tenure: '19+ yrs • ISO 19650 Lead Practitioner',
    focus: 'Enterprise Common Data Environments, 4D/5D digital twins & LiDAR GIS',
  },
  {
    name: 'Meera Krishnan',
    role: 'Director — Water Resources & Clean Energy',
    tenure: '21+ yrs • M.Sc. Hydraulics',
    focus: 'Pumped hydro storage, dam safety & climate-resilient urban drainage',
  },
];

export function AboutPage() {
  return (
    <>
      <section className="border-b border-slate-200 bg-white pt-32 pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <span className="font-mono text-xs font-semibold tracking-widest text-amber-700 uppercase">
              About M/s. Vaayu Rail and Civil Engineering Consultants
            </span>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Three Decades of Multidisciplinary Civil &amp; Rail Engineering Precision.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              Founded on a project-first philosophy and led by{' '}
              <strong className="text-slate-900">Tharaka Devi Vara Prasad Doppasani</strong>,{' '}
              <strong className="text-slate-900">
                M/s. Vaayu Rail and Civil Engineering Consultants
              </strong>{' '}
              unites structural analysts, highway planners, railway engineers, geotechnical
              specialists, and BIM technologists to deliver resilient infrastructure across 26
              Indian states and union territories.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-2 gap-6 border-t border-slate-200 pt-10 sm:grid-cols-3 lg:grid-cols-5">
            {STATS.map((stat) => (
              <div key={stat.id}>
                <div className="font-display text-3xl font-bold text-slate-900">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="mt-1 text-sm font-semibold text-slate-800">{stat.label}</div>
                <div className="text-xs text-slate-500">{stat.sublabel}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Governance */}
      <section className="bg-slate-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Compass,
                title: 'Project-First Philosophy',
                desc: 'Every assignment is governed by constructability, life-cycle cost efficiency, and zero-compromise structural safety.',
              },
              {
                icon: ShieldCheck,
                title: 'ISO Quality & HSE Governance',
                desc: 'Audited against ISO 9001:2015, ISO 14001 Environmental, ISO 45001 Occupational Safety, and ISO 19650 Digital Information standards.',
              },
              {
                icon: Award,
                title: 'Independent Proof-Checking',
                desc: 'Dedicated internal peer-review boards verify every GFC calculation, finite-element model, and geotechnical assumption.',
              },
            ].map((card) => (
              <StaggerItem key={card.title}>
                <div className="h-full rounded-2xl border border-slate-200 bg-white p-7 shadow-xs">
                  <card.icon className="h-6 w-6 text-amber-600" aria-hidden="true" />
                  <h2 className="mt-4 font-display text-xl font-bold text-slate-900">
                    {card.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{card.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Leadership */}
          <div className="mt-20">
            <Reveal className="flex items-center gap-2 font-mono text-xs font-semibold tracking-widest text-amber-700 uppercase">
              <Users2 className="h-4 w-4" aria-hidden="true" />
              <span>Technical Directorate</span>
            </Reveal>
            <h2 className="mt-2 font-display text-3xl font-bold text-slate-900">
              Engineering Leadership
            </h2>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {LEADERSHIP.map((leader) => (
                <article
                  key={leader.name}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-slate-900">{leader.name}</h3>
                    <span className="font-mono text-xs text-sky-700">{leader.tenure}</span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-amber-700">{leader.role}</p>
                  <p className="mt-3 text-sm text-slate-600">{leader.focus}</p>
                </article>
              ))}
            </div>
          </div>

          {/* Pan-India Offices */}
          <div className="mt-20">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-widest text-sky-700 uppercase">
              <Globe2 className="h-4 w-4" aria-hidden="true" />
              <span>Pan-India Delivery Centers</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold text-slate-900">
              Regional Offices &amp; Engineering Studios
            </h2>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {OFFICES.map((office) => (
                <div
                  key={office.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold text-slate-900">{office.city}</h3>
                    <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-600">
                      {office.country}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-amber-700">{office.role}</p>
                  <p className="mt-3 text-xs leading-relaxed text-slate-600">{office.address}</p>
                  <div className="mt-4 border-t border-slate-100 pt-3 font-mono text-[11px] text-slate-500">
                    {office.coordinates} • {office.email}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
