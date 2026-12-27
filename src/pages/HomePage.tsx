import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Minus, Plus } from 'lucide-react';
import { AMARAVATI, DESIGN_SERVICES, SERVICES } from '../data/consultancyData';
import { HeroSection } from '../components/HeroSection';
import { Capabilities } from '../components/Capabilities';
import { AboutOverview, VisionAndMission, WhyVaayu } from '../components/CompanyOverview';

function DesignHighlights() {
  return (
    <div className="site-wrap grid gap-12 py-16 md:grid-cols-2 md:gap-[5%] lg:py-22">
      {DESIGN_SERVICES.map(({ id, heading, title, sector }) => (
        <section key={id} aria-labelledby={id} className="flex flex-col items-start">
          <img
            src={sector.image}
            alt={sector.imageAlt}
            loading="lazy"
            className="aspect-[1.9] w-full rounded-xl object-cover"
          />
          <h2 id={id} className="mt-6 max-w-[12em] text-3xl leading-tight font-bold tracking-tight lg:text-4xl">
            {heading}
          </h2>
          <p className="mt-4 mb-5 max-w-xl leading-relaxed text-pretty text-slate-600">
            {sector.description}
          </p>
          <Link to={`/services?service=${id}`} className="text-link mt-auto">
            Explore {title.toLowerCase()} <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </section>
      ))}
    </div>
  );
}

function ServicesOverview() {
  return (
    <section className="relative isolate overflow-hidden bg-ink py-16 text-white lg:py-24">
      <img
        src="/images/bim-digital.webp"
        alt=""
        loading="lazy"
        className="absolute bottom-0 left-0 -z-20 h-full w-full object-cover opacity-55 lg:w-3/5"
      />
      <div className="absolute inset-0 -z-10 bg-ink/70 lg:bg-linear-to-r lg:from-ink/40 lg:to-ink lg:to-55%" />
      <div className="site-wrap grid items-start gap-8 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="eyebrow">Our services</p>
          <h2 className="section-title max-w-lg">Planning, design and independent review</h2>
          <Link to="/services" className="text-link mt-6">
            All engineering services <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <div className="divide-y divide-white/25 border-y border-white/25">
          {SERVICES.map((service) => (
            <details key={service.id} name="services" className="group">
              <summary className="flex list-none items-center justify-between gap-5 py-5 font-display text-lg font-semibold hover:text-brand [&::-webkit-details-marker]:hidden">
                {service.title}
                <Plus className="size-5 shrink-0 text-brand group-open:hidden" aria-hidden="true" />
                <Minus className="hidden size-5 shrink-0 text-brand group-open:block" aria-hidden="true" />
              </summary>
              <p className="max-w-lg text-sm leading-relaxed text-slate-200">{service.summary}</p>
              <Link to={`/services?service=${service.id}`} className="text-link mb-5">
                View service details <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <div className="bg-white text-ink">
      <HeroSection />
      <Capabilities />
      <AboutOverview />
      <section className="border-t border-slate-200 bg-slate-50">
        <div className="site-wrap grid items-center gap-9 py-14 lg:grid-cols-2 lg:gap-[6%] lg:py-20">
          <img src="/images/utility-corridor.svg" alt="Illustrative road cross-section showing underground pipes and ducts" loading="lazy" className="w-full rounded-xl max-lg:order-last" />
          <div>
            <p className="eyebrow">Ongoing project</p>
            <h2 className="section-title">Amaravati road network</h2>
            <p className="mt-4 font-semibold text-amber-800">{AMARAVATI.location}</p>
            <p className="mt-4 leading-relaxed text-slate-600 sm:text-lg">
              The proposed design covers water, sewerage, drainage, power and telecom
              networks along approximately 36 km of roads and utility corridors.
            </p>
            <Link to="/projects" className="text-link mt-5">
              View project scope <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      <ServicesOverview />
      <DesignHighlights />
      <WhyVaayu />
      <VisionAndMission />
    </div>
  );
}
