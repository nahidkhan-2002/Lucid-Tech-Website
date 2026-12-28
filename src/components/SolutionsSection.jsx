import {
  Hospital,
  FlaskConical,
  MonitorPlay,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { SOLUTIONS_DATA, PRODUCT_PAGES } from '../data/siteData';
import Reveal from './Reveal';

const ICON_MAP = {
  Hospital,
  FlaskConical,
  MonitorPlay,
};

const CARD_THEMES = {
  emerald: {
    topBar: 'from-emerald-500 via-brand-600 to-teal-600',
    iconBg: 'from-emerald-600 to-brand-700',
    glow: 'group-hover:border-emerald-300 group-hover:shadow-emerald-950/12',
    subtitle: 'text-emerald-700',
    check: 'text-emerald-600',
    btn: 'bg-gradient-to-r from-brand-700 to-emerald-600 hover:from-brand-800 hover:to-emerald-700',
    tag: 'bg-emerald-950/80 text-emerald-200 border-emerald-400/30',
  },
  teal: {
    topBar: 'from-teal-500 via-teal-600 to-cyan-600',
    iconBg: 'from-teal-600 to-cyan-700',
    glow: 'group-hover:border-teal-300 group-hover:shadow-teal-950/12',
    subtitle: 'text-teal-700',
    check: 'text-teal-600',
    btn: 'bg-gradient-to-r from-teal-700 to-cyan-700 hover:from-teal-800 hover:to-cyan-800',
    tag: 'bg-teal-950/80 text-teal-200 border-teal-400/30',
  },
  slate: {
    topBar: 'from-slate-700 via-slate-800 to-emerald-700',
    iconBg: 'from-slate-700 to-slate-900',
    glow: 'group-hover:border-emerald-300 group-hover:shadow-slate-950/12',
    subtitle: 'text-slate-700',
    check: 'text-slate-700',
    btn: 'bg-gradient-to-r from-slate-800 to-slate-700 hover:from-slate-900 hover:to-slate-800',
    tag: 'bg-slate-900/80 text-slate-200 border-white/20',
  },
};

const PREVIEW_TAGS = {
  hms: '100+ Analyzers · DICOM PACS',
  lis: 'ASTM / HL7 Analyzer Sync',
  qms: 'Smart Token & Display Flow',
};

export default function SolutionsSection({ onSelectSolution }) {
  return (
    <section id="solutions" className="relative z-10 bg-white/55 py-16 sm:py-22">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50/90 px-3.5 py-1 text-xs font-semibold text-emerald-800 shadow-2xs">
            <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
            Core Healthcare Platforms
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Healthcare Solutions
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Leading Hospital Management System (HMS), Clinical Laboratory Information System
            (LIS), and Queue Management System (QMS) built for Bangladeshi hospitals &amp;
            diagnostic centers.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-7 lg:grid-cols-3">
          {SOLUTIONS_DATA.map((solution, idx) => {
            const Icon = ICON_MAP[solution.iconName] || Hospital;
            const theme = CARD_THEMES[solution.accent] || CARD_THEMES.emerald;
            const previewImg = PRODUCT_PAGES[solution.id]?.image || solution.image;

            return (
              <Reveal key={solution.id} delay={idx * 110} className="h-full">
                <article
                  onClick={() => onSelectSolution(solution.id)}
                  className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl cursor-pointer ${theme.glow}`}
                >
                  {/* Top gradient ribbon */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${theme.topBar}`}
                  />

                  {/* Subtle corner watermark icon */}
                  <Icon
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-5 -bottom-5 h-32 w-32 text-slate-900/[0.025] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:text-emerald-700/[0.05]"
                  />

                  <div className="relative z-10">
                    {/* Top icon + pill badge */}
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md ring-4 ring-white transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3 ${theme.iconBg}`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold ${solution.badgeStyle}`}
                      >
                        {solution.id === 'hms' && (
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-600" />
                        )}
                        {solution.badge}
                      </span>
                    </div>

                    {/* Product Title & Subtitle */}
                    <h3 className="mt-5 text-xl font-extrabold text-slate-900 transition-colors group-hover:text-emerald-900">
                      {solution.name}
                    </h3>
                    <p className={`mt-1 text-xs font-semibold ${theme.subtitle}`}>
                      {solution.subtitle}
                    </p>

                    {/* Live Interface Preview Card */}
                    {previewImg && (
                      <div className="relative mt-4 overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-950">
                        <img
                          src={previewImg}
                          alt={solution.name}
                          className={`aspect-[16/9] w-full transition-transform duration-500 group-hover:scale-[1.05] ${
                            solution.id === 'hms'
                              ? 'object-cover object-top'
                              : 'object-cover object-center'
                          }`}
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent"
                        />
                        <span
                          className={`absolute bottom-2.5 left-2.5 inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-semibold backdrop-blur-sm ${theme.tag}`}
                        >
                          {PREVIEW_TAGS[solution.id]}
                        </span>
                      </div>
                    )}

                    <p className="mt-4 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                      {solution.description}
                    </p>

                    {/* Feature list */}
                    <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                      {solution.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-xs text-slate-700 transition-transform duration-200 group-hover:translate-x-0.5 sm:text-[13px]"
                        >
                          <CheckCircle2
                            className={`mt-0.5 h-4 w-4 shrink-0 ${theme.check}`}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action button */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectSolution(solution.id);
                    }}
                    className={`group/btn relative z-10 mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-md shadow-slate-900/10 transition-all duration-300 cursor-pointer ${theme.btn}`}
                  >
                    <span>View Details</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </button>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
