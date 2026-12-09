/* ==========================================================================
   JANITHA CHAMARA ACCOUNTING — SHARED SITE CONFIGURATION
   Centralized single source of truth (`sampleSiteConfig`) for lecturer/brand
   display values, institutes, media paths, and theme tokens across the
   online exam portal and exports.
   ========================================================================== */
(function (global) {
  'use strict';

  var sampleSiteConfig = {
    supabase: {
      url: 'https://ambzljoujgrubdzydyhs.supabase.co',
      publishableKey: 'sb_publishable_OpNR3OJm2-tl1zu1J8ZzuQ_PXWrXvQz'
    },

    /* Teacher & Brand Identity */
    teacherName: 'JANITHA CHAMARA',
    teacherNameEn: 'JANITHA CHAMARA',
    brandName: 'JANITHA CHAMARA | 2028 A/L Accounting',
    brandShort: 'JANITHA CHAMARA',
    subject: '2028 A/L ACCOUNTING',
    subjectEn: '2028 A/L ACCOUNTING',
    courseTitle: '2028 A/L Accounting — Seminar & Regular Classes',
    tagline: 'B.Com USJP (Sp) | MAAT | ICASL (Corporate Level) | ICMASL (Operational Level) | Audit & Accounting Supervisor (MS)',
    academicYear: '2028 A/L',

    /* Landing Hero & About Display Copy */
    heroTag: '2028 A/L ACCOUNTING',
    heroHeadline: 'SEMINAR & REGULAR CLASSES',
    heroSublineAccent: '2028 A/L',
    speechBubble: "Sri Lanka's Premier A/L Accounting Academy",
    topicChips: ['Double Entry', 'Trial Balance', 'Partnerships', 'Company Accounts', 'Cash Flows', 'MCQ Drills'],
    aboutTitle: 'JANITHA CHAMARA',
    aboutDegree: 'B.Com USJP (Sp) | MAAT | ICASL (Corporate Level) | ICMASL (Operational Level)',
    aboutBio: 'Sri Lanka\'s Premier A/L Accounting Academy — teaching every accounting standard, ledger adjustment, and financial statement from first principles for 2028 A/L excellence.',
    copyrightText: '© 2026 JANITHA CHAMARA ACCOUNTING',

    /* Contact & Social */
    phone: '076 7133 770 | 071 763 3770',
    phoneIntl: '+94 76 7133 770',
    whatsappNumber: '94767133770',
    whatsappUrl: 'https://wa.me/94767133770',
    whatsappMessage: 'Hello, I would like to inquire about 2028 A/L Accounting classes and the Online Exam Portal.',
    email: '',
    facebookUrl: '',
    youtubeUrl: '',
    websiteUrl: '',

    /* Institutes & Badges */
    institutes: ['Insitha - Panadura', 'Ryder - Thalpitiya', 'Online - Islandwide'],
    instituteBadges: ['Insitha - Panadura', 'Ryder - Thalpitiya'],
    location: 'Insitha Panadura · Ryder Thalpitiya · Online Islandwide',

    /* Logo Initials & Media */
    monogramLeft: 'J',
    monogramRight: '',
    portalPhoto: '/assets/janitha-hero-lecturer.png',
    heroCutoutPhoto: '/assets/janitha-hero-lecturer.png',
    fallbackPhoto: '/assets/aistudio/IMG_3541_bc8377ba.png',

    /* Shared Design System Palette (Dark Navy #102038, Crimson #C81E3A, Blush-White #FFF8F9) */
    theme: {
      cream: '#FFF8F9',
      cream2: '#FCECEF',
      paper: '#FFFFFF',
      green900: '#102038',
      green700: '#C81E3A',
      green500: '#1B2E4B',
      green100: '#FCECEF',
      gold: '#C81E3A',
      goldSoft: '#FCECEF',
      text: '#102038',
      muted: '#64748B'
    }
  };

  global.sampleSiteConfig = sampleSiteConfig;
  global.SITE_CONFIG = sampleSiteConfig;
})(window);
