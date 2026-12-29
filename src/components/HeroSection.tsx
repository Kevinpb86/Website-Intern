import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Compass,
  Laptop,
  MapPin,
  Sparkles,
  Users,
  Wallet,
} from 'lucide-react';
import ygMark from '../assets/yg-mark.png';
import {
  ALUMNI_STORIES,
  INTERNSHIP_POSITIONS,
  PROGRAM_CONFIG,
} from '../data/internshipData';
import type { TrackCategory } from '../types/internship';

interface HeroSectionProps {
  onSelectPosition: (positionId: string) => void;
  onSelectTrack: (track: TrackCategory) => void;
}

const COMPACT_METRICS = [
  { label: 'Divisi', value: '6 Role' },
  { label: 'Kompensasi', value: 'Rp 3,5–4 Jt' },
  { label: 'Bimbingan', value: '1-on-1 Mentor' },
  { label: 'Konversi', value: '78% Full-Time' },
];

const TRACK_CARDS: {
  track: Exclude<TrackCategory, 'Semua'>;
  shortLabel: string;
  quota: number;
  fillPercent: string;
  tags: string[];
  accentType: 'blue' | 'emerald';
}[] = [
  {
    track: 'Engineering',
    shortLabel: 'Frontend & Backend',
    quota: 4,
    fillPercent: '82%',
    tags: ['React', 'Node.js', 'SQL'],
    accentType: 'blue',
  },
  {
    track: 'Design & Product',
    shortLabel: 'UI/UX & Product Mgmt',
    quota: 3,
    fillPercent: '68%',
    tags: ['Figma', 'PRD', 'Riset'],
    accentType: 'emerald',
  },
  {
    track: 'Data & Growth',
    shortLabel: 'Data & Content Growth',
    quota: 3,
    fillPercent: '68%',
    tags: ['Analytics', 'SEO', 'SQL'],
    accentType: 'blue',
  },
];

export function HeroSection({
  onSelectPosition,
  onSelectTrack,
}: HeroSectionProps) {
  const [spotlightId, setSpotlightId] = useState<string>(
    INTERNSHIP_POSITIONS[0].id
  );

  const spotlightPosition =
    INTERNSHIP_POSITIONS.find((p) => p.id === spotlightId) ??
    INTERNSHIP_POSITIONS[0];

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#04060A] pt-8 pb-20 sm:pt-12 sm:pb-28"
    >
      {/* Masked Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-tech-grid [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_55%,transparent_100%)]"
      />

      {/* Black-Green-Blue Layered Atmospheric Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/4 h-[440px] w-[440px] -translate-x-1/2 rounded-full bg-emerald-500/14 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-[-6%] h-[520px] w-[520px] rounded-full bg-blue-600/20 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#05070B] to-transparent"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Crisp Editorial Pitch */}
          <div className="lg:col-span-6">
            {/* Dual-Tone Status Pill */}
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] py-1 pr-3.5 pl-1.5 backdrop-blur-md">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                BATCH 1 &bull; 2027
              </span>
              <span className="font-mono text-[11px] text-slate-300">
                Pendaftaran {PROGRAM_CONFIG.registrationWindow}
              </span>
            </div>

            <h1 className="mt-6 text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
              Bangun Produk Nyata,
              <span className="mt-1 block">
                Mulai Karier{' '}
                <span className="text-gradient-gb">Teknologimu.</span>
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300/90 sm:text-[1.0625rem]">
              Program magang intensif{' '}
              <span className="font-semibold text-white">
                {PROGRAM_CONFIG.durationLabel}
              </span>{' '}
              ({PROGRAM_CONFIG.workModelLabel}) untuk mahasiswa &amp; fresh
              graduate. Bimbingan mentor 1-on-1, uang saku kompetitif, dan
              rilis fitur langsung ke produksi.
            </p>

            {/* High-Contrast Tactile CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#daftar"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-400 px-6 py-3.5 text-sm font-bold text-[#04080F] shadow-[0_0_30px_-5px_rgba(52,211,153,0.55)] transition-all hover:bg-emerald-300 active:scale-[0.98]"
              >
                Daftar Sekarang
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#posisi"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/14 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all hover:border-blue-400/50 hover:bg-blue-500/10"
              >
                <Compass className="h-4 w-4 text-blue-400" />
                Lihat {INTERNSHIP_POSITIONS.length} Posisi Dibuka
              </a>
            </div>

            {/* Sleek Architectural Metrics Strip (Zero Clunky Boxes) */}
            <dl className="mt-10 grid grid-cols-2 gap-y-5 border-t border-white/10 pt-7 sm:grid-cols-4 sm:divide-x sm:divide-white/10">
              {COMPACT_METRICS.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={idx > 0 ? 'sm:pl-5' : ''}
                >
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    {metric.label}
                  </dt>
                  <dd
                    className={`mt-1 font-display text-base font-bold whitespace-nowrap sm:text-[1.05rem] ${
                      idx % 2 === 0 ? 'text-emerald-400' : 'text-blue-400'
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
            {/* Ambient Glow Frame behind Bento */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2 rounded-3xl bg-gradient-to-br from-emerald-500/20 via-transparent to-blue-600/25 blur-xl"
            />

            <div className="relative space-y-3.5">
              {/* Top Row: 2-Card Asymmetric Bento (Cohort Status + Alumni Proof) */}
              <div className="grid gap-3.5 sm:grid-cols-12">
                {/* Onboarding & Format Card */}
                <div className="flex flex-col justify-between rounded-2xl border border-white/12 bg-[#0A0F18]/90 p-4 backdrop-blur-xl sm:col-span-7">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-emerald-300">
                      <Calendar className="h-3.5 w-3.5" />
                      ONBOARDING
                    </span>
                    <div className="flex items-center gap-2">
                      <img
                        src={ygMark}
                        alt="YG"
                        className="h-5 w-auto object-contain"
                      />
                      <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-blue-300">
                        10 Kuota
                      </span>
                    </div>
                  </div>
                  <div className="mt-3">
                    <p className="font-display text-xl font-bold text-white">
                      {PROGRAM_CONFIG.onboardingDate}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-400">
                      <MapPin className="h-3.5 w-3.5 text-blue-400" />
                      {PROGRAM_CONFIG.officeLocation}
                    </p>
                  </div>
                </div>

                {/* Alumni Avatar Stack Micro-Card */}
                <a
                  href="#alumni"
                  className="group flex flex-col justify-between rounded-2xl border border-white/12 bg-gradient-to-br from-[#0D1522] to-[#081018] p-4 backdrop-blur-xl transition-colors hover:border-emerald-500/40 sm:col-span-5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex -space-x-2">
                      {ALUMNI_STORIES.map((alumni) => (
                        <span
                          key={alumni.id}
                          className={`inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#0A0F18] text-[11px] font-bold text-white ${alumni.avatarBg}`}
                        >
                          {alumni.initials}
                        </span>
                      ))}
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-300" />
                  </div>
                  <div className="mt-3">
                    <p className="font-display text-sm font-bold text-white">
                      78% Alumni Hired
                    </p>
                    <p className="text-[11px] text-slate-400">
                      Lihat cerita &amp; proyek nyata
                    </p>
                  </div>
                </a>
              </div>

              {/* Middle Card: Interactive Track Explorer */}
              <div className="rounded-2xl border border-white/12 bg-[#0A0F18]/92 p-4 backdrop-blur-xl sm:p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-emerald-400" />
                    <h2 className="font-display text-sm font-bold text-white">
                      Divisi Terbuka &amp; Kuota
                    </h2>
                  </div>
                  <a
                    href="#posisi"
                    onClick={() => onSelectTrack('Semua')}
                    className="font-mono text-[11px] font-medium text-blue-400 hover:text-blue-300"
                  >
                    Semua Posisi &rarr;
                  </a>
                </div>

                <div className="mt-3.5 grid gap-2.5 sm:grid-cols-3">
                  {TRACK_CARDS.map((card) => (
                    <a
                      key={card.track}
                      href="#posisi"
                      onClick={() => onSelectTrack(card.track)}
                      className="group rounded-xl border border-white/8 bg-[#05070B]/90 p-3 transition-all hover:border-blue-500/45 hover:bg-blue-500/5"
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-mono text-[10px] font-semibold uppercase ${
                            card.accentType === 'emerald'
                              ? 'text-emerald-400'
                              : 'text-blue-400'
                          }`}
                        >
                          {card.track}
                        </span>
                        <span className="font-mono text-[11px] font-bold text-white">
                          {card.quota}
                        </span>
                      </div>

                      <p className="mt-1.5 text-xs font-semibold text-slate-200 group-hover:text-white">
                        {card.shortLabel}
                      </p>

                      {/* Mini Capacity Bar */}
                      <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-white/8">
                        <div
                          className={`h-full rounded-full ${
                            card.accentType === 'emerald'
                              ? 'bg-emerald-400'
                              : 'bg-blue-500'
                          }`}
                          style={{ width: card.fillPercent }}
                        />
                      </div>

                      <div className="mt-2.5 flex flex-wrap gap-1">
                        {card.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-slate-400"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Bottom Card: Live Interactive Role Spotlight */}
              <div className="rounded-2xl border border-white/12 bg-gradient-to-br from-[#0A101B] via-[#090E17] to-[#06090F] p-4 backdrop-blur-xl sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Pratinjau Cepat Posisi:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {INTERNSHIP_POSITIONS.map((pos) => {
                      const isActive = pos.id === spotlightPosition.id;
                      return (
                        <button
                          key={pos.id}
                          type="button"
                          onClick={() => setSpotlightId(pos.id)}
                          className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition-all ${
                            isActive
                              ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/30'
                              : 'border border-white/8 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-slate-200'
                          }`}
                        >
                          {pos.title.replace(' Intern', '')}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-4 flex flex-col justify-between gap-4 rounded-xl border border-white/8 bg-[#05070B]/80 p-3.5 sm:flex-row sm:items-center">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-bold text-white">
                        {spotlightPosition.title}
                      </h3>
                      <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                        <Wallet className="h-3 w-3" />
                        {spotlightPosition.allowance}
                      </span>
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-slate-400">
                      <span className="inline-flex items-center gap-1">
                        <Laptop className="h-3.5 w-3.5 text-blue-400" />
                        {spotlightPosition.workMode}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Users className="h-3.5 w-3.5 text-emerald-400" />
                        {spotlightPosition.quota} Kuota
                      </span>
                    </div>
                  </div>

                  <a
                    href="#daftar"
                    onClick={() => onSelectPosition(spotlightPosition.id)}
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-400/12 px-3.5 py-2 text-xs font-semibold text-emerald-300 transition-all hover:bg-emerald-400 hover:text-[#04080F]"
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
