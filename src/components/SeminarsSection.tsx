import React from 'react';
import { ArrowRight, Check, FileSpreadsheet, GraduationCap, MonitorPlay } from 'lucide-react';
import { SEMINAR_TRACKS, SITE_BRAND } from '../config/siteContent';

interface SeminarsSectionProps {
  examYear: string;
  batchSuffix: string;
  onRegisterClick: () => void;
}

const TRACK_ICONS = [GraduationCap, FileSpreadsheet, MonitorPlay];

export const SeminarsSection: React.FC<SeminarsSectionProps> = ({
  examYear,
  batchSuffix,
  onRegisterClick,
}) => {
  return (
    <section
      id="seminars"
      aria-labelledby="seminars-heading"
      className="border-y border-[#F2DCE1] bg-[#FDF7F8] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-[680px]">
          <p className="text-[12px] font-bold tracking-[0.14em] text-[#C81E3A] uppercase">
            SEMINAR &amp; REGULAR CLASSES
          </p>
          <h2
            id="seminars-heading"
            className="mt-2 text-[28px] sm:text-[36px] font-extrabold tracking-[-0.02em] text-[#102038] leading-[1.15]"
          >
            Built for {examYear} {batchSuffix} Accounting Mastery
          </h2>
          <p className="sinhala-crisp mt-2.5 text-[15px] text-slate-600">
            සිද්ධාන්ත, විශේෂ සම්මන්ත්‍රණ සහ මාර්ගගත විභාග ඇගයීම් එකම පද්ධතියකින්.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {SEMINAR_TRACKS.map((track, idx) => {
            const Icon = TRACK_ICONS[idx % TRACK_ICONS.length];
            const isPortalCard = track.id === 'online-exam-portal';
            const displayTitle = track.title.replace(/^2028\s*A\/L\b/i, `${examYear} ${batchSuffix}`);

            return (
              <article
                key={track.id}
                className="flex flex-col justify-between rounded-2xl border border-[#EFE0E4] bg-white p-6 sm:p-7 shadow-[0_10px_28px_-14px_rgba(16,32,56,0.12)] transition-all duration-200 hover:-translate-y-1 hover:border-[#C81E3A]/45 hover:shadow-[0_18px_36px_-14px_rgba(200,30,58,0.18)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FCECEF] text-[#C81E3A]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-md bg-[#102038]/5 px-2.5 py-1 text-[11px] font-bold tracking-[0.08em] text-[#102038]">
                      {track.tag}
                    </span>
                  </div>

                  <h3 className="mt-5 text-[19px] font-extrabold tracking-tight text-[#102038]">
                    {displayTitle}
                  </h3>
                  <p className="sinhala-crisp mt-1 text-[13px] font-semibold text-[#7F1228]">
                    {track.sinhalaSubtitle}
                  </p>
                  <p className="mt-3 text-[14px] leading-[1.7] text-slate-600">
                    {track.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4">
                    {track.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-[13.5px] leading-[1.55] text-[#102038]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#C81E3A]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  {isPortalCard ? (
                    <a
                      href={SITE_BRAND.portalHref}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#102038] px-5 py-2.5 text-[13.5px] font-bold text-white transition-colors hover:bg-[#C81E3A]"
                    >
                      <span>Launch Student Portal</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={onRegisterClick}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#C81E3A]/35 bg-[#FCECEF]/50 px-5 py-2.5 text-[13.5px] font-bold text-[#C81E3A] transition-all hover:bg-[#C81E3A] hover:text-white cursor-pointer"
                    >
                      <span>Enroll in This Track</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
