import { ArrowRight, ArrowUpRight, Compass, Download, Linkedin, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COMMITMENTS, COMPANY } from '../data/consultancyData';

export function ProfileDownload() {
  return (
    <a className="text-link" href={COMPANY.profile} download>
      Company profile (PDF) <Download size={17} aria-hidden="true" />
    </a>
  );
}

export function AboutOverview() {
  return (
    <section className="site-wrap grid items-center gap-9 py-16 lg:grid-cols-2 lg:gap-[8%] lg:py-24">
      <div>
        <p className="eyebrow">About Vaayu</p>
        <h2 className="section-title">Rail and civil engineering in Hyderabad</h2>
        <p className="mt-5 leading-relaxed text-slate-600 sm:text-lg">
          Vaayu is a new engineering consultancy. We help clients compare routes for transport
          projects, plan buildings and design drainage and water storage systems.
        </p>
        <p className="mt-4 leading-relaxed text-slate-600">
          We start with your site plans and project brief, then agree on the surveys,
          drawings and reports you need.
        </p>
        <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2">
          <Link to="/about" className="text-link">About us <ArrowRight size={18} aria-hidden="true" /></Link>
          <ProfileDownload />
        </div>
      </div>
      <img
        className="aspect-[1.45] w-full rounded-xl object-cover"
        loading="lazy"
        src="/images/sector-bridges.webp"
        alt="Illustration of a bridge crossing a forested valley"
      />
    </section>
  );
}

export function FounderLinkedIn() {
  return (
    <a
      href={COMPANY.founderLinkedIn}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center gap-2 text-sm font-bold underline decoration-brand decoration-2 underline-offset-[6px] hover:decoration-current"
    >
      <Linkedin size={17} aria-hidden="true" />
      LinkedIn profile
      <span className="sr-only"> of {COMPANY.founder} (opens in a new tab)</span>
      <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  );
}

export function WhyVaayu() {
  return (
    <section className="border-y border-slate-200 bg-slate-50 py-16 lg:py-22">
      <div className="site-wrap grid items-start gap-9 lg:grid-cols-[2fr_3fr] lg:gap-[8%]">
        <div>
          <p className="eyebrow">Our approach</p>
          <h2 className="section-title">Why choose Vaayu?</h2>
        </div>
        <ol className="divide-y divide-slate-200">
          {COMMITMENTS.map((item, index) => (
            <li key={item.title} className="flex gap-5 py-5 first:pt-0 last:pb-0 sm:gap-8">
              <span aria-hidden="true" className="mt-1 font-mono text-sm text-amber-800">0{index + 1}</span>
              <div>
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="mt-1.5 leading-relaxed text-slate-600">{item.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function VisionAndMission() {
  return (
    <section className="site-wrap grid gap-10 py-16 md:grid-cols-2 md:gap-[8%] lg:py-20">
      <div>
        <Compass className="mb-4 size-8 text-amber-700" aria-hidden="true" />
        <h2 className="text-3xl font-bold tracking-tight">Our vision</h2>
        <p className="mt-3 max-w-lg leading-relaxed text-slate-600">
          We want to help design buildings and infrastructure that serve communities for decades and
          make responsible use of land and materials.
        </p>
      </div>
      <div>
        <Target className="mb-4 size-8 text-amber-700" aria-hidden="true" />
        <h2 className="text-3xl font-bold tracking-tight">Our mission</h2>
        <p className="mt-3 max-w-lg leading-relaxed text-slate-600">
          We help clients choose practical designs by comparing options, checking technical
          details and explaining the trade-offs in plain language.
        </p>
      </div>
    </section>
  );
}
