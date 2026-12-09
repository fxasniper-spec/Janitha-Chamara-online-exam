/**
 * Supabase Client Configuration (Public Browser Credentials)
 * Centralized in /assets/js/site-config.js (window.SITE_CONFIG.supabase).
 */
(function () {
  'use strict';

  var cfg = window.sampleSiteConfig || window.SITE_CONFIG || {};
  var siteSupabase = cfg.supabase || {};
  window.SUPABASE_CONFIG = {
    url: siteSupabase.url || '',
    publishableKey: siteSupabase.publishableKey || ''
  };
})();
