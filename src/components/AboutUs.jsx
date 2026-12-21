import { ShieldCheck, Zap, Users, Award, Search, Layers, Globe, CheckCircle2 } from 'lucide-react';

const WHY_CHOOSE_DATA = [
  {
    icon: ShieldCheck,
    title: 'Healthcare Grade Security',
    desc: 'Role-based access, audit trails, and HIPAA-aligned data protection built for hospitals and clinics.',
  },
  {
    icon: Zap,
    title: 'Fast Deployment',
    desc: 'Ready-to-deploy HMS, LIS, and QMS modules with minimal disruption to your daily operations.',
  },
  {
    icon: Users,
    title: 'Dedicated Local Support',
    desc: 'Bangladesh-based engineering team providing on-site setup, training, and ongoing maintenance.',
  },
  {
    icon: Award,
    title: 'Trusted by Institutions',
    desc: 'Proven deployments across government hospitals, diagnostic labs, and private clinics nationwide.',
  },
];

const PROCESS_DATA = [
  {
    step: '01',
    icon: Search,
    title: 'Discovery',
    desc: 'We study your hospital workflows, pain points, and compliance needs to design the right solution.',
  },
  {
    step: '02',
    icon: Layers,
    title: 'Design & Build',
    desc: 'Custom modules are engineered and integrated with your existing lab analyzers and network.',
  },
  {
    step: '03',
    icon: Globe,
    title: 'Deploy',
    desc: 'On-site installation, staff training, data migration, and go-live support across departments.',
  },
  {
    step: '04',
    icon: CheckCircle2,
    title: 'Support',
    desc: 'Ongoing monitoring, SLA-backed support, and regular updates keep your systems running smoothly.',
  },
];

export default function AboutUs() {
  return (
    <section id="about" className="relative bg-white text-slate-900 py-16 sm:py-24 overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mx-auto max-w-2xl text-center mb-16 sm:mb-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50 px-3.5 py-1.5 text-xs font-medium text-emerald-800">
            <span className="h-2 w-2 rounded-full bg-emerald-600" />
            About LUCID Tech
          </span>
          <h2 className="mt-6 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Building Trusted Healthcare Technology
          </h2>
          <p className="mt-4 text-sm text-slate-600 sm:text-base">
            LUCID Tech is a sister concern of M.N. Huda Construction Ltd, delivering comprehensive
            Hospital Management (HMS), Laboratory Information (LIS), and Queue Management (QMS)
            solutions trusted by healthcare institutions across Bangladesh.
          </p>
        </div>

        {/* Why Choose LUCID */}
        <div className="mb-16 sm:mb-20 border-t border-slate-200/60 pt-12 sm:pt-16">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Why Choose LUCID Tech
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              Trusted by healthcare institutions across Bangladesh for reliable, secure, and
              scalable technology solutions.
            </p>
          </div>

          <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_DATA.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="flex flex-col items-center text-center rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 mb-4"
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-sm font-bold leading-snug text-slate-900 sm:text-base">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-500 sm:text-sm">
                    {item.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>

        {/* Our Process */}
        <div className="mb-16 sm:mb-20 border-t border-slate-200/60 pt-12 sm:pt-16">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Our Process
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              A transparent, step-by-step journey from discovery to long-term support.
            </p>
          </div>

          <div className="relative mx-auto max-w-5xl">
            <div
              className="absolute left-1/2 top-0 -translate-x-1/2 h-full w-px bg-slate-200/50 hidden sm:block"
              aria-hidden="true"
            />
            <div className="grid gap-8 sm:gap-12 md:grid-cols-2 lg:grid-cols-4">
              {PROCESS_DATA.map((step) => {
                const Icon = step.icon;
                return (
                  <article key={step.step} className="relative">
                    <div className="flex items-center justify-center gap-2 mb-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-brand-600 bg-white text-brand-700 font-bold text-sm shadow-md">
                        {step.step}
                      </div>
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 shadow-sm"
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                    <h3 className="text-sm font-bold leading-snug text-slate-900 sm:text-base">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-500 sm:text-sm">
                      {step.desc}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        {/* Company Description & Introduction */}
        <div className="relative border-t border-slate-200/60 pt-16 sm:pt-20">
          <div className="grid gap-12 sm:gap-16 lg:grid-cols-2 lg:items-center">
            <div className="relative">
              <div className="absolute inset-0 rounded-2xl border border-emerald-200/40 bg-emerald-50/40 blur-[40px] pointer-events-none" />
              <div className="relative rounded-2xl border border-slate-200/80 bg-white shadow-lg overflow-hidden">
                <img
                  src={new URL('../../assets/images/lucid.png', import.meta.url).href}
                  alt="LUCID Tech"
                  className="w-full h-[400px] object-cover object-center sm:h-[520px]"
                />
              </div>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Our Mission
              </h2>
              <p className="text-sm text-slate-600 sm:text-base leading-relaxed">
                LUCID Tech empowers healthcare institutions across Bangladesh with integrated digital
                platforms that streamline clinical workflows, reduce patient waiting times, and improve
                diagnostic accuracy. From hospital management to laboratory automation and queue
                orchestration, we build technology that puts patient care first.
              </p>

              <h3 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                Who We Are
              </h3>
              <p className="text-sm text-slate-600 sm:text-base leading-relaxed">
                A sister concern of M.N. Huda Construction Ltd, LUCID Tech combines local engineering
                expertise with healthcare domain knowledge. Our team delivers on-site setup, staff
                training, and SLA-backed support so every deployment runs smoothly from day one.
              </p>

              <h3 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                What We Deliver
              </h3>
              <p className="text-sm text-slate-600 sm:text-base leading-relaxed">
                Comprehensive Hospital Management Systems (HMS), Laboratory Information Systems
                (LIS) with analyzer integration, and Queue Management Systems (QMS) trusted by
                government hospitals, diagnostic labs, and private clinics nationwide.
              </p>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-900/20 transition hover:bg-brand-700 hover:shadow-lg"
              >
                Contact Our Team
                <span className="text-xs">→</span>
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
