import { ShieldCheck, CheckCircle2, Award, Building2 } from 'lucide-react';

const CERTIFICATIONS_DATA = [
  {
    title: 'ISO 27001 Certificate',
    subtitle: 'Information Security Management System',
    image: 'I S O Certificate MS. LUCID TECH 27001_page-0001.jpg',
    icon: ShieldCheck,
  },
  {
    title: 'ISO 9001 Certificate',
    subtitle: 'Quality Management System',
    image: 'MS. Lucid Tech ISO 9001_page-0001.jpg',
    icon: CheckCircle2,
  },
  {
    title: 'VAPT Certificate',
    subtitle: 'Vulnerability Assessment & Penetration Testing',
    image: 'VAPT_page-0001.jpg',
    icon: Award,
  },
  {
    title: 'Chamber of Commerce Membership',
    subtitle: 'Govt. Approved Business Membership',
    image: 'Membership of Chamber of Commarce Certificate_page-0001.jpg',
    icon: Building2,
  },
];

function srcFor(name) {
  return new URL(`../../assets/images/certification/${name}`, import.meta.url).href;
}

export default function CertificationsSection() {
  return (
    <section id="certifications" className="relative bg-slate-50/45 py-16 sm:py-20 overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center mb-14 sm:mb-18">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50 px-3.5 py-1.5 text-xs font-medium text-emerald-800">
            <ShieldCheck className="h-3 w-3 text-emerald-600" />
            Government Certified
          </span>
          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Govt. Approved Certifications &amp; Memberships
          </h2>
          <p className="mt-4 text-sm text-slate-600 sm:text-base leading-relaxed">
            See our government-approved certifications and memberships that validate our commitment to
            quality, security, and trusted healthcare technology standards.
          </p>
        </div>

        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-2">
          {CERTIFICATIONS_DATA.map((cert) => {
            const Icon = cert.icon;
            return (
              <article
                key={cert.title}
                className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:border-emerald-300/80 hover:shadow-lg hover:-translate-y-1 cursor-pointer"
              >
                <div className="relative h-64 sm:h-80 overflow-hidden bg-slate-100">
                  <img
                    src={srcFor(cert.image)}
                    alt={cert.title}
                    className="w-full h-full object-contain object-center transition-transform duration-500 hover:scale-105 p-4 sm:p-6"
                  />
                  <div
                    className={`absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/60 bg-white/80 backdrop-blur-sm px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>Certified</span>
                  </div>
                </div>
                <div className="p-6 sm:p-8">
                  <h3 className="text-base font-bold leading-snug text-slate-900 sm:text-lg">
                    {cert.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-500 leading-relaxed sm:text-sm">
                    {cert.subtitle}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
