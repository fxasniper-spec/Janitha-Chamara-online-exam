import React from 'react';
import { SITE_BRAND } from '../config/siteContent';

interface BrandLogoProps {
  inverted?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ inverted = false }) => {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      {/* Geometric "J" accounting mark in navy & crimson */}
      <svg
        width="34"
        height="34"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Navy vertical stem & rounded bottom hook */}
        <path
          d="M22.5 14V26.2C22.5 30.8 19.2 34 14.5 34C11.1 34 8.3 32.3 6.8 29.5L11.2 26.8C11.9 28.2 13.1 29 14.5 29C16.5 29 17.6 27.6 17.6 25.5V16.6L22.5 14Z"
          fill={inverted ? '#FFFFFF' : '#102038'}
        />
        {/* Crimson angled top accent / rising ledger bar */}
        <path
          d="M17.6 6.5L31.5 6.5L26.8 13.5L17.6 13.5V6.5Z"
          fill="#C81E3A"
        />
        <path
          d="M22.5 13.5L29.5 10.2V14.5L22.5 18V13.5Z"
          fill="#E11D48"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`text-[15px] sm:text-[16px] font-extrabold tracking-[0.02em] uppercase ${
            inverted ? 'text-white' : 'text-[#102038]'
          }`}
        >
          {SITE_BRAND.tutorName}
        </span>
        <span
          className={`mt-0.5 text-[11px] sm:text-[11.5px] font-medium tracking-[0.14em] uppercase ${
            inverted ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {SITE_BRAND.subject}
        </span>
      </span>
    </span>
  );
};
