import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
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
  Search,
  ServerCog,
  Share2,
  Sparkles,
  UserSearch,
  Users,
  Video,
  Wallet,
  X,
} from 'lucide-react';
import {
  DEPARTMENT_OVERVIEWS,
  INTERNSHIP_POSITIONS,
  PROGRAM_CONFIG,
  TRACK_CATEGORIES,
} from '../data/internshipData';
import type { InternshipPosition, TrackCategory } from '../types/internship';
import { getUrlParam, updateUrlParam } from '../utils/urlParams';

const PositionDetailModal = lazy(() =>
  import('./PositionDetailModal').then((m) => ({
    default: m.PositionDetailModal,
  }))
);

const preloadDetailModal = () => {
  void import('./PositionDetailModal');
};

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
  searchQuery: string;
  onChangeTrack: (track: TrackCategory) => void;
  onChangeSearch: (query: string) => void;
}

export function PositionsSection({
  activeTrack,
  searchQuery,
  onChangeTrack,
  onChangeSearch,
}: PositionsSectionProps) {
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [showAllRoles, setShowAllRoles] = useState(false);
  const [detailPosition, setDetailPosition] =
    useState<InternshipPosition | null>(() => {
      const roleId = getUrlParam('role');
      return roleId
        ? INTERNSHIP_POSITIONS.find((pos) => pos.id === roleId) ?? null
        : null;
    });

  // Focus role searchbox when pressing '/' outside interactive inputs or open modal.
  useEffect(() => {
    const handleGlobalKey = (event: KeyboardEvent) => {
      if (
        event.key !== '/' ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        detailPosition
      ) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;
      if (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        target?.isContentEditable
      ) {
        return;
      }

      event.preventDefault();
      searchInputRef.current?.focus();
    };

    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, [detailPosition]);

  const handleSetDetailPosition = (position: InternshipPosition | null) => {
    setDetailPosition(position);
    updateUrlParam('role', position?.id ?? null);
  };

  const trackPositions =
    activeTrack === 'Semua'
      ? INTERNSHIP_POSITIONS
      : INTERNSHIP_POSITIONS.filter((pos) => pos.track === activeTrack);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredPositions = normalizedQuery
    ? trackPositions.filter(
        (pos) =>
          pos.title.toLowerCase().includes(normalizedQuery) ||
          pos.track.toLowerCase().includes(normalizedQuery) ||
          pos.summary.toLowerCase().includes(normalizedQuery) ||
          pos.youWillLearn.some((skill) =>
            skill.toLowerCase().includes(normalizedQuery)
          )
      )
    : trackPositions;

  const visiblePositions =
    activeTrack === 'Semua' && !showAllRoles && !normalizedQuery
      ? filteredPositions.filter((pos) => pos.featured)
      : filteredPositions;

  const navigationPool =
    detailPosition &&
    filteredPositions.some((pos) => pos.id === detailPosition.id)
      ? filteredPositions
      : INTERNSHIP_POSITIONS;
  const currentModalIndex = detailPosition
    ? navigationPool.findIndex((pos) => pos.id === detailPosition.id)
    : -1;

  const handleNavigateDetail = (direction: 'prev' | 'next') => {
    if (navigationPool.length === 0 || currentModalIndex < 0) return;
    const offset = direction === 'next' ? 1 : -1;
    const nextIdx =
      (currentModalIndex + offset + navigationPool.length) %
      navigationPool.length;
    handleSetDetailPosition(navigationPool[nextIdx]);
  };

  const activeDeptInfo =
    activeTrack !== 'Semua' ? DEPARTMENT_OVERVIEWS[activeTrack] : null;

  return (
    <section
      id="posisi"
      className="relative overflow-x-clip bg-[#070B12] bg-dot-matrix pt-8 pb-14 sm:pt-12 sm:pb-22"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <span className="inline-flex items-center rounded-full border border-[#80CA69]/35 bg-[#042F1E]/60 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#88CF71]">
            Role Overview &bull; 5 Departemen Growthernship
          </span>
          <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:whitespace-nowrap lg:text-[1.95rem] xl:text-[2.15rem]">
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

        {/* Segmented Department Filter Bar + Quick Role Search */}
        <div className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter departemen Growthernship"
            className="flex w-full flex-wrap items-center gap-1.5 rounded-2xl border border-white/10 bg-[#0B1019] p-1.5 shadow-lg shadow-black/30 sm:inline-flex sm:w-auto"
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

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between lg:justify-end lg:gap-3">
            <div className="relative w-full sm:w-64">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                type="text"
                role="searchbox"
                aria-label="Cari posisi atau keahlian magang"
                aria-keyshortcuts="/"
                placeholder="Cari role atau skill..."
                value={searchQuery}
                onChange={(e) => onChangeSearch(e.target.value)}
                className="w-full rounded-xl border border-white/12 bg-[#0B1019] py-2 pr-9 pl-9 text-xs text-white placeholder:text-slate-400 transition-colors focus:border-[#2DC3E4] focus:ring-2 focus:ring-[#2DC3E4]/20 focus:outline-none"
              />
              {searchQuery ? (
                <button
                  type="button"
                  aria-label="Hapus kata kunci pencarian"
                  onClick={() => onChangeSearch('')}
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-0.5 text-slate-400 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2DC3E4]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : (
                <kbd
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 right-2.5 hidden -translate-y-1/2 rounded border border-white/12 bg-[#04060A] px-1.5 py-0.5 font-mono text-[10px] text-slate-400 sm:inline-flex"
                >
                  /
                </kbd>
              )}
            </div>

            <p className="shrink-0 font-mono text-xs text-slate-400">
              Menampilkan{' '}
              <span className="font-semibold text-[#88CF71]">
                {visiblePositions.length}
              </span>{' '}
              dari {filteredPositions.length} role
            </p>
          </div>
        </div>

        {/* Department Summary Banner (when a specific department is selected) */}
        {activeDeptInfo && (
          <div className="mt-5 rounded-2xl border border-[#145BAB]/40 bg-gradient-to-r from-[#073C8A]/25 via-[#0B1019] to-[#042F1E]/35 p-5">
            <div className="space-y-1.5">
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
                className={`contain-card yg-hover-lift group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#0E1624] via-[#0A101B] to-[#060910] p-5 sm:p-6 transition-[transform,border-color,box-shadow] duration-300 ${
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
                  className={`pointer-events-none absolute -top-24 -right-20 h-56 w-56 rounded-full opacity-35 transition-opacity duration-300 group-hover:opacity-85 ${
                    isGreenAccent
                      ? 'bg-[radial-gradient(circle,rgba(65,141,77,0.24)_0%,transparent_70%)]'
                      : 'bg-[radial-gradient(circle,rgba(20,91,171,0.26)_0%,transparent_70%)]'
                  }`}
                />

                <div className="relative">
                  {/* Top Header: Role Icon + Department Pill + Duration Pill */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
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
                            <button
                              key={skill}
                              type="button"
                              onClick={() => onChangeSearch(skill)}
                              title={`Filter role dengan keahlian ${skill}`}
                              className="shrink-0 whitespace-nowrap rounded-lg border border-white/10 bg-[#0B1019] px-2.5 py-1 font-mono text-[10.5px] font-medium text-slate-300 transition-colors hover:border-[#2DC3E4]/50 hover:text-white"
                            >
                              {skill}
                            </button>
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
                      onMouseEnter={preloadDetailModal}
                      onFocus={preloadDetailModal}
                      onClick={() => handleSetDetailPosition(position)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-[#04060A]/80 px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-[#2DC3E4]/50 hover:bg-[#073C8A]/45 hover:text-white"
                    >
                      <Eye className="h-3.5 w-3.5 text-[#2DC3E4]" />
                      Detail Role
                    </button>
                    <a
                      href={PROGRAM_CONFIG.linktreeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`Daftar ${position.title} via Linktree resmi YouthGrowth (tab baru)`}
                      aria-label={`Lamar posisi ${position.title} via Linktree resmi YouthGrowth`}
                      className="group/apply inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#A8E591]/55 bg-gradient-to-b from-[#94DC7C] via-[#80CA69] to-[#62AD4C] px-3.5 py-2 text-xs font-bold text-[#031208] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_2px_0_#2A611E,0_8px_18px_-5px_rgba(128,202,105,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_3px_0_#2A611E,0_12px_24px_-4px_rgba(136,207,113,0.75)] active:translate-y-0.5 active:shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_1px_0_#2A611E]"
                    >
                      <span>Lamar</span>
                      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#031208]/12 shadow-[inset_0_1px_1px_rgba(3,18,8,0.22),0_1px_0_rgba(255,255,255,0.35)] transition-transform duration-200 group-hover/apply:scale-105">
                        <ArrowUpRight className="h-3 w-3 stroke-[2.5] text-[#031208] transition-transform duration-200 group-hover/apply:translate-x-0.5 group-hover/apply:-translate-y-0.5" />
                      </span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {visiblePositions.length === 0 && (
          <div className="mt-6 flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#0A0F18]/90 px-6 py-10 text-center">
            <Search className="h-8 w-8 text-slate-400" aria-hidden="true" />
            <p className="mt-3 text-sm font-semibold text-white">
              Tidak ada posisi yang cocok dengan &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Coba kata kunci lain atau tampilkan semua departemen.
            </p>
            <button
              type="button"
              onClick={() => {
                onChangeSearch('');
                onChangeTrack('Semua');
              }}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl border border-[#2DC3E4]/40 bg-[#073C8A]/40 px-4 py-2 text-xs font-semibold text-[#2DC3E4] transition-colors hover:bg-[#145BAB] hover:text-white"
            >
              Reset Pencarian &amp; Filter
            </button>
          </div>
        )}

        {/* Toggle all 24 positions on Semua tab */}
        {activeTrack === 'Semua' && !normalizedQuery && (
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

      <Suspense fallback={null}>
        <PositionDetailModal
          position={detailPosition}
          onClose={() => handleSetDetailPosition(null)}
          onNavigate={handleNavigateDetail}
          currentIndex={currentModalIndex}
          totalCount={navigationPool.length}
          onSelectSkill={(skill) => {
            onChangeSearch(skill);
            handleSetDetailPosition(null);
          }}
        />
      </Suspense>
    </section>
  );
}
