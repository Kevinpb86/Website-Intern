import {
  Award,
  GitPullRequest,
  Laptop,
  MessageSquareCode,
  Rocket,
  TrendingUp,
  Users,
  Wallet,
} from 'lucide-react';
import { PROGRAM_BENEFITS } from '../data/internshipData';
import type { ProgramBenefit } from '../types/internship';

const ICON_MAP: Record<ProgramBenefit['iconName'], typeof Users> = {
  Users,
  Rocket,
  Wallet,
  Laptop,
  Award,
  TrendingUp,
};

export function BenefitsSection() {
  const featuredBenefits = PROGRAM_BENEFITS.slice(0, 2);
  const standardBenefits = PROGRAM_BENEFITS.slice(2);

  return (
    <section
      id="tentang"
      className="relative border-t border-white/8 bg-[#05070B] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-300">
              Tentang Program &amp; Benefit
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Dirancang untuk{' '}
              <span className="text-gradient-gb">pertumbuhan karier nyata</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400 sm:text-base">
            Sejak minggu pertama, kamu bergabung dalam product squad lintas
            fungsi untuk merilis fitur berdampak bersama mentor berpengalaman.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          {/* 2 Featured Wide Bento Cards */}
          {featuredBenefits.map((benefit, index) => {
            const IconComponent = ICON_MAP[benefit.iconName];
            const isFirst = index === 0;
            return (
              <article
                key={benefit.id}
                className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0B1019] p-6 transition-all duration-300 sm:p-7 lg:col-span-6 ${
                  isFirst
                    ? 'hover:border-emerald-500/40'
                    : 'hover:border-blue-500/40'
                }`}
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-20 -right-20 h-52 w-52 rounded-full blur-3xl transition-opacity duration-300 group-hover:opacity-100 opacity-60 ${
                    isFirst ? 'bg-emerald-500/15' : 'bg-blue-600/18'
                  }`}
                />

                <div className="relative flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border ${
                          isFirst
                            ? 'border-emerald-500/30 bg-emerald-500/15 text-emerald-400'
                            : 'border-blue-500/30 bg-blue-500/15 text-blue-400'
                        }`}
                      >
                        <IconComponent className="h-5 w-5" />
                      </span>
                      <span
                        className={`rounded-full border px-3 py-1 font-mono text-[11px] font-semibold ${
                          isFirst
                            ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                            : 'border-blue-500/30 bg-blue-500/10 text-blue-300'
                        }`}
                      >
                        {benefit.highlight}
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-bold text-white">
                      {benefit.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {benefit.description}
                    </p>
                  </div>

                  {/* Interactive-look Mini UI Preview inside Featured Cards */}
                  {isFirst ? (
                    <div className="flex items-center justify-between rounded-xl border border-white/8 bg-[#06090F] px-4 py-3 font-mono text-xs">
                      <span className="flex items-center gap-2 text-slate-300">
                        <MessageSquareCode className="h-4 w-4 text-emerald-400" />
                        1-on-1 Session &amp; Review
                      </span>
                      <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-[11px] text-emerald-300">
                        Setiap Jumat
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between rounded-xl border border-white/8 bg-[#06090F] px-4 py-3 font-mono text-xs">
                      <span className="flex items-center gap-2 text-slate-300">
                        <GitPullRequest className="h-4 w-4 text-blue-400" />
                        feat/internship-release
                      </span>
                      <span className="rounded-md bg-blue-500/15 px-2 py-0.5 text-[11px] text-blue-300">
                        Live Production
                      </span>
                    </div>
                  )}
                </div>
              </article>
            );
          })}

          {/* 4 Compact Bento Cards */}
          {standardBenefits.map((benefit, idx) => {
            const IconComponent = ICON_MAP[benefit.iconName];
            const isGreen = idx % 2 === 0;
            return (
              <article
                key={benefit.id}
                className={`group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0B1019] p-6 transition-all duration-300 sm:col-span-6 lg:col-span-3 ${
                  isGreen
                    ? 'hover:border-emerald-500/40'
                    : 'hover:border-blue-500/40'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${
                        isGreen
                          ? 'border-emerald-500/25 bg-emerald-500/10 text-emerald-400'
                          : 'border-blue-500/25 bg-blue-500/10 text-blue-400'
                      }`}
                    >
                      <IconComponent className="h-4 w-4" />
                    </span>
                    <span className="rounded-md bg-white/5 px-2 py-1 font-mono text-[10px] font-semibold text-slate-300">
                      {benefit.highlight}
                    </span>
                  </div>

                  <h3 className="mt-5 text-base font-bold text-white">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {benefit.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
