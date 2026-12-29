import { useState } from 'react';
import { ArrowRight, Eye, Laptop, MapPin, Users, Wallet } from 'lucide-react';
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
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [detailPosition, setDetailPosition] =
    useState<InternshipPosition | null>(null);

  const filteredPositions = INTERNSHIP_POSITIONS.filter((pos) => {
    const matchesTrack =
      activeTrack === 'Semua' || pos.track === activeTrack;
    const matchesRemote =
      !remoteOnly || pos.workMode.toLowerCase().includes('remote');
    return matchesTrack && matchesRemote;
  });

  return (
    <section
      id="posisi"
      className="relative border-y border-white/8 bg-[#070B12] bg-dot-matrix py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
              Posisi &amp; Divisi Terbuka
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Pilih peran yang sesuai dengan{' '}
              <span className="text-gradient-gb">passion-mu</span>
            </h2>
            <p className="mt-3 text-sm text-slate-400 sm:text-base">
              Klik detail untuk melihat tanggung jawab dan kualifikasi lengkap,
              lalu lamar langsung melalui formulir di bawah.
            </p>
          </div>

          {/* Filter Bar */}
          <div className="flex flex-col gap-3 sm:items-end">
            <div
              role="tablist"
              aria-label="Filter divisi magang"
              className="flex flex-wrap gap-2"
            >
              {TRACK_CATEGORIES.map((track) => {
                const count =
                  track === 'Semua'
                    ? INTERNSHIP_POSITIONS.length
                    : INTERNSHIP_POSITIONS.filter((p) => p.track === track)
                        .length;
                const isActive = activeTrack === track;
                return (
                  <button
                    key={track}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onChangeTrack(track)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
                        : 'border border-white/10 bg-[#0B1019] text-slate-300 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    <span>{track}</span>
                    <span
                      className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                        isActive
                          ? 'bg-black/25 text-white'
                          : 'bg-white/8 text-slate-400'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setRemoteOnly((prev) => !prev)}
              aria-pressed={remoteOnly}
              className={`inline-flex items-center gap-1.5 self-start rounded-lg border px-3 py-1.5 text-xs font-medium transition-all sm:self-end ${
                remoteOnly
                  ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                  : 'border-white/10 bg-[#0B1019] text-slate-400 hover:border-white/20 hover:text-slate-200'
              }`}
            >
              <Laptop className="h-3.5 w-3.5" />
              Hanya Opsi Remote-Friendly
            </button>
          </div>
        </div>

        {/* Positions Grid */}
        {filteredPositions.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-white/10 bg-[#0B1019] p-10 text-center">
            <p className="text-base font-semibold text-white">
              Belum ada posisi yang cocok dengan filter ini.
            </p>
            <p className="mt-1 text-sm text-slate-400">
              Coba matikan filter Remote-Friendly atau pilih divisi lain.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-slate-400">
                    <Users className="h-3.5 w-3.5 text-emerald-400" />
                    {position.quota} Kuota
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-bold text-white transition-colors group-hover:text-blue-300">
                  {position.title}
                </h3>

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

                <p className="mt-4 text-sm leading-relaxed text-slate-400">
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
