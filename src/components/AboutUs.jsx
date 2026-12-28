import {
  ShieldCheck,
  Zap,
  Users,
  Award,
  Search,
  Layers,
  Globe,
  CheckCircle2,
  Building2,
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowLeft,
  ArrowRight,
  Cpu,
  Hospital,
  Network,
  Headset,
} from 'lucide-react';
import lucidBrandImg from '../../assets/images/lucid.png';
import techTeamPhoto from '../../assets/images/tech_team/IMG_2916.jpg';
import mnHudaLogoImg from '../../assets/logos/images.png';
import lucidEngineeringLogoImg from '../../assets/logos/partners/lucid-engineering-solution.png';
import lucidHealthcareLogoImg from '../../assets/logos/partners/lucid-healthcare.png';
import { CONTACT_INFO, TEAM_DATA } from '../data/siteData';
import ParticleBackground from './ParticleBackground';
import Reveal from './Reveal';

const COMPANY_METRICS = [
  { value: '50+', label: 'Healthcare Partners' },
  { value: '25+', label: 'Hospital Deployments' },
  { value: '100+', label: 'Analyzers Integrated' },
  { value: '5+', label: 'Years Experience' },
];

const GROUP_ECOSYSTEM = [
  {
    name: 'M.N. Huda Construction Ltd',
    role: 'Parent / Sister Concern',
    logo: mnHudaLogoImg,
  },
  {
    name: 'Lucid Engineering Solution',
    role: 'Engineering & Heavy Equipment',
    logo: lucidEngineeringLogoImg,
  },
  {
    name: 'Lucid Health Care',
    role: 'Healthcare Operations',
    logo: lucidHealthcareLogoImg,
  },
];

const CORE_PILLARS = [
  {
    icon: Hospital,
    title: 'Healthcare Software Suite',
    desc: 'LUCIDCare HMS, LUCID LIS, and LUCID QMS built for outpatient, inpatient, billing, pharmacy, pathology, and browser DICOM PACS viewing.',
  },
  {
    icon: Cpu,
    title: 'Analyzer & Device Integration',
    desc: 'Direct two-way ASTM and HL7 interfacing across 100+ hematology, biochemistry, immunology, and clinical pathology analyzers.',
  },
  {
    icon: Network,
    title: 'Infrastructure & Security',
    desc: 'Structured LAN/WAN cabling, data centers, enterprise servers, IP-PABX, CCTV surveillance, and VAPT security hardening.',
  },
  {
    icon: Headset,
    title: 'Dedicated Local Support',
    desc: 'Dhaka-based engineering and deployment specialists providing on-site installation, staff training, and responsive maintenance.',
  },
];

const CERTIFICATIONS_SUMMARY = [
  {
    icon: ShieldCheck,
    code: 'ISO 27001',
    title: 'Information Security Management System',
  },
  {
    icon: CheckCircle2,
    code: 'ISO 9001',
    title: 'Quality Management System',
  },
  {
    icon: Award,
    code: 'VAPT Certified',
    title: 'Vulnerability Assessment & Penetration Testing',
  },
  {
    icon: Building2,
    code: 'BASIS & Chamber',
    title: 'Member of BASIS & Chamber of Commerce',
  },
];

const PROCESS_DATA = [
  {
    step: '01',
    icon: Search,
    title: 'Discovery',
    desc: 'We evaluate hospital workflows, departmental needs, and compliance goals to scope the right architecture.',
  },
  {
    step: '02',
    icon: Layers,
    title: 'Design & Integration',
    desc: 'Custom modules are configured alongside laboratory analyzer interfacing, networking, and security controls.',
  },
  {
    step: '03',
    icon: Globe,
    title: 'Deployment & Training',
    desc: 'On-site rollout, data migration, and hands-on training for doctors, nurses, lab technologists, and billing staff.',
  },
  {
    step: '04',
    icon: Zap,
    title: 'Ongoing Support',
    desc: 'Continuous monitoring, software updates, and dedicated support keep clinical operations running smoothly.',
  },
];

export default function AboutUs({ onNavigate, onRequestContact }) {
  return (
    <div
      id="about"
      className="animate-page-enter relative overflow-hidden bg-gradient-to-b from-[#F4F9F5] via-white to-[#F8FBF9] text-slate-900"
    >
      <ParticleBackground variant="light" />

      {/* 1. Hero Overview & Metrics */}
      <section className="relative z-10 pt-8 pb-14 sm:pt-12 sm:pb-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('home', '#top')}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 shadow-xs transition hover:border-emerald-200 hover:text-emerald-800 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Home
            </button>
          )}

          <Reveal className="mx-auto mt-6 max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-white px-3.5 py-1.5 text-xs font-semibold text-emerald-800 shadow-xs">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-600" />
              About LUCID Tech · A Sister Concern of M.N. Huda Construction Ltd
            </span>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.12]">
              Building Trusted{' '}
              <span className="text-brand-600">Healthcare Technology</span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              LUCID Tech is a Bangladesh-based healthcare software and IT infrastructure company
              headquartered in Kakrail, Dhaka. We deliver Hospital Management (HMS), Laboratory
              Information (LIS), Queue Management (QMS), and enterprise infrastructure trusted by
              leading hospitals and diagnostic centers nationwide.
            </p>
          </Reveal>

          {/* 4 Key Company Metrics */}
          <Reveal delay={100}>
            <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
              {COMPANY_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-emerald-100/90 bg-white/95 px-4 py-5 text-center shadow-sm shadow-emerald-950/5 transition hover:-translate-y-0.5 hover:border-emerald-300"
                >
                  <div className="font-display text-2xl font-extrabold text-brand-700 sm:text-3xl">
                    {metric.value}
                  </div>
                  <div className="mt-1 text-xs font-semibold text-slate-600">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Who We Are, Mission, Team Photo & Sister Group */}
      <section className="relative z-10 border-t border-emerald-950/5 bg-white/90 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Team Photo & Brand Lockup */}
            <Reveal className="lg:col-span-6">
              <div className="relative">
                <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-3 shadow-xl shadow-emerald-950/10">
                  <div className="relative overflow-hidden rounded-2xl bg-slate-900">
                    <img
                      src={techTeamPhoto}
                      alt="LUCID Tech Engineering and Deployment Team"
                      className="aspect-[4/3] w-full object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent"
                    />
                    <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-2 text-white">
                      <span className="text-xs font-semibold sm:text-sm">
                        LUCID Tech Engineering &amp; Deployment Team
                      </span>
                      <span className="rounded-full bg-emerald-600/90 px-2.5 py-0.5 text-[11px] font-semibold">
                        Nationwide Rollouts
                      </span>
                    </div>
                  </div>
                </div>

                {/* Floating Brand Card */}
                <div className="mt-4 flex items-center gap-3.5 rounded-2xl border border-emerald-100 bg-[#F4FBF7] p-3.5 shadow-sm sm:mx-6">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-emerald-100 bg-white p-1.5">
                    <img
                      src={lucidBrandImg}
                      alt="LUCID Tech — Your Business Partner"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-extrabold text-slate-900">
                      LUCID Tech — Your Business Partner
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600">
                      ISO 27001 &amp; ISO 9001 Certified · Member of BASIS
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right Story & Group Ecosystem */}
            <Reveal delay={120} className="space-y-6 lg:col-span-6">
              <div>
                <span className="text-xs font-bold tracking-wider text-emerald-700 uppercase">
                  Who We Are
                </span>
                <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  Engineering Digital Transformation for Healthcare
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                  As a sister concern of <strong>M.N. Huda Construction Ltd</strong>, LUCID Tech
                  bridges deep engineering discipline with real-world clinical workflows. Our
                  engineers work directly alongside hospital directors, pathologists, clinicians,
                  and IT teams to modernize operations from registration counters to diagnostic labs.
                </p>
              </div>

              <div className="rounded-2xl border border-emerald-100 bg-[#F7FBF8] p-5">
                <h3 className="text-sm font-extrabold text-emerald-900">Our Mission</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  To empower medical colleges, public hospitals, and diagnostic centers across
                  Bangladesh with unified software, automated analyzer interfacing, and dependable
                  network infrastructure that put patient care first.
                </p>
              </div>

              {/* Sister Concerns */}
              <div>
                <h3 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                  Group &amp; Sister Concerns
                </h3>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  {GROUP_ECOSYSTEM.map((org) => (
                    <div
                      key={org.name}
                      className="flex flex-col items-center rounded-xl border border-slate-200/80 bg-white p-3.5 text-center shadow-2xs transition hover:border-emerald-200 hover:shadow-sm"
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-50 p-1.5">
                        <img
                          src={org.logo}
                          alt={org.name}
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <p className="mt-2 text-xs font-bold leading-snug text-slate-900">
                        {org.name}
                      </p>
                      <p className="mt-0.5 text-[10px] font-medium text-emerald-700">
                        {org.role}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. What We Deliver (Core Pillars) */}
      <section className="relative z-10 border-t border-emerald-950/5 bg-[#F7FBF8]/90 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              What We Deliver
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              End-to-end digital platforms, instrument integration, and enterprise infrastructure.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 90} className="h-full">
                  <article className="group flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-brand-700 text-white shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-slate-900 group-hover:text-emerald-800">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                      {item.desc}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Certifications & Standards */}
      <section className="relative z-10 border-t border-emerald-950/5 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold tracking-wider text-emerald-700 uppercase">
                Verified Standards
              </span>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Certifications &amp; Memberships
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600">
                Government-approved certifications validating our commitment to information
                security, quality management, and national IT standards.
              </p>
            </div>

            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('certifications', '#certifications')}
                className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-5 py-2.5 text-xs font-bold text-emerald-800 transition hover:bg-brand-600 hover:text-white cursor-pointer sm:text-sm"
              >
                View All Certificates
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            )}
          </Reveal>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CERTIFICATIONS_SUMMARY.map((cert, idx) => {
              const Icon = cert.icon;
              return (
                <Reveal key={cert.code} delay={idx * 80} className="h-full">
                  <div
                    onClick={() => onNavigate?.('certifications', '#certifications')}
                    className="flex h-full items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-[#FAFDFB] p-5 shadow-2xs transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md cursor-pointer"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-sm font-extrabold text-slate-900">{cert.code}</div>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                        {cert.title}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Leadership Snapshot + Implementation Process */}
      <section className="relative z-10 border-t border-emerald-950/5 bg-[#F4F9F5]/80 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Executive Leadership
            </h2>
            <p className="mt-2.5 text-sm text-slate-600 sm:text-base">
              Guided by experienced leaders in construction, healthcare management, and software
              engineering.
            </p>
          </Reveal>

          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM_DATA.map((member, idx) => (
              <Reveal key={member.name} delay={idx * 80} className="h-full">
                <article className="flex h-full flex-col items-center rounded-2xl border border-slate-200/80 bg-white px-5 py-6 text-center shadow-xs transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-md">
                  <div className="h-20 w-20 overflow-hidden rounded-full ring-2 ring-emerald-100">
                    <img
                      src={member.photo}
                      alt={member.name}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <h3 className="mt-4 text-sm font-bold text-slate-900 sm:text-base">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-emerald-700">{member.role}</p>
                </article>
              </Reveal>
            ))}
          </div>

          {/* 4-Step Implementation Process */}
          <div className="mt-16 border-t border-emerald-950/5 pt-14">
            <Reveal className="mx-auto max-w-2xl text-center">
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                How We Deliver
              </h2>
              <p className="mt-2.5 text-sm text-slate-600 sm:text-base">
                A structured journey from hospital assessment to long-term clinical support.
              </p>
            </Reveal>

            <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_DATA.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <Reveal key={step.step} delay={idx * 90} className="h-full">
                    <article className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md">
                      <div className="flex items-center justify-between">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/70">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="font-display text-xl font-extrabold text-emerald-700/35">
                          {step.step}
                        </span>
                      </div>
                      <h3 className="mt-4 text-base font-bold text-slate-900">{step.title}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                        {step.desc}
                      </p>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* 6. Corporate Headquarters Summary Banner */}
          <Reveal delay={150}>
            <div className="mt-14 rounded-3xl border border-emerald-200/80 bg-gradient-to-r from-[#0B2E1E] via-[#0F3B27] to-[#0B2E1E] p-7 text-white shadow-xl sm:p-10">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                    <Building2 className="h-3.5 w-3.5" />
                    Dhaka Headquarters
                  </span>
                  <h3 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
                    Visit or Partner with LUCID Tech
                  </h3>
                  <div className="mt-4 space-y-2 text-xs text-emerald-100/90 sm:text-sm">
                    <p className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{CONTACT_INFO.address}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Phone className="h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{CONTACT_INFO.phones.join(' · ')}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Mail className="h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{CONTACT_INFO.email}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Clock className="h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{CONTACT_INFO.hours}</span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
                  {onNavigate && (
                    <button
                      type="button"
                      onClick={() => onNavigate('home', '#solutions')}
                      className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-emerald-900 shadow-sm transition hover:bg-emerald-50 cursor-pointer"
                    >
                      Explore Solutions
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      onRequestContact?.('Company Partnership & Product Inquiry')
                    }
                    className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-emerald-300 cursor-pointer"
                  >
                    Contact Our Team
                    <Users className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
