import { PageIntro } from '../components/PageIntro';
import { FounderLinkedIn } from '../components/CompanyOverview';
import { useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { EmailDraft } from '../components/EmailDraft';
import { Globe, Mail, MapPin, Phone, ArrowRight } from 'lucide-react';
import { COMPANY, SECTORS, SERVICES } from '../data/consultancyData';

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
  sector: 'General enquiry',
  scope: 'Help me define the scope',
  brief: '',
};

export function ContactPage() {
  const [params] = useSearchParams();
  const [values, setValues] = useState<FormValues>(() => ({
    ...INITIAL_VALUES,
    sector: SECTORS.find((sector) => sector.id === params.get('sector'))?.name ?? INITIAL_VALUES.sector,
    scope: SERVICES.find((service) => service.id === params.get('service'))?.title ?? INITIAL_VALUES.scope,
  }));
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [reviewing, setReviewing] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);

  const validateField = (name: keyof FormValues, val: string): string => {
    const trimmed = val.trim();
    if (name === 'fullName' && trimmed.length < 2) {
      return 'Please enter your full name.';
    }
    if (name === 'organization' && trimmed.length < 2) {
      return 'Please provide your organisation or agency name.';
    }
    if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return 'Please enter a valid email address.';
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

  const chosenSector = values.sector !== INITIAL_VALUES.sector;
  const chosenService = values.scope !== INITIAL_VALUES.scope;
  const subject = [
    'Project enquiry',
    chosenSector ? values.sector : chosenService ? values.scope : '',
    values.organization.trim(),
  ].filter(Boolean).join(' – ');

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

    setReviewing(true);
  };


  return (
    <>
      <PageIntro label="Contact Vaayu" title="Discuss your project" image="/images/sector-railway.webp">
        Tell us about your site, project scope and timeline, or contact our Hyderabad office directly.
      </PageIntro>
      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="site-wrap">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Inquiry Form */}
            <div className="min-w-0 lg:col-span-7">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
                {reviewing ? (
                  <EmailDraft
                    recipient={COMPANY.email}
                    subject={subject}
                    body={[
                      'Dear Vaayu Consultants,',
                      '',
                      ...(chosenSector ? [`Sector: ${values.sector}`] : []),
                      chosenService ? `Service: ${values.scope}` : 'Please help me define the scope of work.',
                      '',
                      values.brief.trim(),
                      '',
                      values.fullName.trim(),
                      values.organization.trim(),
                      values.email.trim(),
                      values.phone.trim(),
                    ].join('\n').trim()}
                    onEdit={() => setReviewing(false)}
                  />
                ) : (
                  <form
                    ref={formRef}
                    onSubmit={handleSubmit}
                    noValidate
                    aria-labelledby="rfp-form-heading"
                    className="space-y-6"
                  >
                    <h2 id="rfp-form-heading" className="font-display text-2xl font-bold text-slate-900">
                      Project enquiry
                    </h2>

                    <div className="grid gap-5 sm:grid-cols-2 [&>div]:min-w-0">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="block text-sm font-medium text-slate-800"
                        >
                          Full name <span aria-hidden="true" className="text-amber-600">*</span>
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
                          className="form-field"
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
                          Organisation{' '}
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
                          className="form-field"
                        />
                        {touched.organization && errors.organization && (
                          <p id="org-err" className="mt-1.5 text-xs font-medium text-rose-600">
                            {errors.organization}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2 [&>div]:min-w-0">
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-slate-800">
                          Email address <span aria-hidden="true" className="text-amber-600">*</span>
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
                          className="form-field"
                        />
                        {touched.email && errors.email && (
                          <p id="email-err" className="mt-1.5 text-xs font-medium text-rose-600">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-slate-800">
                          Phone number (optional)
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
                          className="form-field"
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2 [&>div]:min-w-0">
                      <div>
                        <label htmlFor="sector" className="block text-sm font-medium text-slate-800">
                          Sector
                        </label>
                        <select
                          id="sector"
                          name="sector"
                          value={values.sector}
                          onChange={(e) => handleChange('sector', e.target.value)}
                          className="form-field"
                        >
                          <option>{INITIAL_VALUES.sector}</option>
                          {SECTORS.map((s) => (
                            <option key={s.id} value={s.name}>
                              {s.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="scope" className="block text-sm font-medium text-slate-800">
                          Service needed
                        </label>
                        <select
                          id="scope"
                          name="scope"
                          value={values.scope}
                          onChange={(e) => handleChange('scope', e.target.value)}
                          className="form-field"
                        >
                          <option>{INITIAL_VALUES.scope}</option>
                          {SERVICES.map((service) => (
                            <option key={service.id}>{service.title}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="brief" className="block text-sm font-medium text-slate-800">
                        Project overview and location{' '}
                        <span aria-hidden="true" className="text-amber-600">*</span>
                      </label>
                      <span id="brief-hint" className="mt-0.5 block text-xs text-slate-500">
                        Describe your site, the help you need and your timeline in at least 15 characters.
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
                        className="form-field"
                      />
                      {touched.brief && errors.brief && (
                        <p id="brief-err" className="mt-1.5 text-xs font-medium text-rose-600">
                          {errors.brief}
                        </p>
                      )}
                    </div>

                    <p className="text-sm leading-relaxed text-slate-600">
                      Prepare an email to our Hyderabad office. You’ll review it here and send it from your email app.
                    </p>
                    <button type="submit" className="button-primary">
                      Review enquiry <ArrowRight size={18} aria-hidden="true" />
                    </button>
                  </form>
                )}
              </div>
            </div>

            <aside className="min-w-0 lg:col-span-5">
              <div className="rounded-3xl bg-ink p-6 text-white sm:p-8">
                <p className="eyebrow">Registered office</p>
                <h2 className="mt-4 text-2xl font-bold">Hyderabad, Telangana</h2>
                <address className="mt-6 space-y-5 text-sm leading-relaxed text-slate-200 not-italic">
                  <p className="flex items-start gap-3">
                    <MapPin className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                    {COMPANY.address}
                  </p>
                  <a href={`tel:${COMPANY.phone.replaceAll(' ', '')}`} className="flex gap-3 hover:underline">
                    <Phone className="size-5 shrink-0 text-brand" aria-hidden="true" />
                    {COMPANY.phone}
                  </a>
                  <a href={`mailto:${COMPANY.email}`} className="flex gap-3 [overflow-wrap:anywhere] hover:underline">
                    <Mail className="size-5 shrink-0 text-brand" aria-hidden="true" />
                    {COMPANY.email}
                  </a>
                  <a href={`https://${COMPANY.domain}`} className="flex gap-3 hover:underline">
                    <Globe className="size-5 shrink-0 text-brand" aria-hidden="true" />
                    {COMPANY.domain}
                  </a>
                </address>
                <div className="mt-8 border-t border-white/20 pt-6">
                  <p className="font-display text-xl font-semibold">{COMPANY.founder}</p>
                  <p className="mt-1 text-sm text-slate-300">Proprietor &amp; Principal Consultant</p>
                  <FounderLinkedIn />
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
