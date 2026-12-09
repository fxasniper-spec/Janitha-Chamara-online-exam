import React, { useState } from 'react';
import { ArrowRight, CalendarClock, CheckCircle2, Globe, MapPin } from 'lucide-react';
import { ScheduleClassItem, SITE_BRAND } from '../config/siteContent';

interface ScheduleSectionProps {
  examYear: string;
  batchSuffix: string;
  schedules: ScheduleClassItem[];
  onSelectCenter: (centerId: ScheduleClassItem['id']) => void;
}

type FilterMode = 'ALL' | 'Physical' | 'Online';

export const ScheduleSection: React.FC<ScheduleSectionProps> = ({
  examYear,
  batchSuffix,
  schedules,
  onSelectCenter,
}) => {
  const [filter, setFilter] = useState<FilterMode>('ALL');

  const filteredClasses = schedules.filter((item) =>
    filter === 'ALL' ? true : item.mode === filter
  );

  return (
    <section id="schedule" aria-labelledby="schedule-heading" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-[12px] font-bold tracking-[0.14em] text-[#C81E3A] uppercase">
              {examYear} {batchSuffix} TIMETABLE
            </p>
            <h2
              id="schedule-heading"
              className="mt-2 text-[28px] sm:text-[36px] font-extrabold tracking-[-0.02em] text-[#102038] leading-[1.15]"
            >
              Class Schedule &amp; Centers
            </h2>
            <p className="sinhala-crisp mt-2 text-[15px] text-slate-600">
              පානදුර, තල්පිටිය සහ දිවයින පුරා මාර්ගගත පන්ති කාලසටහන
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter class schedule by mode"
            className="inline-flex rounded-full border border-slate-200 bg-slate-50 p-1 self-start md:self-auto"
          >
            {(
              [
                { id: 'ALL', label: 'All Classes' },
                { id: 'Physical', label: 'Physical Centers' },
                { id: 'Online', label: 'Islandwide Online' },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-full px-4 py-1.5 text-[13px] font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#102038] text-white shadow-xs'
                      : 'text-slate-600 hover:text-[#102038]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Center Cards Grid */}
        <div className="mt-9 grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredClasses.map((cls) => (
            <article
              key={cls.id}
              className="flex flex-col justify-between rounded-2xl border border-[#EFE0E4] bg-white p-6 shadow-[0_8px_24px_-12px_rgba(16,32,56,0.12)] transition-all duration-200 hover:-translate-y-1 hover:border-[#C81E3A]/45 hover:shadow-[0_16px_32px_-12px_rgba(200,30,58,0.18)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em] ${
                      cls.mode === 'Online'
                        ? 'bg-[#102038] text-white'
                        : 'bg-[#FCECEF] text-[#C81E3A]'
                    }`}
                  >
                    {cls.mode === 'Online' ? (
                      <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{cls.dayBadge}</span>
                  </span>
                  <span className="text-[11.5px] font-semibold text-slate-500 uppercase">
                    {cls.mode}
                  </span>
                </div>

                <h3 className="sinhala-crisp mt-4 text-[20px] font-extrabold text-[#C81E3A]">
                  {cls.title}
                </h3>

                <div className="mt-2.5 flex items-start gap-2 rounded-xl bg-[#FDF7F8] px-3.5 py-2.5 border border-[#F3E1E5]">
                  <CalendarClock
                    className="mt-1 h-4 w-4 shrink-0 text-[#C81E3A]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="sinhala-crisp text-[14.5px] font-bold text-[#102038]">
                      {cls.sinhalaTime}
                    </p>
                    <p className="text-[12px] font-medium text-slate-500">{cls.englishTime}</p>
                  </div>
                </div>

                <p className="mt-3 text-[13px] font-medium text-slate-600">{cls.location}</p>

                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                  {cls.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-[13px] leading-[1.55] text-slate-700"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#C81E3A]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectCenter(cls.id)}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C81E3A] px-5 py-2.5 text-[13.5px] font-bold text-white shadow-sm transition-colors hover:bg-[#9E142D] cursor-pointer"
              >
                <span>Reserve Seat</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>

        {/* Integrated Student Portal Banner */}
        <div className="mt-12 rounded-2xl bg-[#102038] px-6 py-8 sm:px-10 sm:py-9 text-white shadow-[0_18px_40px_-16px_rgba(16,32,56,0.45)] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <p className="text-[11.5px] font-bold tracking-[0.14em] text-[#F59EA9] uppercase">
              ONLINE ASSESSMENT PORTAL
            </p>
            <h3 className="mt-1.5 text-[22px] sm:text-[26px] font-extrabold tracking-tight">
              Already Registered? Access Online Exams &amp; Rankings
            </h3>
            <p className="sinhala-crisp mt-1 text-[14px] text-slate-300">
              සතිපතා බහුවරණ ප්‍රශ්න පත්‍ර, PDF විභාග සහ ඔබේ ප්‍රතිඵල වාර්තා බැලීමට ශිෂ්‍ය ද්වාරයට පිවිසෙන්න.
            </p>
          </div>

          <a
            href={SITE_BRAND.portalHref}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#C81E3A] px-6 py-3 text-[14px] font-bold text-white transition-all hover:bg-[#A4162F] hover:-translate-y-0.5 shadow-md"
          >
            <span>Open Student Portal</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
