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

export default function App() {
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
        <HeroSection onRegisterClick={openEnrollModal} />
        <AboutSection onEnrollClick={() => openEnrollModal()} />
        <SeminarsSection onRegisterClick={() => openEnrollModal()} />
        <ScheduleSection onSelectCenter={(id) => openEnrollModal(id)} />
      </main>

      <Footer />

      <EnrollModal
        isOpen={enrollOpen}
        initialCenterId={selectedCenter}
        onClose={() => setEnrollOpen(false)}
      />
    </div>
  );
}
