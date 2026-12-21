import mnHudaLogoImg from '../../assets/logos/images.png';
import lucidEngineeringLogoImg from '../../assets/logos/partners/lucid-engineering-solution.png';
import lucidHealthcareLogoImg from '../../assets/logos/partners/lucid-healthcare.png';
import sunriseMedicalLogoImg from '../../assets/logos/partners/sunrise-medical-care.png';
import sapSaidpurLogoImg from '../../assets/logos/partners/sap-saidpur.png';
import dgmsLogoImg from '../../assets/logos/partners/dgms-logo.png';
import armyMedicalCorpsImg from '../../assets/logos/partners/army-medical-corps.svg';
import bdGovtSealImg from '../../assets/logos/partners/bd-govt-seal.svg';
import nilmrcLogoImg from '../../assets/logos/partners/nilmrc-logo.png';
import shsmchCrestImg from '../../assets/logos/partners/shsmch-crest.png';
import sbfLogoImg from '../../assets/logos/partners/sbf-logo.png';
import szmcLogoImg from '../../assets/logos/partners/szmc-logo.png';
import lucidLisPhoto from '../../assets/images/lucid_lis.JPG';
import heroDashboardPhoto from '../../assets/images/hero-dashboard.jpg';
import qmsCmhDhakaPhoto from '../../assets/images/qms-cmh-dhaka.jpg';
import nurulHudaPhoto from '../../assets/images/team/nurul-huda.jpg';
import neamatulHudaPhoto from '../../assets/images/team/neamatul-huda.jpg';
import saifKhanPhoto from '../../assets/images/team/saif-khan.png';
import omarFaruqueSohelPhoto from '../../assets/images/team/omar-faruque-sohel.png';
import galleryOnboardingImg from '../../assets/images/gallery-onboarding.jpg';
import galleryAuditoriumImg from '../../assets/images/gallery-auditorium.jpg';
import galleryCommitteeImg from '../../assets/images/gallery-committee.jpg';
import galleryOpdDeskImg from '../../assets/images/gallery-opd-desk.jpg';
import galleryHandoverImg from '../../assets/images/gallery-handover.jpg';

export const HERO_DATA = {
  badge: 'Leading HMS and LIS Solution in Bangladesh',
  titleStart: 'Accelerating Bangladesh with',
  titleHighlight: 'Healthcare Technology',
  subtitle:
    'LUCID Tech delivers comprehensive Hospital Management (HMS), Laboratory Information (LIS), and Queue Management (QMS) solutions trusted by healthcare institutions across Bangladesh.',
  primaryCta: 'Explore Our Solutions',
  secondaryCta: 'Schedule a Demo',
  stats: [
    { value: 50, suffix: '+', label: 'Healthcare Partners' },
    { value: 25, suffix: '+', label: 'Hospital Clients' },
    { value: 5, suffix: '+', label: 'Years Experience' },
  ],
};

export const SERVICES_DATA = [
  {
    id: 'custom-software',
    title: 'Custom Software Development',
    subtitle: 'Enterprise and Healthcare Applications',
    accent: 'emerald',
    iconName: 'Code2',
    points: [
      'HMS and LIS tailored for hospital workflows',
      'HL7/FHIR and laboratory equipment integration',
      'Scalable web, mobile, and cloud architectures',
    ],
    details:
      'From hospital management systems to clinical portals and billing software, our engineering team builds reliable applications tailored to healthcare operations in Bangladesh.',
  },
  {
    id: 'networking',
    title: 'Networking and Infrastructure',
    subtitle: 'Reliable and Scalable Backbone',
    accent: 'teal',
    iconName: 'Network',
    points: [
      'LAN/WAN, fiber optic, and structured cabling',
      'Enterprise Wi-Fi, server rooms, and data centers',
      'High-availability servers and backup power',
    ],
    details:
      'We design, deploy, and maintain hospital networks with redundant connectivity, network segmentation for medical equipment, and dependable server room infrastructure.',
  },
  {
    id: 'security-comms',
    title: 'CCTV, PABX and IP Phone Solutions',
    subtitle: 'Security and Unified Communications',
    accent: 'slate',
    iconName: 'ShieldCheck',
    points: [
      'IP surveillance and central monitoring',
      'IP-PABX, VoIP routing, and intercom systems',
      'Continuous NVR recording and access control',
    ],
    details:
      'Connect hospital physical security and internal communication with high-definition IP surveillance, centralized storage, and IP-PABX telephony across wards and nursing stations.',
  },
];

export const SOLUTIONS_DATA = [
  {
    id: 'hms',
    name: 'LUCIDCare HMS',
    subtitle: 'Hospital Management and Patient Care System',
    badge: 'Flagship Suite',
    badgeStyle: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    accent: 'emerald',
    buttonBg: 'bg-emerald-700 hover:bg-emerald-800',
    iconBg: 'bg-emerald-700',
    iconName: 'Hospital',
    description:
      'Complete hospital platform uniting outpatient, inpatient, billing, pharmacy, operating theater, and medical records.',
    features: [
      'OPD, IPD and Emergency Management',
      'OT, ICU and Ward Management',
      'Billing, Accounting and Corporate Panels',
      'Pharmacy and Central Inventory',
      'Electronic Medical Records',
    ],
    image: null,
    highlights: [
      'Role-based dashboards for doctors, nurses, cashiers, and management',
      'Integrated VAT, discount approval workflows, and corporate credit billing',
      'Real-time bed occupancy tracking and automated discharge summaries',
    ],
  },
  {
    id: 'lis',
    name: 'LUCID LIS',
    subtitle: 'Laboratory Information and Instrument Integration',
    badge: '99.9% Accuracy',
    badgeStyle: 'bg-teal-50 text-teal-700 border-teal-200',
    accent: 'teal',
    buttonBg: 'bg-teal-700 hover:bg-teal-800',
    iconBg: 'bg-teal-700',
    iconName: 'FlaskConical',
    description:
      'End-to-end diagnostic laboratory automation with two-way analyzer interfacing and automated reporting.',
    features: [
      'Two-way Analyzer Integration',
      'Barcode Sample Tracking',
      'Automated Verification and Quality Control',
      'Online Portal and SMS Report Alerts',
      'Pathology and Radiology Reporting',
    ],
    image: lucidLisPhoto,
    imageCaption:
      'LUCID LIS terminal connected with clinical chemistry and hematology analyzers.',
    highlights: [
      'Direct ASTM and HL7 interfacing with clinical laboratory analyzers',
      'Reduced manual entry errors with automated sample barcode routing',
      'Online patient report delivery and SMS notifications',
    ],
  },
  {
    id: 'qms',
    name: 'LUCID QMS',
    subtitle: 'Queue Management and Patient Flow System',
    badge: 'Smart Queue',
    badgeStyle: 'bg-slate-100 text-slate-700 border-slate-200',
    accent: 'slate',
    buttonBg: 'bg-slate-700 hover:bg-slate-800',
    iconBg: 'bg-slate-700',
    iconName: 'MonitorPlay',
    description:
      'Token dispensing, digital display boards, and doctor or counter routing to reduce patient waiting times.',
    features: [
      'Touch Kiosk and Token Printing',
      'Digital Waiting Room Displays',
      'Counter and Doctor Room Routing',
      'Voice Announcement System',
      'Waiting Time Analytics',
    ],
    image: null,
    highlights: [
      'Synchronizes with outpatient doctor schedules and sample collection booths',
      'Supports priority queuing for senior citizens and urgent cases',
      'Live queue monitoring for floor supervisors and administrators',
    ],
  },
];

export const PARTNERS_DATA = [
  { name: 'AFIP Dhaka', category: 'Healthcare', abbr: 'AFIP', logo: dgmsLogoImg },
  { name: 'CMH Dhaka', category: 'Healthcare', abbr: 'CMH', logo: armyMedicalCorpsImg },
  { name: 'CMH Bogra', category: 'Healthcare', abbr: 'CMH', logo: armyMedicalCorpsImg },
  { name: 'SAP Saidpur', category: 'Healthcare', abbr: 'SAP', logo: sapSaidpurLogoImg },
  {
    name: 'Kurmitola General Hospital',
    category: 'Healthcare',
    abbr: 'KGH',
    logo: bdGovtSealImg,
  },
  {
    name: 'Narshingdi Sadar Hospital',
    category: 'Healthcare',
    abbr: 'NSH',
    logo: bdGovtSealImg,
  },
  { name: 'NILMRC', category: 'Healthcare', abbr: 'NILMRC', logo: nilmrcLogoImg },
  { name: 'ShSMCH', category: 'Healthcare', abbr: 'ShSMCH', logo: shsmchCrestImg },
  { name: 'Sonar Bangla Foundation', category: 'Healthcare', abbr: 'SBF', logo: sbfLogoImg },
  {
    name: 'Sunrise Medical Care',
    category: 'Healthcare',
    abbr: 'SMC',
    logo: sunriseMedicalLogoImg,
  },
  {
    name: 'Shaheed Ziaur Rahman Medical College Hospital',
    category: 'Healthcare',
    abbr: 'SZMCH',
    logo: szmcLogoImg,
  },
  {
    name: 'M.N. Huda Construction Ltd',
    category: 'Construction',
    abbr: 'MNH',
    logo: mnHudaLogoImg,
  },
  {
    name: 'Lucid Engineering Solution',
    category: 'Construction',
    abbr: 'LES',
    logo: lucidEngineeringLogoImg,
  },
  {
    name: 'Lucid Health Care',
    category: 'Healthcare',
    abbr: 'LHC',
    logo: lucidHealthcareLogoImg,
  },
];

export const TEAM_DATA = [
  {
    name: 'Md. Nurul Huda',
    role: 'Chairman',
    photo: nurulHudaPhoto,
  },
  {
    name: 'Md. Neamatul Huda',
    role: 'Director',
    photo: neamatulHudaPhoto,
  },
  {
    name: 'Maj. Saif Khan(Retd.)',
    role: 'Advisor & Consultant',
    photo: saifKhanPhoto,
  },
  {
    name: 'Engr. Md Omar Faruque Sohel',
    role: 'Head of Technology & Development',
    photo: omarFaruqueSohelPhoto,
  },
];

export const GALLERY_CATEGORIES = [
  'All Implementations',
  'Hospital Training',
  'Leadership & MOUs',
  'Live Deployments',
];

export const GALLERY_ITEMS = [
  {
    id: 'hms-onboarding',
    category: 'Hospital Training',
    title: 'HMS Clinical Staff Onboarding',
    description:
      'Hands-on workstation training for nursing and OPD registration teams in Dhaka.',
    image: galleryOnboardingImg,
  },
  {
    id: 'executive-briefing',
    category: 'Hospital Training',
    title: 'Executive Auditorium Briefing',
    description:
      'Departmental rollout walkthrough for hospital directors and senior physicians.',
    image: galleryAuditoriumImg,
  },
  {
    id: 'joint-committee',
    category: 'Leadership & MOUs',
    title: 'Joint Implementation Committee',
    description:
      'Project milestone review with hospital administration and clinical department heads.',
    image: galleryCommitteeImg,
  },
  {
    id: 'kurmitola-opd',
    category: 'Live Deployments',
    title: 'Kurmitola General OPD Desk',
    description:
      'Live online patient appointment and automated token printing at the registration counter.',
    image: galleryOpdDeskImg,
  },
  {
    id: 'shsmch-handover',
    category: 'Leadership & MOUs',
    title: 'ShSMCH Dhaka Handover',
    description:
      'Official system documentation handover with the Hospital Director at ShSMCH, Dhaka.',
    image: galleryHandoverImg,
  },
  {
    id: 'lis-integration',
    category: 'Live Deployments',
    title: 'LUCID LIS Analyzer Integration',
    description:
      'Engineers configuring bi-directional diagnostic analyzer interfacing in pathology labs.',
    image: lucidLisPhoto,
  },
];

export const CONTACT_INFO = {
  phones: ['+8801894839309', '+8801894839310', '+8801894839311'],
  email: 'info@lucidtech.com.bd',
  website: 'www.lucidtech.com.bd',
  address: 'Rahman Lucid Tower, Wing-1, Level# 2, 19/3 Kakrail, Dhaka',
  hours: 'Sun-Thu: 9:30 AM - 6:30 PM',
};

export const FOOTER_PRODUCTS = [
  { label: 'LUCIDCare HMS', id: 'hms' },
  { label: 'LUCID LIS', id: 'lis' },
  { label: 'LUCID QMS', id: 'qms' },
  { label: 'LUCID PMIMS', id: 'hms' },
];

export const PRODUCT_PAGES = {
  lis: {
    id: 'lis',
    accent: 'emerald',
    badgeIcon: 'FlaskConical',
    categoryLabel: 'Laboratory Information System',
    name: 'LUCID LIS',
    tagline: 'Advanced Lab Management & Blood Banking',
    description:
      'Laboratory Information System in Bangladesh serving diagnostic centers with patient management, blood banking, automated analyzer interfacing, and digital reporting.',
    stats: [
      { value: '200+', label: 'Diagnostic Labs', icon: 'FlaskConical' },
      { value: '100%', label: 'Barcode Accuracy', icon: 'QrCode' },
    ],
    image: lucidLisPhoto,
    highlightsBar: ['HL7 & ASTM Analyzer Ready', 'SMS & Web Report Portal'],
    modulesHeading: 'Laboratory Information System Core Modules',
    modulesSubheading:
      'End-to-end pathology, microbiology, biochemistry, and blood bank automation engineered for accurate diagnostics.',
    modules: [
      {
        title: 'Patient Management',
        description:
          'Rapid diagnostic registration, referral doctor tracking, and unified patient test history across visits.',
        icon: 'UserCheck',
      },
      {
        title: 'Investigation Management',
        description:
          'Automated sample barcoding, worklist routing, abnormal value flagging, and pathologist electronic approval.',
        icon: 'FlaskConical',
      },
      {
        title: 'Blood Bank Management',
        description:
          'Donor screening, component separation, cross-matching logs, and real-time blood group stock alerts.',
        icon: 'Droplets',
      },
      {
        title: 'Analyzer Interfacing',
        description:
          'Two-way HL7 and ASTM integration with hematology, biochemistry, and immunoassay machines.',
        icon: 'Cable',
      },
      {
        title: 'Appointment Scheduling',
        description:
          'Home sample collection scheduling, phlebotomist dispatch, and automated SMS and web report notifications.',
        icon: 'CalendarCheck',
      },
      {
        title: 'Billing & Accounts',
        description:
          'Corporate discount packages, referrer commission ledger, and daily shift-wise cash reconciliation.',
        icon: 'Receipt',
      },
    ],
  },
  hms: {
    id: 'hms',
    accent: 'emerald',
    badgeIcon: 'Hospital',
    categoryLabel: 'Hospital Management System',
    name: 'LUCIDCare HMS',
    tagline: 'Complete Clinical & Hospital Operations',
    description:
      'Comprehensive Hospital Management System connecting outpatient, inpatient, operating theater, pharmacy, billing, and electronic medical records on one unified platform.',
    stats: [
      { value: '25+', label: 'Hospital Deployments', icon: 'Hospital' },
      { value: '99.9%', label: 'System Uptime', icon: 'Activity' },
    ],
    image: heroDashboardPhoto,
    highlightsBar: ['OPD, IPD & Emergency Unified', 'Integrated Pharmacy & Billing'],
    modulesHeading: 'Hospital Management System Core Modules',
    modulesSubheading:
      'Integrated clinical and administrative modules built for medical colleges, specialized hospitals, and private clinics.',
    modules: [
      {
        title: 'OPD & Registration',
        description:
          'Fast patient registration, doctor consultation scheduling, vital signs capture, and prescription generation.',
        icon: 'Stethoscope',
      },
      {
        title: 'IPD & Ward Management',
        description:
          'Real-time bed occupancy map, admission and transfer workflows, nursing notes, and discharge summaries.',
        icon: 'BedDouble',
      },
      {
        title: 'OT & ICU Coordination',
        description:
          'Operating theater scheduling, anesthesia records, surgical checklists, and critical care monitoring logs.',
        icon: 'Activity',
      },
      {
        title: 'Pharmacy & Inventory',
        description:
          'Central store requisition, batch and expiry tracking, ward dispensing, and automated low-stock alerts.',
        icon: 'Pill',
      },
      {
        title: 'Billing & Corporate Accounts',
        description:
          'Unified patient invoicing, advance deposit tracking, corporate panel billing, and financial reporting.',
        icon: 'Receipt',
      },
      {
        title: 'Electronic Medical Records',
        description:
          'Structured clinical history, diagnostic attachments, discharge records, and role-based access control.',
        icon: 'FileText',
      },
    ],
  },
  qms: {
    id: 'qms',
    accent: 'slate',
    badgeIcon: 'MonitorPlay',
    categoryLabel: 'Queue Management System',
    name: 'LUCID QMS',
    tagline: 'Structured Patient Flow & Counter Routing',
    description:
      'Queue Management System designed for high-volume hospital outpatient departments, diagnostic sample booths, and billing counters to reduce patient waiting time.',
    stats: [
      { value: '45%', label: 'Faster Patient Flow', icon: 'Clock' },
      { value: '24/7', label: 'Display Synchronization', icon: 'Tv' },
    ],
    image: qmsCmhDhakaPhoto,
    imageFit: 'contain',
    highlightsBar: ['Touch Kiosk & Token Printing', 'Bangla & English Voice Calls'],
    modulesHeading: 'Queue Management System Core Modules',
    modulesSubheading:
      'Token dispensing, waiting room screens, and real-time counter routing engineered for organized hospital reception areas.',
    modules: [
      {
        title: 'Token Dispenser Kiosk',
        description:
          'Self-service touch kiosk and thermal token printing categorized by department, doctor, or service counter.',
        icon: 'Ticket',
      },
      {
        title: 'Digital Waiting Displays',
        description:
          'High-visibility LED and TV signage boards showing active token numbers, room assignments, and next-in-line alerts.',
        icon: 'Tv',
      },
      {
        title: 'Voice Announcement',
        description:
          'Automated audio calling in Bangla and English synced directly with counter and consultation room calls.',
        icon: 'Volume2',
      },
      {
        title: 'Doctor & Counter Routing',
        description:
          'Flexible routing across outpatient chambers, sample collection booths, pharmacy windows, and billing desks.',
        icon: 'UserCheck',
      },
      {
        title: 'Priority Queue Handling',
        description:
          'Dedicated priority rules for emergency cases, senior citizens, and scheduled appointments.',
        icon: 'CalendarCheck',
      },
      {
        title: 'Wait Time Analytics',
        description:
          'Live dashboards tracking average service duration, peak hours, and counter throughput for administrators.',
        icon: 'BarChart3',
      },
    ],
  },
};
