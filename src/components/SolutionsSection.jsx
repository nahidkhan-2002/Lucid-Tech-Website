import { Hospital, FlaskConical, MonitorPlay, CheckCircle2, ArrowRight } from 'lucide-react';
import { SOLUTIONS_DATA } from '../data/siteData';

const ICON_MAP = {
  Hospital,
  FlaskConical,
  MonitorPlay,
};

const CHECK_COLORS = {
  emerald: 'text-emerald-600',
  teal: 'text-teal-600',
  slate: 'text-slate-600',
};

export default function SolutionsSection({ onSelectSolution }) {
  return (
    <section id="solutions" className="relative z-10 bg-white/50 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Healthcare Solutions
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Leading Hospital Management System (HMS), Clinical Laboratory Information System
            (LIS), and Queue Management System (QMS) built for Bangladeshi hospitals &amp;
            diagnostic centers.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {SOLUTIONS_DATA.map((solution) => {
            const Icon = ICON_MAP[solution.iconName] || Hospital;
            const checkColor = CHECK_COLORS[solution.accent] || CHECK_COLORS.emerald;

            return (
              <article
                key={solution.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div>
                  {/* Top icon + pill badge */}
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-xs ${solution.iconBg}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span
                      className={`rounded-full border px-3 py-1 text-[11px] font-semibold ${solution.badgeStyle}`}
                    >
                      {solution.badge}
                    </span>
                  </div>

                  {/* Product Title & Subtitle */}
                  <h3 className="mt-5 text-xl font-extrabold text-slate-900">
                    {solution.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-emerald-700">
                    {solution.subtitle}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                    {solution.description}
                  </p>

                  {/* Feature list */}
                  <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4">
                    {solution.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-xs text-slate-700 sm:text-[13px]"
                      >
                        <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${checkColor}`} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action button */}
                <button
                  type="button"
                  onClick={() => onSelectSolution(solution.id)}
                  className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition cursor-pointer ${solution.buttonBg}`}
                >
                  View Details
                  <ArrowRight className="h-4 w-4" />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
