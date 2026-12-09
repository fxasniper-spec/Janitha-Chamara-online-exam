/**
 * Sample Online Class & Exam Portal Template — Landing Sections Controller
 */
(function () {
  'use strict';

  var shared = window.sampleSiteConfig || window.SITE_CONFIG || {};
  var LANDING_CONFIG = {
    whatsappNumber: shared.whatsappNumber || '',
    whatsappMessage: shared.whatsappMessage || 'ආයුබෝවන්, මාර්ගගත පන්ති සහ විභාග පද්ධතිය පිළිබඳ විමසීමට කැමැත්තෙමි.',
    contact: {
      phone: shared.phone || '076 7133 770 | 071 763 3770',
      email: shared.email || '',
      location: shared.location || 'Insitha - Panadura · Ryder - Thalpitiya · Online Islandwide'
    },
    social: {
      facebook: shared.facebookUrl || '',
      youtube: shared.youtubeUrl || '',
      whatsapp: shared.whatsappUrl || '#'
    },
    links: {
      signIn: './portal/index.html',
      classModules: './portal/index.html?section=modules',
      onlineExams: './portal/index.html?section=exams',
      studentPortal: './portal/index.html?section=portal',
      enrol: '#enrol'
    },
    // Editable counts for the Deep Green Stats Strip
    stats: [
      { id: 'stat-students', target: 1200, suffix: '+', label: 'ලියාපදිංචි සිසුන්' },
      { id: 'stat-lessons', target: 85, suffix: '+', label: 'පටිගත කළ පාඩම්' },
      { id: 'stat-exams', target: 40, suffix: '+', label: 'මාර්ගගත විභාග' },
      { id: 'stat-papers', target: 120, suffix: '+', label: 'පුහුණු ප්‍රශ්න පත්‍ර' }
    ]
  };

  window.LANDING_CONFIG = LANDING_CONFIG;

  var rawWaDigits = String(LANDING_CONFIG.whatsappNumber || '').replace(/[^\d]/g, '');
  var waUrl = (LANDING_CONFIG.social.whatsapp && LANDING_CONFIG.social.whatsapp !== '#')
    ? LANDING_CONFIG.social.whatsapp
    : (rawWaDigits
        ? ('https://wa.me/' + rawWaDigits + '?text=' + encodeURIComponent(LANDING_CONFIG.whatsappMessage))
        : '#');

  function hydrateEditableLinks() {
    document.querySelectorAll('[data-whatsapp-link]').forEach(function (el) {
      el.setAttribute('href', waUrl);
      if (waUrl === '#') {
        el.removeAttribute('target');
        el.removeAttribute('rel');
      }
    });

    var phoneEl = document.querySelector('[data-contact="phone"]');
    if (phoneEl) phoneEl.textContent = LANDING_CONFIG.contact.phone;

    var emailEl = document.querySelector('[data-contact="email"]');
    if (emailEl) {
      var emailRow = emailEl.closest('.footer-contact-item');
      if (LANDING_CONFIG.contact.email) {
        emailEl.textContent = LANDING_CONFIG.contact.email;
        if (emailRow) {
          emailRow.hidden = false;
          emailRow.style.display = '';
        }
      } else {
        emailEl.textContent = '';
        if (emailRow) {
          emailRow.hidden = true;
          emailRow.style.display = 'none';
        }
      }
    }

    var locEl = document.querySelector('[data-contact="location"]');
    if (locEl) locEl.textContent = LANDING_CONFIG.contact.location;

    var fbEl = document.querySelector('[data-social="facebook"]');
    if (fbEl) {
      if (LANDING_CONFIG.social.facebook) {
        fbEl.setAttribute('href', LANDING_CONFIG.social.facebook);
        fbEl.hidden = false;
        fbEl.style.display = '';
      } else {
        fbEl.hidden = true;
        fbEl.style.display = 'none';
      }
    }

    var ytEl = document.querySelector('[data-social="youtube"]');
    if (ytEl) {
      if (LANDING_CONFIG.social.youtube) {
        ytEl.setAttribute('href', LANDING_CONFIG.social.youtube);
        ytEl.hidden = false;
        ytEl.style.display = '';
      } else {
        ytEl.hidden = true;
        ytEl.style.display = 'none';
      }
    }

    document.querySelectorAll('[data-section-portal]').forEach(function (el) {
      var target = el.getAttribute('data-section-portal');
      var url = LANDING_CONFIG.links[target] || LANDING_CONFIG.links.signIn;
      el.setAttribute('href', url);
    });
  }

  function initScrollReveal() {
    var revealEls = document.querySelectorAll('.scroll-reveal');
    if (!revealEls.length) return;

    var prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  }

  function initStatCounters() {
    var strip = document.getElementById('stats');
    if (!strip) return;

    var hasAnimated = false;
    var prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function renderFinalStats() {
      LANDING_CONFIG.stats.forEach(function (item) {
        var el = document.getElementById(item.id);
        if (el) {
          el.textContent = item.target.toLocaleString() + (item.suffix || '');
        }
      });
    }

    function runCounters() {
      if (hasAnimated) return;
      hasAnimated = true;

      if (prefersReduced) {
        renderFinalStats();
        return;
      }

      var duration = 1100;
      var startTime = performance.now();

      function tick(now) {
        var progress = Math.min((now - startTime) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);

        LANDING_CONFIG.stats.forEach(function (item) {
          var el = document.getElementById(item.id);
          if (!el) return;
          var current = Math.round(item.target * eased);
          el.textContent = current.toLocaleString() + (item.suffix || '');
        });

        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          renderFinalStats();
        }
      }

      requestAnimationFrame(tick);
    }

    if (!('IntersectionObserver' in window)) {
      renderFinalStats();
      return;
    }

    var statsObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            runCounters();
            statsObserver.disconnect();
          }
        });
      },
      { threshold: 0.25 }
    );

    statsObserver.observe(strip);
  }

  function initFaqAccordion() {
    var faqItems = document.querySelectorAll('.faq-item');
    if (!faqItems.length) return;

    faqItems.forEach(function (item) {
      var trigger = item.querySelector('.faq-trigger');
      if (!trigger) return;

      trigger.addEventListener('click', function () {
        var isAlreadyOpen = item.classList.contains('is-open');

        faqItems.forEach(function (other) {
          other.classList.remove('is-open');
          var otherBtn = other.querySelector('.faq-trigger');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        });

        if (!isAlreadyOpen) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  function initBackToTop() {
    var btn = document.getElementById('back-to-top-btn');
    if (!btn) return;

    function updateVisibility() {
      if (window.scrollY > 420) {
        btn.classList.add('is-visible');
      } else {
        btn.classList.remove('is-visible');
      }
    }

    window.addEventListener('scroll', updateVisibility, { passive: true });
    updateVisibility();

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  hydrateEditableLinks();
  initScrollReveal();
  initStatCounters();
  initFaqAccordion();
  initBackToTop();
})();
