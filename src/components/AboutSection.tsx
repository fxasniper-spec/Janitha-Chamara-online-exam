import React from 'react';
import { Award, BookOpenCheck, CheckCircle2, TrendingUp } from 'lucide-react';
import { CREDENTIALS_LIST, SITE_BRAND } from '../config/siteContent';

interface AboutSectionProps {
  examYear: string;
  batchSuffix: string;
  onEnrollClick: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  examYear,
  batchSuffix,
  onEnrollClick,
}) => {
  return (
    <section id="about" aria-labelledby="about-heading" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Intro & Philosophy */}
          <div className="lg:col-span-5">
            <p className="text-[12px] font-bold tracking-[0.14em] text-[#C81E3A] uppercase">
              ABOUT THE LECTURER
            </p>
            <h2
              id="about-heading"
              className="mt-2 text-[30px] sm:text-[36px] font-extrabold tracking-[-0.02em] text-[#102038] leading-[1.15]"
            >
              {SITE_BRAND.tutorName}
            </h2>
            <p className="sinhala-crisp mt-2 text-[15px] font-semibold text-[#7F1228]">
              තර්කානුකූල ගිණුම්කරණ අවබෝධය සමඟ විශිෂ්ට A/L ප්‍රතිඵලයකට
            </p>

            <p className="mt-4 text-[15px] leading-[1.75] text-slate-600">
              Combining academic distinction from the University of Sri Jayewardenepura with
              practical Audit and Accounting supervision experience, Janitha Chamara teaches A/L
              Accounting from clear logical foundations—turning complex adjustments, partnerships,
              and company accounts into structured, high-scoring answers.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="rounded-xl border border-slate-200/80 bg-[#FDF8F9] p-4">
                <BookOpenCheck className="h-5 w-5 text-[#C81E3A]" aria-hidden="true" />
                <p className="mt-2.5 text-[14px] font-bold text-[#102038]">Concept-First Method</p>
                <p className="mt-1 text-[13px] leading-[1.55] text-slate-600">
                  Zero blind memorization—every double entry and adjustment reasoned clearly.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-[#FDF8F9] p-4">
                <TrendingUp className="h-5 w-5 text-[#C81E3A]" aria-hidden="true" />
                <p className="mt-2.5 text-[14px] font-bold text-[#102038]">Marking Scheme Precision</p>
                <p className="mt-1 text-[13px] leading-[1.55] text-slate-600">
                  Trained exam layout and speed techniques tailored for A/L Paper I &amp; II.
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onEnrollClick}
                className="rounded-full bg-[#102038] px-6 py-2.5 text-[13.5px] font-bold text-white transition-all hover:bg-[#C81E3A] cursor-pointer"
              >
                Join {examYear} {batchSuffix} Batch
              </button>
              <a
                href={SITE_BRAND.portalHref}
                className="rounded-full border border-slate-300 px-5 py-2.5 text-[13.5px] font-semibold text-[#102038] transition-colors hover:border-[#C81E3A] hover:text-[#C81E3A]"
              >
                Open Student Portal
              </a>
            </div>
          </div>

          {/* Right Credentials Breakdown */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#F0DADF] bg-[linear-gradient(145deg,#FFFFFF_0%,#FFF7F8_100%)] p-6 sm:p-8 shadow-[0_14px_34px_-16px_rgba(16,32,56,0.12)]">
              <div className="flex items-center gap-2.5 pb-4 border-b border-[#F0DADF]">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#C81E3A]/10 text-[#C81E3A]">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-[16px] font-extrabold text-[#102038]">
                    Academic &amp; Professional Qualifications
                  </h3>
                  <p className="text-[12.5px] text-slate-500">
                    Verified accountancy, audit, and commerce credentials
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {CREDENTIALS_LIST.map((cred) => (
                  <div
                    key={cred.code}
                    className="rounded-xl border border-slate-200/80 bg-white p-4 transition-all duration-200 hover:border-[#C81E3A]/40 hover:shadow-sm"
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#C81E3A]"
                        aria-hidden="true"
                      />
                      <span className="text-[13px] font-extrabold tracking-tight text-[#C81E3A]">
                        {cred.code}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[14px] font-bold text-[#102038]">{cred.title}</p>
                    <p className="mt-1 text-[12.5px] leading-[1.6] text-slate-600">{cred.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
