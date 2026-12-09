import React, { useState } from 'react';
import { ArrowRight, Phone, Star } from 'lucide-react';
import {
  CLASS_SCHEDULES,
  HERO_ASSETS,
  ScheduleClassItem,
  SITE_BRAND,
} from '../config/siteContent';

interface HeroSectionProps {
  examYear: string;
  batchSuffix: string;
  schedules: ScheduleClassItem[];
  onRegisterClick: (preselectedCenterId?: ScheduleClassItem['id']) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  examYear,
  batchSuffix,
  schedules,
  onRegisterClick,
}) => {
  const [imgSrc, setImgSrc] = useState<string>(HERO_ASSETS.lecturerPhoto);
  const [imgFailed, setImgFailed] = useState(false);

  const handleImgError = () => {
    if (imgSrc !== HERO_ASSETS.lecturerFallbackPhoto) {
      setImgSrc(HERO_ASSETS.lecturerFallbackPhoto);
      return;
    }
    setImgFailed(true);
  };

  const heroGridCols =
    schedules.length === 1
      ? 'grid-cols-1 max-w-[260px]'
      : schedules.length === 2
        ? 'grid-cols-1 sm:grid-cols-2'
        : 'grid-cols-1 sm:grid-cols-3';

  return (
    <section
      id="home"
      aria-labelledby="hero-main-heading"
      className="relative overflow-hidden border-b border-[#F2DCE1] bg-[linear-gradient(112deg,#FFFFFF_0%,#FFFDFD_38%,#FDF0F3_70%,#F9D7DF_100%)]"
    >
      {/* Subtle studio ambient highlight behind the right visual canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.85)_0%,rgba(250,215,224,0.38)_55%,transparent_75%)]"
      />

      <div className="relative mx-auto flex max-w-[1280px] flex-col lg:flex-row lg:items-end justify-between px-4 sm:px-6 lg:px-10 pt-7 sm:pt-9 lg:pt-11">
        {/* LEFT COLUMN: Academy Badge, Headline, Credentials, Schedule Cards, CTAs & Phones */}
        <div className="relative z-20 w-full lg:w-[54%] pb-8 lg:pb-12">
          {/* Dark Navy Top Pill Badge */}
          <div className="inline-flex items-center gap-2 rounded-full bg-[#182B49] px-3.5 sm:px-4 py-1.5 text-[10.5px] sm:text-[11.5px] font-bold tracking-[0.07em] text-white shadow-[0_6px_16px_-4px_rgba(16,32,56,0.28)]">
            <Star
              className="h-3.5 w-3.5 shrink-0 fill-[#E23B4E] text-[#E23B4E]"
              aria-hidden="true"
            />
            <span>{SITE_BRAND.badgeText}</span>
          </div>

          {/* Large Bold Headline */}
          <h1
            id="hero-main-heading"
            className="mt-4 font-extrabold tracking-[-0.028em] leading-[0.98]"
          >
            <span className="block text-[42px] sm:text-[56px] xl:text-[64px]">
              <span className="text-[#102038]">{examYear}</span>{' '}
              <span className="text-[#C81E3A]">{batchSuffix}</span>
            </span>
            <span className="mt-0.5 block text-[40px] sm:text-[54px] xl:text-[62px] text-[#C81E3A]">
              {SITE_BRAND.headlineSubject}
            </span>
          </h1>

          {/* Maroon Subheadline */}
          <p className="mt-2.5 text-[18px] sm:text-[22px] xl:text-[25px] font-extrabold tracking-[-0.01em] text-[#7F1228] uppercase">
            {SITE_BRAND.subheadline}
          </p>

          {/* Tutor Name & Professional Credentials */}
          <div className="mt-4 sm:mt-5">
            <p className="text-[20px] sm:text-[24px] font-extrabold tracking-[-0.01em] text-[#102038] uppercase">
              {SITE_BRAND.tutorName}
            </p>
            <p className="mt-1 max-w-[540px] text-[12px] sm:text-[13px] font-medium leading-[1.6] text-slate-600">
              {SITE_BRAND.credentialsLine}
            </p>
          </div>

          {/* Side-by-Side Clean Schedule Cards */}
          <div className={`mt-5 sm:mt-6 grid ${heroGridCols} gap-2.5 sm:gap-3`}>
            {schedules.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onRegisterClick(item.id)}
                className="group relative flex flex-col justify-center rounded-xl border border-[#F0DADF] bg-white/95 px-3.5 py-3 text-left shadow-[0_6px_18px_-6px_rgba(16,32,56,0.1)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C81E3A]/45 hover:shadow-[0_12px_24px_-8px_rgba(200,30,58,0.2)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E3A] cursor-pointer"
              >
                <span className="sinhala-crisp block text-[12.5px] sm:text-[13px] font-extrabold tracking-tight text-[#C81E3A] leading-[1.45] group-hover:text-[#9E142D]">
                  {item.title}
                </span>
                <span className="sinhala-crisp mt-0.5 block text-[11.5px] sm:text-[12px] font-semibold text-[#102038] leading-[1.55]">
                  {item.sinhalaTime}
                </span>
              </button>
            ))}
          </div>

          {/* Primary & Secondary Action Buttons */}
          <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onRegisterClick()}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C81E3A] px-6 py-3 text-[13.5px] font-bold tracking-[0.04em] text-white uppercase shadow-[0_10px_24px_-6px_rgba(200,30,58,0.48)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#A4162F] hover:shadow-[0_14px_28px_-6px_rgba(200,30,58,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E3A] focus-visible:ring-offset-2 cursor-pointer"
            >
              <span>REGISTER NOW</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
            </button>

            <a
              href="#schedule"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white/85 px-6 py-3 text-[13.5px] font-bold tracking-[0.04em] text-[#102038] uppercase shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#102038] hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#102038]"
            >
              EXPLORE CLASSES
            </a>
          </div>

          {/* Bottom Contact Strip */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5 text-[15px] sm:text-[16.5px] font-bold text-[#102038] tabular-nums">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#C81E3A]/10 text-[#C81E3A]">
              <Phone className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            </span>
            <a
              href={SITE_BRAND.phones[0].href}
              className="transition-colors hover:text-[#C81E3A]"
            >
              {SITE_BRAND.phones[0].display}
            </a>
            <span aria-hidden="true" className="text-slate-400 font-normal">
              |
            </span>
            <a
              href={SITE_BRAND.phones[1].href}
              className="transition-colors hover:text-[#C81E3A]"
            >
              {SITE_BRAND.phones[1].display}
            </a>
          </div>
        </div>

        {/* RIGHT COLUMN: Curved Crimson/Navy Accents, Faded Exam Year Typography, Charts & Lecturer Cutout */}
        <div className="relative z-10 w-full lg:w-[46%] min-h-[390px] sm:min-h-[470px] lg:min-h-[590px] xl:min-h-[620px] flex items-end justify-center lg:justify-end">
          {/* Decorative Curved Crimson & Navy Swooshes + Subtle Accounting Charts */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-visible">
            {/* Large Faded Background Typography (Dynamic Exam Year & "ACCOUNTING") behind the lecturer */}
            <div className="absolute inset-x-0 top-[7%] sm:top-[9%] lg:top-[11%] flex flex-col items-center lg:items-end lg:pr-2 select-none">
              <span className="block text-[96px] sm:text-[138px] lg:text-[152px] xl:text-[172px] font-extrabold leading-[0.82] tracking-[-0.04em] bg-gradient-to-b from-[#C81E3A]/45 via-[#C81E3A]/35 to-[#C81E3A]/15 bg-clip-text text-transparent">
                {examYear}
              </span>
              <span className="mt-1 block text-[30px] sm:text-[42px] lg:text-[46px] xl:text-[52px] font-extrabold leading-none tracking-[0.02em] text-[#102038]/80">
                ACCOUNTING
              </span>
            </div>

            {/* Curved Crimson & Navy Accent Sweeps arcing diagonally from bottom-left to right */}
            <svg
              viewBox="0 0 600 540"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="absolute -bottom-2 -right-6 sm:-right-10 w-[112%] max-w-none h-[85%] opacity-95"
              preserveAspectRatio="none"
            >
              {/* Soft blush halo arc */}
              <path
                d="M18 540 C105 340, 295 290, 600 220 L600 540 Z"
                fill="rgba(255,255,255,0.45)"
              />
              {/* Main Crimson sweeping ribbon */}
              <path
                d="M40 540 C130 355, 315 315, 600 235 L600 540 Z"
                fill="#D42340"
                fillOpacity="0.88"
              />
              {/* Deep Navy contrast ribbon */}
              <path
                d="M148 540 C225 385, 370 315, 600 185 L600 250 C400 340, 265 405, 200 540 Z"
                fill="#102038"
              />
              {/* Fine outer crimson accent line */}
              <path
                d="M20 540 C108 332, 300 282, 588 180"
                stroke="#C81E3A"
                strokeWidth="2.5"
                strokeOpacity="0.4"
              />
              {/* Subtle rising arrow glow behind "2028" */}
              <path
                d="M445 170 L535 58 M535 58 L508 63 M535 58 L533 84"
                stroke="#F5B3BE"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeOpacity="0.45"
              />
            </svg>

            {/* Floating Motif 1: Frosted Bar Chart Card (Left-Mid behind stool arm) */}
            <div className="hidden sm:flex absolute left-[2%] lg:-left-[6%] top-[46%] w-[108px] h-[82px] rounded-xl border border-white/80 bg-white/80 p-3 shadow-[0_10px_24px_-8px_rgba(16,32,56,0.12)] backdrop-blur-sm items-end justify-between gap-1.5">
              <span className="w-2.5 h-[36%] rounded-t bg-[#93A3B8]/60" />
              <span className="w-2.5 h-[62%] rounded-t bg-[#E11D48]/65" />
              <span className="w-2.5 h-[48%] rounded-t bg-[#102038]/55" />
              <span className="w-2.5 h-[76%] rounded-t bg-[#E11D48]/55" />
              <span className="w-2.5 h-[92%] rounded-t bg-[#C81E3A]/45" />
            </div>

            {/* Floating Motif 2: Ledger / Journal Sheet Card (Bottom-Left) */}
            <div className="hidden sm:flex absolute left-[5%] lg:left-0 bottom-[13%] w-[72px] h-[84px] -rotate-12 rounded-xl border border-white/80 bg-white/85 p-3 shadow-[0_10px_24px_-8px_rgba(16,32,56,0.12)] backdrop-blur-sm flex-col justify-center gap-2">
              <span className="h-1.5 w-8 rounded-full bg-[#C81E3A]/45" />
              <span className="h-1.5 w-full rounded-full bg-slate-300/80" />
              <span className="h-1.5 w-full rounded-full bg-slate-300/80" />
              <span className="h-1.5 w-9 rounded-full bg-slate-300/80" />
              <span className="h-1.5 w-7 rounded-full bg-[#C81E3A]/35" />
            </div>

            {/* Floating Motif 3: Pie Chart Circle (Bottom-Left over Crimson Arc) */}
            <svg
              viewBox="0 0 64 64"
              className="hidden sm:block absolute left-[16%] lg:left-[12%] bottom-[4%] h-12 w-12 drop-shadow-sm"
            >
              <circle cx="32" cy="32" r="24" fill="#F8A8B6" fillOpacity="0.85" />
              <path d="M32 32 L32 8 A24 24 0 0 1 56 32 Z" fill="#102038" fillOpacity="0.55" />
              <path d="M32 32 L56 32 A24 24 0 0 1 38 55 Z" fill="#C81E3A" fillOpacity="0.85" />
            </svg>

            {/* Floating Motif 4: Open Accounting Ledger / Notebook (Mid-Right) */}
            <div className="hidden sm:flex absolute right-[3%] top-[44%] h-[58px] w-[72px] rotate-[10deg] rounded-xl border border-white/80 bg-white/85 p-2.5 shadow-[0_10px_22px_-8px_rgba(16,32,56,0.14)] backdrop-blur-sm items-center justify-center">
              <svg viewBox="0 0 48 36" fill="none" className="w-11 h-8">
                <path
                  d="M24 7 C18 4 9 4 4 7 V29 C9 26 18 26 24 29 C30 26 39 26 44 29 V7 C39 4 30 4 24 7 Z"
                  fill="#FCECEF"
                  stroke="#C81E3A"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <line x1="24" y1="7" x2="24" y2="29" stroke="#C81E3A" strokeWidth="1.6" />
                <line x1="9" y1="14" x2="19" y2="14" stroke="#102038" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="9" y1="19" x2="19" y2="19" stroke="#102038" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="29" y1="14" x2="39" y2="14" stroke="#102038" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="29" y1="19" x2="39" y2="19" stroke="#102038" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>

            {/* Floating Motif 5: Upward Growth Chart Card (Lower-Right) */}
            <div className="hidden sm:flex absolute right-[1%] bottom-[17%] h-[84px] w-[108px] rounded-xl border border-white/85 bg-white/90 p-3 shadow-[0_12px_26px_-8px_rgba(16,32,56,0.18)] backdrop-blur-sm flex-col justify-end">
              <svg viewBox="0 0 84 54" fill="none" className="w-full h-full">
                <rect x="6" y="34" width="10" height="16" rx="2" fill="#F299A8" />
                <rect x="22" y="26" width="10" height="24" rx="2" fill="#E35B72" />
                <rect x="38" y="29" width="10" height="21" rx="2" fill="#F299A8" />
                <rect x="54" y="18" width="10" height="32" rx="2" fill="#C81E3A" />
                <rect x="70" y="12" width="10" height="38" rx="2" fill="#102038" />
                <path
                  d="M8 27 L27 16 L43 21 L73 5"
                  stroke="#C81E3A"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M66 4 L75 4 L74 12"
                  stroke="#C81E3A"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* LECTURER CUTOUT PHOTO (Anchored cleanly on right with clear swap comments in siteContent.ts) */}
          {!imgFailed ? (
            <img
              src={imgSrc}
              alt={HERO_ASSETS.lecturerAlt}
              onError={handleImgError}
              className="relative z-10 h-[375px] sm:h-[465px] lg:h-[565px] xl:h-[600px] w-auto max-w-[92%] sm:max-w-[85%] lg:max-w-full object-contain object-bottom select-none drop-shadow-[0_20px_30px_rgba(16,32,56,0.18)]"
              decoding="async"
              fetchPriority="high"
            />
          ) : (
            <div className="relative z-10 mb-6 flex h-[340px] w-[260px] flex-col items-center justify-center rounded-2xl border border-[#F0DADF] bg-white/80 p-6 text-center shadow-lg">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#C81E3A] text-2xl font-extrabold text-white">
                JC
              </span>
              <p className="mt-4 text-sm font-extrabold text-[#102038]">
                {SITE_BRAND.tutorName}
              </p>
              <p className="mt-1 text-xs text-slate-600">2028 A/L Accounting</p>
            </div>
          )}

          {/* Soft bottom gradient blend so the cutout base sits smoothly against the hero border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-6 bg-gradient-to-t from-[#FDF2F5]/65 to-transparent"
          />
        </div>
      </div>
    </section>
  );
};
