import React from 'react';
import { Phone } from 'lucide-react';
import { NAV_ITEMS, ScheduleClassItem, SITE_BRAND } from '../config/siteContent';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  examYear: string;
  batchSuffix: string;
  schedules: ScheduleClassItem[];
}

export const Footer: React.FC<FooterProps> = ({ examYear, batchSuffix, schedules }) => {
  return (
    <footer className="bg-[#102038] text-slate-300">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <a href="#home" className="inline-block">
              <BrandLogo inverted />
            </a>
            <p className="mt-4 max-w-[380px] text-[13.5px] leading-[1.7] text-slate-300">
              {SITE_BRAND.badgeText}. Structured {examYear} {batchSuffix} Accounting Regular &amp;
              Seminar classes across Panadura, Thalpitiya, and Online Islandwide.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3 text-[14.5px] font-bold text-white tabular-nums">
              <Phone className="h-4 w-4 text-[#F2637B]" aria-hidden="true" />
              <a href={SITE_BRAND.phones[0].href} className="hover:text-[#F2637B] transition-colors">
                {SITE_BRAND.phones[0].display}
              </a>
              <span className="text-slate-500">|</span>
              <a href={SITE_BRAND.phones[1].href} className="hover:text-[#F2637B] transition-colors">
                {SITE_BRAND.phones[1].display}
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h3 className="text-[12px] font-bold tracking-[0.12em] text-white uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-slate-300 transition-colors hover:text-[#F2637B]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Weekly Class Locations */}
          <div className="md:col-span-4">
            <h3 className="text-[12px] font-bold tracking-[0.12em] text-white uppercase">
              {examYear} {batchSuffix} Centers
            </h3>
            <ul className="mt-4 space-y-3 text-[13px]">
              {schedules.map((cls) => (
                <li key={cls.id} className="border-l-2 border-[#C81E3A] pl-3">
                  <p className="sinhala-crisp font-bold text-white">{cls.title}</p>
                  <p className="sinhala-crisp text-slate-300">{cls.sinhalaTime}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10 pt-6 text-[12.5px] text-slate-400">
          <p>
            © {new Date().getFullYear()} {SITE_BRAND.tutorName} — {SITE_BRAND.subject}. All rights
            reserved.
          </p>
          <p>{SITE_BRAND.subheadline}</p>
        </div>
      </div>
    </footer>
  );
};
