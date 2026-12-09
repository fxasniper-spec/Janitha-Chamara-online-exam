import React, { useEffect, useState } from 'react';
import { CheckCircle2, Phone, X } from 'lucide-react';
import { ScheduleClassItem, SITE_BRAND } from '../config/siteContent';

interface EnrollModalProps {
  isOpen: boolean;
  initialCenterId?: ScheduleClassItem['id'];
  examYear: string;
  batchSuffix: string;
  schedules: ScheduleClassItem[];
  onClose: () => void;
}

export const EnrollModal: React.FC<EnrollModalProps> = ({
  isOpen,
  initialCenterId,
  examYear,
  batchSuffix,
  schedules,
  onClose,
}) => {
  const [selectedCenter, setSelectedCenter] = useState<ScheduleClassItem['id']>(
    initialCenterId ?? schedules[0]?.id ?? 'insitha-panadura'
  );
  const [studentName, setStudentName] = useState('');
  const [phone, setPhone] = useState('');
  const [schoolOrDistrict, setSchoolOrDistrict] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialCenterId) {
      setSelectedCenter(initialCenterId);
    } else if (!schedules.some((c) => c.id === selectedCenter) && schedules[0]) {
      setSelectedCenter(schedules[0].id);
    }
  }, [initialCenterId, schedules, selectedCenter]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedCenterObj =
    schedules.find((c) => c.id === selectedCenter) ?? schedules[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedName = studentName.trim();
    const cleanedPhone = phone.replace(/\s+/g, '');

    if (cleanedName.length < 2) {
      setError('Please enter the student full name.');
      return;
    }
    if (!/^(?:0|\+?94)?7\d{8}$/.test(cleanedPhone)) {
      setError('Please enter a valid Sri Lankan mobile number (e.g., 076 7133 770).');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enroll-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#102038]/60 p-4 backdrop-blur-xs"
      onClick={resetAndClose}
    >
      <div
        className="relative w-full max-w-[500px] rounded-2xl border border-[#F0DADF] bg-white p-6 sm:p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close registration dialog"
          className="absolute right-4 top-4 rounded-full p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-[#102038] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {!submitted ? (
          <>
            <p className="text-[11px] font-bold tracking-[0.14em] text-[#C81E3A] uppercase">
              {examYear} {batchSuffix} ACCOUNTING ADMISSION
            </p>
            <h2
              id="enroll-modal-title"
              className="mt-1 text-[22px] font-extrabold text-[#102038]"
            >
              Register for Classes
            </h2>
            <p className="sinhala-crisp mt-1 text-[13.5px] text-slate-600">
              ඔබ කැමති පන්ති මධ්‍යස්ථානය තෝරා විස්තර ඇතුළත් කරන්න.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <span className="block text-[12.5px] font-bold text-[#102038]">
                  Select Class Center
                </span>
                <div className="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {schedules.map((cls) => {
                    const active = selectedCenterObj?.id === cls.id;
                    return (
                      <button
                        key={cls.id}
                        type="button"
                        onClick={() => setSelectedCenter(cls.id)}
                        className={`rounded-xl border px-3 py-2 text-left transition-all cursor-pointer ${
                          active
                            ? 'border-[#C81E3A] bg-[#FCECEF]/70 shadow-xs'
                            : 'border-slate-200 bg-white hover:border-[#C81E3A]/40'
                        }`}
                      >
                        <span className="sinhala-crisp block text-[11.5px] font-extrabold text-[#C81E3A]">
                          {cls.title}
                        </span>
                        <span className="sinhala-crisp block text-[11px] font-medium text-[#102038]">
                          {cls.sinhalaTime}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="enroll-name"
                  className="block text-[12.5px] font-bold text-[#102038]"
                >
                  Student Full Name
                </label>
                <input
                  id="enroll-name"
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="e.g., Kasun Perera"
                  required
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-[14px] text-[#102038] placeholder:text-slate-400 focus:border-[#C81E3A] focus:outline-none focus:ring-2 focus:ring-[#C81E3A]/15"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="enroll-phone"
                    className="block text-[12.5px] font-bold text-[#102038]"
                  >
                    WhatsApp / Mobile Number
                  </label>
                  <input
                    id="enroll-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="07X XXX XXXX"
                    required
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-[14px] text-[#102038] tabular-nums placeholder:text-slate-400 focus:border-[#C81E3A] focus:outline-none focus:ring-2 focus:ring-[#C81E3A]/15"
                  />
                </div>
                <div>
                  <label
                    htmlFor="enroll-district"
                    className="block text-[12.5px] font-bold text-[#102038]"
                  >
                    School / District (Optional)
                  </label>
                  <input
                    id="enroll-district"
                    type="text"
                    value={schoolOrDistrict}
                    onChange={(e) => setSchoolOrDistrict(e.target.value)}
                    placeholder="Panadura / Kalutara"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-[14px] text-[#102038] placeholder:text-slate-400 focus:border-[#C81E3A] focus:outline-none focus:ring-2 focus:ring-[#C81E3A]/15"
                  />
                </div>
              </div>

              {error && (
                <p role="alert" className="text-[12.5px] font-semibold text-[#C81E3A]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full rounded-full bg-[#C81E3A] px-6 py-3 text-[14px] font-bold text-white shadow-md transition-colors hover:bg-[#9E142D] cursor-pointer"
              >
                Confirm Registration Request
              </button>

              <p className="text-center text-[12px] text-slate-500">
                Direct Hotline:{' '}
                <a
                  href={SITE_BRAND.phones[0].href}
                  className="font-bold text-[#102038] hover:text-[#C81E3A]"
                >
                  {SITE_BRAND.phones[0].display}
                </a>{' '}
                |{' '}
                <a
                  href={SITE_BRAND.phones[1].href}
                  className="font-bold text-[#102038] hover:text-[#C81E3A]"
                >
                  {SITE_BRAND.phones[1].display}
                </a>
              </p>
            </form>
          </>
        ) : (
          <div className="py-4 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="mt-4 text-[21px] font-extrabold text-[#102038]">
              Seat Request Noted
            </h3>
            <p className="mt-2 text-[14px] leading-[1.6] text-slate-600">
              Thank you, <span className="font-bold text-[#102038]">{studentName}</span>. Your
              interest for{' '}
              <span className="sinhala-crisp font-bold text-[#C81E3A]">
                {selectedCenterObj.title}
              </span>{' '}
              ({selectedCenterObj.englishTime}) has been recorded.
            </p>

            <div className="mt-5 rounded-xl border border-[#F0DADF] bg-[#FDF7F8] p-4 text-[13px] text-slate-700">
              <p className="font-semibold text-[#102038]">
                For immediate class tute &amp; WhatsApp group admission, call:
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-center gap-3 font-bold text-[#C81E3A] tabular-nums">
                <a
                  href={SITE_BRAND.phones[0].href}
                  className="inline-flex items-center gap-1.5 hover:underline"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{SITE_BRAND.phones[0].display}</span>
                </a>
                <span className="text-slate-300">|</span>
                <a
                  href={SITE_BRAND.phones[1].href}
                  className="inline-flex items-center gap-1.5 hover:underline"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{SITE_BRAND.phones[1].display}</span>
                </a>
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-2.5">
              <a
                href={SITE_BRAND.portalHref}
                className="flex-1 rounded-full bg-[#102038] px-5 py-2.5 text-[13.5px] font-bold text-white transition-colors hover:bg-[#C81E3A]"
              >
                Go to Student Portal
              </a>
              <button
                type="button"
                onClick={resetAndClose}
                className="flex-1 rounded-full border border-slate-300 px-5 py-2.5 text-[13.5px] font-semibold text-[#102038] hover:bg-slate-50 cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
