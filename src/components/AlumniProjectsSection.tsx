import { ArrowUpRight, Layers, Quote, Sparkles } from 'lucide-react';
import { ALUMNI_STORIES, INTERN_PROJECTS } from '../data/internshipData';

export function AlumniProjectsSection() {
  return (
    <section
      id="alumni"
      className="relative border-y border-white/8 bg-[#070B12] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Part 1: Alumni Testimonials */}
        <div>
          <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
            Cerita Alumni &amp; Cuplikan Proyek
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:whitespace-nowrap lg:text-[1.95rem] xl:text-[2.15rem]">
            Pengalaman mereka yang{' '}
            <span className="text-gradient-gb">bertumbuh di Growthernship</span>
          </h2>
          <p className="mt-3 max-w-4xl text-justify text-sm leading-relaxed text-slate-400 sm:text-base">
            Simak cerita alumni dari batch sebelumnya serta cuplikan proyek
            nyata lintas departemen yang dikerjakan secara WFH.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {ALUMNI_STORIES.map((alumni) => (
            <article
              key={alumni.id}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0B1019] p-6 transition-colors hover:border-blue-500/35"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Quote className="h-6 w-6 text-blue-400/60" />
                  <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                    {alumni.batch}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  &ldquo;{alumni.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3.5 border-t border-white/8 pt-5">
                <div
                  aria-hidden="true"
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-display text-sm font-bold text-white shadow-md ${alumni.avatarBg}`}
                >
                  {alumni.initials}
                </div>
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-bold text-white">
                    {alumni.name}
                  </h3>
                  <p className="truncate text-xs text-slate-400">
                    {alumni.university}
                  </p>
                  <p className="mt-0.5 truncate text-xs font-semibold text-emerald-400">
                    {alumni.roleThen} &rarr; {alumni.roleNow}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Part 2: Real Projects Shipped by Interns */}
        <div className="mt-16">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-blue-500/30 bg-blue-500/15 text-blue-400">
                <Layers className="h-4 w-4" />
              </span>
              <h3 className="text-xl font-bold text-white">
                Cuplikan Proyek yang Pernah Dikerjakan Intern
              </h3>
            </div>
            <span className="font-mono text-xs text-slate-400">
              Growthernship Highlights
            </span>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {INTERN_PROJECTS.map((project) => (
              <article
                key={project.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#05070B] p-6 transition-all duration-300 hover:border-emerald-500/40"
              >
                {/* Top subtle gradient line */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-emerald-400 via-teal-400 to-blue-500 opacity-70 transition-opacity group-hover:opacity-100"
                />

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-medium text-blue-300">
                      {project.category}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-300">
                      <Sparkles className="h-3 w-3" />
                      {project.impact}
                    </span>
                  </div>

                  <h4 className="mt-4 text-lg font-bold leading-snug text-white">
                    {project.title}
                  </h4>
                  <p className="mt-1.5 text-xs font-medium text-slate-400">
                    Kontributor: {project.internRole}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/8 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/8 bg-[#0B1019] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a
                    href="#daftar"
                    aria-label={`Gabung membangun proyek seperti ${project.title}`}
                    className="inline-flex items-center text-xs font-semibold text-blue-400 transition-colors hover:text-emerald-300"
                  >
                    Gabung
                    <ArrowUpRight className="ml-0.5 h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
