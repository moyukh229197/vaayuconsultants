import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { PageIntro } from '../components/PageIntro';
import { SERVICES } from '../data/consultancyData';

export function ServicesPage() {
  const [params, setParams] = useSearchParams();
  const service = SERVICES.find((item) => item.id === params.get('service')) ?? SERVICES[0];

  return (
    <>
      <PageIntro label="Our services" title="Engineering consultancy" image="/images/bim-digital.webp">
        Choose a service to see what the work can include and what to share for an initial discussion.
      </PageIntro>
      <section className="site-wrap grid items-start gap-8 py-12 text-ink lg:grid-cols-[2fr_3fr] lg:gap-[8%] lg:py-20">
        <div>
          <div className="hidden divide-y divide-slate-200 border-y border-slate-200 lg:block" role="group" aria-label="Choose a service">
            {SERVICES.map((item, index) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={item.id === service.id}
                onClick={() => setParams({ service: item.id })}
                className="group flex w-full items-center gap-4 py-5 text-left font-display text-xl font-semibold text-slate-600 hover:text-ink aria-pressed:text-ink"
              >
                <span className="font-mono text-xs font-medium group-aria-pressed:text-amber-700">0{index + 1}</span>
                {item.title}
                <ArrowRight size={20} className="ml-auto opacity-0 group-hover:opacity-100 group-aria-pressed:text-amber-700 group-aria-pressed:opacity-100" aria-hidden="true" />
              </button>
            ))}
          </div>
          <select
            className="h-13 w-full rounded-xl border border-slate-300 bg-white px-4 font-semibold lg:hidden"
            aria-label="Choose a service"
            value={service.id}
            onChange={(e) => setParams({ service: e.target.value })}
          >
            {SERVICES.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
          </select>
        </div>
        <div>
          <h2 className="text-3xl font-bold tracking-tight lg:text-4xl" aria-live="polite">
            {service.heading ?? service.title}
          </h2>
          <p className="mt-4 leading-relaxed text-slate-600 sm:text-lg">{service.summary}</p>
          <h3 className="mt-7 text-xl font-bold">Possible scope of work</h3>
          <ul className="mt-3 space-y-3">
            {service.scope.map((item) => (
              <li key={item} className="flex items-start gap-3 leading-relaxed">
                <Check className="mt-1 size-4 shrink-0 text-amber-700" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <h3 className="mt-7 text-xl font-bold">To get started</h3>
          <p className="mt-2 leading-relaxed text-slate-600">{service.start}</p>
          <Link to={`/contact?service=${service.id}`} className="button-primary mt-7">
            Discuss this service <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
