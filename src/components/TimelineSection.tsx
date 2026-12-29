import { useState } from 'react';
import { CalendarClock, Sparkles } from 'lucide-react';
import { SELECTION_STAGES } from '../data/internshipData';

export function TimelineSection() {
  const [activeStage, setActiveStage] = useState<string>(SELECTION_STAGES[0].step);

  return (
    <section id="alur" className="relative bg-[#04060A] pt-10 pb-16 sm:pt-12 sm:pb-22">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <span className="inline-flex items-center rounded-full border border-[#145BAB]/40 bg-[#073C8A]/35 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#2DC3E4]">
            Alur Seleksi &amp; Timeline
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:whitespace-nowrap lg:text-[1.95rem] xl:text-[2.15rem]">
            Proses transparan dari{' '}
            <span className="text-gradient-gb">pendaftaran hingga hari pertama</span>
          </h2>
          <p className="mt-3 w-full text-justify text-sm leading-relaxed text-slate-400 sm:text-base">
            Empat tahapan seleksi yang ringkas dengan jadwal pasti agar kamu
            bisa bersiap tanpa ketidakpastian.
          </p>
        </div>

        {/* Interactive Timeline Grid */}
        <div className="relative mt-12">
          {/* Glowing Horizontal Connector Line */}
          <div
            aria-hidden="true"
            className="absolute top-10 right-12 left-12 hidden h-0.5 bg-gradient-to-r from-[#80CA69]/75 via-[#00DFFF]/65 to-[#145BAB]/75 lg:block"
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SELECTION_STAGES.map((stage, index) => {
              const isSelected = activeStage === stage.step;
              return (
                <article
                  key={stage.step}
                  onMouseEnter={() => setActiveStage(stage.step)}
                  onClick={() => setActiveStage(stage.step)}
                  className={`relative flex cursor-pointer flex-col justify-between rounded-2xl border p-5 transition-all duration-300 ${
                    isSelected
                      ? 'border-[#80CA69]/45 bg-[#0D1420] shadow-xl shadow-[#042F1E]/35'
                      : 'border-white/10 bg-[#0A0F18] hover:border-[#2DC3E4]/40'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`relative z-10 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-bold transition-all ${
                          index === 0 || isSelected
                            ? 'bg-gradient-to-br from-[#042F1E] via-[#418D4D] to-[#145BAB] text-white shadow-lg shadow-[#073C8A]/35'
                            : 'border border-white/12 bg-[#04060A] text-slate-300'
                        }`}
                      >
                        {stage.step}
                      </span>
                      <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 bg-[#04060A] px-2.5 py-1 font-mono text-[10.5px] font-medium text-[#2DC3E4]">
                        <CalendarClock className="h-3 w-3 shrink-0 text-[#88CF71]" />
                        {stage.period}
                      </span>
                    </div>

                    <h3 className="mt-5 text-base font-bold text-white lg:whitespace-nowrap xl:text-[1.06rem]">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-justify text-[13px] leading-relaxed text-slate-400">
                      {stage.description}
                    </p>
                  </div>

                  <p className="mt-5 flex items-center rounded-xl border border-white/6 bg-[#04060A] px-3 py-2.5 text-justify text-xs leading-relaxed text-slate-300 lg:min-h-[4.6rem]">
                    {stage.note}
                  </p>
                </article>
              );
            })}
          </div>
        </div>

        {/* SLA Banner */}
        <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-[#80CA69]/30 bg-gradient-to-r from-[#042F1E]/55 via-[#0B1019] to-[#073C8A]/40 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#88CF71]" />
            <p className="text-justify text-sm leading-relaxed text-slate-300">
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
            className="shrink-0 text-sm font-semibold text-[#88CF71] transition-colors hover:text-[#00DFFF] hover:underline"
          >
            Mulai daftar sekarang &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}
