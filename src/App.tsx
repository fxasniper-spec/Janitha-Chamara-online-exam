/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { EnrollModal } from './components/EnrollModal';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ScheduleSection } from './components/ScheduleSection';
import { SeminarsSection } from './components/SeminarsSection';
import { ScheduleClassItem } from './config/siteContent';
import { useSiteSettings } from './hooks/useSiteSettings';

export default function App() {
  const siteSettings = useSiteSettings();
  const [enrollOpen, setEnrollOpen] = useState(false);
  const [selectedCenter, setSelectedCenter] = useState<ScheduleClassItem['id'] | undefined>(
    undefined
  );

  const openEnrollModal = (centerId?: ScheduleClassItem['id']) => {
    if (centerId) {
      setSelectedCenter(centerId);
    }
    setEnrollOpen(true);
  };

  return (
    <div className="min-h-dvh flex flex-col bg-white text-[#102038]">
      <Navbar />

      <main className="flex-1">
        <HeroSection
          examYear={siteSettings.examYear}
          batchSuffix={siteSettings.batchSuffix}
          schedules={siteSettings.schedules}
          onRegisterClick={openEnrollModal}
        />
        <AboutSection
          examYear={siteSettings.examYear}
          batchSuffix={siteSettings.batchSuffix}
          onEnrollClick={() => openEnrollModal()}
        />
        <SeminarsSection
          examYear={siteSettings.examYear}
          batchSuffix={siteSettings.batchSuffix}
          onRegisterClick={() => openEnrollModal()}
        />
        <ScheduleSection
          examYear={siteSettings.examYear}
          batchSuffix={siteSettings.batchSuffix}
          schedules={siteSettings.schedules}
          onSelectCenter={(id) => openEnrollModal(id)}
        />
      </main>

      <Footer
        examYear={siteSettings.examYear}
        batchSuffix={siteSettings.batchSuffix}
        schedules={siteSettings.schedules}
      />

      <EnrollModal
        isOpen={enrollOpen}
        initialCenterId={selectedCenter}
        examYear={siteSettings.examYear}
        batchSuffix={siteSettings.batchSuffix}
        schedules={siteSettings.schedules}
        onClose={() => setEnrollOpen(false)}
      />
    </div>
  );
}
