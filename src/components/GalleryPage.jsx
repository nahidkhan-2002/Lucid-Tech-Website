import { useState, useEffect } from 'react';
import { X, Maximize2, Minimize2 } from 'lucide-react';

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

export default function GalleryPage() {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
      else if (e.key === 'ArrowLeft') setActiveIndex((i) => (i - 1 + OPERATION_IMAGES.length) % OPERATION_IMAGES.length);
      else if (e.key === 'ArrowRight') setActiveIndex((i + 1) % OPERATION_IMAGES.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <section
      id="gallery"
      className="relative min-h-[calc(100vh-140px)] overflow-hidden bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Two-Column Minimalist Gallery (original aspect ratio intact) */}
        <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-2 max-w-5xl mx-auto">
          {OPERATION_IMAGES.map((name, index) => (
            <div
              key={name}
              onClick={() => {
                setActiveIndex(index);
                setOpen(true);
              }}
              className="overflow-hidden rounded-2xl border border-slate-200/60 bg-white shadow-sm transition-shadow hover:shadow-md cursor-pointer"
            >
              <div className="relative w-full overflow-hidden">
                <img
                  src={srcFor(name)}
                  alt=""
                  className="w-full h-auto block object-contain transition-transform duration-500 hover:scale-102"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black p-4 sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div
            className="relative w-full max-w-full max-h-[90vh] flex flex-col items-center justify-center overflow-hidden outline-none"
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close preview"
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 z-20 rounded-full bg-black/60 p-2 text-white transition hover:bg-black/80 cursor-pointer"
            >
              <X className="h-6 w-6" />
            </button>

            <button
              type="button"
              aria-label="Previous image"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((i) => (i - 1 + OPERATION_IMAGES.length) % OPERATION_IMAGES.length);
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 rounded-full bg-black/60 p-2 text-white transition hover:bg-black/80 cursor-pointer hidden sm:flex"
            >
              <Maximize2 className="h-6 w-6 rotate-180" />
            </button>

            <button
              type="button"
              aria-label="Next image"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((i + 1) % OPERATION_IMAGES.length);
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 rounded-full bg-black/60 p-2 text-white transition hover:bg-black/80 cursor-pointer hidden sm:flex"
            >
              <Maximize2 className="h-6 w-6" />
            </button>

            <img
              src={srcFor(OPERATION_IMAGES[activeIndex])}
              alt=""
              className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl transition-opacity duration-300"
            />
          </div>

          <span
            aria-hidden="true"
            className="absolute bottom-4 right-4 z-20 text-xs font-medium text-white/70"
          >
            {activeIndex + 1} / {OPERATION_IMAGES.length}
          </span>
        </div>
      )}
    </section>
  );
}
