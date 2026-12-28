import { useState } from 'react';
import {
  Code2,
  Globe,
  Video,
  Network,
  Server,
  KeyRound,
  ShieldAlert,
  Database,
  Cpu,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Search,
  Compass,
  PenTool,
  ClipboardCheck,
  Rocket,
  Headset,
  Users,
  Award,
  Clock,
  Sparkles,
} from 'lucide-react';
import logoImg from '../../assets/logos/logo.png';
import ParticleBackground from './ParticleBackground';

const CATEGORIES = [
  'All Services',
  'Software & Web',
  'Network & Infrastructure',
  'Security & Automation',
];

const SERVICE_CATEGORIES = [
  {
    title: 'Custom Software Development',
    category: 'Software & Web',
    icon: Code2,
    gradient: 'from-emerald-600 to-teal-700',
    tint: 'bg-emerald-50 text-emerald-700 ring-emerald-200/80',
    subtitle: 'ERP & MIS systems for hospitals, schools, and enterprises',
    items: [
      'ERP & MIS systems for hospitals, schools, and factories',
      'EHR/EMR and diagnostics management systems',
      'Web-based portals with real-time analytics',
    ],
  },
  {
    title: 'Web Design & Development',
    category: 'Software & Web',
    icon: Globe,
    gradient: 'from-teal-600 to-cyan-700',
    tint: 'bg-teal-50 text-teal-700 ring-teal-200/80',
    subtitle: 'Responsive web platforms, portals, and digital storefronts',
    items: [
      'Responsive web design and modern UI development',
      'E-commerce platforms and online patient portals',
      'Content Management Systems (CMS)',
    ],
  },
  {
    title: 'Software Licensing',
    category: 'Software & Web',
    icon: KeyRound,
    gradient: 'from-sky-600 to-blue-700',
    tint: 'bg-sky-50 text-sky-700 ring-sky-200/80',
    subtitle: 'Genuine enterprise productivity and security software',
    items: [
      'Microsoft 365 and Windows Server licensing',
      'Adobe Creative Cloud and enterprise suites',
      'Endpoint antivirus and security software licenses',
    ],
  },
  {
    title: 'Networking & Infrastructure',
    category: 'Network & Infrastructure',
    icon: Network,
    gradient: 'from-emerald-700 to-green-800',
    tint: 'bg-emerald-50 text-emerald-700 ring-emerald-200/80',
    subtitle: 'High-availability LAN/WAN and fiber backbone architecture',
    items: [
      'LAN/WAN setup, VLANs, and core switching',
      'Structured fiber and Cat6A cabling design',
      'Enterprise router, switch, and firewall deployment',
    ],
  },
  {
    title: 'Server Solutions',
    category: 'Network & Infrastructure',
    icon: Server,
    gradient: 'from-slate-700 to-slate-900',
    tint: 'bg-slate-100 text-slate-700 ring-slate-200',
    subtitle: 'On-premise rack servers, virtualization, and cloud setup',
    items: [
      'Server procurement and enterprise rack assembly',
      'Virtualization with VMware ESXi and Hyper-V',
      'Cloud server migration, backup, and management',
    ],
  },
  {
    title: 'Data Center Services',
    category: 'Network & Infrastructure',
    icon: Database,
    gradient: 'from-indigo-600 to-slate-800',
    tint: 'bg-indigo-50 text-indigo-700 ring-indigo-200/80',
    subtitle: 'End-to-end server room design, power, and cooling',
    items: [
      'Custom server room design and raised-floor build',
      'Precision cooling, UPS, and redundant power setup',
      'Co-location services and uptime monitoring',
    ],
  },
  {
    title: 'CCTV, PABX & IP Phone Solutions',
    category: 'Security & Automation',
    icon: Video,
    gradient: 'from-emerald-600 to-slate-800',
    tint: 'bg-emerald-50 text-emerald-700 ring-emerald-200/80',
    subtitle: 'HD surveillance and unified hospital voice communication',
    items: [
      'IP CCTV surveillance installation and central monitoring',
      'PABX/IP-PBX setup for hospitals, offices, and campuses',
      'VoIP and IP Phone integration with call recording',
    ],
  },
  {
    title: 'IT Security Solutions',
    category: 'Security & Automation',
    icon: ShieldAlert,
    gradient: 'from-rose-600 to-slate-800',
    tint: 'bg-rose-50 text-rose-700 ring-rose-200/80',
    subtitle: 'VAPT auditing, perimeter defense, and access control',
    items: [
      'Penetration testing and vulnerability assessment (VAPT)',
      'Next-gen firewall setup and intrusion prevention',
      'Identity & Access Management (IAM) controls',
    ],
  },
  {
    title: 'Smart Vending Solutions',
    category: 'Security & Automation',
    icon: Cpu,
    gradient: 'from-amber-600 to-orange-700',
    tint: 'bg-amber-50 text-amber-700 ring-amber-200/80',
    subtitle: 'Automated IoT dispensing systems for facilities and clinics',
    items: [
      'IoT-enabled smart vending for snacks and beverages',
      'Medical supply dispensers for hospitals and wards',
      'PPE and safety equipment automated vending',
    ],
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    icon: Search,
    title: 'Discovery & Analysis',
    desc: 'We start by understanding your facility workflows, challenges, and technical goals.',
  },
  {
    step: '02',
    icon: Compass,
    title: 'Planning & Strategy',
    desc: 'We map architecture, hardware sizing, timelines, and clear deployment milestones.',
  },
  {
    step: '03',
    icon: PenTool,
    title: 'Design & Development',
    desc: 'Our engineers build and configure tailored software and infrastructure stacks.',
  },
  {
    step: '04',
    icon: ClipboardCheck,
    title: 'Testing & Quality Assurance',
    desc: 'Thorough load, security, and clinical workflow testing ensures zero-error launch.',
  },
  {
    step: '05',
    icon: Rocket,
    title: 'Deployment & Launch',
    desc: 'Smooth on-site rollout and staff training with minimal operational disruption.',
  },
  {
    step: '06',
    icon: Headset,
    title: 'Support & Maintenance',
    desc: 'Dedicated ongoing technical support, updates, and preventive monitoring.',
  },
];

const WHY_CHOOSE_DATA = [
  {
    title: 'Expert Team',
    icon: Users,
    desc: 'Experienced engineers with proven deployments across leading hospitals and enterprises.',
  },
  {
    title: 'Quality Assurance',
    icon: Award,
    desc: 'ISO-aligned testing and quality control processes ensure dependable deliverables.',
  },
  {
    title: 'Timely Delivery',
    icon: Clock,
    desc: 'Structured project execution that respects milestones and goes live on schedule.',
  },
  {
    title: 'Ongoing Support',
    icon: Headset,
    desc: 'Responsive post-launch maintenance, training, and critical troubleshooting.',
  },
];

export default function ServicesPage({ onBackHome, onRequestQuote }) {
  const [selectedCategory, setSelectedCategory] = useState('All Services');

  const filteredServices =
    selectedCategory === 'All Services'
      ? SERVICE_CATEGORIES
      : SERVICE_CATEGORIES.filter((item) => item.category === selectedCategory);

  return (
    <div className="animate-page-enter relative overflow-hidden bg-gradient-to-b from-[#F4F9F5] via-[#F7FBF8] to-white text-slate-900">
      <ParticleBackground variant="light" />

      {/* Top Hero Header */}
      <section className="relative z-10 pt-8 pb-12 sm:pt-12 sm:pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {onBackHome && (
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 shadow-xs transition hover:border-emerald-200 hover:text-emerald-800 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Home
            </button>
          )}

          <div className="mx-auto mt-6 max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-white px-3.5 py-1.5 text-xs font-semibold text-emerald-800 shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
              Complete Service Portfolio
            </span>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Comprehensive{' '}
              <span className="text-brand-600">Technology Solutions</span>
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              From custom healthcare software development to complete networking, data center,
              and physical security infrastructure across Bangladesh.
            </p>

            {/* Category Filter Tabs */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm cursor-pointer ${
                      isActive
                        ? 'bg-brand-700 text-white shadow-sm'
                        : 'border border-slate-200/90 bg-white text-slate-600 hover:border-emerald-200 hover:text-emerald-800'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3-Column Services Grid */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((svc, idx) => {
              const Icon = svc.icon;
              return (
                <article
                  key={svc.title}
                  style={{ animationDelay: `${idx * 55}ms` }}
                  onClick={() => onRequestQuote?.(`Service Inquiry: ${svc.title}`)}
                  className="animate-card-in group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-950/10 cursor-pointer"
                >
                  {/* Top accent bar */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${svc.gradient}`}
                  />

                  {/* Subtle corner watermark logo icon */}
                  <Icon
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-4 -bottom-4 h-28 w-28 text-slate-900/[0.03] transition-transform duration-300 group-hover:scale-110 group-hover:text-emerald-700/[0.06]"
                  />

                  <div className="relative z-10">
                    {/* Icon + Category Pill */}
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br ${svc.gradient} text-white shadow-md shadow-emerald-950/10 ring-4 ring-white transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-2`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>

                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ${svc.tint}`}
                      >
                        {svc.category}
                      </span>
                    </div>

                    <h2 className="mt-5 text-lg font-extrabold leading-snug text-slate-900 transition-colors group-hover:text-emerald-800">
                      {svc.title}
                    </h2>
                    <p className="mt-1.5 text-xs font-medium leading-relaxed text-slate-500">
                      {svc.subtitle}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4">
                      {svc.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-600 sm:text-[13px]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative z-10 mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-semibold text-emerald-700">
                    <span>Request Consultation</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 transition-all duration-300 group-hover:bg-brand-600 group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Process (3x2 Balanced Grid) */}
      <section className="relative z-10 border-t border-emerald-950/5 bg-[#F8FBF9]/90 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full border border-emerald-200 bg-white px-3 py-1 text-[11px] font-semibold tracking-wider text-emerald-800 uppercase">
              Delivery Workflow
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Our Process
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              A proven methodology ensuring reliable deployment from planning to 24/7 support.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROCESS_STEPS.map((item) => {
              const StepIcon = item.icon;
              return (
                <article
                  key={item.step}
                  className="group relative rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/70 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                      <StepIcon className="h-5 w-5" />
                    </div>
                    <span className="font-display text-2xl font-extrabold text-emerald-700/25 transition-colors group-hover:text-emerald-700/50">
                      {item.step}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                    {item.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose LUCID + Bottom CTA */}
      <section className="relative z-10 border-t border-emerald-950/5 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Why Choose LUCID Tech
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              Built for mission-critical healthcare and enterprise reliability.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_DATA.map((item) => {
              const ItemIcon = item.icon;
              return (
                <article
                  key={item.title}
                  className="flex flex-col items-center rounded-2xl border border-slate-200/80 bg-[#FAFDFB] p-6 text-center shadow-xs transition hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-700 text-white shadow-sm">
                    <ItemIcon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                    {item.desc}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Bottom Brand CTA Banner */}
          <div className="mt-14 flex flex-col items-center justify-between gap-6 rounded-3xl border border-emerald-200/80 bg-gradient-to-r from-emerald-50 via-[#F4FBF7] to-emerald-50 px-6 py-8 text-center shadow-sm sm:flex-row sm:px-10 sm:text-left">
            <div className="flex flex-col items-center gap-4 sm:flex-row">
              <div className="rounded-2xl border border-emerald-100 bg-white px-3.5 py-2 shadow-xs">
                <img src={logoImg} alt="LUCID Tech" className="h-8 w-auto object-contain" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-slate-900 sm:text-xl">
                  Ready to upgrade your IT infrastructure?
                </h3>
                <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                  Get a tailored consultation and project quote from our engineering team.
                </p>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onRequestQuote?.('Service Portfolio Consultation')}
                className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-900/10 transition hover:bg-brand-700 cursor-pointer"
              >
                Request Quote
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="https://wa.me/8801894839309"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-300 bg-white px-5 py-2.5 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-50"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
