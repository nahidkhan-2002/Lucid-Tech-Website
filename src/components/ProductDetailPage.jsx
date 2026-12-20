import {
  ArrowLeft,
  CheckCircle2,
  MessageSquare,
  FlaskConical,
  Hospital,
  MonitorPlay,
  QrCode,
  UserCheck,
  Droplets,
  Cable,
  CalendarCheck,
  Receipt,
  BedDouble,
  Stethoscope,
  Pill,
  FileText,
  Activity,
  Tv,
  Volume2,
  Clock,
  Ticket,
  BarChart3,
} from 'lucide-react';
import { PRODUCT_PAGES, SOLUTIONS_DATA } from '../data/siteData';
import ParticleBackground from './ParticleBackground';

const ICON_MAP = {
  FlaskConical,
  Hospital,
  MonitorPlay,
  QrCode,
  UserCheck,
  Droplets,
  Cable,
  CalendarCheck,
  Receipt,
  BedDouble,
  Stethoscope,
  Pill,
  FileText,
  Activity,
  Tv,
  Volume2,
  Clock,
  Ticket,
  BarChart3,
};

const THEME_CLASSES = {
  emerald: {
    badgeBg: 'border-emerald-200 bg-white text-emerald-800',
    badgeIcon: 'text-emerald-700',
    tagline: 'text-emerald-700',
    statBox: 'bg-emerald-50 text-emerald-700',
    cta: 'bg-brand-700 hover:bg-brand-800',
    moduleIcon: 'bg-brand-700',
    pillActive: 'bg-brand-700 text-white shadow-sm',
  },
  teal: {
    badgeBg: 'border-teal-200 bg-white text-teal-800',
    badgeIcon: 'text-teal-700',
    tagline: 'text-teal-700',
    statBox: 'bg-teal-50 text-teal-700',
    cta: 'bg-brand-700 hover:bg-brand-800',
    moduleIcon: 'bg-teal-700',
    pillActive: 'bg-teal-700 text-white shadow-sm',
  },
  slate: {
    badgeBg: 'border-slate-200 bg-white text-slate-800',
    badgeIcon: 'text-slate-700',
    tagline: 'text-slate-700',
    statBox: 'bg-slate-100 text-slate-700',
    cta: 'bg-brand-700 hover:bg-brand-800',
    moduleIcon: 'bg-slate-800',
    pillActive: 'bg-slate-800 text-white shadow-sm',
  },
};

export default function ProductDetailPage({
  productId,
  onSelectProduct,
  onBackHome,
  onContactSales,
}) {
  const product = PRODUCT_PAGES[productId] || PRODUCT_PAGES.lis;
  const theme = THEME_CLASSES[product.accent] || THEME_CLASSES.emerald;
  const BadgeIcon = ICON_MAP[product.badgeIcon] || FlaskConical;

  return (
    <div key={product.id} className="animate-page-enter relative overflow-hidden bg-[#F4F9F5]">
      <ParticleBackground variant="light" />

      {/* Top Split Product Hero */}
      <section className="relative z-10 pt-8 pb-14 sm:pt-10 sm:pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Top Navigation Row: Back + Product Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 shadow-xs transition hover:border-emerald-200 hover:text-emerald-800 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Home
            </button>

            <div className="flex flex-wrap items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/90 p-1 shadow-xs">
              {SOLUTIONS_DATA.map((sol) => {
                const isSelected = sol.id === product.id;
                return (
                  <button
                    key={sol.id}
                    type="button"
                    onClick={() => onSelectProduct(sol.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      isSelected
                        ? theme.pillActive
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    {sol.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main 2-Column Content */}
          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
            {/* Left Info Column */}
            <div className="lg:col-span-6">
              <div
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold shadow-xs ${theme.badgeBg}`}
              >
                <BadgeIcon className={`h-3.5 w-3.5 ${theme.badgeIcon}`} />
                <span>{product.categoryLabel}</span>
              </div>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                {product.name}
              </h1>

              <p className={`mt-2 text-base font-bold sm:text-lg ${theme.tagline}`}>
                {product.tagline}
              </p>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                {product.description}
              </p>

              {/* Two KPI Cards */}
              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {product.stats.map((stat) => {
                  const StatIcon = ICON_MAP[stat.icon] || FlaskConical;
                  return (
                    <div
                      key={stat.label}
                      className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white px-4 py-4 shadow-xs"
                    >
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${theme.statBox}`}
                      >
                        <StatIcon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="font-display text-xl font-extrabold text-slate-900">
                          {stat.value}
                        </div>
                        <div className="text-xs font-medium text-slate-500">
                          {stat.label}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onContactSales(`Sales Inquiry: ${product.name}`)}
                  className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-950/10 transition cursor-pointer ${theme.cta}`}
                >
                  <span>Contact Sales</span>
                  <MessageSquare className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Right Framed Visual Card */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-3.5 shadow-xl shadow-emerald-950/5">
                <div
                  className={`overflow-hidden rounded-2xl ${
                    product.imageFit === 'contain' ? 'bg-white' : 'bg-slate-900'
                  }`}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className={`w-full transition-transform duration-500 hover:scale-[1.02] ${
                      product.imageFit === 'contain'
                        ? 'max-h-[460px] object-contain'
                        : 'aspect-[16/10] object-cover object-center'
                    }`}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-around gap-3 px-2 pt-4 pb-1 text-xs font-medium text-slate-700">
                  {product.highlightsBar.map((item) => (
                    <div key={item} className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Modules Grid Section */}
      <section className="relative z-10 border-t border-emerald-950/5 bg-[#F8FBF9]/85 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {product.modulesHeading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {product.modulesSubheading}
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {product.modules.map((mod, idx) => {
              const ModIcon = ICON_MAP[mod.icon] || FlaskConical;
              return (
                <article
                  key={mod.title}
                  style={{ animationDelay: `${idx * 65}ms` }}
                  className="animate-card-in group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg"
                >
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-xs transition-transform duration-300 group-hover:scale-105 ${theme.moduleIcon}`}
                  >
                    <ModIcon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-4 text-base font-bold text-slate-900 group-hover:text-emerald-800">
                    {mod.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                    {mod.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
