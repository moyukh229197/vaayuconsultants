import { SECTORS } from '../data/consultancyData';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { PageIntro } from '../components/PageIntro';

export function SectorsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const sector = SECTORS.find((s) => s.id === searchParams.get('sector')) ?? SECTORS[0];

  return (
    <>
      <PageIntro label="Our expertise" title="Engineering sectors" image="/images/sector-bridges.webp">
        Explore our design and review services for railways, bridges, highways, buildings and water resources.
      </PageIntro>
      <section className="bg-white pb-14 lg:pb-20" aria-label="Sector details">
        <div className="site-wrap">
          <div className="hidden justify-between gap-3 border-b border-slate-200 lg:flex" role="group" aria-label="Choose a sector">
            {SECTORS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={item.id === sector.id}
                onClick={() => setSearchParams({ sector: item.id })}
                className="border-b-3 border-transparent py-6 text-sm font-semibold text-slate-600 hover:text-ink aria-pressed:border-brand aria-pressed:text-ink xl:text-base"
              >
                {item.name}
              </button>
            ))}
          </div>
          <select
            aria-label="Choose a sector"
            value={sector.id}
            onChange={(e) => setSearchParams({ sector: e.target.value })}
            className="mt-7 h-13 w-full rounded-xl border border-slate-300 px-4 font-semibold lg:hidden"
          >
            {SECTORS.map((item) => <option value={item.id} key={item.id}>{item.name}</option>)}
          </select>

          <div className="mt-8 grid gap-9 lg:mt-14 lg:grid-cols-2 lg:gap-[6%]">
            <div>
              <img
                src={sector.image}
                alt={sector.imageAlt}
                className="aspect-[1.7] w-full rounded-xl object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-ink lg:text-4xl" aria-live="polite">{sector.heading}</h2>
              <p className="mt-4 leading-relaxed text-slate-600">{sector.description}</p>
              <h3 className="mt-7 text-lg font-bold">Capabilities</h3>
              <ul className="mt-3 space-y-3">
                {sector.capabilities.map((capability) => (
                  <li key={capability} className="flex items-start gap-3 text-sm leading-relaxed">
                    <Check className="mt-0.5 size-4 shrink-0 text-amber-700" aria-hidden="true" />
                    {capability}
                  </li>
                ))}
              </ul>
              <Link to={`/contact?sector=${sector.id}`} className="button-primary mt-8">
                Discuss a project <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
