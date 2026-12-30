import { Suspense, lazy, useEffect, useState } from 'react';
import { BenefitsSection } from './components/BenefitsSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PositionsSection } from './components/PositionsSection';
import { SectionHorizonDivider } from './components/SectionHorizonDivider';
import { TRACK_CATEGORIES } from './data/internshipData';
import type { TrackCategory } from './types/internship';
import { getUrlParam, updateUrlParam } from './utils/urlParams';

const loadTimelineSection = () =>
  import('./components/TimelineSection').then((m) => ({
    default: m.TimelineSection,
  }));
const loadAlumniProjectsSection = () =>
  import('./components/AlumniProjectsSection').then((m) => ({
    default: m.AlumniProjectsSection,
  }));
const loadFaqSection = () =>
  import('./components/FaqSection').then((m) => ({
    default: m.FaqSection,
  }));
const loadFooter = () =>
  import('./components/Footer').then((m) => ({ default: m.Footer }));

const TimelineSection = lazy(loadTimelineSection);
const AlumniProjectsSection = lazy(loadAlumniProjectsSection);
const FaqSection = lazy(loadFaqSection);
const Footer = lazy(loadFooter);

function getInitialTrack(): TrackCategory {
  const param = getUrlParam('track');
  return param && TRACK_CATEGORIES.includes(param as TrackCategory)
    ? (param as TrackCategory)
    : 'Semua';
}

export function App() {
  const [activeTrack, setActiveTrack] = useState<TrackCategory>(getInitialTrack);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const prefetchBelowFold = () => {
      void loadTimelineSection();
      void loadAlumniProjectsSection();
      void loadFaqSection();
      void loadFooter();
    };

    if ('requestIdleCallback' in window) {
      const idleId = window.requestIdleCallback(prefetchBelowFold, {
        timeout: 1200,
      });
      return () => window.cancelIdleCallback(idleId);
    }

    const timerId = globalThis.setTimeout(prefetchBelowFold, 250);
    return () => globalThis.clearTimeout(timerId);
  }, []);

  const handleChangeTrack = (track: TrackCategory) => {
    setActiveTrack(track);
    updateUrlParam('track', track === 'Semua' ? null : track);
  };

  // Clear stale search keywords when navigating from Hero, Alumni, or Footer shortcuts.
  const handleSelectExternalTrack = (track: TrackCategory) => {
    handleChangeTrack(track);
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#04060A] text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:border focus:border-[#2DC3E4] focus:bg-[#080E18] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-white focus:shadow-xl"
      >
        Langsung ke konten utama
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <HeroSection onSelectTrack={handleSelectExternalTrack} />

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
          searchQuery={searchQuery}
          onChangeTrack={handleChangeTrack}
          onChangeSearch={setSearchQuery}
        />

        <SectionHorizonDivider
          fromBg="#070B12"
          toBg="#04060A"
          variant="green-to-blue"
          shape="valley"
        />
        <Suspense
          fallback={<div id="alur" className="min-h-[520px] bg-[#04060A]" />}
        >
          <TimelineSection />
        </Suspense>

        <SectionHorizonDivider
          fromBg="#04060A"
          toBg="#070B12"
          variant="blue-to-green"
          shape="wave-ascend"
        />
        <Suspense
          fallback={<div id="alumni" className="min-h-[520px] bg-[#070B12]" />}
        >
          <AlumniProjectsSection onSelectTrack={handleSelectExternalTrack} />
        </Suspense>

        <SectionHorizonDivider
          fromBg="#070B12"
          toBg="#04060A"
          variant="green-to-blue"
          shape="prism-valley"
        />
        <Suspense
          fallback={<div id="faq" className="min-h-[460px] bg-[#04060A]" />}
        >
          <FaqSection />
        </Suspense>
      </main>

      <SectionHorizonDivider
        fromBg="#04060A"
        toBg="#010101"
        variant="blue-to-green"
        shape="valley"
      />
      <Suspense fallback={<div className="min-h-[320px] bg-[#010101]" />}>
        <Footer onSelectTrack={handleSelectExternalTrack} />
      </Suspense>
    </div>
  );
}

export default App;
