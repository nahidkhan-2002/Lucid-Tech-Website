import {
  Code2,
  Layout,
  Video,
  Wifi,
  Server,
  Key,
  ShieldAlert,
  ShieldCheck,
  Building2,
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';

const SERVICE_CATEGORIES = [
  {
    title: 'Custom Software Development',
    icon: Code2,
    subtitle: 'ERP & MIS systems for hospitals, schools, factories',
    items: [
      'ERP & MIS systems for hospitals, schools, factories',
      'EHR/EMR and diagnostics management systems',
      'Web-based portals with real-time analytics',
    ],
  },
  {
    title: 'CCTV, PABX & IP Phone Solutions',
    icon: Video,
    subtitle: 'Installation & maintenance of CCTV surveillance systems',
    items: [
      'Installation & maintenance of CCTV surveillance systems',
      'PABX/IPPBX setup for offices, schools, and enterprises',
      'VoIP, IP Phone integration with call recording & monitoring',
    ],
  },
  {
    title: 'Web Design & Development',
    icon: Layout,
    subtitle: 'Responsive web design and development',
    items: [
      'Responsive web design and development',
      'E-commerce platforms and online stores',
      'Content Management Systems (CMS)',
    ],
  },
  {
    title: 'Networking & Infrastructure',
    icon: Wifi,
    subtitle: 'LAN/WAN setup and configuration',
    items: [
      'LAN/WAN setup and configuration',
      'Structured cabling and network design',
      'Router, switch, and firewall installation',
    ],
  },
  {
    title: 'Server Solutions',
    icon: Server,
    subtitle: 'Server procurement and hardware setup',
    items: [
      'Server procurement and hardware setup',
      'Virtualization with VMware and Hyper-V',
      'Cloud server migration and management',
    ],
  },
  {
    title: 'Software Licensing',
    icon: Key,
    subtitle: 'Microsoft Office 365 and Windows licenses',
    items: [
      'Microsoft Office 365 and Windows licenses',
      'Adobe Creative Suite and enterprise licenses',
      'Antivirus and security software licensing',
    ],
  },
  {
    title: 'IT Security Solutions',
    icon: ShieldAlert,
    subtitle: 'Penetration testing and vulnerability assessment',
    items: [
      'Penetration testing and vulnerability assessment',
      'Firewall setup and configuration',
      'Identity & Access Management (IAM)',
    ],
  },
  {
    title: 'Data Center Services',
    icon: Building2,
    subtitle: 'Custom server room design and build',
    items: [
      'Custom server room design and build',
      'Power and cooling system implementation',
      'Co-location services and hosting',
    ],
  },
  {
    title: 'Smart Vending Solutions',
    icon: Sparkles,
    subtitle: 'IoT-enabled vending machines for snacks and beverages',
    items: [
      'IoT-enabled vending machines for snacks and beverages',
      'Medical supply dispensers for hospitals',
      'PPE and safety equipment vending',
    ],
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery & Analysis',
    desc: 'We start by understanding your business needs, challenges, and objectives through detailed consultation.',
  },
  {
    step: '02',
    title: 'Planning & Strategy',
    desc: 'Our team creates a comprehensive project plan with timelines, milestones, and resource allocation.',
  },
  {
    step: '03',
    title: 'Design & Development',
    desc: 'We design and develop your solution using industry best practices and cutting-edge technologies.',
  },
  {
    step: '04',
    title: 'Testing & Quality Assurance',
    desc: 'Rigorous testing ensures your solution meets all requirements and performs flawlessly.',
  },
  {
    step: '05',
    title: 'Deployment & Launch',
    desc: 'Smooth deployment with minimal disruption to your business operations.',
  },
  {
    step: '06',
    title: 'Support & Maintenance',
    desc: 'Ongoing support and maintenance to ensure optimal performance and continuous improvement.',
  },
];

const WHY_CHOOSE_DATA = [
  {
    title: 'Expert Team',
    desc: 'Experienced professionals with proven track records in their respective fields',
  },
  {
    title: 'Quality Assurance',
    desc: 'Rigorous testing and quality control processes ensure exceptional deliverables',
  },
  {
    title: 'Timely Delivery',
    desc: 'We respect deadlines and deliver projects on time, every time',
  },
  {
    title: 'Ongoing Support',
    desc: 'Comprehensive post-launch support and maintenance services',
  },
];

export default function ServicesPage() {
  return (
    <section id="services-page" className="relative bg-white text-slate-900 pt-14 pb-20 sm:pt-20 sm:pb-24 overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

        {/* Header / Hero */}
        <div className="mx-auto max-w-2xl text-center mb-16 sm:mb-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50 px-3.5 py-1.5 text-xs font-medium text-emerald-800">
            <Code2 className="h-3 w-3 text-emerald-600" />
            What We Do
          </span>
          <h2 className="mt-6 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Comprehensive Technology Solutions
          </h2>
          <p className="mt-4 text-sm text-slate-600 sm:text-base leading-relaxed">
            From custom software development to complete IT infrastructure, we deliver end-to-end
            solutions that drive digital transformation and business growth.
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <a
              href="https://wa.me/8801894839309"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-900/10 transition hover:bg-brand-700"
            >
              Get Quote
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Our Services Intro */}
        <div className="mb-14 sm:mb-18 text-center">
          <h3 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
            Our Services
          </h3>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Comprehensive technology solutions interconnected to power your digital ecosystem
          </p>
        </div>

        {/* 3-Column Services Grid */}
        <div className="grid gap-6 sm:gap-8 md:grid-cols-3 mb-16 sm:mb-20">
          {SERVICE_CATEGORIES.map((svc) => {
            const Icon = svc.icon;
            return (
              <article
                key={svc.title}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-slate-200/70 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-300/80 hover:shadow-xl hover:shadow-emerald-900/10 cursor-pointer"
              >
                {/* Gradient header with icon */}
                <div className="relative h-24 overflow-hidden bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-700">
                  {/* Subtle grid pattern overlay */}
                  <div
                    className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage:
                        'linear-gradient(rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.35) 1px, transparent 1px)',
                      backgroundSize: '18px 18px',
                    }}
                  />
                  {/* Icon badge */}
                  <div className="relative z-10 flex items-center justify-center -mb-6 h-16 w-16 rounded-2xl bg-white/95 text-emerald-700 shadow-lg shadow-emerald-950/10 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <Icon className="h-8 w-8" />
                  </div>
                  {/* Hover arrow */}
                  <div className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-all duration-300 opacity-0 group-hover:opacity-100 group-hover:bg-white/30 group-hover:translate-x-1 group-hover:-translate-y-1">
                    <ArrowUpRight className="h-5 w-5" />
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="text-base font-bold leading-snug text-slate-900 sm:text-lg transition-colors group-hover:text-emerald-800">
                    {svc.title}
                  </h3>
                  <p className="mt-1.5 text-[11px] font-medium text-emerald-700 sm:text-xs">
                    {svc.subtitle}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                    {svc.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        {/* Our Process */}
        <div className="relative mb-16 sm:mb-20 border-t border-slate-200/60 pt-12 sm:pt-16">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Our Process
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              A proven methodology that ensures successful project delivery and exceptional results.
            </p>
          </div>

          <div className="relative mx-auto max-w-5xl">
            <div
              className="absolute left-1/2 top-0 -translate-x-1/2 h-full w-px bg-slate-200/50 hidden sm:block"
              aria-hidden="true"
            />
            <div className="grid gap-8 sm:gap-12 md:grid-cols-3 lg:grid-cols-6">
              {PROCESS_STEPS.map((step) => (
                <article key={step.step} className="relative">
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-brand-600 bg-white text-brand-700 font-bold text-sm shadow-md">
                      {step.step}
                    </div>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 shadow-sm">
                      <ArrowRight className="h-5 w-5" />
                    </div>
                  </div>
                  <h3 className="text-sm font-bold leading-snug text-slate-900 sm:text-base">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-500 sm:text-sm">
                    {step.desc}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Why Choose LUCID */}
        <div className="border-t border-slate-200/60 pt-16 sm:pt-20">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Why Choose LUCID
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              What sets us apart in delivering exceptional technology solutions
            </p>
          </div>

          <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_DATA.map((item) => {
              return (
                <article
                  key={item.title}
                  className="flex flex-col items-center text-center rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 mb-4"
                  >
                    <ShieldCheck className="h-6 w-6" />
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

          {/* Bottom CTA */}
          <div className="mt-16 sm:mt-20 rounded-3xl border border-emerald-200 bg-emerald-50 px-6 py-8 sm:px-8 sm:py-12 text-center">
            <h3 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
              Ready to transform your IT infrastructure?
            </h3>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              Get a free quote and consultation from our expert team today.
            </p>
            <div className="mt-6 flex items-center justify-center gap-4">
              <a
                href="https://wa.me/8801894839309"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-900/10 transition hover:bg-brand-700"
              >
                Get Quote
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
