import { useState } from 'react';
import { AlumniProjectsSection } from './components/AlumniProjectsSection';
import { BenefitsSection } from './components/BenefitsSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PositionsSection } from './components/PositionsSection';
import { RegistrationSection } from './components/RegistrationSection';
import { SectionHorizonDivider } from './components/SectionHorizonDivider';
import { TimelineSection } from './components/TimelineSection';
import { INTERNSHIP_POSITIONS } from './data/internshipData';
import type { TrackCategory } from './types/internship';

export function App() {
  const [selectedPositionId, setSelectedPositionId] = useState<string>(
    INTERNSHIP_POSITIONS[0].id
  );
  const [activeTrack, setActiveTrack] = useState<TrackCategory>('Semua');

  return (
    <div className="min-h-screen bg-[#04060A] text-slate-100">
      <Navbar />
      <main>
        <HeroSection
          onSelectPosition={setSelectedPositionId}
          onSelectTrack={setActiveTrack}
        />

        <SectionHorizonDivider
          fromBg="#04060A"
          toBg="#04060A"
          variant="green-to-blue"
          shape="arch"
        />
        <BenefitsSection />

        <SectionHorizonDivider
          fromBg="#04060A"
          toBg="#070B12"
          variant="blue-to-green"
          shape="wave-descend"
        />
        <PositionsSection
          activeTrack={activeTrack}
          onChangeTrack={setActiveTrack}
          onSelectPosition={setSelectedPositionId}
        />

        <SectionHorizonDivider
          fromBg="#070B12"
          toBg="#04060A"
          variant="green-to-blue"
          shape="valley"
        />
        <TimelineSection />

        <SectionHorizonDivider
          fromBg="#04060A"
          toBg="#070B12"
          variant="blue-to-green"
          shape="wave-ascend"
        />
        <AlumniProjectsSection />

        <SectionHorizonDivider
          fromBg="#070B12"
          toBg="#04060A"
          variant="green-to-blue"
          shape="prism-valley"
        />
        <FaqSection />

        <SectionHorizonDivider
          fromBg="#04060A"
          toBg="#070B12"
          variant="blue-to-green"
          shape="arch"
        />
        <RegistrationSection
          selectedPositionId={selectedPositionId}
          onChangePosition={setSelectedPositionId}
        />
      </main>

      <SectionHorizonDivider
        fromBg="#070B12"
        toBg="#010101"
        variant="green-to-blue"
        shape="valley"
      />
      <Footer onSelectTrack={setActiveTrack} />
    </div>
  );
}

export default App;
