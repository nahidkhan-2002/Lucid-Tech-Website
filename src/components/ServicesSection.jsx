import {
  Code2,
  Network,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { SERVICES_DATA } from '../data/siteData';

const ICON_MAP = {
  Code2,
  Network,
  ShieldCheck,
};

const ACCENT_STYLES = {
  emerald: {
    iconBox: 'bg-emerald-700 text-white',
    check: 'text-emerald-600',
  },
  teal: {
    iconBox: 'bg-teal-700 text-white',
    check: 'text-teal-600',
  },
  slate: {
    iconBox: 'bg-slate-800 text-white',
    check: 'text-slate-700',
  },
};

export default function ServicesSection({ onSelectService, onViewAllServices }) {
  return (
    <section id="services" className="relative z-10 bg-slate-50/45 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Our Services
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Comprehensive technology solutions tailored for modern healthcare and digital
            enterprises
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {SERVICES_DATA.map((service) => {
            const Icon = ICON_MAP[service.iconName] || Code2;
            const style = ACCENT_STYLES[service.accent] || ACCENT_STYLES.emerald;

            return (
              <article
                key={service.id}
                onClick={() => onSelectService?.(service)}
                className="group flex flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md cursor-pointer"
              >
                <div className="flex items-start gap-3.5">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl shadow-xs ${style.iconBox}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold leading-snug text-slate-900 group-hover:text-emerald-800">
                      {service.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-slate-500">
                      {service.subtitle}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4">
                  {service.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-xs text-slate-600 sm:text-[13px]">
                      <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${style.check}`} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        {/* Bottom CTA Banner */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white px-6 py-5 shadow-xs sm:flex-row sm:items-center">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Explore Our Complete Service Portfolio
            </h3>
            <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
              Discover our full range of tailored software, network &amp; security solutions for
              healthcare institutions.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onViewAllServices?.()}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-brand-700 sm:text-sm cursor-pointer"
          >
            View All Services
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
