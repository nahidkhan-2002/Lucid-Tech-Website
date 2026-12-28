import { useEffect, useState } from 'react';
import { Menu, X, Mail, Phone } from 'lucide-react';
import logoImg from '../../assets/logos/logo.png';
import sisterLogoImg from '../../assets/logos/images.png';
import { CONTACT_INFO } from '../data/siteData';

const NAV_ITEMS = [
  { label: 'Home', page: 'home', hash: '#top' },
  { label: 'About', page: 'about', hash: '#about' },
  { label: 'Services', page: 'services', hash: '#services' },
  { label: 'Products', page: 'home', hash: '#solutions' },
  { label: 'Gallery', page: 'gallery', hash: '#gallery' },
];

export default function Navbar({ activePage, onNavigate, onRequestDemo }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function handleNavClick(item) {
    setMobileOpen(false);
    onNavigate(item.page, item.hash);
  }

  function isItemActive(item) {
    return (
      (item.page === 'gallery' && activePage === 'gallery') ||
      (item.label === 'Products' && activePage === 'product') ||
      (item.label === 'Home' && activePage === 'home') ||
      (item.label === 'About' && activePage === 'about') ||
      (item.label === 'Services' && activePage === 'services')
    );
  }

  return (
    <>
      {/* Top Green Utility Bar (scrolls away normally) */}
      <div className="bg-brand-700 text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-[11px] font-medium sm:px-6 lg:px-8">
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="inline-flex items-center gap-1.5 text-emerald-50 transition hover:text-white"
          >
            <Mail className="h-3.5 w-3.5 shrink-0" />
            <span>{CONTACT_INFO.email}</span>
          </a>

          <div className="hidden items-center gap-2 text-emerald-50 sm:flex">
            <Phone className="h-3.5 w-3.5 shrink-0" />
            <div className="flex items-center gap-2">
              {CONTACT_INFO.phones.map((phone, idx) => (
                <span key={phone} className="inline-flex items-center gap-2">
                  {idx > 0 && <span className="text-emerald-300/60">|</span>}
                  <a href={`tel:${phone}`} className="transition hover:text-white">
                    {phone}
                  </a>
                </span>
              ))}
            </div>
          </div>

          <a
            href={`tel:${CONTACT_INFO.phones[0]}`}
            className="inline-flex items-center gap-1.5 text-emerald-50 sm:hidden"
          >
            <Phone className="h-3 w-3 shrink-0" />
            <span>{CONTACT_INFO.phones[0]}</span>
          </a>
        </div>
      </div>

      {/* Floating Glass Navbar */}
      <header className="sticky top-3 z-50 px-3 pt-3 sm:px-6 lg:px-8">
        <div
          className={`mx-auto max-w-6xl border border-white/60 ring-1 ring-emerald-900/5 backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 ${mobileOpen ? 'rounded-3xl' : 'rounded-full'
            } ${scrolled
              ? 'bg-white/70 shadow-[0_10px_40px_-10px_rgba(6,78,59,0.28)]'
              : 'bg-white/50 shadow-[0_8px_30px_-12px_rgba(6,78,59,0.18)]'
            }`}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-2 sm:px-6">
            {/* Brand */}
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick({ page: 'home', hash: '#top' });
              }}
              className="flex min-w-0 items-center gap-2.5 sm:gap-3.5 focus:outline-none"
            >
              <img
                src={logoImg}
                alt="LUCID Tech"
                className="h-8 w-auto shrink-0 object-contain sm:h-9"
              />

              <span
                aria-hidden="true"
                className="h-8 w-px shrink-0 bg-slate-400/40 sm:h-9"
              />

              <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
                <img
                  src={sisterLogoImg}
                  alt="M.N. Huda Construction Ltd"
                  className="h-7 w-7 shrink-0 object-contain sm:h-8 sm:w-8"
                />
                <div className="min-w-0 leading-tight">
                  <p className="truncate text-[10px] font-medium text-slate-500 sm:text-xs">
                    A Sister Concern of
                  </p>
                  <p className="truncate text-[11px] font-semibold text-slate-900 sm:text-sm">
                    M.N. Huda Construction Ltd
                  </p>
                </div>
              </div>
            </a>

            {/* Desktop nav */}
            <div className="hidden items-center gap-4 lg:flex">
              <nav className="flex items-center gap-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = isItemActive(item);
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => handleNavClick(item)}
                      className={`rounded-full px-4 py-2 text-sm font-medium transition-all cursor-pointer ${isActive
                        ? 'bg-white/80 font-semibold text-brand-700 shadow-sm ring-1 ring-emerald-900/5'
                        : 'text-slate-700 hover:bg-white/60 hover:text-emerald-700'
                        }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </nav>

              <a
                href={`https://wa.me/8801894839309`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white shadow-md shadow-emerald-900/20 transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
              >
                Contact Us
              </a>
            </div>

            {/* Mobile toggle */}
            <button
              type="button"
              aria-label="Toggle navigation"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex shrink-0 items-center justify-center rounded-full p-2 text-slate-700 transition hover:bg-white/70 lg:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {/* Mobile menu */}
          {mobileOpen && (
            <div className="border-t border-white/60 px-4 pb-4 pt-3 lg:hidden">
              <div className="flex flex-col space-y-1.5">
                {NAV_ITEMS.map((item) => {
                  const isActive = isItemActive(item);
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => handleNavClick(item)}
                      className={`rounded-xl px-3 py-2.5 text-left text-sm font-medium cursor-pointer ${isActive
                        ? 'bg-white/80 font-semibold text-brand-700 shadow-sm'
                        : 'text-slate-700 hover:bg-white/60 hover:text-emerald-700'
                        }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
                {/* <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onRequestDemo();
                  }}
                  className="mt-2 inline-flex items-center justify-center rounded-full bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md cursor-pointer"
                >
                  Request Demo
                </button> */}
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
}