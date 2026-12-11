import { Link } from 'react-router-dom';
import { ArrowUpRight, Globe2, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { VaayuLogo } from './Navbar';

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-obsidian text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block">
              <VaayuLogo light />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              <strong className="text-slate-200">
                M/s. Vaayu Rail and Civil Engineering Consultants
              </strong>{' '}
              delivers sustainable, high-precision engineering assets across Highways, Railways
              &amp; Metro, Signature Bridges, Buildings, Water, and Clean Energy.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {['ISO 9001:2015', 'ISO 14001', 'ISO 45001', 'ISO 19650 BIM'].map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1 font-mono text-[11px] text-slate-300"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h2 className="font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Sectors
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[
                  { label: 'Highways & Expressways', to: '/sectors?sector=highways' },
                  { label: 'Railways & Metro Rail', to: '/sectors?sector=railways' },
                  { label: 'Buildings & Urban', to: '/sectors?sector=buildings' },
                  { label: 'Bridges & Tunnels', to: '/sectors?sector=bridges' },
                  { label: 'Water & Renewables', to: '/sectors?sector=water-energy' },
                ].map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-slate-300 transition-colors hover:text-amber-400"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Consultancy
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[
                  { label: 'Services Lifecycle', to: '/services' },
                  { label: 'Featured Projects', to: '/projects' },
                  { label: 'About Vaayu Consultants', to: '/about' },
                  { label: 'Engineering Careers', to: '/careers' },
                  { label: 'RFP & Tender Desk', to: '/contact' },
                ].map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-slate-300 transition-colors hover:text-amber-400"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h2 className="font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Registered Office
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-slate-400">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
                  <span>
                    PL No 632, Vasanth Nagar, Kukatpally, Hyderabad, Telangana – 500085, India
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
                  <a href="tel:+917672010608" className="hover:text-white">
                    +91 7672010608
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
                  <a
                    href="mailto:Vaayurailcivilenggconsultants@gmail.com"
                    className="break-all hover:text-white"
                  >
                    Vaayurailcivilenggconsultants@gmail.com
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Globe2 className="h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                  <span className="break-all">www.vaayurailandcivilengineeringconsultants.com</span>
                </li>
              </ul>
              <Link
                to="/contact"
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-amber-400 uppercase hover:text-amber-300"
              >
                <span>Start a Consultation</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800/80 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} M/s. Vaayu Rail and Civil Engineering Consultants. All
            rights reserved.
          </p>
          <p className="font-mono text-slate-500">
            M/S. VAAYU RAIL &amp; CIVIL ENGINEERING CONSULTANTS
          </p>
        </div>
      </div>
    </footer>
  );
}
