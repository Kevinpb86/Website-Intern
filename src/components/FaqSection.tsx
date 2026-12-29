import { useState } from 'react';
import { ChevronDown, Mail } from 'lucide-react';
import { FAQ_ITEMS, PROGRAM_CONFIG } from '../data/internshipData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section id="faq" className="relative bg-[#05070B] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Header */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <span className="inline-flex items-center rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-300">
                FAQ — Pertanyaan Umum
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Hal yang sering ditanyakan{' '}
                <span className="text-gradient-gb">calon intern</span>
              </h2>
              <p className="mt-4 text-justify text-sm leading-relaxed text-slate-400 sm:text-base">
                Masih bingung soal syarat pendaftaran, sistem kerja 100% WFH,
                atau fasilitas Growthernship? Temukan jawabannya di samping.
              </p>

              <div className="mt-6 rounded-2xl border border-white/10 bg-[#0B1019] p-5">
                <p className="text-sm font-bold text-white">
                  Pertanyaanmu belum terjawab?
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  Hubungi tim People &amp; Campus Recruitment kami langsung via
                  email untuk informasi lebih lanjut.
                </p>
                <a
                  href={`mailto:${PROGRAM_CONFIG.contactEmail}`}
                  className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 transition-colors hover:text-emerald-300"
                >
                  <Mail className="h-4 w-4" />
                  {PROGRAM_CONFIG.contactEmail}
                </a>
              </div>
            </div>
          </div>

          {/* Right Accordion */}
          <div className="space-y-3 lg:col-span-7">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`rounded-2xl border transition-all duration-200 ${
                    isOpen
                      ? 'border-blue-500/40 bg-[#0C1320] shadow-lg shadow-blue-950/25'
                      : 'border-white/10 bg-[#0A0F18] hover:border-white/20'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    onClick={() => toggleItem(item.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                  >
                    <span className="text-sm font-bold text-white sm:text-base">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                        isOpen
                          ? 'rotate-180 text-emerald-400'
                          : 'text-slate-400'
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={`faq-panel-${item.id}`}
                      className="border-t border-white/8 px-5 pt-3.5 pb-5 text-sm leading-relaxed text-slate-300 sm:px-6"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
