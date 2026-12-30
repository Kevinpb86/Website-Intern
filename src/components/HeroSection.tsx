import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Compass,
  Laptop,
  MapPin,
  Sparkles,
  Wallet,
} from 'lucide-react';
import ygMark from '../assets/yg-mark.png';
import {
  ALUMNI_STORIES,
  DEPARTMENT_OVERVIEWS,
  HERO_METRICS,
  INTERNSHIP_POSITIONS,
  PROGRAM_CONFIG,
} from '../data/internshipData';
import type { DepartmentTrack, TrackCategory } from '../types/internship';

interface HeroSectionProps {
  onSelectPosition: (positionId: string) => void;
  onSelectTrack: (track: TrackCategory) => void;
}

const HERO_DEPT_ROW_1: {
  track: DepartmentTrack;
  shortDesc: string;
}[] = [
  { track: 'Marketing', shortDesc: 'Brand, Content & Outreach' },
  { track: 'HR', shortDesc: 'People, Talent & Culture' },
];

const HERO_DEPT_ROW_2: {
  track: DepartmentTrack;
  shortDesc: string;
}[] = [
  { track: 'Operations', shortDesc: 'Event & Community' },
  { track: 'Finance', shortDesc: 'Strategy & Cashflow' },
  { track: 'IT', shortDesc: 'Web, Data & AI Prompt' },
];

const SPOTLIGHT_ITEMS = [
  { id: 'graphic-designer', tab: 'Graphic Designer', title: 'Graphic Designer' },
  { id: 'talent-acquisition', tab: 'Talent Acq', title: 'Talent Acquisition' },
  {
    id: 'event-management-specialist',
    tab: 'Event Mgmt',
    title: 'Event Management',
  },
  { id: 'finance-officer', tab: 'Finance', title: 'Finance Officer' },
  { id: 'front-end-engineer', tab: 'Front End', title: 'Front End Engineer' },
] as const;

export function HeroSection({
  onSelectPosition,
  onSelectTrack,
}: HeroSectionProps) {
  const [spotlightId, setSpotlightId] = useState<string>(SPOTLIGHT_ITEMS[0].id);

  const spotlightMeta =
    SPOTLIGHT_ITEMS.find((item) => item.id === spotlightId) ??
    SPOTLIGHT_ITEMS[0];
  const spotlightPosition =
    INTERNSHIP_POSITIONS.find((p) => p.id === spotlightMeta.id) ??
    INTERNSHIP_POSITIONS[0];
  const spotlightLearnText = `You will learn: ${spotlightPosition.youWillLearn.join(' • ')}`;
  const shouldScrollLearn = spotlightLearnText.length > 26;

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#04060A] pt-28 pb-14 sm:pt-32 sm:pb-20"
    >
      {/* Masked Architectural Grid extending all the way behind the floating Navbar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-tech-grid [mask-image:radial-gradient(ellipse_85%_75%_at_50%_15%,#000_58%,transparent_100%)]"
      />

      {/* YouthGrowth Black-Green-Blue Layered Atmospheric Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-[440px] w-[440px] -translate-x-1/2 rounded-full bg-[#418D4D]/22 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 right-[-6%] h-[520px] w-[520px] rounded-full bg-[#145BAB]/26 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#04060A] to-transparent"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] py-1 pr-3.5 pl-1.5 backdrop-blur-md">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#042F1E]/75 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#88CF71]">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#88CF71] opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#88CF71]" />
                </span>
                GROWTHERNSHIP
              </span>
              <span className="font-mono text-[11px] text-slate-300">
                {PROGRAM_CONFIG.brandName} &bull; 100% WFH
              </span>
            </div>

            <h1 className="mt-6 text-[clamp(1.38rem,5.4vw,2.5rem)] leading-[1.12] font-bold tracking-[-0.03em] text-white lg:text-[2.2rem] xl:text-[2.6rem]">
              <span className="block whitespace-nowrap">
                Bangun Pengalaman Nyata
              </span>
              <span className="mt-1 block">
                di <span className="text-gradient-gb">Growthernship.</span>
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-justify text-base leading-relaxed text-slate-300/90 sm:text-[1.05rem]">
              Program magang resmi berbasis proyek dari{' '}
              <span className="font-semibold text-white">
                {PROGRAM_CONFIG.brandName}
              </span>{' '}
              —{' '}
              <span className="italic text-slate-300">
                &ldquo;{PROGRAM_CONFIG.tagline}&rdquo;
              </span>
              . Dijalankan{' '}
              <span className="font-semibold text-white">
                {PROGRAM_CONFIG.workModelLabel}
              </span>{' '}
              untuk pelajar, gap year, mahasiswa, hingga fresh graduate
              se-Indonesia.
            </p>

            {/* High-Contrast Tactile CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#daftar"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#80CA69] px-6 py-3.5 text-sm font-bold text-[#030A06] shadow-[0_0_30px_-5px_rgba(128,202,105,0.5)] transition-all hover:bg-[#88CF71] active:scale-[0.98]"
              >
                Daftar Growthernship
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#posisi"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/14 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all hover:border-[#00DFFF]/50 hover:bg-[#145BAB]/15"
              >
                <Compass className="h-4 w-4 text-[#2DC3E4]" />
                Lihat 5 Departemen
              </a>
            </div>

            {/* Compact Architectural Metrics Strip */}
            <dl className="mt-10 grid grid-cols-2 gap-y-5 border-t border-white/10 pt-7 sm:grid-cols-4 sm:divide-x sm:divide-white/10">
              {HERO_METRICS.map((metric, idx) => (
                <div key={metric.label} className={idx > 0 ? 'sm:pl-5' : ''}>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    {metric.label}
                  </dt>
                  <dd
                    className={`mt-1 font-display text-base font-bold whitespace-nowrap sm:text-[1.05rem] ${
                      idx % 2 === 0 ? 'text-[#88CF71]' : 'text-[#2DC3E4]'
                    }`}
                  >
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Column: Layered Bento Interactive Showcase */}
          <div className="relative lg:col-span-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2 rounded-3xl bg-gradient-to-br from-[#418D4D]/22 via-transparent to-[#145BAB]/28 blur-xl"
            />

            <div className="relative space-y-3.5">
              {/* Top Row: Program Mode + Alumni Network */}
              <div className="grid gap-3.5 sm:grid-cols-12">
                <div className="flex flex-col justify-between rounded-2xl border border-white/12 bg-[#0A0F18]/90 p-4 backdrop-blur-xl sm:col-span-7">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#88CF71]">
                      <Calendar className="h-3.5 w-3.5" />
                      SISTEM &amp; DURASI
                    </span>
                    <div className="flex items-center gap-2">
                      <img
                        src={ygMark}
                        alt="YouthGrowth Ventures"
                        className="h-5 w-auto object-contain"
                      />
                      <span className="rounded-full border border-[#145BAB]/45 bg-[#073C8A]/35 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#2DC3E4]">
                        Se-Indonesia
                      </span>
                    </div>
                  </div>
                  <div className="mt-3">
                    <p className="font-display text-lg font-bold text-white">
                      {PROGRAM_CONFIG.durationLabel} &bull; 100% WFH
                    </p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-400">
                      <MapPin className="h-3.5 w-3.5 text-[#2DC3E4]" />
                      Terbuka semua jurusan (Bahasa Indonesia)
                    </p>
                  </div>
                </div>

                <a
                  href="#alumni"
                  className="group flex flex-col justify-between rounded-2xl border border-white/12 bg-gradient-to-br from-[#0D1522] to-[#081018] p-4 backdrop-blur-xl transition-colors hover:border-[#80CA69]/45 sm:col-span-5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex -space-x-2">
                      {ALUMNI_STORIES.map((alumni) => (
                        <span
                          key={alumni.id}
                          className={`inline-flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border-2 border-[#0A0F18] text-[11px] font-bold text-white ${alumni.avatarBg}`}
                        >
                          {alumni.avatarUrl ? (
                            <img
                              src={alumni.avatarUrl}
                              alt=""
                              aria-hidden="true"
                              className="h-full w-full object-cover object-top pt-0.5"
                            />
                          ) : (
                            alumni.initials
                          )}
                        </span>
                      ))}
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#88CF71]" />
                  </div>
                  <div className="mt-3">
                    <p className="font-display text-sm font-bold text-white">
                      Youth Network
                    </p>
                    <p className="text-[11px] text-slate-400">
                      Cerita &amp; proyek alumni magang
                    </p>
                  </div>
                </a>
              </div>

              {/* Middle Card: 5 Official Departments */}
              <div className="rounded-2xl border border-white/12 bg-[#0A0F18]/92 p-4 backdrop-blur-xl sm:p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-[#88CF71]" />
                    <h2 className="font-display text-sm font-bold text-white">
                      5 Departemen Growthernship
                    </h2>
                  </div>
                  <a
                    href="#posisi"
                    onClick={() => onSelectTrack('Semua')}
                    className="font-mono text-[11px] font-medium text-[#2DC3E4] hover:text-[#00DFFF]"
                  >
                    24 Role Dibuka &rarr;
                  </a>
                </div>

                {/* Row 1: Marketing & HR */}
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {HERO_DEPT_ROW_1.map((item) => {
                    const dept = DEPARTMENT_OVERVIEWS[item.track];
                    return (
                      <a
                        key={item.track}
                        href="#posisi"
                        onClick={() => onSelectTrack(item.track)}
                        className="group rounded-xl border border-white/8 bg-[#05070B]/90 p-3 transition-all hover:border-[#2DC3E4]/45 hover:bg-[#145BAB]/10"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`font-mono text-[11px] font-semibold ${
                              dept.accentType === 'green'
                                ? 'text-[#88CF71]'
                                : 'text-[#2DC3E4]'
                            }`}
                          >
                            {dept.track}
                          </span>
                          <span className="font-mono text-[10px] text-slate-400">
                            {dept.roleCount} Role
                          </span>
                        </div>
                        <p className="mt-1 text-xs font-semibold text-slate-200 group-hover:text-white">
                          {item.shortDesc}
                        </p>
                      </a>
                    );
                  })}
                </div>

                {/* Row 2: Operations, Finance, IT */}
                <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
                  {HERO_DEPT_ROW_2.map((item) => {
                    const dept = DEPARTMENT_OVERVIEWS[item.track];
                    return (
                      <a
                        key={item.track}
                        href="#posisi"
                        onClick={() => onSelectTrack(item.track)}
                        className="group rounded-xl border border-white/8 bg-[#05070B]/90 p-3 transition-all hover:border-[#2DC3E4]/45 hover:bg-[#145BAB]/10"
                      >
                        <div className="flex items-center justify-between gap-1.5">
                          <span
                            className={`font-mono text-[11px] font-semibold ${
                              dept.accentType === 'green'
                                ? 'text-[#88CF71]'
                                : 'text-[#2DC3E4]'
                            }`}
                          >
                            {dept.track}
                          </span>
                          <span className="font-mono text-[10px] text-slate-400">
                            {dept.roleCount}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] font-semibold text-slate-200 group-hover:text-white">
                          {item.shortDesc}
                        </p>
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Card: Live Role Spotlight */}
              <div className="rounded-2xl border border-white/12 bg-gradient-to-br from-[#0A101B] via-[#090E17] to-[#06090F] p-4 backdrop-blur-xl sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Pratinjau Posisi:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {SPOTLIGHT_ITEMS.map((item) => {
                      const isActive = item.id === spotlightPosition.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSpotlightId(item.id)}
                          className={`rounded-lg px-2 py-1 text-[11px] font-medium transition-all ${
                            isActive
                              ? 'bg-[#145BAB] text-white shadow-sm shadow-[#073C8A]/50'
                              : 'border border-white/8 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-slate-200'
                          }`}
                        >
                          {item.tab}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-3.5 flex flex-col justify-between gap-3 rounded-xl border border-white/8 bg-[#05070B]/80 p-3.5 sm:flex-row sm:items-center">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap">
                      <h3 className="truncate text-[13px] font-bold text-white sm:text-sm">
                        {spotlightMeta.title}
                      </h3>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-[#042F1E]/80 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#88CF71]">
                        <Wallet className="h-3 w-3" />
                        {spotlightPosition.allowance}
                      </span>
                    </div>
                    <div className="mt-1.5 flex items-center gap-2.5 text-xs text-slate-400">
                      <span className="inline-flex shrink-0 items-center gap-1">
                        <Laptop className="h-3.5 w-3.5 text-[#2DC3E4]" />
                        {spotlightPosition.workMode}
                      </span>

                      {shouldScrollLearn ? (
                        <div className="marquee-wrapper min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_90%,transparent)]">
                          <div
                            key={spotlightPosition.id}
                            className="animate-yg-marquee items-center font-mono text-[11px] whitespace-nowrap text-slate-300"
                          >
                            <span className="pr-4">
                              {spotlightLearnText} &bull;
                            </span>
                            <span aria-hidden="true" className="pr-4">
                              {spotlightLearnText} &bull;
                            </span>
                          </div>
                        </div>
                      ) : (
                        <span className="min-w-0 truncate font-mono text-[11px] text-slate-300">
                          {spotlightLearnText}
                        </span>
                      )}
                    </div>
                  </div>

                  <a
                    href="#daftar"
                    onClick={() => onSelectPosition(spotlightPosition.id)}
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[#80CA69]/45 bg-[#042F1E]/60 px-3.5 py-2 text-xs font-semibold text-[#88CF71] transition-all hover:bg-[#80CA69] hover:text-[#030A06]"
                  >
                    Lamar Role Ini
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
