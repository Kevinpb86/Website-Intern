import { useState } from 'react';
import { ArrowRight, Eye, Layers, MapPin, Wallet } from 'lucide-react';
import {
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
  const [detailPosition, setDetailPosition] =
    useState<InternshipPosition | null>(null);

  const filteredPositions =
    activeTrack === 'Semua'
      ? INTERNSHIP_POSITIONS
      : INTERNSHIP_POSITIONS.filter((pos) => pos.track === activeTrack);

  return (
    <section
      id="posisi"
      className="relative border-y border-white/8 bg-[#070B12] bg-dot-matrix py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
            Departemen &amp; Posisi Growthernship
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:whitespace-nowrap lg:text-[1.95rem] xl:text-[2.15rem]">
            Temukan posisi magang yang sesuai dengan{' '}
            <span className="text-gradient-gb">minatmu</span>
          </h2>
          <p className="mt-3 max-w-4xl text-justify text-sm leading-relaxed text-slate-400 sm:text-base">
            Pilih salah satu dari 4 departemen utama YouthGrowth Ventures (IT,
            Marketing, HR, atau Operations &amp; Finance) dan lihat detail
            perannya.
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
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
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
            <span className="font-semibold text-emerald-400">
              {filteredPositions.length}
            </span>{' '}
            jalur posisi
          </p>
        </div>

        {/* Positions Grid */}
        {filteredPositions.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-white/10 bg-[#0B1019] p-10 text-center">
            <p className="text-base font-semibold text-white">
              Belum ada posisi pada departemen ini.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredPositions.map((position) => (
              <article
                key={position.id}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0B1019]/95 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/45 hover:shadow-2xl hover:shadow-blue-950/35"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-blue-300">
                      {position.track}
                    </span>
                    <span className="font-mono text-[11px] font-medium text-emerald-300">
                      {position.duration}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-white transition-colors group-hover:text-blue-300">
                    {position.title}
                  </h3>

                  <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                    <Layers className="h-3.5 w-3.5 shrink-0 text-blue-400" />
                    <span className="truncate">{position.rolesIncluded}</span>
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                    <span className="inline-flex items-center gap-1 rounded-md border border-white/8 bg-white/[0.03] px-2 py-1 text-slate-300">
                      <MapPin className="h-3 w-3 text-blue-400" />
                      {position.workMode}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2 py-1 font-medium text-emerald-300">
                      <Wallet className="h-3 w-3" />
                      {position.allowance}
                    </span>
                  </div>

                  <p className="mt-3.5 text-sm leading-relaxed text-slate-400">
                    {position.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {position.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-white/10 bg-[#05070B] px-2.5 py-1 font-mono text-[11px] font-medium text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-2.5 border-t border-white/8 pt-4">
                  <button
                    type="button"
                    onClick={() => setDetailPosition(position)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-white/5 px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-white/25 hover:bg-white/10 hover:text-white"
                  >
                    <Eye className="h-3.5 w-3.5 text-blue-400" />
                    Detail Syarat
                  </button>
                  <a
                    href="#daftar"
                    onClick={() => onSelectPosition(position.id)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-400 px-3.5 py-2.5 text-xs font-bold text-[#04080F] shadow-md shadow-emerald-500/20 transition-all hover:bg-emerald-300"
                  >
                    Lamar
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            ))}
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
