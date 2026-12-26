import { useState } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { EmailDraft } from '../components/EmailDraft';
import { PageIntro } from '../components/PageIntro';
import { COMPANY } from '../data/consultancyData';

export function CareersPage() {
  const [reviewing, setReviewing] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [intro, setIntro] = useState('');
  const [portfolio, setPortfolio] = useState('');

  return (
    <>
      <PageIntro label="Careers" title="Introduce yourself" image="/images/sector-railway.webp">
        We welcome expressions of interest from engineers who would like to work with Vaayu as our practice grows.
      </PageIntro>
      <section className="site-wrap grid items-start gap-8 py-12 lg:grid-cols-[2fr_3fr] lg:gap-[8%] lg:py-20">
        <div className="min-w-0">
          <h2 className="text-3xl font-bold tracking-tight">Future opportunities</h2>
          <p className="mt-4 leading-relaxed text-slate-600">
            We have no open positions listed at present. If you work in railway, bridge or
            highway engineering, tell us about your background and the kind of work you enjoy.
          </p>
          <p className="mt-4 leading-relaxed text-slate-600">
            Share a link to your CV or attach it in your email app before sending.
            You can also email us directly.
          </p>
          <a
            href={`mailto:${COMPANY.email}?subject=Expression%20of%20interest`}
            className="mt-4 flex items-start gap-2 text-sm font-semibold text-ink underline decoration-amber-500 underline-offset-4 [overflow-wrap:anywhere]"
          >
            <Mail className="size-5 shrink-0" aria-hidden="true" />
            {COMPANY.email}
          </a>
        </div>
        <div className="min-w-0 rounded-3xl border border-slate-200 bg-white p-6 sm:p-10">
          {reviewing ? (
            <EmailDraft
              recipient={COMPANY.email}
              subject={`Expression of interest – ${name.trim()}`}
              body={[
                'Dear Vaayu Consultants,',
                '',
                intro.trim(),
                ...(portfolio.trim() ? ['', `CV or portfolio link: ${portfolio.trim()}`] : []),
                '',
                name.trim(),
                email.trim(),
              ].join('\n')}
              onEdit={() => setReviewing(false)}
              reminder={!portfolio.trim() ? 'Remember to attach your CV before you send the email.' : undefined}
            />
          ) : (
            <form
              aria-labelledby="careers-heading"
              className="space-y-5"
              onSubmit={(event) => {
                event.preventDefault();
                setReviewing(true);
              }}
            >
              <h2 className="text-2xl font-bold" id="careers-heading">Expression of interest</h2>
              <label className="block text-sm font-medium">
                Full name
                <input
                  className="form-field"
                  autoComplete="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  pattern=".*\S.*"
                  required
                />
              </label>
              <label className="block text-sm font-medium">
                Email address
                <input
                  type="email"
                  className="form-field"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
              </label>
              <label className="block text-sm font-medium">
                Brief introduction
                <textarea
                  className="form-field"
                  rows={4}
                  value={intro}
                  onChange={(event) => {
                    setIntro(event.target.value);
                    event.target.setCustomValidity(event.target.value.trim() ? '' : 'Please introduce yourself.');
                  }}
                  required
                />
              </label>
              <label className="block text-sm font-medium">
                CV or portfolio link (optional)
                <input
                  type="url"
                  placeholder="https://"
                  pattern="https?://.+"
                  className="form-field"
                  value={portfolio}
                  onChange={(event) => setPortfolio(event.target.value)}
                />
              </label>
              <p className="text-sm leading-relaxed text-slate-600">
                Review the draft here, then send it from your email app.
              </p>
              <button type="submit" className="button-primary">
                Review email <ArrowRight size={18} aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
