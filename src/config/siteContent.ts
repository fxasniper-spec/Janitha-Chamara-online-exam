/**
 * Centralized site content, class schedules, credentials, and asset paths
 * for Janitha Chamara — 2028 A/L Accounting.
 */

import { VITE_R2_PUBLIC_URL, resolveR2MediaUrl } from './r2Media';

export interface ScheduleClassItem {
  id: string;
  title: string;
  sinhalaTime: string;
  englishTime: string;
  mode: 'Physical' | 'Online';
  location: string;
  dayBadge: string;
  highlights: string[];
}

export interface CredentialItem {
  code: string;
  title: string;
  detail: string;
}

export interface SeminarTrackItem {
  id: string;
  tag: string;
  title: string;
  sinhalaSubtitle: string;
  description: string;
  highlights: string[];
}

export const R2_MEDIA_BASE_URL = VITE_R2_PUBLIC_URL;
export { resolveR2MediaUrl };

export const HERO_ASSETS = {
  /**
   * HERO LECTURER PHOTO ASSET
   * Swap the file at `/public/assets/janitha-hero-lecturer.png` or upload
   * to Cloudflare R2 (`lecturer-images/...`) and set `VITE_R2_PUBLIC_URL`.
   */
  lecturerPhoto: './assets/janitha-hero-lecturer.png',
  lecturerR2Key: 'lecturer-images/janitha-hero-lecturer.png',
  lecturerFallbackPhoto: './assets/aistudio/IMG_3541_bc8377ba.png',
  lecturerAlt: 'Janitha Chamara — A/L Accounting Lecturer sitting in red polo shirt',
} as const;

export const SITE_BRAND = {
  tutorName: 'JANITHA CHAMARA',
  subject: 'ACCOUNTING',
  badgeText: "SRI LANKA'S PREMIER A/L ACCOUNTING ACADEMY",
  examYear: '2028',
  headlinePrefix: '2028',
  headlineAccent: 'A/L',
  headlineSubject: 'ACCOUNTING',
  subheadline: 'SEMINAR & REGULAR CLASSES',
  credentialsLine:
    'B.Com USJP (Sp) | MAAT | ICASL (Corporate Level) | ICMASL (Operational Level) | Audit & Accounting Supervisor (MS)',
  phones: [
    { display: '076 7133 770', href: 'tel:+94767133770' },
    { display: '071 763 3770', href: 'tel:+94717633770' },
  ],
  portalHref: './portal/index.html',
} as const;

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home', externalPortal: false },
  { id: 'about', label: 'About Sir', href: '#about', externalPortal: false },
  { id: 'seminars', label: 'Seminars', href: '#seminars', externalPortal: false },
  { id: 'schedule', label: 'Class Schedule', href: '#schedule', externalPortal: false },
  { id: 'portal', label: 'Student Portal', href: './portal/index.html', externalPortal: true },
] as const;

export const CLASS_SCHEDULES: ScheduleClassItem[] = [
  {
    id: 'insitha-panadura',
    title: 'INSITHA - පානදුර',
    sinhalaTime: 'සෙනසුරාදා පෙ.ව. 8.30 - 1.30',
    englishTime: 'Saturday 8.30 AM – 1.30 PM',
    mode: 'Physical',
    location: 'Insitha Institute, Panadura',
    dayBadge: 'Saturday Morning',
    highlights: [
      'Complete 2028 A/L Theory & T-Account Foundations',
      'Printed Sinhala & Bilingual Tutes + Workbook',
      'In-person Past Paper & Speed Drills',
    ],
  },
  {
    id: 'ryder-thalpitiya',
    title: 'RYDER - තල්පිටිය',
    sinhalaTime: 'බ්‍රහස්පතින්දා ප.ව. 3.00 - 5.30',
    englishTime: 'Thursday 3.00 PM – 5.30 PM',
    mode: 'Physical',
    location: 'Ryder Education Center, Thalpitiya',
    dayBadge: 'Thursday Afternoon',
    highlights: [
      'Focused Small-Group Theory & Practical Adjustments',
      'Step-by-Step Financial Statement Preparation',
      'Weekly Spot Tests & Marking Scheme Guidance',
    ],
  },
  {
    id: 'online-islandwide',
    title: 'ONLINE - ලංකාවටම',
    sinhalaTime: 'බ්‍රහස්පතින්දා ප.ව. 6.30 - 9.00',
    englishTime: 'Thursday 6.30 PM – 9.00 PM',
    mode: 'Online',
    location: 'Live Zoom + Recorded LMS Access Islandwide',
    dayBadge: 'Thursday Evening',
    highlights: [
      'Live Interactive Stream Accessible Islandwide',
      'Replay Access & Downloadable PDF Tutes',
      'Timed Online MCQ & Paper Submissions via Portal',
    ],
  },
];

export const CREDENTIALS_LIST: CredentialItem[] = [
  {
    code: 'B.Com USJP (Sp)',
    title: 'University of Sri Jayewardenepura',
    detail: 'Bachelor of Commerce (Special) Honours grounded in financial reporting and auditing.',
  },
  {
    code: 'MAAT',
    title: 'Association of Accounting Technicians',
    detail: 'Qualified Member bringing structured Sri Lankan accounting standards into the classroom.',
  },
  {
    code: 'ICASL',
    title: 'Corporate Level',
    detail: 'Chartered Accountancy training applied to A/L adjustments, partnerships, and company accounts.',
  },
  {
    code: 'ICMASL',
    title: 'Operational Level',
    detail: 'Management & Cost Accounting mastery for high-scoring variance, ratios, and decision questions.',
  },
  {
    code: 'Supervisor (MS)',
    title: 'Audit & Accounting Supervisor',
    detail: 'Hands-on audit and commercial accounting supervision translating real ledgers into A/L clarity.',
  },
];

export const SEMINAR_TRACKS: SeminarTrackItem[] = [
  {
    id: 'theory-foundation',
    tag: 'REGULAR THEORY',
    title: '2028 A/L Complete Syllabus Track',
    sinhalaSubtitle: 'මූලික සිද්ධාන්තයේ සිට විභාග මට්ටම දක්වා ක්‍රමවත්ව',
    description:
      'Every accounting standard, ledger adjustment, and financial statement taught from first principles so students never rely on blind memorization.',
    highlights: [
      'Double-entry mastery & trial balance error correction',
      'Company accounts, partnerships & cash flow statements',
      'Structured Sinhala tutes aligned with national marking schemes',
    ],
  },
  {
    id: 'revision-seminars',
    tag: 'TARGETED SEMINARS',
    title: 'Special Paper & Speed Workshops',
    sinhalaSubtitle: 'ව්‍යුහගත ප්‍රශ්න හා කාල කළමනාකරණ සම්මන්ත්‍රණ',
    description:
      'Intensive problem-solving sessions tackling Paper I MCQs under tight time limits and full Paper II structured adjustments with live walkthroughs.',
    highlights: [
      '10-year past paper classification by adjustment type',
      'Time-boxed MCQ accuracy drills & distractor checks',
      'Examiner report traps & presentation marks checklist',
    ],
  },
  {
    id: 'online-exam-portal',
    tag: 'DIGITAL PORTAL',
    title: 'Online Exams & Instant Rank Tracking',
    sinhalaSubtitle: 'මාර්ගගත බහුවරණ හා PDF විභාග ද්වාරය',
    description:
      'Practice timed weekly MCQ evaluations and PDF structured papers online with automatic grading, district rankings, and review analytics.',
    highlights: [
      'Timed Paper I MCQ engine with instant breakdown',
      'PDF Paper II submission & teacher feedback workflow',
      'Accessible 24/7 from phone, tablet, or laptop',
    ],
  },
];
