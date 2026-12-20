import { useEffect } from 'react';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';

export default function DetailModal({ item, onClose, onRequestDemo }) {
  useEffect(() => {
    if (!item) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  if (!item) return null;

  const title = item.name || item.title;
  const bullets = item.highlights || item.points || [];

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close modal"
          onClick={onClose}
          className="absolute top-4 right-4 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {item.badge && (
          <span
            className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold ${item.badgeStyle}`}
          >
            {item.badge}
          </span>
        )}

        <h3 className="mt-3 text-2xl font-extrabold text-slate-900">{title}</h3>
        <p className="mt-1 text-sm font-semibold text-emerald-700">{item.subtitle}</p>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          {item.details || item.description}
        </p>

        {item.image && (
          <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-slate-950">
            <img
              src={item.image}
              alt={title}
              className="h-56 w-full object-cover object-center"
            />
            {item.imageCaption && (
              <p className="bg-slate-50 px-3 py-2 text-xs text-slate-600">
                {item.imageCaption}
              </p>
            )}
          </div>
        )}

        {bullets.length > 0 && (
          <div className="mt-5 rounded-xl border border-slate-100 bg-slate-50/70 p-4">
            <h4 className="text-xs font-bold tracking-wide text-slate-700 uppercase">
              Key Capabilities
            </h4>
            <ul className="mt-3 space-y-2">
              {bullets.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onRequestDemo(`Demo Inquiry: ${title}`);
              onClose();
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-700 cursor-pointer"
          >
            Request Demo
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
