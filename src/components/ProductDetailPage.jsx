import { useState, useEffect } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  MessageSquare,
  FlaskConical,
  Hospital,
  MonitorPlay,
  QrCode,
  UserCheck,
  Droplets,
  Cable,
  CalendarCheck,
  Receipt,
  BedDouble,
  Stethoscope,
  Pill,
  FileText,
  Activity,
  Tv,
  Volume2,
  Clock,
  Ticket,
  BarChart3,
  Cpu,
  Search,
  ScanEye,
  Maximize2,
  X,
} from 'lucide-react';
import {
  PRODUCT_PAGES,
  SOLUTIONS_DATA,
  HMS_ANALYZERS_DATA,
  HMS_DICOM_DATA,
} from '../data/siteData';
import ParticleBackground from './ParticleBackground';

const ICON_MAP = {
  FlaskConical,
  Hospital,
  MonitorPlay,
  QrCode,
  UserCheck,
  Droplets,
  Cable,
  CalendarCheck,
  Receipt,
  BedDouble,
  Stethoscope,
  Pill,
  FileText,
  Activity,
  Tv,
  Volume2,
  Clock,
  Ticket,
  BarChart3,
};

const THEME_CLASSES = {
  emerald: {
    badgeBg: 'border-emerald-200 bg-white text-emerald-800',
    badgeIcon: 'text-emerald-700',
    tagline: 'text-emerald-700',
    statBox: 'bg-emerald-50 text-emerald-700',
    cta: 'bg-brand-700 hover:bg-brand-800',
    moduleIcon: 'bg-brand-700',
    pillActive: 'bg-brand-700 text-white shadow-sm',
  },
  teal: {
    badgeBg: 'border-teal-200 bg-white text-teal-800',
    badgeIcon: 'text-teal-700',
    tagline: 'text-teal-700',
    statBox: 'bg-teal-50 text-teal-700',
    cta: 'bg-brand-700 hover:bg-brand-800',
    moduleIcon: 'bg-teal-700',
    pillActive: 'bg-teal-700 text-white shadow-sm',
  },
  slate: {
    badgeBg: 'border-slate-200 bg-white text-slate-800',
    badgeIcon: 'text-slate-700',
    tagline: 'text-slate-700',
    statBox: 'bg-slate-100 text-slate-700',
    cta: 'bg-brand-700 hover:bg-brand-800',
    moduleIcon: 'bg-slate-800',
    pillActive: 'bg-slate-800 text-white shadow-sm',
  },
};

function HmsMachineIntegrationSection() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleCategories = HMS_ANALYZERS_DATA.categories
    .filter((cat) => selectedCategory === 'all' || cat.id === selectedCategory)
    .map((cat) => ({
      ...cat,
      filteredMachines: normalizedQuery
        ? cat.machines.filter((m) => m.toLowerCase().includes(normalizedQuery))
        : cat.machines,
    }))
    .filter((cat) => cat.filteredMachines.length > 0);

  return (
    <section className="relative z-10 border-t border-emerald-950/5 bg-white/95 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Eyebrow & Headline */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-emerald-800 uppercase">
            <Cpu className="h-3.5 w-3.5 text-emerald-700" />
            <span>{HMS_ANALYZERS_DATA.eyebrow}</span>
          </div>
          <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {HMS_ANALYZERS_DATA.heading}
          </h2>
        </div>

        {/* Left Visual/Metric + Right Machine Directory */}
        <div className="mt-9 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Summary Column */}
          <div className="space-y-4 lg:sticky lg:top-24 lg:col-span-4">
            <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-2.5 shadow-md shadow-emerald-950/5">
              <div className="overflow-hidden rounded-xl bg-slate-950">
                <img
                  src={HMS_ANALYZERS_DATA.previewImage}
                  alt="LUCID HMS Analyzer Integration Terminal"
                  className="aspect-[16/10] w-full object-cover object-center"
                />
              </div>
              <div className="flex items-center justify-between px-2 pt-3 pb-1 text-xs font-semibold text-slate-700">
                <span>Bi-directional ASTM / HL7</span>
                <span className="text-emerald-700">Live Interfacing</span>
              </div>
            </div>

            <div className="rounded-2xl bg-[#0B2E1E] p-6 text-white shadow-lg shadow-emerald-950/15">
              <div className="font-display text-4xl font-extrabold tracking-tight text-emerald-300 sm:text-5xl">
                {HMS_ANALYZERS_DATA.highlightCount}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-emerald-100/90">
                {HMS_ANALYZERS_DATA.highlightCaption}
              </p>
            </div>
          </div>

          {/* Right Machine-Wise Integration List */}
          <div className="lg:col-span-8">
            {/* Filter Tabs & Search */}
            <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-[#F7FBF8] p-3.5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    selectedCategory === 'all'
                      ? 'bg-brand-700 text-white shadow-xs'
                      : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:text-emerald-800'
                  }`}
                >
                  All Categories
                </button>
                {HMS_ANALYZERS_DATA.categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      selectedCategory === cat.id
                        ? 'bg-brand-700 text-white shadow-xs'
                        : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:text-emerald-800'
                    }`}
                  >
                    {cat.title.split(',')[0].split('&')[0].trim()} ({cat.countLabel})
                  </button>
                ))}
              </div>

              <div className="relative shrink-0 sm:w-52">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search analyzer..."
                  className="w-full rounded-full border border-slate-200 bg-white py-1.5 pr-3 pl-8 text-xs text-slate-800 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none"
                />
              </div>
            </div>

            {/* Machine Category Cards */}
            <div className="mt-5 space-y-4">
              {visibleCategories.length === 0 ? (
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-600">
                  No analyzer model matched &ldquo;{searchQuery}&rdquo;.
                </div>
              ) : (
                visibleCategories.map((cat) => (
                  <div
                    key={cat.id}
                    className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition hover:border-emerald-200"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                      <h3 className="text-sm font-extrabold text-emerald-800 sm:text-base">
                        {cat.title} ({cat.countLabel})
                      </h3>
                      <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                        Verified Ready
                      </span>
                    </div>

                    <div className="mt-3.5 flex flex-wrap gap-2">
                      {cat.filteredMachines.map((machine) => (
                        <span
                          key={machine}
                          className="inline-flex items-center rounded-lg border border-slate-200/80 bg-[#F8FBF9] px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50/70 hover:text-emerald-900"
                        >
                          {machine}
                        </span>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HmsDicomViewerSection() {
  const [previewCard, setPreviewCard] = useState(null);

  useEffect(() => {
    if (!previewCard) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setPreviewCard(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewCard]);

  return (
    <section className="relative z-10 border-t border-emerald-950/5 bg-[#F4F9F5]/90 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-emerald-800 uppercase">
              <ScanEye className="h-3.5 w-3.5 text-emerald-700" />
              <span>{HMS_DICOM_DATA.eyebrow}</span>
            </div>
            <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {HMS_DICOM_DATA.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {HMS_DICOM_DATA.subtitle}
            </p>
          </div>

          {/* Capability Chips */}
          <div className="flex flex-wrap gap-2 lg:max-w-md lg:justify-end">
            {HMS_DICOM_DATA.capabilities.map((cap) => (
              <span
                key={cap}
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-white px-3 py-1 text-xs font-medium text-emerald-900 shadow-2xs"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                {cap}
              </span>
            ))}
          </div>
        </div>

        {/* Two DICOM Showcase Cards */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {HMS_DICOM_DATA.cards.map((card) => (
            <article
              key={card.id}
              onClick={() => setPreviewCard(card)}
              className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl sm:p-5 cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-950">
                <img
                  src={card.image}
                  alt={card.title}
                  className="aspect-[16/10] w-full object-contain bg-slate-950 transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full border border-white/20 bg-slate-950/75 px-2.5 py-1 text-[11px] font-semibold text-emerald-300 backdrop-blur-xs">
                  <Maximize2 className="h-3 w-3" />
                  <span>{card.badge}</span>
                </span>
              </div>

              <div className="px-1 pt-5 pb-1">
                <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-emerald-800">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {card.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Click-to-Zoom Lightbox */}
      {previewCard && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={previewCard.title}
          onClick={() => setPreviewCard(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-xs sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col items-center overflow-hidden rounded-2xl bg-slate-950 p-3 shadow-2xl ring-1 ring-white/15 sm:p-4"
          >
            <button
              type="button"
              aria-label="Close DICOM preview"
              onClick={() => setPreviewCard(null)}
              className="absolute top-3 right-3 z-20 rounded-full bg-black/70 p-2 text-white transition hover:bg-black cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <img
              src={previewCard.image}
              alt={previewCard.title}
              className="max-h-[76vh] w-full rounded-xl object-contain"
            />

            <div className="mt-3 text-center text-white">
              <p className="text-sm font-bold">{previewCard.title}</p>
              <p className="mt-0.5 text-xs text-slate-300">{previewCard.description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default function ProductDetailPage({
  productId,
  onSelectProduct,
  onBackHome,
  onContactSales,
}) {
  const product = PRODUCT_PAGES[productId] || PRODUCT_PAGES.lis;
  const theme = THEME_CLASSES[product.accent] || THEME_CLASSES.emerald;
  const BadgeIcon = ICON_MAP[product.badgeIcon] || FlaskConical;

  return (
    <div key={product.id} className="animate-page-enter relative overflow-hidden bg-[#F4F9F5]">
      <ParticleBackground variant="light" />

      {/* Top Split Product Hero */}
      <section className="relative z-10 pt-8 pb-14 sm:pt-10 sm:pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Top Navigation Row: Back + Product Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 shadow-xs transition hover:border-emerald-200 hover:text-emerald-800 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Home
            </button>

            <div className="flex flex-wrap items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/90 p-1 shadow-xs">
              {SOLUTIONS_DATA.map((sol) => {
                const isSelected = sol.id === product.id;
                return (
                  <button
                    key={sol.id}
                    type="button"
                    onClick={() => onSelectProduct(sol.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      isSelected
                        ? theme.pillActive
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    {sol.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main 2-Column Content */}
          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
            {/* Left Info Column */}
            <div className="lg:col-span-6">
              <div
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold shadow-xs ${theme.badgeBg}`}
              >
                <BadgeIcon className={`h-3.5 w-3.5 ${theme.badgeIcon}`} />
                <span>{product.categoryLabel}</span>
              </div>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                {product.name}
              </h1>

              <p className={`mt-2 text-base font-bold sm:text-lg ${theme.tagline}`}>
                {product.tagline}
              </p>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                {product.description}
              </p>

              {/* Two KPI Cards */}
              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {product.stats.map((stat) => {
                  const StatIcon = ICON_MAP[stat.icon] || FlaskConical;
                  return (
                    <div
                      key={stat.label}
                      className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white px-4 py-4 shadow-xs"
                    >
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${theme.statBox}`}
                      >
                        <StatIcon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="font-display text-xl font-extrabold text-slate-900">
                          {stat.value}
                        </div>
                        <div className="text-xs font-medium text-slate-500">
                          {stat.label}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onContactSales(`Sales Inquiry: ${product.name}`)}
                  className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-950/10 transition cursor-pointer ${theme.cta}`}
                >
                  <span>Contact Sales</span>
                  <MessageSquare className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Right Framed Visual Card */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-3.5 shadow-xl shadow-emerald-950/5">
                <div
                  className={`overflow-hidden rounded-2xl ${
                    product.imageFit === 'contain' ? 'bg-slate-50' : 'bg-slate-900'
                  }`}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className={`w-full transition-transform duration-500 hover:scale-[1.02] ${
                      product.imageFit === 'contain'
                        ? 'max-h-[460px] object-contain'
                        : 'aspect-[16/10] object-cover object-center'
                    }`}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-around gap-3 px-2 pt-4 pb-1 text-xs font-medium text-slate-700">
                  {product.highlightsBar.map((item) => (
                    <div key={item} className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Modules Grid Section */}
      <section className="relative z-10 border-t border-emerald-950/5 bg-[#F8FBF9]/85 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {product.modulesHeading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {product.modulesSubheading}
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {product.modules.map((mod, idx) => {
              const ModIcon = ICON_MAP[mod.icon] || FlaskConical;
              return (
                <article
                  key={mod.title}
                  style={{ animationDelay: `${idx * 65}ms` }}
                  className="animate-card-in group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg"
                >
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-xs transition-transform duration-300 group-hover:scale-105 ${theme.moduleIcon}`}
                  >
                    <ModIcon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-4 text-base font-bold text-slate-900 group-hover:text-emerald-800">
                    {mod.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                    {mod.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Machine-Wise Integration & DICOM Viewer Sections on HMS Page */}
      {product.id === 'hms' && (
        <>
          <HmsMachineIntegrationSection />
          <HmsDicomViewerSection />
        </>
      )}
    </div>
  );
}
