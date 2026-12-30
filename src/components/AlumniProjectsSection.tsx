import {
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  CalendarCheck2,
  Clapperboard,
  Code2,
  Compass,
  Layers,
  Quote,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  ALUMNI_STORIES,
  INTERN_PROJECTS,
  PROGRAM_CONFIG,
} from '../data/internshipData';
import type { ProjectIconName, TrackCategory } from '../types/internship';

const PROJECT_ICON_MAP: Record<ProjectIconName, typeof Code2> = {
  Code2,
  Clapperboard,
  CalendarCheck2,
};

interface AlumniProjectsSectionProps {
  onSelectTrack: (track: TrackCategory) => void;
}

export function AlumniProjectsSection({
  onSelectTrack,
}: AlumniProjectsSectionProps) {
  return (
    <section
      id="alumni"
      className="relative overflow-hidden bg-[#070B12] pt-8 pb-14 sm:pt-12 sm:pb-22"
    >
      {/* Subtle YouthGrowth Atmospheric Depth Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/2 h-96 w-4/5 -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(45,195,228,0.10)_0%,rgba(65,141,77,0.10)_48%,transparent_72%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Part 1: Alumni Testimonials */}
        <div>
          <span className="inline-flex items-center rounded-full border border-[#80CA69]/35 bg-[#042F1E]/60 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#88CF71]">
            Cerita Alumni &amp; Cuplikan Proyek
          </span>
          <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:whitespace-nowrap lg:text-[1.95rem] xl:text-[2.15rem]">
            Pengalaman mereka yang{' '}
            <span className="text-gradient-gb">bertumbuh di Growthernship</span>
          </h2>
          <p className="mt-3 w-full text-justify text-sm leading-relaxed text-slate-400 sm:text-base">
            Simak cerita alumni dari batch sebelumnya serta cuplikan proyek
            nyata lintas departemen yang dikerjakan secara WFH.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {ALUMNI_STORIES.map((alumni, index) => {
            const isBlueAccent = index % 2 === 0;

            return (
              <article
                key={alumni.id}
                className={`contain-card yg-hover-lift group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#0E1624] via-[#0A101B] to-[#070B12] p-5 sm:p-6 transition-[transform,border-color,box-shadow] duration-300 ${
                  isBlueAccent
                    ? 'hover:border-[#2DC3E4]/50 hover:shadow-2xl hover:shadow-[#073C8A]/35'
                    : 'hover:border-[#80CA69]/50 hover:shadow-2xl hover:shadow-[#042F1E]/40'
                }`}
              >
                {/* Top Luminous Hairline Rim */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent ${
                    isBlueAccent ? 'via-[#00DFFF]/80' : 'via-[#88CF71]/80'
                  } to-transparent opacity-55 transition-opacity duration-300 group-hover:opacity-100`}
                />

                {/* Top-Right Radial Spotlight Aura */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-24 -right-20 h-56 w-56 rounded-full opacity-45 transition-opacity duration-300 group-hover:opacity-90 ${
                    isBlueAccent
                      ? 'bg-[radial-gradient(circle,rgba(20,91,171,0.26)_0%,transparent_70%)]'
                      : 'bg-[radial-gradient(circle,rgba(65,141,77,0.24)_0%,transparent_70%)]'
                  }`}
                />

                <div className="relative">
                  {/* Top Header: Stylized Quote Badge + 1-line Department Pill */}
                  <div className="flex items-center justify-between gap-2.5">
                    <span
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border shadow-inner transition-colors ${
                        isBlueAccent
                          ? 'border-[#145BAB]/45 bg-[#073C8A]/50 text-[#2DC3E4] group-hover:border-[#2DC3E4]/60'
                          : 'border-[#80CA69]/35 bg-[#042F1E]/75 text-[#88CF71] group-hover:border-[#80CA69]/60'
                      }`}
                    >
                      <Quote className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>

                    <span
                      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 font-mono text-[11px] font-semibold ${
                        isBlueAccent
                          ? 'border-[#145BAB]/45 bg-[#073C8A]/50 text-[#2DC3E4]'
                          : 'border-[#80CA69]/35 bg-[#042F1E]/75 text-[#88CF71]'
                      }`}
                    >
                      <BadgeCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {alumni.roleNow}
                    </span>
                  </div>

                  {/* Editorial Accent Quote Block */}
                  <blockquote
                    className={`mt-5 border-l-2 pl-3.5 text-justify text-[13.5px] leading-relaxed text-slate-200/95 ${
                      isBlueAccent
                        ? 'border-[#2DC3E4]/45'
                        : 'border-[#80CA69]/45'
                    }`}
                  >
                    &ldquo;{alumni.quote}&rdquo;
                  </blockquote>
                </div>

                {/* Recessed Bento Profile Dock (Zero Truncation) */}
                <div className="relative mt-5 rounded-xl border border-white/8 bg-[#04060A]/95 bg-dot-matrix p-3.5">
                  <div className="flex items-center gap-3">
                    <div
                      aria-hidden="true"
                      className="relative shrink-0 rounded-full p-[2px] ring-1 ring-white/15"
                    >
                      <div
                        className={`flex h-10 w-10 items-center justify-center overflow-hidden rounded-full font-display text-xs font-bold text-white shadow-md ${alumni.avatarBg}`}
                      >
                        {alumni.avatarUrl ? (
                          <img
                            src={alumni.avatarUrl}
                            alt=""
                            aria-hidden="true"
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover object-top pt-0.5"
                          />
                        ) : (
                          alumni.initials
                        )}
                      </div>
                      <span
                        className={`absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full ring-2 ring-[#04060A] ${
                          isBlueAccent ? 'bg-[#00DFFF]' : 'bg-[#88CF71]'
                        }`}
                      />
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-white">
                        {alumni.name}
                      </h3>
                      <p className="text-xs text-slate-400">
                        {alumni.university} &bull; {alumni.department}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-white/8 pt-2.5">
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                        isBlueAccent ? 'text-[#2DC3E4]' : 'text-[#88CF71]'
                      }`}
                    >
                      <Briefcase className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {alumni.roleThen}
                    </span>
                    <span className="shrink-0 font-mono text-[10px] text-slate-400">
                      100% WFH
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Part 2: Real Projects Shipped by Interns */}
        <div className="mt-16">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#145BAB]/45 bg-[#073C8A]/45 text-[#2DC3E4]">
                <Layers className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <h3 className="text-lg font-bold text-white sm:text-xl">
                Cuplikan Proyek yang Pernah Dikerjakan Intern
              </h3>
            </div>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#145BAB]/40 bg-[#073C8A]/35 px-3 py-1 font-mono text-[11px] font-semibold text-[#2DC3E4]">
              <Sparkles className="h-3 w-3 text-[#88CF71]" aria-hidden="true" />
              Growthernship Highlights
            </span>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INTERN_PROJECTS.map((project, index) => {
              const Icon = PROJECT_ICON_MAP[project.iconName];
              const isBlueAccent = index % 2 === 0;
              const loopStack = [...project.stack, ...project.stack];

              return (
                <article
                  key={project.id}
                  className={`contain-card yg-hover-lift group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#0E1624] via-[#0A101B] to-[#060910] p-5 sm:p-6 transition-[transform,border-color,box-shadow] duration-300 ${
                    isBlueAccent
                      ? 'hover:border-[#2DC3E4]/50 hover:shadow-2xl hover:shadow-[#073C8A]/35'
                      : 'hover:border-[#80CA69]/50 hover:shadow-2xl hover:shadow-[#042F1E]/40'
                  }`}
                >
                  {/* Top Luminous Hairline Rim */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent ${
                      isBlueAccent ? 'via-[#00DFFF]/85' : 'via-[#88CF71]/85'
                    } to-transparent opacity-55 transition-opacity duration-300 group-hover:opacity-100`}
                  />

                  {/* Top-Right Radial Spotlight Aura */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-24 -right-20 h-56 w-56 rounded-full opacity-40 transition-opacity duration-300 group-hover:opacity-85 ${
                      isBlueAccent
                        ? 'bg-[radial-gradient(circle,rgba(20,91,171,0.26)_0%,transparent_70%)]'
                        : 'bg-[radial-gradient(circle,rgba(65,141,77,0.24)_0%,transparent_70%)]'
                    }`}
                  />

                  <div className="relative">
                    {/* Aligned Header with Safe Wrapping on Narrow Cards */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border shadow-inner transition-colors ${
                            isBlueAccent
                              ? 'border-[#145BAB]/45 bg-[#073C8A]/50 text-[#2DC3E4] group-hover:border-[#2DC3E4]/60'
                              : 'border-[#80CA69]/35 bg-[#042F1E]/75 text-[#88CF71] group-hover:border-[#80CA69]/60'
                          }`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-[11px] font-semibold tracking-wider text-slate-400">
                          0{index + 1}
                        </span>
                      </div>

                      <span
                        className={`inline-flex max-w-full items-center whitespace-nowrap rounded-full border px-2.5 py-1 font-mono text-[10.5px] font-semibold sm:px-3 sm:text-[11px] ${
                          isBlueAccent
                            ? 'border-[#145BAB]/45 bg-[#073C8A]/45 text-[#2DC3E4]'
                            : 'border-[#80CA69]/35 bg-[#042F1E]/70 text-[#88CF71]'
                        }`}
                      >
                        {project.category}
                      </span>
                    </div>

                    <h4 className="mt-5 text-[1.06rem] font-bold leading-snug text-white lg:min-h-[3.1rem]">
                      {project.title}
                    </h4>

                    {/* Structured Team Contributor Row */}
                    <div className="mt-3 flex items-start gap-2 rounded-lg border border-white/8 bg-[#04060A]/75 px-3 py-2 text-xs text-slate-300 lg:min-h-[3.25rem]">
                      <Users
                        className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                          isBlueAccent ? 'text-[#2DC3E4]' : 'text-[#88CF71]'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">
                        <strong className="font-semibold text-white">Tim:</strong>{' '}
                        {project.internRole}
                      </span>
                    </div>

                    <p className="mt-3.5 text-justify text-[13.5px] leading-relaxed text-slate-300/90 lg:min-h-[5.4rem]">
                      {project.summary}
                    </p>
                  </div>

                  {/* Recessed Bento Dock: 1-Line Running Stack + Impact & CTA */}
                  <div className="relative mt-5 rounded-xl border border-white/8 bg-[#04060A]/95 bg-dot-matrix p-3.5">
                    {/* 1-Line Running Skill Tags */}
                    <div className="marquee-wrapper overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
                      <div className="animate-yg-marquee-slow items-center gap-2 pr-2">
                        {loopStack.map((tech, tagIdx) => (
                          <span
                            key={`${project.id}-${tech}-${tagIdx}`}
                            className="shrink-0 whitespace-nowrap rounded-md border border-white/8 bg-[#0B1019] px-2.5 py-1 font-mono text-[10.5px] font-medium text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/8 pt-2.5">
                      <span
                        className={`inline-flex min-w-0 items-center gap-1.5 truncate font-mono text-[11px] font-semibold ${
                          isBlueAccent ? 'text-[#2DC3E4]' : 'text-[#88CF71]'
                        }`}
                      >
                        <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span className="truncate">{project.impact}</span>
                      </span>

                      <div className="flex shrink-0 items-center gap-1.5">
                        <a
                          href="#posisi"
                          onClick={() => onSelectTrack(project.targetTrack)}
                          className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#0B1019] px-2.5 py-1 text-xs font-semibold text-slate-300 transition-colors hover:border-[#2DC3E4]/45 hover:text-white"
                        >
                          <Compass className="h-3 w-3 text-[#2DC3E4]" aria-hidden="true" />
                          Role
                        </a>
                        <a
                          href={PROGRAM_CONFIG.linktreeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={`Daftar via Linktree resmi YouthGrowth (tab baru)`}
                          aria-label={`Gabung membangun proyek seperti ${project.title}`}
                          className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-all ${
                            isBlueAccent
                              ? 'border-[#145BAB]/50 bg-[#073C8A]/45 text-[#2DC3E4] hover:border-[#2DC3E4] hover:bg-[#145BAB] hover:text-white'
                              : 'border-[#80CA69]/40 bg-[#042F1E]/75 text-[#88CF71] hover:bg-[#80CA69] hover:text-[#030A06]'
                          }`}
                        >
                          Gabung
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
