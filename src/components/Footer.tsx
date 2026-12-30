import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Globe,
  Mail,
  Sparkles,
} from 'lucide-react';
import youthgrowthLogo from '../assets/youthgrowth-logo.png';
import { DEPARTMENT_OVERVIEWS, PROGRAM_CONFIG } from '../data/internshipData';
import { useCopyFeedback } from '../hooks/useCopyFeedback';
import type { TrackCategory } from '../types/internship';

interface FooterProps {
  onSelectTrack: (track: TrackCategory) => void;
}

const FOOTER_NAV_LINKS = [
  { label: 'Tentang & Benefits', href: '#tentang' },
  { label: 'Departemen & Posisi', href: '#posisi' },
  { label: 'Alur Seleksi', href: '#alur' },
  { label: 'Cerita Alumni & Proyek', href: '#alumni' },
  { label: 'FAQ', href: '#faq' },
];

function InstagramIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function LinkedInIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function Footer({ onSelectTrack }: FooterProps) {
  const { copiedKey, copy } = useCopyFeedback();

  return (
    <footer className="relative overflow-hidden bg-[#010101] text-slate-400">
      {/* Subtle Bottom Horizon Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 h-64 w-4/5 -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(7,60,138,0.22)_0%,rgba(4,47,30,0.26)_48%,transparent_72%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-10 pb-10 sm:px-6 lg:px-8 lg:pt-12 lg:pb-12">
        <div className="grid gap-6 md:grid-cols-12 lg:gap-7">
          {/* Column 1: Brand Identity & Contact Pills */}
          <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-white/8 bg-gradient-to-b from-[#0A0F18]/90 to-[#04060A]/95 p-5 sm:p-6 md:col-span-12 lg:col-span-5">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <img
                  src={youthgrowthLogo}
                  alt={PROGRAM_CONFIG.brandName}
                  loading="lazy"
                  decoding="async"
                  className="h-9 w-auto object-contain sm:h-10"
                />
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#80CA69]/35 bg-[#042F1E]/65 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#88CF71]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#88CF71]" />
                  {PROGRAM_CONFIG.programName} &bull; 100% WFH
                </span>
              </div>

              <p className="mt-4 text-justify text-sm leading-relaxed text-slate-400">
                {PROGRAM_CONFIG.aboutShort}
              </p>
            </div>

            <div className="mt-5 flex flex-col gap-2 border-t border-white/8 pt-4 font-mono text-[11px] sm:text-xs">
              <div className="flex min-w-0 items-center gap-1.5">
                <a
                  href={`mailto:${PROGRAM_CONFIG.contactEmail}`}
                  className="inline-flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-white/10 bg-[#05080F] px-3 py-2 text-slate-300 transition-colors hover:border-[#2DC3E4]/45 hover:text-[#2DC3E4]"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#2DC3E4]" />
                  <span className="truncate">{PROGRAM_CONFIG.contactEmail}</span>
                </a>
                <button
                  type="button"
                  onClick={() => void copy(PROGRAM_CONFIG.contactEmail, 'footer-email')}
                  aria-label="Salin email rekrutmen"
                  title="Salin alamat email"
                  className={`inline-flex shrink-0 items-center gap-1 rounded-xl border px-2.5 py-2 transition-colors ${
                    copiedKey === 'footer-email'
                      ? 'border-[#80CA69]/50 bg-[#042F1E]/80 text-[#88CF71]'
                      : 'border-white/10 bg-[#05080F] text-slate-300 hover:border-[#2DC3E4]/45 hover:text-white'
                  }`}
                >
                  {copiedKey === 'footer-email' ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="sr-only sm:not-sr-only">Salin</span>
                    </>
                  )}
                </button>
              </div>
              <a
                href={PROGRAM_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#05080F] px-3 py-2 text-slate-300 transition-colors hover:border-[#80CA69]/45 hover:text-[#88CF71]"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <InstagramIcon className="h-3.5 w-3.5 shrink-0 text-[#88CF71]" />
                  <span className="truncate">Instagram {PROGRAM_CONFIG.instagramHandle}</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-75" />
              </a>
              <a
                href={PROGRAM_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#05080F] px-3 py-2 text-slate-300 transition-colors hover:border-[#2DC3E4]/45 hover:text-[#2DC3E4]"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <LinkedInIcon className="h-3.5 w-3.5 shrink-0 text-[#2DC3E4]" />
                  <span className="truncate">LinkedIn &mdash; {PROGRAM_CONFIG.linkedinName}</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-75" />
              </a>
              <a
                href={PROGRAM_CONFIG.linktreeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#05080F] px-3 py-2 text-slate-300 transition-colors hover:border-[#80CA69]/45 hover:text-[#88CF71]"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <Globe className="h-3.5 w-3.5 shrink-0 text-[#88CF71]" aria-hidden="true" />
                  <span className="truncate">Linktree Resmi YouthGrowth</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-75" />
              </a>
            </div>
          </div>

          {/* Column 2: Page Navigation */}
          <div className="min-w-0 rounded-2xl border border-white/8 bg-gradient-to-b from-[#0A0F18]/90 to-[#04060A]/95 p-5 sm:p-6 md:col-span-5 lg:col-span-3">
            <div className="flex items-center justify-between border-b border-white/8 pb-3">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                Navigasi Halaman
              </h3>
              <span className="h-1.5 w-1.5 rounded-full bg-[#2DC3E4]" />
            </div>

            <ul className="mt-4 space-y-1.5 text-sm">
              {FOOTER_NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group flex items-center justify-between rounded-lg px-2.5 py-1.5 text-slate-400 transition-colors hover:bg-white/[0.04] hover:text-white"
                  >
                    <span>{item.label}</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-white/15 transition-colors group-hover:bg-[#88CF71]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: 5 Departments with Aligned Role Badges */}
          <div className="min-w-0 rounded-2xl border border-white/8 bg-gradient-to-b from-[#0A0F18]/90 to-[#04060A]/95 p-5 sm:p-6 md:col-span-7 lg:col-span-4">
            <div className="flex items-center justify-between border-b border-white/8 pb-3">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                5 Departemen {PROGRAM_CONFIG.programName}
              </h3>
              <Sparkles className="h-3.5 w-3.5 text-[#88CF71]" aria-hidden="true" />
            </div>

            <ul className="mt-4 space-y-2 text-sm">
              {Object.values(DEPARTMENT_OVERVIEWS).map((dept) => {
                const isGreen = dept.accentType === 'green';
                return (
                  <li key={dept.track}>
                    <a
                      href="#posisi"
                      onClick={() => onSelectTrack(dept.track)}
                      className="group flex items-center justify-between gap-3 rounded-xl border border-white/6 bg-[#05080F]/90 px-3 py-2 transition-all hover:border-[#2DC3E4]/35 hover:bg-[#073C8A]/20"
                    >
                      <span className="font-medium text-slate-300 transition-colors group-hover:text-white">
                        {dept.label}
                      </span>
                      <span
                        className={`shrink-0 rounded-md px-2 py-0.5 font-mono text-[10.5px] font-semibold ${
                          isGreen
                            ? 'bg-[#042F1E]/80 text-[#88CF71]'
                            : 'bg-[#073C8A]/60 text-[#2DC3E4]'
                        }`}
                      >
                        {dept.roleCount} Role
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Back-to-Top Pill */}
        <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-white/8 bg-[#05080F]/90 px-5 py-4 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-center sm:text-left">
            &copy; 2027{' '}
            <span className="font-semibold text-slate-200">
              {PROGRAM_CONFIG.brandName}
            </span>{' '}
            &mdash; {PROGRAM_CONFIG.programName}.
          </p>
          <a
            href="#hero"
            className="inline-flex items-center justify-center gap-2 self-center rounded-xl border border-white/12 bg-[#0A0F18] px-3.5 py-2 font-semibold text-slate-300 transition-all hover:border-[#80CA69]/45 hover:bg-[#042F1E]/60 hover:text-[#88CF71] sm:self-auto"
          >
            <span>Kembali ke atas</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
