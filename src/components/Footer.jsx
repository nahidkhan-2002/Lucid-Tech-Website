import { Mail, Phone, Globe, MessageCircle } from 'lucide-react';
import logoImg from '../../assets/logos/logo.png';
import { CONTACT_INFO, FOOTER_PRODUCTS } from '../data/siteData';

const QUICK_LINKS = [
  { label: 'Home', page: 'home', hash: '#top' },
  { label: 'About Us', page: 'home', hash: '#partners' },
  { label: 'Services', page: 'home', hash: '#services' },
  { label: 'Products', page: 'home', hash: '#solutions' },
  { label: 'Gallery', page: 'gallery', hash: '#gallery' },
  { label: 'Contact', page: 'home', hash: '#contact' },
];

export default function Footer({ onNavigate, onSelectProduct }) {
  return (
    <>
      <footer className="border-t border-white/10 bg-[#0D1322] pt-14 pb-8 text-slate-300">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            {/* Left Brand & Contact Column */}
            <div className="md:col-span-6">
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.('home', '#top');
                }}
                className="inline-block focus:outline-none"
              >
                <img
                  src={logoImg}
                  alt="LUCID Tech"
                  className="h-9 w-auto object-contain brightness-0 invert"
                />
              </a>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300">
                Transforming technology across industries with secure, scalable, and
                innovative digital solutions.
              </p>

              <div className="mt-5 space-y-2.5 text-sm">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex items-center gap-2.5 text-slate-300 transition hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-emerald-500" />
                  <span>{CONTACT_INFO.email}</span>
                </a>

                <div className="flex items-start gap-2.5 text-slate-300">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <div className="flex flex-wrap gap-x-3 gap-y-1">
                    {CONTACT_INFO.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone}`}
                        className="transition hover:text-white"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>

                <a
                  href={`https://${CONTACT_INFO.website}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 text-slate-300 transition hover:text-white"
                >
                  <Globe className="h-4 w-4 shrink-0 text-emerald-500" />
                  <span>{CONTACT_INFO.website}</span>
                </a>
              </div>
            </div>

            {/* Quick Links Column */}
            <div className="md:col-span-3">
              <h3 className="text-sm font-bold text-white">Quick Links</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {QUICK_LINKS.map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={() => onNavigate?.(link.page, link.hash)}
                      className="text-slate-300 transition hover:text-emerald-400 cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Products Column */}
            <div className="md:col-span-3">
              <h3 className="text-sm font-bold text-white">Products</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {FOOTER_PRODUCTS.map((product) => (
                  <li key={product.label}>
                    <button
                      type="button"
                      onClick={() => onSelectProduct?.(product.id)}
                      className="text-slate-300 transition hover:text-emerald-400 cursor-pointer"
                    >
                      {product.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Legal / Affiliation Strip */}
          <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} Lucid Tech. All rights reserved. Sister Concern of
              M.N. Huda Construction Ltd.
            </p>
            <div className="flex flex-wrap items-center gap-3 pr-14 sm:pr-16">
              <span>Member of BASIS</span>
              <span aria-hidden="true" className="text-slate-600">
                |
              </span>
              <span>Partnered with Leading Hospitals</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Contact Button */}
      <a
        href="https://wa.me/8801894839309"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed right-5 bottom-5 z-40 flex h-13 w-13 items-center justify-center rounded-full bg-[#22C55E] text-white shadow-lg shadow-emerald-950/30 transition hover:scale-105 hover:bg-[#16A34A]"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </>
  );
}
