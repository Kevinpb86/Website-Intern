import { useState } from 'react';
import {
  Award,
  CheckCircle2,
  GitBranch,
  GitPullRequest,
  GraduationCap,
  Laptop,
  Rocket,
  ShieldCheck,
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
  GraduationCap,
};

const CAREER_PREP_ITEMS = [
  { label: 'CV Review & Optimization', tag: 'Free' },
  { label: 'HR & User Interview', tag: 'Feedback' },
  { label: 'FGD Preparation Session', tag: 'Free' },
  { label: 'Psychotest Simulation', tag: 'Free' },
] as const;

const PIPELINE_STEPS = [
  {
    id: 'project',
    label: 'Pocket Money',
    detail: 'Uang saku + bonus performa',
    summary: 'Uang saku bulanan & bonus selama proyek berjalan',
  },
  {
    id: 'parttime',
    label: 'Paid Part-Time',
    detail: 'Peluang posisi Fixed Salary',
    summary: 'Lanjut ke Paid Part-Time Permanent (Fixed Salary)',
  },
  {
    id: 'leadership',
    label: 'Manager & Profit',
    detail: 'Head Level & Passive Income',
    summary: 'Promosi Manager/Head & program Profit-Sharing',
  },
] as const;

export function BenefitsSection() {
  const [activePipelineStep, setActivePipelineStep] =
    useState<string>('leadership');
  const currentPipeline =
    PIPELINE_STEPS.find((step) => step.id === activePipelineStep) ??
    PIPELINE_STEPS[2];

  const featuredBenefits = PROGRAM_BENEFITS.slice(0, 2);
  const standardBenefits = PROGRAM_BENEFITS.slice(2);

  return (
    <section
      id="tentang"
      className="relative overflow-hidden bg-[#04060A] pt-8 pb-14 sm:pt-12 sm:pb-22"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/2 h-96 w-4/5 -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(65,141,77,0.12)_0%,rgba(20,91,171,0.10)_50%,transparent_72%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#145BAB]/40 bg-[#073C8A]/35 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#2DC3E4]">
            Tentang YouthGrowth &amp; Special Benefits
          </span>
          <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:whitespace-nowrap lg:text-[1.95rem] xl:text-[2.15rem]">
            Mengenal <span className="text-gradient-gb">Growthernship</span>{' '}
            dari {PROGRAM_CONFIG.brandName}
          </h2>
          <p className="mt-3 w-full text-justify text-sm leading-relaxed text-slate-400 sm:text-base">
            {PROGRAM_CONFIG.aboutGrowthernship}
          </p>
        </div>

        {/* Modern Interactive Bento Grid */}
        <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-12">
          {/* Featured Card 1: Guaranteed Career Support & Career Prep */}
          <article className="contain-card group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#0E1522] to-[#080C14] p-5 transition-[border-color,box-shadow] duration-300 hover:border-[#80CA69]/45 hover:shadow-2xl hover:shadow-[#042F1E]/40 sm:col-span-12 sm:p-7 lg:col-span-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#88CF71]/75 to-transparent opacity-60 transition-opacity group-hover:opacity-100"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(65,141,77,0.2)_0%,transparent_70%)] opacity-65 transition-opacity duration-300 group-hover:opacity-100"
            />

            <div className="relative">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#80CA69]/35 bg-[#042F1E]/70 text-[#88CF71] shadow-inner sm:h-11 sm:w-11">
                    <Users className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-[10.5px] font-medium text-slate-400 sm:text-[11px]">
                    01 &bull; CAREER PREP
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#80CA69]/35 bg-[#042F1E]/60 px-2.5 py-1 font-mono text-[10.5px] font-semibold text-[#88CF71] sm:px-3 sm:text-[11px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#88CF71]" />
                  {featuredBenefits[0].highlight}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-bold text-white sm:text-xl lg:whitespace-nowrap lg:text-[1.1rem] xl:text-[1.28rem]">
                {featuredBenefits[0].title}
              </h3>
              <p className="mt-2 text-justify text-sm leading-relaxed text-slate-300 lg:min-h-[4.35rem]">
                {featuredBenefits[0].description}
              </p>
            </div>

            {/* Nested Visual Widget: 4 Career Prep Benefits + Mentor Goal */}
            <div className="relative mt-5 flex flex-1 flex-col justify-between rounded-xl border border-white/10 bg-[#05070B]/95 bg-dot-matrix p-3.5 sm:mt-6 sm:p-4">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/8 pb-3 font-mono text-xs">
                  <span className="flex items-center gap-2 text-slate-300">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#88CF71]" />
                    career-prep/support-system
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-[#042F1E]/80 px-2 py-0.5 text-[10px] font-semibold text-[#88CF71]">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#88CF71]" />
                    All Free &bull; 4 Sessions
                  </span>
                </div>

                <div className="mt-3.5 grid gap-2 sm:grid-cols-2">
                  {CAREER_PREP_ITEMS.map((item) => (
                    <div
                      key={item.label}
                      className="flex min-w-0 items-center justify-between gap-2 rounded-lg border border-white/8 bg-[#0A0F18] px-2.5 py-2.5"
                    >
                      <span className="flex min-w-0 items-center gap-1.5 text-[11px] leading-tight font-semibold text-white">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#88CF71]" />
                        <span>{item.label}</span>
                      </span>
                      <span className="shrink-0 rounded bg-[#042F1E]/80 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#88CF71]">
                        {item.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-3 flex flex-col gap-0.5 font-mono text-[10px] text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
                <span className="shrink-0">Goal Kami:</span>
                <span className="text-[#88CF71]">
                  Mentor dari dream company sampai dapat kerja
                </span>
              </div>
            </div>
          </article>

          {/* Featured Card 2: Real Project + Career & Income Progression */}
          <article className="contain-card group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#0E1522] to-[#080C14] p-5 transition-[border-color,box-shadow] duration-300 hover:border-[#2DC3E4]/45 hover:shadow-2xl hover:shadow-[#073C8A]/35 sm:col-span-12 sm:p-7 lg:col-span-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#00DFFF]/75 to-transparent opacity-60 transition-opacity group-hover:opacity-100"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(20,91,171,0.24)_0%,transparent_70%)] opacity-65 transition-opacity duration-300 group-hover:opacity-100"
            />

            <div className="relative">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#145BAB]/45 bg-[#073C8A]/50 text-[#2DC3E4] shadow-inner sm:h-11 sm:w-11">
                    <Rocket className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-[10.5px] font-medium text-slate-400 sm:text-[11px]">
                    02 &bull; CAREER &amp; INCOME
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#145BAB]/45 bg-[#073C8A]/40 px-2.5 py-1 font-mono text-[10.5px] font-semibold text-[#2DC3E4] sm:px-3 sm:text-[11px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00DFFF]" />
                  {featuredBenefits[1].highlight}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-bold text-white sm:text-xl lg:whitespace-nowrap lg:text-[1.1rem] xl:text-[1.28rem]">
                {featuredBenefits[1].title}
              </h3>
              <p className="mt-2 text-justify text-sm leading-relaxed text-slate-300 lg:min-h-[4.35rem]">
                {featuredBenefits[1].description}
              </p>
            </div>

            {/* Nested Visual Widget: Interactive Career & Income Track */}
            <div className="relative mt-5 flex flex-1 flex-col justify-between rounded-xl border border-white/10 bg-[#05070B]/95 bg-dot-matrix p-3.5 sm:mt-6 sm:p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/8 pb-3 font-mono text-xs">
                <span className="flex items-center gap-2 text-slate-300">
                  <GitBranch className="h-3.5 w-3.5 shrink-0 text-[#2DC3E4]" />
                  growthernship/career-path
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-md bg-[#042F1E]/80 px-2 py-0.5 text-[10px] font-semibold text-[#88CF71]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#88CF71]" />
                  Fixed Salary + Profit-Share
                </span>
              </div>

              <div className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {PIPELINE_STEPS.map((step, stepIdx) => {
                  const isActive = activePipelineStep === step.id;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setActivePipelineStep(step.id)}
                      onMouseEnter={() => setActivePipelineStep(step.id)}
                      className={`flex flex-col justify-start rounded-lg border p-2.5 text-left transition-all ${
                        isActive
                          ? 'border-[#2DC3E4]/50 bg-[#073C8A]/35 shadow-sm shadow-[#073C8A]/40'
                          : 'border-white/8 bg-[#0A0F18] hover:border-white/20'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between">
                        <span className="font-mono text-[10px] text-slate-400">
                          0{stepIdx + 1}
                        </span>
                        <GitPullRequest
                          className={`h-3.5 w-3.5 ${
                            step.id === 'leadership'
                              ? 'text-[#88CF71]'
                              : 'text-[#2DC3E4]'
                          }`}
                        />
                      </div>
                      <p className="mt-1.5 text-[11px] leading-tight font-bold text-white">
                        {step.label}
                      </p>
                      <p className="mt-0.5 text-[10px] leading-snug text-slate-400">
                        {step.detail}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 flex flex-col gap-0.5 font-mono text-[10px] text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
                <span className="shrink-0">Jalur Lanjutan:</span>
                <span className="text-[#2DC3E4]">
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
                className={`contain-card yg-hover-lift-sm group relative min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#0D131E] to-[#080C13] p-4 transition-[transform,border-color,box-shadow] duration-300 sm:col-span-6 sm:p-5 lg:col-span-3 ${
                  isGreen
                    ? 'hover:border-[#80CA69]/45 hover:shadow-lg hover:shadow-[#042F1E]/35'
                    : 'hover:border-[#2DC3E4]/45 hover:shadow-lg hover:shadow-[#073C8A]/35'
                }`}
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${
                    isGreen ? 'via-[#88CF71]/80' : 'via-[#00DFFF]/80'
                  }`}
                />

                <div className="flex items-center gap-3">
                  <span
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                      isGreen
                        ? 'border-[#80CA69]/30 bg-[#042F1E]/70 text-[#88CF71] group-hover:bg-[#042F1E]'
                        : 'border-[#145BAB]/40 bg-[#073C8A]/45 text-[#2DC3E4] group-hover:bg-[#073C8A]/70'
                    }`}
                  >
                    <IconComponent className="h-4 w-4" />
                  </span>

                  {benefit.statValue && (
                    <div className="flex min-w-0 items-baseline gap-x-1.5 whitespace-nowrap">
                      <span
                        className={`font-display text-lg font-bold tracking-tight lg:text-[1.05rem] xl:text-lg ${
                          isGreen ? 'text-[#88CF71]' : 'text-[#2DC3E4]'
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

                <h3 className="mt-3.5 text-sm font-bold text-white lg:whitespace-nowrap">
                  {benefit.title}
                </h3>
                <p className="mt-1.5 text-justify text-xs leading-relaxed text-slate-400">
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
