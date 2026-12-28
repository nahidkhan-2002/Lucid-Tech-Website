import { useState, useEffect } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Globe,
  Clock,
  Send,
  CheckCircle2,
  Building2,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/siteData';
import Reveal from './Reveal';

export default function ContactSection({ prefillSubject }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefillSubject) {
      setFormData((prev) => ({
        ...prev,
        subject: prefillSubject,
      }));
    }
  }, [prefillSubject]);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    setFormData({ fullName: '', email: '', subject: '', message: '' });
  }

  return (
    <section
      id="contact"
      className="relative z-10 pt-16 pb-16 text-white sm:pt-20 sm:pb-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <Reveal className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-emerald-800 shadow-xs">
            <Building2 className="h-3.5 w-3.5 text-emerald-700" />
            <span>Dhaka Headquarters</span>
          </div>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Get In Touch
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Ready to transform your hospital or diagnostic center? Discuss your deployment with
            our engineering team in Kakrail, Dhaka.
          </p>
        </Reveal>

        {/* Two-Column Contact Grid */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Info Cards */}
          <Reveal delay={100} className="space-y-4 lg:col-span-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-[#111B2E] p-5">
                <Mail className="h-4 w-4 text-emerald-400" />
                <p className="mt-2.5 text-xs font-medium text-slate-400">Email Us</p>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="mt-1 block truncate text-sm font-semibold text-white transition hover:text-emerald-300"
                >
                  {CONTACT_INFO.email}
                </a>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#111B2E] p-5">
                <Phone className="h-4 w-4 text-emerald-400" />
                <p className="mt-2.5 text-xs font-medium text-slate-400">Call Us</p>
                <a
                  href={`tel:${CONTACT_INFO.phones[0]}`}
                  className="mt-1 block text-sm font-semibold text-white transition hover:text-emerald-300"
                >
                  {CONTACT_INFO.phones[0]}
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111B2E] p-5">
              <MapPin className="h-4 w-4 text-emerald-400" />
              <p className="mt-2.5 text-xs font-medium text-slate-400">Visit Us</p>
              <p className="mt-1 text-sm font-medium text-slate-100">
                {CONTACT_INFO.address}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-[#111B2E] p-5">
                <Globe className="h-4 w-4 text-emerald-400" />
                <p className="mt-2.5 text-xs font-medium text-slate-400">Website</p>
                <a
                  href={`https://${CONTACT_INFO.website}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 block truncate text-sm font-semibold text-white transition hover:text-emerald-300"
                >
                  {CONTACT_INFO.website}
                </a>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#111B2E] p-5">
                <Clock className="h-4 w-4 text-emerald-400" />
                <p className="mt-2.5 text-xs font-medium text-slate-400">Business Hours</p>
                <p className="mt-1 text-sm font-semibold text-white">
                  {CONTACT_INFO.hours}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right Form Card */}
          <Reveal delay={180} className="lg:col-span-7">
            <div className="rounded-2xl bg-white p-6 text-slate-900 shadow-2xl sm:p-8">
              <h3 className="text-lg font-extrabold text-slate-900 sm:text-xl">
                Send us a message
              </h3>

              {submitted ? (
                <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
                  <h4 className="mt-3 text-base font-bold text-slate-900">
                    Thank you! Message received.
                  </h4>
                  <p className="mt-1 text-sm text-slate-600">
                    Our engineering team in Kakrail will review your inquiry and respond shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-4 inline-flex items-center rounded-lg bg-brand-700 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-800 cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Your Name
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Dr. Rahman Ahmed"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Your Email
                      </label>
                      <div className="relative mt-1.5">
                        <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="director@hospital.org.bd"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pr-3.5 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Subject
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="LUCIDCare HMS / LIS / QMS Demo Request"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Your Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Share your hospital bed capacity, diagnostic lab volume, or networking requirements..."
                      className="mt-1.5 w-full resize-none rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-800 cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
