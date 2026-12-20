import { useState, useEffect } from 'react';
import { LayoutGrid, X } from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/siteData';
import ParticleBackground from './ParticleBackground';

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('All Implementations');
  const [lightboxItem, setLightboxItem] = useState(null);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  const filteredItems =
    selectedCategory === 'All Implementations'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="gallery"
      className="relative min-h-[calc(100vh-140px)] overflow-hidden bg-gradient-to-b from-[#F4F9F5] to-[#F7FBF8] py-12 sm:py-16"
    >
      <ParticleBackground variant="light" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header Block */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-white px-3.5 py-1 text-xs font-medium text-emerald-800 shadow-xs">
            <LayoutGrid className="h-3.5 w-3.5 text-emerald-600" />
            <span>Field Implementations</span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Our Gallery
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Explore our successful implementations, hospital partnerships, and clinical software
            deployments across Bangladesh.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm cursor-pointer ${
                  isActive
                    ? 'bg-brand-700 text-white shadow-sm'
                    : 'border border-slate-200/90 bg-white text-slate-600 hover:border-emerald-200 hover:text-emerald-800'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* 3-Column Gallery Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              onClick={() => setLightboxItem(item)}
              className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-lg cursor-pointer"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-5">
                <span className="text-[11px] font-semibold tracking-wide text-emerald-700">
                  {item.category}
                </span>
                <h2 className="mt-1 text-base font-bold text-slate-900 group-hover:text-emerald-800">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            <button
              type="button"
              aria-label="Close preview"
              onClick={() => setLightboxItem(null)}
              className="absolute top-3 right-3 z-10 rounded-full bg-slate-900/75 p-2 text-white transition hover:bg-slate-900 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="bg-slate-950">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="max-h-[70vh] w-full object-contain"
              />
            </div>

            <div className="p-5 sm:p-6">
              <span className="text-xs font-semibold text-emerald-700">
                {lightboxItem.category}
              </span>
              <h3 className="mt-1 text-lg font-extrabold text-slate-900">
                {lightboxItem.title}
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">{lightboxItem.description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
