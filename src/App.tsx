import { useState } from 'react';
import { AlumniProjectsSection } from './components/AlumniProjectsSection';
import { BenefitsSection } from './components/BenefitsSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PositionsSection } from './components/PositionsSection';
import { RegistrationSection } from './components/RegistrationSection';
import { TimelineSection } from './components/TimelineSection';
import { INTERNSHIP_POSITIONS } from './data/internshipData';
import type { TrackCategory } from './types/internship';

export function App() {
  const [selectedPositionId, setSelectedPositionId] = useState<string>(
    INTERNSHIP_POSITIONS[0].id
  );
  const [activeTrack, setActiveTrack] = useState<TrackCategory>('Semua');

  return (
    <div className="min-h-screen bg-[#05070B] text-slate-100">
      <Navbar />
      <main>
        <HeroSection
          onSelectPosition={setSelectedPositionId}
          onSelectTrack={setActiveTrack}
        />
        <BenefitsSection />
        <PositionsSection
          activeTrack={activeTrack}
          onChangeTrack={setActiveTrack}
          onSelectPosition={setSelectedPositionId}
        />
        <TimelineSection />
        <AlumniProjectsSection />
        <FaqSection />
        <RegistrationSection
          selectedPositionId={selectedPositionId}
          onChangePosition={setSelectedPositionId}
        />
      </main>
      <Footer onSelectPosition={setSelectedPositionId} />
    </div>
  );
}

export default App;
