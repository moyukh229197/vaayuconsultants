import { ArrowRight, ArrowUpRight, BriefcaseBusiness, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FounderLinkedIn, ProfileDownload, VisionAndMission, WhyVaayu } from '../components/CompanyOverview';
import { PageIntro } from '../components/PageIntro';
import { COMPANY } from '../data/consultancyData';

// Personal experience only. The public résumé supplements the LinkedIn entries.
// https://in.bold.pro/my/tharak-yadavdoppasani-260130155703
const background = [
  {
    heading: 'Professional experience',
    icon: BriefcaseBusiness,
    entries: [
      {
        title: 'Aarvee',
        detail: 'As Assistant Manager, Mr Doppasani worked on tunnel design and technical documentation for Central Railway.',
      },
      {
        title: 'Egis India',
        detail: 'As a civil and structural engineer, he coordinated preliminary design work for roads and utilities at the Orvakal and Dighi Port industrial sites.',
      },
      {
        title: 'Shapoorji Pallonji',
        detail: 'He inspected housing construction and supervised finishing and waterproofing work in Andhra Pradesh.',
      },
    ],
  },
  {
    heading: 'Qualifications',
    icon: GraduationCap,
    entries: [
      {
        title: 'M.Tech in Structural Engineering',
        detail: 'Dr. K.V. Subba Reddy Institute of Technology, Kurnool\u00a0(2025)',
      },
      {
        title: 'B.Tech in Civil Engineering',
        detail: 'Ramachandra College of Engineering, Eluru\u00a0(2018)',
      },
      {
        title: 'Total station surveying',
        detail: 'Survey training certification from LSIT',
      },
    ],
  },
];

function Founder() {
  return (
    <section aria-labelledby="founder-name" className="site-wrap py-14 lg:py-20">
      <div className="grid items-center gap-9 md:grid-cols-[2fr_3fr] md:gap-[8%]">
        <img
          src="/images/tharaka-doppasani.webp"
          width={1122}
          height={1402}
          alt={COMPANY.founder}
          className="aspect-4/5 w-full max-w-80 justify-self-center rounded-xl object-cover md:justify-self-end"
        />
        <div className="max-w-xl">
          <p className="eyebrow">Meet our founder</p>
          <h2 id="founder-name" className="section-title">{COMPANY.founder}</h2>
          <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1">
            <p className="font-semibold text-amber-800">Proprietor &amp; Principal Consultant</p>
            <FounderLinkedIn />
          </div>
          <p className="mt-3 leading-relaxed text-slate-600 sm:text-lg">
            Mr Doppasani brings experience in railway tunnel design, industrial infrastructure
            and construction quality control to Vaayu. He works directly with clients to review
            site data and agree on the drawings, reports and checks each project needs.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-8 gap-y-2">
            <Link to="/contact" className="text-link">
              Contact the founder <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <ProfileDownload />
          </div>
        </div>
      </div>
      <div className="mt-12 grid gap-10 border-t border-slate-200 pt-10 md:grid-cols-2 md:gap-[8%]">
        {background.map(({ heading, icon: Icon, entries }) => (
          <div key={heading}>
            <h3 className="flex items-center gap-3 text-2xl font-bold tracking-tight">
              <Icon className="size-7 shrink-0 text-amber-700" aria-hidden="true" />
              {heading}
            </h3>
            <dl className="mt-6 space-y-5">
              {entries.map(({ title, detail }) => (
                <div key={title}>
                  <dt className="font-semibold">{title}</dt>
                  <dd className="mt-1 leading-relaxed text-pretty text-slate-600">{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </section>
  );
}

export function AboutPage() {
  return (
    <div className="bg-white text-ink">
      <PageIntro label="About us" title="Vaayu Consultants" image="/images/sector-highway.webp">
        Vaayu Rail and Civil Engineering Consultants is a newly established, founder-led
        consultancy in Hyderabad. We design transport infrastructure, buildings and water systems.
      </PageIntro>
      <Founder />
      <WhyVaayu />
      <VisionAndMission />
      <section className="border-t border-slate-200 bg-slate-50 py-12">
        <div className="site-wrap flex flex-wrap items-center justify-between gap-6">
          <h2 className="text-2xl font-bold">Interested in working with Vaayu?</h2>
          <Link to="/careers" className="text-link">
            Introduce yourself <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
