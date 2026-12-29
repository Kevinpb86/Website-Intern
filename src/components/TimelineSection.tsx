import { useState } from 'react';
import { CalendarClock, Sparkles } from 'lucide-react';
import { SELECTION_STAGES } from '../data/internshipData';

export function TimelineSection() {
  const [activeStage, setActiveStage] = useState<string>(SELECTION_STAGES[0].step);

  return (
    <section id="alur" className="relative bg-[#05070B] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <span className="inline-flex items-center rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-300">
            Alur Seleksi &amp; Timeline
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:whitespace-nowrap lg:text-[1.95rem] xl:text-[2.15rem]">
            Proses transparan dari{' '}
            <span className="text-gradient-gb">pendaftaran hingga hari pertama</span>
          </h2>
          <p className="mt-3 max-w-4xl text-justify text-sm leading-relaxed text-slate-400 sm:text-base">
            Empat tahapan seleksi yang ringkas dengan jadwal pasti agar kamu
            bisa bersiap tanpa ketidakpastian.
          </p>
        </div>

        {/* Interactive Timeline Grid */}
        <div className="relative mt-12">
          {/* Glowing Horizontal Connector Line */}
          <div
            aria-hidden="true"
            className="absolute top-7 right-12 left-12 hidden h-0.5 bg-gradient-to-r from-emerald-500/70 via-teal-400/60 to-blue-600/70 lg:block"
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SELECTION_STAGES.map((stage, index) => {
              const isSelected = activeStage === stage.step;
              return (
                <article
                  key={stage.step}
                  onMouseEnter={() => setActiveStage(stage.step)}
                  onClick={() => setActiveStage(stage.step)}
                  className={`relative flex cursor-pointer flex-col justify-between rounded-2xl border p-6 transition-all duration-300 ${
                    isSelected
                      ? 'border-emerald-500/45 bg-[#0D1420] shadow-xl shadow-emerald-950/25'
                      : 'border-white/10 bg-[#0A0F18] hover:border-blue-500/35'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-xl font-mono text-sm font-bold transition-all ${
                          index === 0 || isSelected
                            ? 'bg-gradient-to-br from-emerald-500 to-blue-600 text-white shadow-lg shadow-blue-600/25'
                            : 'border border-white/12 bg-[#05070B] text-slate-300'
                        }`}
                      >
                        {stage.step}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#05070B] px-2.5 py-1 font-mono text-[11px] font-medium text-blue-300">
                        <CalendarClock className="h-3 w-3 text-emerald-400" />
                        {stage.period}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-white">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {stage.description}
                    </p>
                  </div>

                  <p className="mt-5 rounded-xl border border-white/6 bg-[#05070B] px-3 py-2.5 text-xs leading-relaxed text-slate-300">
                    {stage.note}
                  </p>
                </article>
              );
            })}
          </div>
        </div>

        {/* SLA Banner */}
        <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-emerald-500/25 bg-gradient-to-r from-emerald-500/10 via-[#0B1019] to-blue-600/10 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
            <p className="text-sm leading-relaxed text-slate-300">
              <strong className="font-semibold text-white">
                Seleksi Bahasa Indonesia &amp; Terbuka Nasional:
              </strong>{' '}
              Seluruh tahapan seleksi Growthernship dijalankan secara daring
              sehingga pelajar maupun mahasiswa dari seluruh Indonesia dapat
              mengikutinya dengan mudah.
            </p>
          </div>
          <a
            href="#daftar"
            className="shrink-0 text-sm font-semibold text-emerald-300 transition-colors hover:text-emerald-200 hover:underline"
          >
            Mulai daftar sekarang &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}
