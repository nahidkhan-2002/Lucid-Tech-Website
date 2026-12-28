import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Activity, ShieldCheck, Volume2, VolumeX } from 'lucide-react';
import logoWatermark from '../../assets/logos/logo.png';
import promoVideo from '../../assets/videos/promo_nitor.mp4';
import { HERO_DATA } from '../data/siteData';

function AnimatedCounter({ target, suffix = '' }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) {
      setCount(target);
      return undefined;
    }

    let frameId = null;
    const duration = 900;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));
      if (progress < 1) {
        frameId = window.requestAnimationFrame(step);
      }
    }

    frameId = window.requestAnimationFrame(step);
    return () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, [target]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function HeroSection({ handleNavigate }) {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    videoEl.muted = true;
    setIsMuted(true);
    videoEl.play().catch(() => {});
  }, []);

  function handleToggleSound() {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    const nextMuted = !videoEl.muted;
    videoEl.muted = nextMuted;
    setIsMuted(nextMuted);
    if (videoEl.paused) {
      videoEl.play().catch(() => {});
    }
  }

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-20"
    >
      {/* Subtle floating radial glow */}
      <div
        aria-hidden="true"
        className="animate-float-gentle pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[420px] w-[780px] rounded-full bg-emerald-200/30 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Watermark behind hero title */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 select-none opacity-[0.06]"
        >
          <img
            src={logoWatermark}
            alt=""
            className="h-28 w-auto object-contain sm:h-36"
          />
        </div>

        {/* Center Hero Copy */}
        <div className="relative mx-auto max-w-3xl text-center">
          <div className="load-entrance mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-white/90 px-3.5 py-1.5 text-xs font-medium text-emerald-800 shadow-xs">
            <Activity className="h-3.5 w-3.5 animate-pulse text-emerald-600" />
            <span>{HERO_DATA.badge}</span>
          </div>

          <h1 className="load-entrance load-delay-1 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.12]">
            {HERO_DATA.titleStart}{' '}
            <span className="block text-brand-600">{HERO_DATA.titleHighlight}</span>
          </h1>

          <p className="load-entrance load-delay-2 mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {HERO_DATA.subtitle}
          </p>

          <div className="load-entrance load-delay-3 mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#solutions"
              className="group inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-900/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-lg"
            >
              {HERO_DATA.primaryCta}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <button
              type="button"
              onClick={() => handleNavigate('certifications', '#certifications')}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-2.5 text-sm font-semibold text-slate-700 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-200 hover:bg-emerald-50/40 hover:text-emerald-800 cursor-pointer"
            >
              <ShieldCheck className="h-4 w-4 text-emerald-700" />
              Certifications
            </button>
          </div>

          {/* Stats Row */}
          <div className="load-entrance load-delay-4 mx-auto mt-9 max-w-xl rounded-2xl border border-slate-200/80 bg-white/95 px-4 py-4 shadow-sm shadow-slate-900/5">
            <div className="grid grid-cols-3 divide-x divide-slate-200/80">
              {HERO_DATA.stats.map((stat) => (
                <div key={stat.label} className="px-2 text-center">
                  <div className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="mt-0.5 text-[11px] font-medium text-slate-500 sm:text-xs">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Hero Promo Video Showcase */}
        <div className="load-entrance load-delay-5 mx-auto mt-10 max-w-4xl">
          <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-xl shadow-emerald-950/10 transition-shadow duration-300 hover:shadow-2xl sm:p-3">
            <div className="relative overflow-hidden rounded-xl bg-slate-950">
              <video
                ref={videoRef}
                src={promoVideo}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                className="aspect-video w-full object-cover"
              />

              <button
                type="button"
                onClick={handleToggleSound}
                aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-slate-950/75 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition hover:scale-105 hover:bg-slate-900 cursor-pointer"
              >
                {isMuted ? (
                  <>
                    <VolumeX className="h-3.5 w-3.5 text-slate-200" />
                    <span>Sound Off</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Sound On</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
