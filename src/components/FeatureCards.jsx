import { ShieldCheck, Zap, Users, Award, Calendar, Stethoscope } from 'lucide-react';

const CARD_DATA = [
  {
    title: 'Hospital Management',
    category: 'HMS',
    accent: 'emerald',
    icon: ShieldCheck,
    placeholder: 'https://images.unsplash.com/photo-1551085807-df42a311b868?q=80&w=800&auto=format&fit=crop',
    desc: 'Complete hospital platform uniting outpatient, inpatient, billing, and pharmacy operations.',
  },
  {
    title: 'Laboratory Information',
    category: 'LIS',
    accent: 'teal',
    icon: Zap,
    placeholder: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=800&auto=format&fit=crop',
    desc: 'End-to-end diagnostic automation with analyzer interfacing and digital reporting.',
  },
  {
    title: 'Queue Management',
    category: 'QMS',
    accent: 'slate',
    icon: Calendar,
    placeholder: 'https://images.unsplash.com/photo-1616671489146-91e8f68578ed?q=80&w=800&auto=format&fit=crop',
    desc: 'Token dispensing, digital displays, and counter routing to reduce waiting times.',
  },
  {
    title: 'Clinical Staff',
    category: 'Team',
    accent: 'brand',
    icon: Stethoscope,
    placeholder: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=800&auto=format&fit=crop',
    desc: 'Dedicated doctors, nurses, and technicians delivering patient-first care.',
  },
];

const ACCENT_CLASSES = {
  emerald: 'border-emerald-200/60 bg-emerald-50/40 text-emerald-700',
  teal: 'border-teal-200/60 bg-teal-50/40 text-teal-700',
  slate: 'border-slate-200/60 bg-slate-50/40 text-slate-700',
  brand: 'border-brand-200/60 bg-brand-50/40 text-brand-700',
};

export default function FeatureCards() {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center mb-16 sm:mb-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200/60 bg-brand-50 px-3.5 py-1.5 text-xs font-medium text-brand-700">
            <span className="h-2 w-2 rounded-full bg-brand-600" />
            Our Capabilities
          </span>
          <h2 className="mt-6 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Excellence in Healthcare Technology
          </h2>
          <p className="mt-4 text-sm text-slate-600 sm:text-base">
            Integrated solutions engineered for hospitals, diagnostic labs, and clinics across Bangladesh.
          </p>
        </div>

        {/* Card Grid: 1 col mobile, 2 col tablet, 4 col desktop */}
        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-4">
          {CARD_DATA.map((card) => {
            const Icon = card.icon;
            const accent = ACCENT_CLASSES[card.accent];
            return (
              <article
                key={card.title}
                className="group relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white shadow-sm transition-all duration-300 hover:border-emerald-300/80 hover:shadow-xl hover:-translate-y-1"
              >
                {/* Image Placeholder Area */}
                <div className="relative h-48 sm:h-56 overflow-hidden bg-slate-100">
                  <img
                    src={card.placeholder}
                    alt=""
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105 opacity-90"
                    loading="lazy"
                  />
                  {/* Accent overlay corner */}
                  <div
                    className={`absolute top-0 right-0 h-10 w-10 ${accent} rounded-br-3xl rounded-bl-lg flex items-center justify-center shadow-sm`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  {/* Category badge */}
                  <div className="absolute bottom-4 left-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/60 bg-white/80 backdrop-blur-sm px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm">
                    {card.category}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 sm:p-8">
                  <h3 className="text-base font-bold leading-snug text-slate-900 sm:text-lg group-hover:text-emerald-800 transition-colors">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-500 leading-relaxed">
                    {card.desc}
                  </p>
                </div>

                {/* Bottom divider + arrow */}
                <div className="absolute inset-0 flex items-end px-6 pb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-400 tracking-widest">Explore</span>
                    <svg
                      className="h-4 w-4 text-slate-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
