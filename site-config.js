/* ==========================================================================
   SAMPLE ONLINE CLASS & EXAM PORTAL TEMPLATE — SHARED SITE CONFIGURATION
   Centralized single source of truth (`sampleSiteConfig`) for teacher/brand
   display values, institutes, media paths, and theme tokens across the
   public landing page and online exam portal.
   Swap values here to customize for any teacher or subject without editing
   individual components.
   ========================================================================== */
(function (global) {
  'use strict';

  var sampleSiteConfig = {
    supabase: {
      url: 'https://prshxhbqsfwtaayogjxp.supabase.co',
      publishableKey: 'sb_publishable_oJiqCd2iu6rDBOduxqd2pw_LpGJZ_-K'
    },

    /* Teacher & Brand Identity */
    teacherName: 'ගුරුවරයාගේ නම',
    teacherNameEn: 'Teacher Name',
    brandName: 'ගුරුවරයාගේ නම | මාර්ගගත විභාග ද්වාරය',
    brandShort: 'ගුරුවරයාගේ නම',
    subject: 'විෂය නාමය',
    subjectEn: 'Subject Name',
    courseTitle: 'විෂය නාමය — සිද්ධාන්ත සහ පුනරීක්ෂණ',
    tagline: 'ගුරුවරයාගේ නම — විශ්වාසනීය මාර්ගගත ඉගැන්වීම',
    academicYear: '2027–2028 A/L',

    /* Landing Hero & About Display Copy */
    heroTag: 'විෂය නාමය',
    heroHeadline: 'මාර්ගගත පන්ති සහ විභාග පද්ධතිය',
    heroSublineAccent: 'සිද්ධාන්ත',
    speechBubble: 'පැහැදිලි මඟපෙන්වීම සමඟ විශිෂ්ට ප්‍රතිඵල',
    topicChips: ['ඒකකය 01', 'ඒකකය 02', 'ඒකකය 03', 'ඒකකය 04', 'පුනරීක්ෂණ', 'සිද්ධාන්ත'],
    aboutTitle: 'ගුරුවරයාගේ නම',
    aboutDegree: 'විෂය නාමය — විශ්වාසනීය මාර්ගගත ඉගැන්වීම',
    aboutBio: 'විෂය නිර්දේශය සරල, ක්‍රමවත් සහ පැහැදිලි ලෙස උගන්වමින් සෑම සිසුවෙකුටම විභාගයේ ඉහළම ප්‍රතිඵලයක් කරා ළඟා වීමට මඟ පෙන්වයි. සෑම පාඩමක්ම ශක්තිමත් සිද්ධාන්ත පදනමක් සහ විභාග රටාවට ගැළපෙන පිළිතුරු ලිවීමේ ක්‍රමවේදයන් සමඟ සැලසුම් කර ඇත.',
    copyrightText: '© ගුරුවරයාගේ නම. සියලුම හිමිකම් ඇවිරිණි.',

    /* Contact & Social Placeholders */
    phone: '07X XXX XXXX',
    phoneIntl: '+94 7X XXX XXXX',
    whatsappNumber: '',
    whatsappUrl: '#',
    whatsappMessage: 'ආයුබෝවන්, මාර්ගගත පන්ති සහ විභාග පද්ධතිය පිළිබඳ විමසීමට කැමැත්තෙමි.',
    email: '',
    facebookUrl: '',
    youtubeUrl: '',
    websiteUrl: '',

    /* Institutes & Badges */
    institutes: ['ආයතනය 01', 'ආයතනය 02'],
    instituteBadges: ['ආයතන ලාංඡනය 01', 'ආයතන ලාංඡනය 02'],
    location: 'ආයතනය 01 · ආයතනය 02 · දිවයින පුරා මාර්ගගත පන්ති',

    /* Logo Initials & Placeholder Media */
    monogramLeft: 'ව',
    monogramRight: '',
    portalPhoto: '/assets/teacher-placeholder.svg',
    heroCutoutPhoto: '/assets/teacher-placeholder.svg',
    fallbackPhoto: '/assets/teacher-placeholder.svg',

    /* Shared Design System Palette */
    theme: {
      cream: '#FBF7EC',
      cream2: '#F3EEDC',
      paper: '#FFFDF7',
      green900: '#1F3D2B',
      green700: '#2F5A40',
      green500: '#5B7355',
      green100: '#E4EBDD',
      gold: '#C9953A',
      goldSoft: '#F1E2BE',
      text: '#1F2A24',
      muted: '#6B7568'
    }
  };

  global.sampleSiteConfig = sampleSiteConfig;
  global.SITE_CONFIG = sampleSiteConfig;
})(window);
