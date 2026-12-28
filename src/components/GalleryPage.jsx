import { useState, useEffect } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Building2,
  MapPin,
  LayoutGrid,
} from 'lucide-react';
import { HOSPITAL_GALLERY_ITEMS } from '../data/siteData';
import ParticleBackground from './ParticleBackground';

const OPERATION_IMAGES = [
  '556822284_790573320406315_504258146249110290_n.jpg',
  '559579672_790573210406326_3369008753610275512_n.jpg',
  '588067114_834891465974500_3454524350293387076_n.jpg',
  '640179499_904487015681611_3897347350539133107_n.jpg',
  '641505854_904487075681605_2382543698690845826_n.jpg',
  '772036612_1040513728745605_1554897321016197436_n.jpg',
  'img6.jpg',
  'IMG_2933.jpg',
  'IMG_2938.jpg',
];

function srcFor(name) {
  return new URL(`../../assets/images/operations/${name}`, import.meta.url).href;
}

const HOSPITAL_TABS = ['All Hospitals', ...HOSPITAL_GALLERY_ITEMS.map((h) => h.code)];

export default function GalleryPage() {
  const [selectedHospital, setSelectedHospital] = useState('All Hospitals');
  const [lightboxState, setLightboxState] = useState(null);

  const visibleHospitals =
    selectedHospital === 'All Hospitals'
      ? HOSPITAL_GALLERY_ITEMS
      : HOSPITAL_GALLERY_ITEMS.filter((item) => item.code === selectedHospital);

  const operationSlides = OPERATION_IMAGES.map((name, index) => ({
    src: srcFor(name),
    title: `Field Operations Photo ${index + 1}`,
    caption: null,
  }));

  const hospitalSlides = visibleHospitals.map((item) => ({
    src: item.image,
    title: `${item.code} - ${item.hospital}`,
    caption: item.caption,
  }));

  useEffect(() => {
    if (!lightboxState) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightboxState(null);
      } else if (e.key === 'ArrowLeft') {
        setLightboxState((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index - 1 + prev.slides.length) % prev.slides.length,
              }
            : null,
        );
      } else if (e.key === 'ArrowRight') {
        setLightboxState((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index + 1) % prev.slides.length,
              }
            : null,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxState]);

  const activeSlide = lightboxState
    ? lightboxState.slides[lightboxState.index]
    : null;

  return (
    <div
      id="gallery"
      className="animate-page-enter relative min-h-[calc(100vh-140px)] overflow-hidden bg-gradient-to-b from-[#F4F9F5] via-white to-white"
    >
      <ParticleBackground variant="light" />

      {/* Section 1: Hospital-Wise Deployments */}
      <section className="relative z-10 pt-12 pb-14 sm:pt-16 sm:pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-white px-3.5 py-1 text-xs font-semibold text-emerald-800 shadow-xs">
              <Building2 className="h-3.5 w-3.5 text-emerald-600" />
              <span>Hospital Implementations</span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Our Gallery
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Real hospital deployments, handovers, and clinical operations across leading
              healthcare institutions in Bangladesh.
            </p>
          </div>

          {/* Hospital Filter Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {HOSPITAL_TABS.map((tab) => {
              const isActive = selectedHospital === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSelectedHospital(tab)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition sm:text-sm cursor-pointer ${
                    isActive
                      ? 'bg-brand-700 text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-emerald-200 hover:text-emerald-800'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* Hospital Cards Grid */}
          <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleHospitals.map((item, idx) => (
              <article
                key={item.id}
                style={{ animationDelay: `${idx * 60}ms` }}
                onClick={() =>
                  setLightboxState({ slides: hospitalSlides, index: idx })
                }
                className="animate-card-in group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg cursor-pointer"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={`${item.code} - ${item.hospital}`}
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-brand-700/95 px-3 py-1 text-[11px] font-bold tracking-wide text-white shadow-sm">
                    {item.code}
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
                    <MapPin className="h-3 w-3 shrink-0" />
                    <span>{item.location}</span>
                  </div>
                  <h2 className="mt-1.5 text-base font-bold leading-snug text-slate-900 group-hover:text-emerald-800">
                    {item.hospital}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {item.caption}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Field Operations & Installations (Separate Section) */}
      <section className="relative z-10 border-t border-emerald-950/5 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-semibold text-slate-700">
              <LayoutGrid className="h-3.5 w-3.5 text-emerald-600" />
              <span>On-Site Activities</span>
            </div>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Field Operations &amp; Deployments
            </h2>
          </div>

          <div className="mx-auto mt-9 grid max-w-5xl gap-4 sm:gap-6 md:grid-cols-2">
            {OPERATION_IMAGES.map((name, index) => (
              <div
                key={name}
                onClick={() =>
                  setLightboxState({ slides: operationSlides, index })
                }
                className="overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md cursor-pointer"
              >
                <div className="relative w-full overflow-hidden">
                  <img
                    src={srcFor(name)}
                    alt={`Field Operations Photo ${index + 1}`}
                    className="block h-auto w-full object-contain transition-transform duration-500 hover:scale-[1.02]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fullscreen Lightbox */}
      {lightboxState && activeSlide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-xs sm:p-6"
          onClick={() => setLightboxState(null)}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col items-center justify-center overflow-hidden outline-none"
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close preview"
              onClick={() => setLightboxState(null)}
              className="absolute top-3 right-3 z-20 rounded-full bg-black/65 p-2 text-white transition hover:bg-black/85 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {lightboxState.slides.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={() =>
                    setLightboxState((prev) => ({
                      ...prev,
                      index:
                        (prev.index - 1 + prev.slides.length) % prev.slides.length,
                    }))
                  }
                  className="absolute top-1/2 left-3 z-20 hidden -translate-y-1/2 rounded-full bg-black/65 p-2 text-white transition hover:bg-black/85 sm:flex cursor-pointer"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>

                <button
                  type="button"
                  aria-label="Next image"
                  onClick={() =>
                    setLightboxState((prev) => ({
                      ...prev,
                      index: (prev.index + 1) % prev.slides.length,
                    }))
                  }
                  className="absolute top-1/2 right-3 z-20 hidden -translate-y-1/2 rounded-full bg-black/65 p-2 text-white transition hover:bg-black/85 sm:flex cursor-pointer"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}

            <img
              src={activeSlide.src}
              alt={activeSlide.title}
              className="max-h-[78vh] max-w-full rounded-xl object-contain shadow-2xl"
            />

            <div className="mt-3 text-center text-white">
              <p className="text-sm font-bold">{activeSlide.title}</p>
              {activeSlide.caption && (
                <p className="mt-0.5 text-xs text-slate-300">{activeSlide.caption}</p>
              )}
            </div>
          </div>

          <span
            aria-hidden="true"
            className="absolute right-4 bottom-4 z-20 text-xs font-medium text-white/75"
          >
            {lightboxState.index + 1} / {lightboxState.slides.length}
          </span>
        </div>
      )}
    </div>
  );
}
