import { useRef, useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { OFFICES, SECTORS } from '../data/consultancyData';
import { Reveal } from '../components/MotionPrimitives';

interface FormValues {
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  sector: string;
  scope: string;
  brief: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  fullName: '',
  organization: '',
  email: '',
  phone: '',
  sector: 'Highways & Expressways',
  scope: 'Detailed Design Consultancy (DDC)',
  brief: '',
};

export function ContactPage() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [selectedOffice, setSelectedOffice] = useState(OFFICES[0].id);

  const formRef = useRef<HTMLFormElement>(null);

  const validateField = (name: keyof FormValues, val: string): string => {
    const trimmed = val.trim();
    if (name === 'fullName' && trimmed.length < 2) {
      return 'Please enter your full name.';
    }
    if (name === 'organization' && trimmed.length < 2) {
      return 'Please provide your organization or agency name.';
    }
    if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return 'Please enter a valid corporate email address.';
    }
    if (name === 'brief' && trimmed.length < 15) {
      return 'Please provide a brief project overview (at least 15 characters).';
    }
    return '';
  };

  const handleChange = (name: keyof FormValues, val: string) => {
    setValues((prev) => ({ ...prev, [name]: val }));
    if (errors[name]) {
      const msg = validateField(name, val);
      setErrors((prev) => ({ ...prev, [name]: msg || undefined }));
    }
  };

  const handleBlur = (name: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    const msg = validateField(name, values[name]);
    setErrors((prev) => ({ ...prev, [name]: msg || undefined }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fieldsToCheck: (keyof FormValues)[] = ['fullName', 'organization', 'email', 'brief'];
    const nextErrors: FormErrors = {};
    let firstInvalidField: keyof FormValues | null = null;

    for (const field of fieldsToCheck) {
      const msg = validateField(field, values[field]);
      if (msg) {
        nextErrors[field] = msg;
        if (!firstInvalidField) firstInvalidField = field;
      }
    }

    setErrors(nextErrors);
    setTouched({ fullName: true, organization: true, email: true, brief: true });

    if (firstInvalidField && formRef.current) {
      const target = formRef.current.querySelector<HTMLElement>(`[name="${firstInvalidField}"]`);
      target?.focus();
      return;
    }

    setSubmitted(true);
  };

  const activeOffice = OFFICES.find((o) => o.id === selectedOffice) ?? OFFICES[0];

  return (
    <>
      <section className="border-b border-slate-200 bg-white pt-32 pb-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <span className="font-mono text-xs font-semibold tracking-widest text-amber-700 uppercase">
              Consultancy &amp; Tender Desk
            </span>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Initiate a Project Consultation
            </h1>
            <p className="mt-4 text-base text-slate-600 sm:text-lg">
              Share your corridor, structural, or EPC consultancy requirements. Our sector directors
              respond to RFP and feasibility inquiries within 24 business hours.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
                {submitted ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center"
                  >
                    <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" aria-hidden="true" />
                    <h2 className="mt-4 font-display text-2xl font-bold text-slate-900">
                      RFP Inquiry Logged
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      Thank you, <strong>{values.fullName}</strong> ({values.organization}). Your{' '}
                      <strong>{values.sector}</strong> inquiry has been routed to our{' '}
                      {activeOffice.city} consultancy desk. Reference ID:{' '}
                      <span className="font-mono font-semibold text-slate-900">
                        VY-RFP-2026-841
                      </span>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setValues(INITIAL_VALUES);
                        setErrors({});
                        setTouched({});
                        setSubmitted(false);
                      }}
                      className="mt-6 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-amber-500 hover:text-slate-950"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form
                    ref={formRef}
                    onSubmit={handleSubmit}
                    noValidate
                    aria-labelledby="rfp-form-heading"
                    className="space-y-6"
                  >
                    <h2 id="rfp-form-heading" className="font-display text-2xl font-bold text-slate-900">
                      Project Brief &amp; Scope
                    </h2>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="block text-sm font-medium text-slate-800"
                        >
                          Full Name <span aria-hidden="true" className="text-amber-600">*</span>
                        </label>
                        <input
                          id="fullName"
                          name="fullName"
                          type="text"
                          required
                          autoComplete="name"
                          enterKeyHint="next"
                          value={values.fullName}
                          onChange={(e) => handleChange('fullName', e.target.value)}
                          onBlur={() => handleBlur('fullName')}
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={errors.fullName ? 'fullName-err' : undefined}
                          className="mt-1.5 min-h-[48px] w-full rounded-xl border border-slate-300 px-3.5 text-base text-slate-900 focus:border-amber-500 focus:outline-none"
                        />
                        {touched.fullName && errors.fullName && (
                          <p id="fullName-err" className="mt-1.5 text-xs font-medium text-rose-600">
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="organization"
                          className="block text-sm font-medium text-slate-800"
                        >
                          Organization / Authority{' '}
                          <span aria-hidden="true" className="text-amber-600">*</span>
                        </label>
                        <input
                          id="organization"
                          name="organization"
                          type="text"
                          required
                          autoComplete="organization"
                          enterKeyHint="next"
                          value={values.organization}
                          onChange={(e) => handleChange('organization', e.target.value)}
                          onBlur={() => handleBlur('organization')}
                          aria-invalid={Boolean(errors.organization)}
                          aria-describedby={errors.organization ? 'org-err' : undefined}
                          className="mt-1.5 min-h-[48px] w-full rounded-xl border border-slate-300 px-3.5 text-base text-slate-900 focus:border-amber-500 focus:outline-none"
                        />
                        {touched.organization && errors.organization && (
                          <p id="org-err" className="mt-1.5 text-xs font-medium text-rose-600">
                            {errors.organization}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-slate-800">
                          Work Email <span aria-hidden="true" className="text-amber-600">*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          autoCorrect="off"
                          autoCapitalize="none"
                          spellCheck={false}
                          enterKeyHint="next"
                          value={values.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          onBlur={() => handleBlur('email')}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'email-err' : undefined}
                          className="mt-1.5 min-h-[48px] w-full rounded-xl border border-slate-300 px-3.5 text-base text-slate-900 focus:border-amber-500 focus:outline-none"
                        />
                        {touched.email && errors.email && (
                          <p id="email-err" className="mt-1.5 text-xs font-medium text-rose-600">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-slate-800">
                          Phone Number (Optional)
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          inputMode="tel"
                          enterKeyHint="next"
                          value={values.phone}
                          onChange={(e) => handleChange('phone', e.target.value)}
                          className="mt-1.5 min-h-[48px] w-full rounded-xl border border-slate-300 px-3.5 text-base text-slate-900 focus:border-amber-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="sector" className="block text-sm font-medium text-slate-800">
                          Infrastructure Sector
                        </label>
                        <select
                          id="sector"
                          name="sector"
                          value={values.sector}
                          onChange={(e) => handleChange('sector', e.target.value)}
                          className="mt-1.5 min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-900 focus:border-amber-500 focus:outline-none"
                        >
                          {SECTORS.map((s) => (
                            <option key={s.id} value={s.shortName}>
                              {s.shortName}
                            </option>
                          ))}
                          <option value="Multimodal / Industrial">Multimodal / Industrial</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="scope" className="block text-sm font-medium text-slate-800">
                          Consultancy Mandate
                        </label>
                        <select
                          id="scope"
                          name="scope"
                          value={values.scope}
                          onChange={(e) => handleChange('scope', e.target.value)}
                          className="mt-1.5 min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-900 focus:border-amber-500 focus:outline-none"
                        >
                          <option value="Feasibility & DPR">Feasibility &amp; DPR</option>
                          <option value="Detailed Design Consultancy (DDC)">
                            Detailed Design Consultancy (DDC)
                          </option>
                          <option value="BIM & Digital Engineering">BIM &amp; Digital Engineering</option>
                          <option value="Authority's / Independent Engineer">
                            Authority’s / Independent Engineer
                          </option>
                          <option value="Proof Checking & Value Engineering">
                            Proof Checking &amp; Value Engineering
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="brief" className="block text-sm font-medium text-slate-800">
                        Project Overview &amp; Location{' '}
                        <span aria-hidden="true" className="text-amber-600">*</span>
                      </label>
                      <span id="brief-hint" className="mt-0.5 block text-xs text-slate-500">
                        Include approximate corridor length, span, or built-up area and target
                        timeline.
                      </span>
                      <textarea
                        id="brief"
                        name="brief"
                        rows={4}
                        required
                        value={values.brief}
                        onChange={(e) => handleChange('brief', e.target.value)}
                        onBlur={() => handleBlur('brief')}
                        aria-invalid={Boolean(errors.brief)}
                        aria-describedby={errors.brief ? 'brief-err brief-hint' : 'brief-hint'}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 p-3.5 text-base text-slate-900 focus:border-amber-500 focus:outline-none"
                      />
                      {touched.brief && errors.brief && (
                        <p id="brief-err" className="mt-1.5 text-xs font-medium text-rose-600">
                          {errors.brief}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-md shadow-amber-500/20 transition-colors hover:bg-amber-400"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Submit Consultation Request</span>
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Regional Offices */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl bg-obsidian p-7 text-white shadow-xl">
                <span className="font-mono text-xs font-semibold tracking-widest text-amber-400 uppercase">
                  Selected Regional Hub
                </span>
                <h2 className="mt-2 font-display text-2xl font-bold">
                  {activeOffice.city}, {activeOffice.country}
                </h2>
                <p className="mt-1 text-sm text-sky-300">{activeOffice.role}</p>

                <div className="mt-6 space-y-3.5 text-sm text-slate-300">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                    <span>{activeOffice.address}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                    <a href={`tel:${activeOffice.phone}`} className="hover:text-white">
                      {activeOffice.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                    <a href={`mailto:${activeOffice.email}`} className="hover:text-white">
                      {activeOffice.email}
                    </a>
                  </div>
                </div>
                <div className="mt-5 border-t border-white/10 pt-4 font-mono text-xs text-slate-400">
                  GPS: {activeOffice.coordinates}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <h3 className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase">
                  Switch Office Directory
                </h3>
                <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {OFFICES.map((office) => (
                    <button
                      key={office.id}
                      type="button"
                      aria-pressed={office.id === activeOffice.id}
                      onClick={() => setSelectedOffice(office.id)}
                      className={`rounded-xl border p-3 text-left transition-colors ${
                        office.id === activeOffice.id
                          ? 'border-amber-500 bg-amber-50 text-slate-900'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-white'
                      }`}
                    >
                      <div className="font-display text-sm font-bold">{office.city}</div>
                      <div className="text-[11px] text-slate-500">{office.country}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
