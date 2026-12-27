import { Download } from 'lucide-react';
import { PageIntro } from '../components/PageIntro';
import { AMARAVATI, COMPANY } from '../data/consultancyData';

export function ProjectsPage() {
  return (
    <>
      <PageIntro label="Ongoing project" title="Amaravati road network" image="/images/bim-digital.webp">
        {AMARAVATI.location}
      </PageIntro>
      <section className="site-wrap grid items-start gap-12 py-14 text-ink lg:grid-cols-[2fr_3fr] lg:gap-[7%] lg:py-20">
        <div>
          <h2 className="text-3xl font-bold tracking-tight lg:text-4xl">{AMARAVATI.title}</h2>
          <p className="mt-5 leading-relaxed text-slate-600">{AMARAVATI.summary}</p>
          <img className="mt-7 w-full rounded-xl" src="/images/utility-corridor.svg" alt="Illustration of a road with underground utilities" />
          <a className="text-link mt-5" href={COMPANY.brochure} download>
            Company brochure (PDF) <Download size={17} aria-hidden="true" />
          </a>
        </div>
        <div>
          <h2 className="mb-5 text-2xl font-bold tracking-tight">Proposed consultancy scope</h2>
          <ol className="divide-y divide-slate-200 border-y border-slate-200">
            {AMARAVATI.scope.map((item, i) => (
              <li className="flex gap-5 py-4 leading-relaxed" key={item}>
                <span aria-hidden="true" className="font-mono text-sm leading-relaxed text-amber-800">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {item}
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
