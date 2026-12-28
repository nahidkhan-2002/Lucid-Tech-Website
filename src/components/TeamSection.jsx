import { ArrowRight } from 'lucide-react';
import { TEAM_DATA } from '../data/siteData';
import Reveal from './Reveal';

export default function TeamSection() {
  return (
    <section id="team" className="relative z-10 pt-16 pb-12 text-white sm:pt-20 sm:pb-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold tracking-wider text-emerald-300 uppercase">
            Our Leadership
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            Meet the Visionaries
          </h2>
          <p className="mt-3 text-sm text-slate-400 sm:text-base">
            The leadership team guiding healthcare software engineering and infrastructure
            deployments at LUCID Tech.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_DATA.map((member, idx) => (
            <Reveal key={member.name} delay={idx * 90} className="h-full">
              <article
                className="group flex h-full flex-col items-center rounded-2xl border border-white/10 bg-gradient-to-br from-[#142033] via-[#121D2E] to-[#102624] px-5 py-8 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-400/40 hover:shadow-xl hover:shadow-emerald-950/40"
              >
                <div className="h-24 w-24 overflow-hidden rounded-full bg-white ring-2 ring-white/20 transition-all duration-300 group-hover:scale-105 group-hover:ring-emerald-400/60">
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <h3 className="mt-5 text-base font-bold leading-snug text-white">
                  {member.name}
                </h3>
                <p className="mt-1.5 text-xs font-medium text-slate-400">{member.role}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={180}>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/10 bg-navy-800/90 px-6 py-5 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-base font-bold text-white">Ready to Work With Us?</h3>
              <p className="mt-0.5 text-xs text-slate-400 sm:text-sm">
                Partner with our engineering team to deploy custom software, network infrastructure,
                or healthcare automation.
              </p>
            </div>
            <a
              href="#solutions"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-emerald-400 px-5 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-emerald-300 sm:text-sm"
            >
              Explore Solutions
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
