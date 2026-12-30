import { useState } from 'react';
import {
  ArrowRight,
  AtSign,
  BarChart3,
  Bot,
  CalendarCheck2,
  ChevronDown,
  ChevronUp,
  Clapperboard,
  ClipboardList,
  Clock,
  Code2,
  Database,
  Eye,
  FolderKanban,
  GraduationCap,
  Handshake,
  HeartHandshake,
  Landmark,
  LineChart,
  MapPin,
  Megaphone,
  MonitorSmartphone,
  Palette,
  PenTool,
  ServerCog,
  Share2,
  Sparkles,
  UserSearch,
  Users,
  Video,
  Wallet,
} from 'lucide-react';
import {
  DEPARTMENT_OVERVIEWS,
  INTERNSHIP_POSITIONS,
  TRACK_CATEGORIES,
} from '../data/internshipData';
import type { InternshipPosition, TrackCategory } from '../types/internship';
import { PositionDetailModal } from './PositionDetailModal';

const ROLE_ICON_MAP: Record<string, typeof Code2> = {
  'graphic-designer': Palette,
  'content-writer': PenTool,
  'social-media-officer': Share2,
  'content-creator': Video,
  'threads-specialist': AtSign,
  'capcut-video-editor': Clapperboard,
  'partnership-specialist': Handshake,
  'community-acquisition': Megaphone,
  'learning-development': GraduationCap,
  'talent-acquisition': UserSearch,
  'employee-engagement': HeartHandshake,
  'employer-branding': Sparkles,
  'performance-people-analytics': BarChart3,
  'hr-generalist-admin': ClipboardList,
  'event-management-specialist': CalendarCheck2,
  'community-management-specialist': Users,
  'administration-officer': FolderKanban,
  'finance-officer': Landmark,
  'web-developer': Code2,
  'data-analyst': LineChart,
  'system-administrator': ServerCog,
  'front-end-engineer': MonitorSmartphone,
  'back-end-engineer': Database,
  'prompt-engineer': Bot,
};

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
            Ventures, yaitu Marketing, HR, Operations, Finance, dan IT, yang
            dirancang bagi pelajar, gap year, mahasiswa semua jurusan, hingga
            fresh graduate untuk berkontribusi pada proyek nyata selama kurang
            lebih 2 bulan secara 100% WFH. Pilih tab departemen di bawah untuk
            menelusuri ringkasan peran, rincian tanggung jawab, kualifikasi,
            keahlian yang akan dipelajari (You will learn), serta fasilitas uang
            saku dan 4 e-sertifikat resmi di setiap posisi.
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
          {visiblePositions.map((position) => {
            const RoleIcon = ROLE_ICON_MAP[position.id] ?? Code2;
            const isGreenAccent =
              DEPARTMENT_OVERVIEWS[position.track].accentType === 'green';

            return (
              <article
                key={position.id}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#0E1624] via-[#0A101B] to-[#060910] p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 ${
                  isGreenAccent
                    ? 'hover:border-[#80CA69]/50 hover:shadow-2xl hover:shadow-[#042F1E]/40'
                    : 'hover:border-[#2DC3E4]/50 hover:shadow-2xl hover:shadow-[#073C8A]/40'
                }`}
              >
                {/* Top Luminous Hairline Edge */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent ${
                    isGreenAccent ? 'via-[#88CF71]/85' : 'via-[#00DFFF]/85'
                  } to-transparent opacity-45 transition-opacity duration-300 group-hover:opacity-100`}
                />

                {/* Top-Right Ambient Spotlight Glow */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-20 -right-16 h-44 w-44 rounded-full blur-3xl opacity-35 transition-opacity duration-300 group-hover:opacity-85 ${
                    isGreenAccent ? 'bg-[#418D4D]/22' : 'bg-[#145BAB]/25'
                  }`}
                />

                <div className="relative">
                  {/* Top Header: Role Icon + Department Pill + Duration Pill */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border shadow-inner transition-colors ${
                          isGreenAccent
                            ? 'border-[#80CA69]/35 bg-[#042F1E]/75 text-[#88CF71] group-hover:border-[#80CA69]/60'
                            : 'border-[#145BAB]/45 bg-[#073C8A]/50 text-[#2DC3E4] group-hover:border-[#2DC3E4]/60'
                        }`}
                      >
                        <RoleIcon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 font-mono text-[10.5px] font-semibold ${
                          isGreenAccent
                            ? 'border-[#80CA69]/35 bg-[#042F1E]/65 text-[#88CF71]'
                            : 'border-[#145BAB]/45 bg-[#073C8A]/40 text-[#2DC3E4]'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isGreenAccent ? 'bg-[#88CF71]' : 'bg-[#00DFFF]'
                          }`}
                        />
                        {position.track}
                      </span>
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 bg-[#04060A]/90 px-2.5 py-1 font-mono text-[10.5px] font-medium text-slate-300">
                      <Clock
                        className={`h-3 w-3 shrink-0 ${
                          isGreenAccent ? 'text-[#88CF71]' : 'text-[#2DC3E4]'
                        }`}
                        aria-hidden="true"
                      />
                      {position.duration}
                    </span>
                  </div>

                  <h3
                    className={`mt-4 text-[1.08rem] font-bold leading-snug text-white transition-colors lg:min-h-[3rem] ${
                      isGreenAccent
                        ? 'group-hover:text-[#88CF71]'
                        : 'group-hover:text-[#00DFFF]'
                    }`}
                  >
                    {position.title}
                  </h3>

                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-[11px] sm:flex-nowrap">
                    <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-white/8 bg-[#04060A]/80 px-2.5 py-1 text-slate-300">
                      <MapPin className="h-3 w-3 shrink-0 text-[#2DC3E4]" />
                      100% WFH
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-[#80CA69]/30 bg-[#042F1E]/70 px-2.5 py-1 font-medium text-[#88CF71]">
                      <Wallet className="h-3 w-3 shrink-0" />
                      {position.allowance}
                    </span>
                  </div>

                  <p className="mt-3.5 text-justify text-[13.5px] leading-relaxed text-slate-300/90 lg:min-h-[6.8rem]">
                    {position.summary}
                  </p>
                </div>

                {/* Recessed Bento Footer: You Will Learn + Action Buttons */}
                <div className="relative mt-5">
                  <div className="rounded-xl border border-white/8 bg-[#04060A]/95 bg-dot-matrix p-3.5">
                    <div className="flex items-center justify-between gap-2 border-b border-white/8 pb-2 font-mono text-[10px]">
                      <span className="inline-flex items-center gap-1.5 font-semibold tracking-wider text-slate-400">
                        <Sparkles
                          className={`h-3 w-3 shrink-0 ${
                            isGreenAccent ? 'text-[#88CF71]' : 'text-[#2DC3E4]'
                          }`}
                          aria-hidden="true"
                        />
                        YOU WILL LEARN
                      </span>
                      <span
                        className={`font-semibold ${
                          isGreenAccent ? 'text-[#88CF71]' : 'text-[#2DC3E4]'
                        }`}
                      >
                        {position.youWillLearn.length} Fokus
                      </span>
                    </div>

                    <div className="marquee-wrapper mt-2.5 w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_94%,transparent)]">
                      <div className="animate-yg-marquee-slow items-center">
                        <div className="flex items-center gap-1.5 pr-1.5">
                          {position.youWillLearn.map((skill) => (
                            <span
                              key={skill}
                              className="shrink-0 whitespace-nowrap rounded-lg border border-white/10 bg-[#0B1019] px-2.5 py-1 font-mono text-[10.5px] font-medium text-slate-300"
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
                              className="shrink-0 whitespace-nowrap rounded-lg border border-white/10 bg-[#0B1019] px-2.5 py-1 font-mono text-[10.5px] font-medium text-slate-300"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3.5 flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setDetailPosition(position)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-[#04060A]/80 px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-[#2DC3E4]/50 hover:bg-[#073C8A]/45 hover:text-white"
                    >
                      <Eye className="h-3.5 w-3.5 text-[#2DC3E4]" />
                      Detail Role
                    </button>
                    <a
                      href="#daftar"
                      onClick={() => onSelectPosition(position.id)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#80CA69] to-[#88CF71] px-3.5 py-2.5 text-xs font-bold text-[#030A06] shadow-[0_0_20px_-6px_rgba(128,202,105,0.6)] transition-all hover:brightness-105"
                    >
                      Lamar
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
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
