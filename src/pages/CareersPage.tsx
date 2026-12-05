import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Briefcase, CheckCircle2, MapPin, Sparkles, X } from 'lucide-react';
import { JOBS, type JobOpening } from '../data/consultancyData';
import { Reveal, StaggerContainer, StaggerItem } from '../components/MotionPrimitives';

export function CareersPage() {
  const [deptFilter, setDeptFilter] = useState<string>('All');
  const [selectedJob, setSelectedJob] = useState<JobOpening | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [portfolioLink, setPortfolioLink] = useState('');
  const dialogRef = useRef<HTMLDialogElement>(null);

  const departments = ['All', ...Array.from(new Set(JOBS.map((j) => j.department)))];
  const visibleJobs =
    deptFilter === 'All' ? JOBS : JOBS.filter((j) => j.department === deptFilter);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedJob) {
      setSubmitted(false);
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedJob]);

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <section className="border-b border-slate-200 bg-white pt-32 pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <span className="font-mono text-xs font-semibold tracking-widest text-amber-700 uppercase">
              Careers at Vaayu Consultants
            </span>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Build, Begin &amp; Elevate Your Engineering Career.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              Work alongside principal bridge designers, metro tunneling veterans, and BIM
              architects shaping landmark corridors across Asia, the Middle East, UK, and Australia.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {[
              {
                title: 'Vaayu Design Academy',
                desc: 'Sponsored MIDAS, PLAXIS, Civil 3D, and ISO 19650 BIM certification tracks.',
              },
              {
                title: 'Global Mobility',
                desc: 'Cross-border secondments across Hyderabad, Bengaluru, Dubai, London, and Sydney.',
              },
              {
                title: 'Research & Innovation',
                desc: 'Dedicated parametric automation & AI structural optimization fellowships.',
              },
            ].map((perk) => (
              <div
                key={perk.title}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
              >
                <Sparkles className="h-5 w-5 text-amber-600" aria-hidden="true" />
                <h2 className="mt-3 font-display text-base font-bold text-slate-900">
                  {perk.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{perk.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Open Engineering Mandates ({visibleJobs.length})
            </h2>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter jobs by department">
              {departments.map((dept) => (
                <button
                  key={dept}
                  type="button"
                  aria-pressed={deptFilter === dept}
                  onClick={() => setDeptFilter(dept)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                    deptFilter === dept
                      ? 'bg-slate-900 text-white'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          <StaggerContainer className="mt-8 space-y-5">
            {visibleJobs.map((job) => (
              <StaggerItem key={job.id}>
                <article className="flex flex-col justify-between gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-shadow hover:shadow-md lg:flex-row lg:items-center">
                  <div className="max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-full bg-amber-50 px-3 py-1 font-mono text-xs font-semibold text-amber-800">
                        {job.department}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-slate-600">
                        <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-slate-600">
                        <Briefcase className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        {job.experience} • {job.type}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-bold text-slate-900">
                      {job.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600">{job.summary}</p>
                    <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-500">
                      {job.requirements.map((req) => (
                        <li key={req} className="flex items-center gap-1.5">
                          <CheckCircle2 className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="shrink-0">
                    <button
                      type="button"
                      onClick={() => setSelectedJob(job)}
                      className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                    >
                      <span>Apply Now</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <dialog
        ref={dialogRef}
        onClose={() => setSelectedJob(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setSelectedJob(null);
        }}
        aria-labelledby="career-apply-title"
        className="vaayu-dialog w-full"
      >
        {selectedJob && (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs font-semibold text-amber-700 uppercase">
                  {selectedJob.department} • {selectedJob.location}
                </span>
                <h2
                  id="career-apply-title"
                  className="mt-1 font-display text-2xl font-bold text-slate-900"
                >
                  Apply: {selectedJob.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedJob(null)}
                aria-label="Close application modal"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {submitted ? (
              <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center" role="status">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" aria-hidden="true" />
                <h3 className="mt-3 font-display text-lg font-bold text-slate-900">
                  Application Received
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Thank you, {applicantName}. Our Talent Directorate will review your profile for{' '}
                  <strong>{selectedJob.title}</strong> and reach out via {applicantEmail}.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedJob(null)}
                  className="mt-5 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-amber-500 hover:text-slate-950"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplySubmit} className="mt-6 space-y-4">
                <div>
                  <label htmlFor="apply-name" className="block text-sm font-medium text-slate-800">
                    Full Name <span aria-hidden="true" className="text-amber-600">*</span>
                  </label>
                  <input
                    id="apply-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    className="mt-1.5 min-h-[48px] w-full rounded-xl border border-slate-300 px-3.5 text-base text-slate-900 focus:border-amber-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="apply-email" className="block text-sm font-medium text-slate-800">
                    Email Address <span aria-hidden="true" className="text-amber-600">*</span>
                  </label>
                  <input
                    id="apply-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={applicantEmail}
                    onChange={(e) => setApplicantEmail(e.target.value)}
                    className="mt-1.5 min-h-[48px] w-full rounded-xl border border-slate-300 px-3.5 text-base text-slate-900 focus:border-amber-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="apply-portfolio"
                    className="block text-sm font-medium text-slate-800"
                  >
                    LinkedIn / CV Link <span aria-hidden="true" className="text-amber-600">*</span>
                  </label>
                  <input
                    id="apply-portfolio"
                    name="portfolio"
                    type="url"
                    required
                    placeholder="https://linkedin.com/in/..."
                    value={portfolioLink}
                    onChange={(e) => setPortfolioLink(e.target.value)}
                    className="mt-1.5 min-h-[48px] w-full rounded-xl border border-slate-300 px-3.5 text-base text-slate-900 focus:border-amber-500 focus:outline-none"
                  />
                </div>
                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedJob(null)}
                    className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-xl bg-amber-500 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-amber-400"
                  >
                    Submit Application
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
