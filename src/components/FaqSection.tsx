import { useState } from 'react';
import {
  Award,
  Check,
  ChevronDown,
  Copy,
  GraduationCap,
  Laptop,
  Layers,
  Mail,
  Sparkles,
  Users,
} from 'lucide-react';
import { FAQ_ITEMS, PROGRAM_CONFIG } from '../data/internshipData';
import { useCopyFeedback } from '../hooks/useCopyFeedback';
import type { FaqIconName } from '../types/internship';

const FAQ_ICON_MAP: Record<FaqIconName, typeof Sparkles> = {
  Sparkles,
  Users,
  Laptop,
  Award,
  GraduationCap,
  Layers,
};

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);
  const { copiedKey, copy } = useCopyFeedback();

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="relative overflow-x-clip bg-[#04060A] pt-8 pb-14 sm:pt-12 sm:pb-22"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Header */}
          <div className="min-w-0 lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <span className="inline-flex items-center rounded-full border border-[#145BAB]/40 bg-[#073C8A]/35 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#2DC3E4]">
                FAQ — Pertanyaan Umum
              </span>
              <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
                Hal yang sering ditanyakan{' '}
                <span className="text-gradient-gb">calon intern</span>
              </h2>
              <p className="mt-4 text-justify text-sm leading-relaxed text-slate-400 sm:text-base">
                Masih bingung soal syarat pendaftaran, sistem kerja 100% WFH,
                konversi SKS kuliah, atau Special Benefits Growthernship?
                Temukan jawabannya{' '}
                <span className="lg:hidden">berikut ini.</span>
                <span className="hidden lg:inline">di samping.</span>
              </p>

              <div className="mt-6 rounded-2xl border border-white/10 bg-[#0B1019] p-5">
                <p className="text-sm font-bold text-white">
                  Pertanyaanmu belum terjawab?
                </p>
                <p className="mt-1 text-justify text-xs leading-relaxed text-slate-400">
                  Hubungi tim People &amp; Campus Recruitment kami langsung via
                  email untuk informasi lebih lanjut.
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <a
                    href={`mailto:${PROGRAM_CONFIG.contactEmail}`}
                    className="inline-flex min-w-0 items-center gap-2 text-sm font-semibold text-[#88CF71] transition-colors hover:text-[#00DFFF]"
                  >
                    <Mail className="h-4 w-4 shrink-0" />
                    <span className="truncate">{PROGRAM_CONFIG.contactEmail}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => void copy(PROGRAM_CONFIG.contactEmail, 'faq-email')}
                    aria-label="Salin alamat email rekrutmen"
                    className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 font-mono text-[11px] font-semibold transition-colors ${
                      copiedKey === 'faq-email'
                        ? 'border-[#80CA69]/50 bg-[#042F1E]/80 text-[#88CF71]'
                        : 'border-white/10 bg-[#05080F] text-slate-300 hover:border-[#2DC3E4]/45 hover:text-white'
                    }`}
                  >
                    {copiedKey === 'faq-email' ? (
                      <>
                        <Check className="h-3 w-3" aria-hidden="true" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>Salin</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Accordion */}
          <div className="min-w-0 space-y-3 lg:col-span-7">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              const Icon = FAQ_ICON_MAP[item.iconName];
              const isGreenAccent = idx % 2 === 0;

              return (
                <div
                  key={item.id}
                  className={`group rounded-2xl border transition-all duration-200 ${
                    isOpen
                      ? 'border-[#2DC3E4]/45 bg-[#0C1320] shadow-lg shadow-[#073C8A]/25'
                      : 'border-white/10 bg-[#0A0F18] hover:border-white/20'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    onClick={() => toggleItem(item.id)}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left sm:gap-4 sm:px-6 sm:py-5"
                  >
                    <span className="flex min-w-0 items-center gap-3 sm:gap-4">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors duration-200 ${
                          isGreenAccent
                            ? isOpen
                              ? 'border-[#80CA69]/55 bg-[#042F1E] text-[#88CF71]'
                              : 'border-[#80CA69]/30 bg-[#042F1E]/70 text-[#88CF71] group-hover:border-[#80CA69]/45'
                            : isOpen
                              ? 'border-[#2DC3E4]/55 bg-[#073C8A]/70 text-[#2DC3E4]'
                              : 'border-[#145BAB]/40 bg-[#073C8A]/45 text-[#2DC3E4] group-hover:border-[#2DC3E4]/50'
                        }`}
                      >
                        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      </span>
                      <span className="text-sm font-bold text-white sm:text-base">
                        {item.question}
                      </span>
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                        isOpen
                          ? 'rotate-180 text-[#88CF71]'
                          : 'text-slate-400'
                      }`}
                    />
                  </button>

                  <div
                    id={`faq-panel-${item.id}`}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'pointer-events-none grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="border-t border-white/8 px-5 pt-3.5 pb-5 text-justify text-sm leading-relaxed text-slate-300 sm:px-6">
                        {item.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
