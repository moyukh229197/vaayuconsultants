import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Cpu, Layers } from 'lucide-react';
import { SERVICES } from '../data/consultancyData';
import { Reveal, StaggerContainer, StaggerItem } from '../components/MotionPrimitives';

export function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-obsidian pt-32 pb-20 text-white">
        <div aria-hidden="true" className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <span className="font-mono text-xs font-semibold tracking-widest text-amber-400 uppercase">
              Consultancy Capabilities
            </span>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Integrated Engineering Across Every Project Phase
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Whether acting as Detailed Design Consultant (DDC), Independent Engineer, or BIM Lead,
              Vaayu Consultants combines analytical rigor with constructability-first engineering.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-slate-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid gap-8 md:grid-cols-2">
            {SERVICES.map((svc) => (
              <StaggerItem key={svc.id}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-xs transition-shadow hover:shadow-lg">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-xs font-semibold text-amber-700">
                        {svc.code}
                      </span>
                      <span className="rounded-full border border-sky-200 bg-sky-50 px-3 py-1 font-mono text-[11px] font-medium text-sky-800">
                        {svc.stage}
                      </span>
                    </div>
                    <h2 className="mt-4 font-display text-2xl font-bold text-slate-900">
                      {svc.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{svc.summary}</p>

                    <div className="mt-6 border-t border-slate-100 pt-5">
                      <h3 className="font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                        Key Deliverables
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {svc.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-5">
                    <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                      <Cpu className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
                      <span>Core Engineering Software Stack</span>
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {svc.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <Reveal className="mt-16 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-sky-700 uppercase">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                  <span>Value Engineering &amp; Proof Checking</span>
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold text-slate-900">
                  Need an Independent Design Review or Bid-Stage Value Engineering?
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Our specialist structural and geotechnical peer-review boards optimize reinforcement,
                  foundation depths, and erection schedules for EPC contractors and concessionaires.
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-amber-500 px-6 py-3.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
              >
                <span>Request Technical Scope</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
