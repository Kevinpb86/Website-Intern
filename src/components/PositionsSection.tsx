import { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Eye,
  MapPin,
  Sparkles,
  Wallet,
} from 'lucide-react';
import {
  DEPARTMENT_OVERVIEWS,
  INTERNSHIP_POSITIONS,
  TRACK_CATEGORIES,
} from '../data/internshipData';
import type { InternshipPosition, TrackCategory } from '../types/internship';
import { PositionDetailModal } from './PositionDetailModal';

interface PositionsSectionProps {
  activeTrack: TrackCategory;
  onChangeTrack: (track: TrackCategory) => void;
  onSelectPosition: (positionId: string) => void;
}

export function PositionsSection({
  activeTrack,
  onChangeTrack,
  onSelectPosition,
}: PositionsSectionProps) {
  const [showAllRoles, setShowAllRoles] = useState(false);
  const [detailPosition, setDetailPosition] =
    useState<InternshipPosition | null>(null);

  const trackPositions =
    activeTrack === 'Semua'
      ? INTERNSHIP_POSITIONS
      : INTERNSHIP_POSITIONS.filter((pos) => pos.track === activeTrack);

  const visiblePositions =
    activeTrack === 'Semua' && !showAllRoles
      ? trackPositions.filter((pos) => pos.featured)
      : trackPositions;

  const activeDeptInfo =
    activeTrack !== 'Semua' ? DEPARTMENT_OVERVIEWS[activeTrack] : null;

  return (
    <section
      id="posisi"
      className="relative bg-[#070B12] bg-dot-matrix pt-10 pb-16 sm:pt-12 sm:pb-22"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <span className="inline-flex items-center rounded-full border border-[#80CA69]/35 bg-[#042F1E]/60 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#88CF71]">
            Role Overview &bull; 5 Departemen Growthernship
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:whitespace-nowrap lg:text-[1.95rem] xl:text-[2.15rem]">
            Temukan posisi magang yang sesuai dengan{' '}
            <span className="text-gradient-gb">minatmu</span>
          </h2>
          <p className="mt-3 w-full text-justify text-sm leading-relaxed text-slate-400 sm:text-base">
            Tersedia 24 pilihan role di bawah 5 departemen utama YouthGrowth
            Ventures (Marketing, HR, Operations, Finance, dan IT). Pilih
            departemen di bawah untuk melihat cakupan peran, tanggung jawab,
            serta keahlian yang akan kamu pelajari.
          </p>
        </div>

        {/* Segmented Department Filter Bar */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Filter departemen Growthernship"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/10 bg-[#0B1019] p-1.5 shadow-lg shadow-black/30"
          >
            {TRACK_CATEGORIES.map((track) => {
              const count =
                track === 'Semua'
                  ? INTERNSHIP_POSITIONS.length
                  : INTERNSHIP_POSITIONS.filter((p) => p.track === track).length;
              const isActive = activeTrack === track;
              return (
                <button
                  key={track}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onChangeTrack(track)}
                  className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-[#145BAB] text-white shadow-md shadow-[#073C8A]/60'
                      : 'text-slate-400 hover:bg-white/[0.04] hover:text-white'
                  }`}
                >
                  <span>{track}</span>
                  <span
                    className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                      isActive
                        ? 'bg-black/25 text-white'
                        : 'bg-white/6 text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="font-mono text-xs text-slate-400">
            Menampilkan{' '}
            <span className="font-semibold text-[#88CF71]">
              {visiblePositions.length}
            </span>{' '}
            dari {trackPositions.length} role
          </p>
        </div>

        {/* Department Summary Banner (when a specific department is selected) */}
        {activeDeptInfo && (
          <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-[#145BAB]/40 bg-gradient-to-r from-[#073C8A]/25 via-[#0B1019] to-[#042F1E]/35 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#88CF71]" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#2DC3E4]">
                  {activeDeptInfo.label}
                </span>
              </div>
              <p className="text-justify text-sm leading-relaxed text-slate-300">
                {activeDeptInfo.description}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-1.5 sm:max-w-[210px] sm:justify-end">
              {activeDeptInfo.highlightTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-white/10 bg-[#04060A] px-2.5 py-1 font-mono text-[10px] font-medium text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Positions Grid */}
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visiblePositions.map((position) => (
            <article
              key={position.id}
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0B1019]/95 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#2DC3E4]/45 hover:shadow-2xl hover:shadow-[#073C8A]/35"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-[#145BAB]/45 bg-[#073C8A]/35 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#2DC3E4]">
                    {position.track}
                  </span>
                  <span className="font-mono text-[11px] font-medium text-[#88CF71]">
                    {position.duration}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-bold text-white transition-colors group-hover:text-[#00DFFF]">
                  {position.title}
                </h3>

                <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[11px] sm:flex-nowrap">
                  <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-white/8 bg-white/[0.03] px-2 py-1 text-slate-300">
                    <MapPin className="h-3 w-3 shrink-0 text-[#2DC3E4]" />
                    100% WFH
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-[#80CA69]/30 bg-[#042F1E]/70 px-2 py-1 font-medium text-[#88CF71]">
                    <Wallet className="h-3 w-3 shrink-0" />
                    {position.allowance}
                  </span>
                </div>

                <p className="mt-3.5 text-justify text-sm leading-relaxed text-slate-400">
                  {position.summary}
                </p>

                <div className="mt-4">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    You will learn:
                  </p>
                  <div className="marquee-wrapper mt-2 w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_94%,transparent)]">
                    <div className="animate-yg-marquee-slow items-center">
                      <div className="flex items-center gap-1.5 pr-1.5">
                        {position.youWillLearn.map((skill) => (
                          <span
                            key={skill}
                            className="shrink-0 whitespace-nowrap rounded-lg border border-white/10 bg-[#05070B] px-2.5 py-1 font-mono text-[11px] font-medium text-slate-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                      <div
                        aria-hidden="true"
                        className="flex items-center gap-1.5 pr-1.5"
                      >
                        {position.youWillLearn.map((skill) => (
                          <span
                            key={`${skill}-dup`}
                            className="shrink-0 whitespace-nowrap rounded-lg border border-white/10 bg-[#05070B] px-2.5 py-1 font-mono text-[11px] font-medium text-slate-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2.5 border-t border-white/8 pt-4">
                <button
                  type="button"
                  onClick={() => setDetailPosition(position)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-white/5 px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-white/25 hover:bg-white/10 hover:text-white"
                >
                  <Eye className="h-3.5 w-3.5 text-[#2DC3E4]" />
                  Detail Role
                </button>
                <a
                  href="#daftar"
                  onClick={() => onSelectPosition(position.id)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#80CA69] px-3.5 py-2.5 text-xs font-bold text-[#030A06] shadow-md shadow-[#042F1E]/40 transition-all hover:bg-[#88CF71]"
                >
                  Lamar
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Toggle all 24 positions on Semua tab */}
        {activeTrack === 'Semua' && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllRoles((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-xl border border-white/14 bg-[#0B1019] px-5 py-3 text-xs font-semibold text-slate-200 transition-all hover:border-[#2DC3E4]/45 hover:bg-[#145BAB]/15 hover:text-white"
            >
              {showAllRoles ? (
                <>
                  Tampilkan Ringkas (6 Role Pilihan)
                  <ChevronUp className="h-4 w-4 text-[#2DC3E4]" />
                </>
              ) : (
                <>
                  Lihat Semua {INTERNSHIP_POSITIONS.length} Posisi Growthernship
                  <ChevronDown className="h-4 w-4 text-[#88CF71]" />
                </>
              )}
            </button>
          </div>
        )}
      </div>

      <PositionDetailModal
        position={detailPosition}
        onClose={() => setDetailPosition(null)}
        onApply={onSelectPosition}
      />
    </section>
  );
}
