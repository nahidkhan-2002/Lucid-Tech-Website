import { ShieldPlus, CheckCircle2 } from 'lucide-react';
import { PARTNERS_DATA } from '../data/siteData';
import Reveal from './Reveal';

function PartnerLogoCard({ partner, isDuplicate = false }) {
  return (
    <div
      aria-hidden={isDuplicate || undefined}
      className="group/card flex w-[164px] shrink-0 flex-col items-stretch px-3 text-center transition-all duration-300 sm:w-[180px]"
    >
      <div className="relative flex h-full w-full flex-col items-center justify-between rounded-2xl border border-emerald-100/90 bg-white/95 px-3.5 pt-5 pb-4 shadow-sm shadow-emerald-950/5 backdrop-blur-xs transition-all duration-300 group-hover/card:-translate-y-2 group-hover/card:scale-[1.03] group-hover/card:border-emerald-300 group-hover/card:shadow-xl group-hover/card:shadow-emerald-900/10">
        {/* Soft emerald halo on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-3 h-20 w-20 rounded-full bg-emerald-400/0 blur-xl transition-all duration-300 group-hover/card:bg-emerald-400/20"
        />

        <div className="flex flex-col items-center">
          {/* Square Logo Frame */}
          <div className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl border border-emerald-100 bg-gradient-to-br from-[#F7FCF9] to-[#EBF7F0] p-2.5 shadow-inner transition-colors duration-300 group-hover/card:border-emerald-200 group-hover/card:from-white group-hover/card:to-emerald-50">
            {/* Signature top-right red corner fold */}
            <span
              aria-hidden="true"
              className="absolute top-0 right-0 h-3 w-3 bg-red-600 transition-transform duration-300 group-hover/card:scale-110"
              style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }}
            />

            {partner.logo ? (
              <img
                src={partner.logo}
                alt={`${partner.name} logo`}
                className="h-14 w-14 object-contain grayscale-[40%] transition duration-300 group-hover/card:scale-105 group-hover/card:grayscale-0"
              />
            ) : (
              <div className="relative flex h-13 w-13 flex-col items-center justify-center rounded-full border-2 border-slate-700/80 bg-gradient-to-b from-slate-800 to-slate-900 text-white shadow-sm transition-all duration-300 group-hover/card:border-emerald-700 group-hover/card:from-emerald-700 group-hover/card:to-emerald-900">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-1 rounded-full border border-dashed border-white/25"
                />
                <ShieldPlus className="h-4 w-4 text-slate-200 transition-colors group-hover/card:text-emerald-200" />
                <span className="mt-0.5 text-[7.5px] font-bold tracking-wider uppercase">
                  {partner.abbr}
                </span>
              </div>
            )}
          </div>

          <h3 className="mt-3.5 text-[13px] font-bold leading-snug text-slate-800 transition-colors group-hover/card:text-emerald-900">
            {partner.name}
          </h3>
        </div>

        <span
          className={`mt-2.5 inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 transition-colors group-hover/card:bg-emerald-50 group-hover/card:text-emerald-700 group-hover/card:ring-emerald-200 ${
            partner.category === 'Construction'
              ? 'bg-amber-50 text-amber-700 ring-amber-200/80'
              : 'bg-red-50 text-red-600 ring-red-100'
          }`}
        >
          {partner.category}
        </span>
      </div>
    </div>
  );
}

export default function PartnersSection() {
  return (
    <section id="partners" className="relative z-10 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Partnership Excellence
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Trusted by leading medical colleges, specialized hospitals, and diagnostic centers
            across Bangladesh.
          </p>
        </Reveal>

        {/* Elevated Auto-Scrolling Showcase Frame */}
        <Reveal delay={120}>
          <div className="relative mt-10 overflow-hidden rounded-3xl border border-emerald-200/70 bg-gradient-to-b from-white via-[#F9FDFA] to-[#F1F9F4] shadow-2xl shadow-emerald-950/5">
          {/* Subtle architectural dot pattern */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.35]"
            style={{
              backgroundImage:
                'radial-gradient(circle, rgba(15, 107, 58, 0.14) 1px, transparent 1px)',
              backgroundSize: '22px 22px',
            }}
          />

          {/* Top Status & Trust Ribbon */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-emerald-100/80 bg-white/80 px-5 py-3 backdrop-blur-xs sm:px-7">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
              </span>
              <span>Verified Healthcare Network</span>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-800 ring-1 ring-emerald-200/80">
                <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                50+ Partners
              </span>
              <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-1 text-slate-700">
                100% Satisfaction
              </span>
            </div>
          </div>

          {/* Marquee Viewport */}
          <div className="relative py-10">
            {/* Soft Edge Fade Masks */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#F9FDFA] via-white/90 to-transparent sm:w-28"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#F9FDFA] via-white/90 to-transparent sm:w-28"
            />

            <div className="flex w-max items-stretch animate-partner-marquee hover:[animation-play-state:paused] hover:[&>*:not(:hover)]:opacity-55">
              {PARTNERS_DATA.map((partner) => (
                <PartnerLogoCard key={partner.name} partner={partner} />
              ))}
              {PARTNERS_DATA.map((partner) => (
                <PartnerLogoCard
                  key={`dup-${partner.name}`}
                  partner={partner}
                  isDuplicate
                />
              ))}
            </div>
          </div>

          {/* Subtle Bottom Ambient Accent Line */}
          <div className="relative h-1 w-full overflow-hidden bg-emerald-100/80">
            <div className="h-full w-1/2 bg-gradient-to-r from-transparent via-emerald-500/70 to-transparent animate-subtle-shimmer" />
          </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
