import { useEffect, useState } from 'react';
import { CLASS_SCHEDULES, ScheduleClassItem, SITE_BRAND } from '../config/siteContent';

export interface LiveSiteSettings {
  examYear: string;
  batchSuffix: string;
  schedules: ScheduleClassItem[];
}

const CACHE_KEY = 'jc_landing_settings_cache';

const SUPABASE_URL = (
  import.meta.env.VITE_SUPABASE_URL || 'https://ambzljoujgrubdzydyhs.supabase.co'
).replace(/\/+$/, '');

const SUPABASE_PUBLISHABLE_KEY =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  'sb_publishable_OpNR3OJm2-tl1zu1J8ZzuQ_PXWrXvQz';

const DEFAULT_SETTINGS: LiveSiteSettings = {
  examYear: SITE_BRAND.examYear,
  batchSuffix: SITE_BRAND.headlineAccent,
  schedules: CLASS_SCHEDULES,
};

function sanitizeScheduleItem(raw: unknown, idx: number): ScheduleClassItem | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  const title = typeof obj.title === 'string' ? obj.title.trim() : '';
  const sinhalaTime = typeof obj.sinhalaTime === 'string' ? obj.sinhalaTime.trim() : '';
  if (!title && !sinhalaTime) return null;

  const englishTime =
    typeof obj.englishTime === 'string' && obj.englishTime.trim()
      ? obj.englishTime.trim()
      : sinhalaTime;
  const mode = obj.mode === 'Online' ? 'Online' : 'Physical';
  const location =
    typeof obj.location === 'string' && obj.location.trim()
      ? obj.location.trim()
      : title;
  const dayBadge =
    typeof obj.dayBadge === 'string' && obj.dayBadge.trim()
      ? obj.dayBadge.trim()
      : mode === 'Online'
        ? 'Online Class'
        : 'Physical Class';
  const highlights = Array.isArray(obj.highlights)
    ? obj.highlights
        .map((h) => (typeof h === 'string' ? h.trim() : ''))
        .filter(Boolean)
    : [];

  return {
    id:
      typeof obj.id === 'string' && obj.id.trim()
        ? obj.id.trim()
        : `schedule-${idx}`,
    title: title || location,
    sinhalaTime,
    englishTime,
    mode,
    location,
    dayBadge,
    highlights: highlights.length
      ? highlights
      : ['Complete Theory, Workbook & Exam Preparation'],
  };
}

export function parseLandingSettings(rawLanding: unknown): LiveSiteSettings {
  if (!rawLanding || typeof rawLanding !== 'object') {
    return DEFAULT_SETTINGS;
  }
  const landing = rawLanding as Record<string, unknown>;

  const examYear =
    typeof landing.heroExamYear === 'string' && landing.heroExamYear.trim()
      ? landing.heroExamYear.trim()
      : DEFAULT_SETTINGS.examYear;

  const batchSuffix =
    typeof landing.heroBatchSuffix === 'string' && landing.heroBatchSuffix.trim()
      ? landing.heroBatchSuffix.trim()
      : DEFAULT_SETTINGS.batchSuffix;

  const rawSchedules = Array.isArray(landing.heroSchedules)
    ? landing.heroSchedules
        .map((item, idx) => sanitizeScheduleItem(item, idx))
        .filter((item): item is ScheduleClassItem => item !== null)
    : [];

  return {
    examYear,
    batchSuffix,
    schedules: rawSchedules.length ? rawSchedules : DEFAULT_SETTINGS.schedules,
  };
}

function readCachedSettings(): LiveSiteSettings {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return parseLandingSettings(JSON.parse(raw));
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function useSiteSettings(): LiveSiteSettings {
  const [settings, setSettings] = useState<LiveSiteSettings>(() => readCachedSettings());

  useEffect(() => {
    let active = true;

    async function fetchLiveSettings() {
      if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) return;
      try {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/settings?id=eq.1&select=data`, {
          headers: {
            apikey: SUPABASE_PUBLISHABLE_KEY,
            Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
          },
          cache: 'no-store',
        });
        if (!res.ok) return;
        const rows = (await res.json()) as Array<{ data?: { landing?: unknown } }>;
        const landing = rows?.[0]?.data?.landing;
        if (!active || !landing || typeof landing !== 'object') return;

        const parsed = parseLandingSettings(landing);
        setSettings(parsed);
        try {
          window.localStorage.setItem(CACHE_KEY, JSON.stringify(landing));
        } catch {
          // ignore storage quota errors
        }
      } catch {
        // retain cached / default settings on offline or transient failure
      }
    }

    fetchLiveSettings();
    return () => {
      active = false;
    };
  }, []);

  return settings;
}
