import { useState } from 'react';
import {
  Award,
  CheckCircle2,
  GitBranch,
  GitPullRequest,
  Laptop,
  MessageSquareCode,
  Rocket,
  Sparkles,
  TrendingUp,
  Users,
  Wallet,
} from 'lucide-react';
import { PROGRAM_BENEFITS, PROGRAM_CONFIG } from '../data/internshipData';
import type { ProgramBenefit } from '../types/internship';

const ICON_MAP: Record<ProgramBenefit['iconName'], typeof Users> = {
  Users,
  Rocket,
  Wallet,
  Laptop,
  Award,
  TrendingUp,
};

const PIPELINE_STEPS = [
  {
    id: 'brief',
    label: 'Case & Brief',
    detail: 'Proyek nyata departemen',
    summary: 'Mengerjakan studi kasus & proyek nyata sesuai departemen',
  },
  {
    id: 'sync',
    label: 'Mentor Sync',
    detail: 'Bimbingan & feedback WFH',
    summary: 'Mentoring rutin bersama mentor profesional & tim',
  },
  {
    id: 'impact',
    label: 'Portofolio',
    detail: 'Hasil nyata + e-Cert',
    summary: 'Karya siap masuk portofolio & memperkuat CV kamu',
  },
] as const;

export function BenefitsSection() {
  const [activePipelineStep, setActivePipelineStep] = useState<string>('impact');
  const currentPipeline =
    PIPELINE_STEPS.find((step) => step.id === activePipelineStep) ??
    PIPELINE_STEPS[2];

  const featuredBenefits = PROGRAM_BENEFITS.slice(0, 2);
  const standardBenefits = PROGRAM_BENEFITS.slice(2);

  return (
    <section
      id="tentang"
      className="relative border-t border-white/8 bg-[#05070B] py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/2 h-80 w-3/4 -translate-x-1/2 rounded-full bg-gradient-to-r from-emerald-500/8 via-transparent to-blue-600/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-300">
            Tentang YouthGrowth &amp; Growthernship
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:whitespace-nowrap lg:text-[1.95rem] xl:text-[2.15rem]">
            Mengenal <span className="text-gradient-gb">Growthernship</span>{' '}
            dari {PROGRAM_CONFIG.brandName}
          </h2>
          <p className="mt-3 max-w-5xl text-justify text-sm leading-relaxed text-slate-400 sm:text-base">
            {PROGRAM_CONFIG.aboutGrowthernship}
          </p>
        </div>

        {/* Modern Interactive Bento Grid */}
        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          {/* Featured Card 1: Career Readiness & Mentoring */}
          <article className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#0E1522] to-[#080C14] p-6 transition-all duration-300 hover:border-emerald-400/45 hover:shadow-2xl hover:shadow-emerald-950/30 sm:p-7 lg:col-span-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/70 to-transparent opacity-60 transition-opacity group-hover:opacity-100"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-emerald-500/14 blur-3xl transition-opacity duration-300 group-hover:opacity-100 opacity-65"
            />

            <div className="relative">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/35 bg-emerald-500/15 text-emerald-400 shadow-inner">
                    <Users className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-[11px] font-medium text-slate-400">
                    01 &bull; CAREER READINESS
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {featuredBenefits[0].highlight}
                </span>
              </div>

              <h3 className="mt-5 text-xl font-bold text-white sm:text-2xl">
                {featuredBenefits[0].title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {featuredBenefits[0].description}
              </p>
            </div>

            {/* Nested Visual Widget: CV Optimization & HR Interview Simulation */}
            <div className="relative mt-6 rounded-xl border border-white/10 bg-[#05070B]/95 bg-dot-matrix p-4">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-3 rounded-lg border border-white/8 bg-[#0A0F18] px-3.5 py-2.5">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <MessageSquareCode className="h-4 w-4 shrink-0 text-emerald-400" />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-white">
                        Bedah &amp; Optimasi CV
                      </p>
                      <p className="truncate text-[11px] text-slate-400">
                        Review langsung agar CV siap melamar kerja
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                    <CheckCircle2 className="h-3 w-3" />
                    Included
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-lg border border-white/8 bg-[#0A0F18] px-3.5 py-2.5">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Sparkles className="h-4 w-4 shrink-0 text-blue-400" />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-white">
                        Simulasi Interview Bersama HR
                      </p>
                      <p className="truncate text-[11px] text-slate-400">
                        Mentoring karier &amp; umpan balik wawancara
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-md bg-blue-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-blue-300">
                    HR Session
                  </span>
                </div>
              </div>

              <div className="mt-3.5">
                <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
                  <span>Durasi Program Growthernship</span>
                  <span className="text-emerald-400">± 8 Minggu Intensif</span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/8">
                  <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-emerald-400 to-blue-500" />
                </div>
              </div>
            </div>
          </article>

          {/* Featured Card 2: Real Cross-Department Projects */}
          <article className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#0E1522] to-[#080C14] p-6 transition-all duration-300 hover:border-blue-400/45 hover:shadow-2xl hover:shadow-blue-950/35 sm:p-7 lg:col-span-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/75 to-transparent opacity-60 transition-opacity group-hover:opacity-100"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-blue-600/18 blur-3xl transition-opacity duration-300 group-hover:opacity-100 opacity-65"
            />

            <div className="relative">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/35 bg-blue-500/15 text-blue-400 shadow-inner">
                    <Rocket className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-[11px] font-medium text-slate-400">
                    02 &bull; REAL PROJECT
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-blue-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                  {featuredBenefits[1].highlight}
                </span>
              </div>

              <h3 className="mt-5 text-xl font-bold text-white sm:text-2xl">
                {featuredBenefits[1].title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {featuredBenefits[1].description}
              </p>
            </div>

            {/* Nested Visual Widget: Interactive Project Pipeline */}
            <div className="relative mt-6 rounded-xl border border-white/10 bg-[#05070B]/95 bg-dot-matrix p-4">
              <div className="flex items-center justify-between border-b border-white/8 pb-3 font-mono text-xs">
                <span className="flex items-center gap-2 text-slate-300">
                  <GitBranch className="h-3.5 w-3.5 text-blue-400" />
                  growthernship/project-track
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  100% WFH
                </span>
              </div>

              <div className="mt-3.5 grid grid-cols-3 gap-2">
                {PIPELINE_STEPS.map((step, stepIdx) => {
                  const isActive = activePipelineStep === step.id;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setActivePipelineStep(step.id)}
                      onMouseEnter={() => setActivePipelineStep(step.id)}
                      className={`rounded-lg border p-2.5 text-left transition-all ${isActive
                        ? 'border-blue-500/50 bg-blue-500/12 shadow-sm shadow-blue-950/40'
                        : 'border-white/8 bg-[#0A0F18] hover:border-white/20'
                        }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] text-slate-400">
                          0{stepIdx + 1}
                        </span>
                        <GitPullRequest
                          className={`h-3.5 w-3.5 ${step.id === 'impact'
                            ? 'text-emerald-400'
                            : 'text-blue-400'
                            }`}
                        />
                      </div>
                      <p className="mt-1.5 text-[11px] font-bold text-white">
                        {step.label}
                      </p>
                      <p className="mt-0.5 text-[10px] leading-snug text-slate-400">
                        {step.detail}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 flex items-center justify-between gap-2 font-mono text-[10px] text-slate-400">
                <span className="shrink-0">Alur Proyek:</span>
                <span className="truncate text-blue-300">
                  {currentPipeline.summary}
                </span>
              </div>
            </div>
          </article>

          {/* Bottom Row: 4 Compact Stat-Driven Bento Cards */}
          {standardBenefits.map((benefit, idx) => {
            const IconComponent = ICON_MAP[benefit.iconName];
            const isGreen = idx % 2 === 0;
            return (
              <article
                key={benefit.id}
                className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#0D131E] to-[#080C13] p-4 transition-all duration-300 hover:-translate-y-0.5 sm:col-span-6 sm:p-5 lg:col-span-3 ${isGreen
                  ? 'hover:border-emerald-400/45 hover:shadow-lg hover:shadow-emerald-950/25'
                  : 'hover:border-blue-400/45 hover:shadow-lg hover:shadow-blue-950/30'
                  }`}
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${isGreen ? 'via-emerald-400/80' : 'via-blue-400/80'
                    }`}
                />

                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors ${isGreen
                      ? 'border-emerald-500/30 bg-emerald-500/12 text-emerald-400 group-hover:bg-emerald-500/20'
                      : 'border-blue-500/30 bg-blue-500/12 text-blue-400 group-hover:bg-blue-500/20'
                      }`}
                  >
                    <IconComponent className="h-4 w-4" />
                  </span>

                  {benefit.statValue && (
                    <div className="flex items-baseline gap-1 text-right">
                      <span
                        className={`font-display text-lg font-bold tracking-tight sm:text-xl ${isGreen ? 'text-emerald-400' : 'text-blue-400'
                          }`}
                      >
                        {benefit.statValue}
                      </span>
                      {benefit.statUnit && (
                        <span className="font-mono text-[11px] text-slate-400">
                          {benefit.statUnit}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <h3 className="mt-3.5 text-sm font-bold text-white">
                  {benefit.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {benefit.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
