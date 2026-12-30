import { useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Layers,
  Link2,
  MapPin,
  Wallet,
  X,
} from 'lucide-react';
import { DEPARTMENT_OVERVIEWS, PROGRAM_CONFIG } from '../data/internshipData';
import { useCopyFeedback } from '../hooks/useCopyFeedback';
import type { InternshipPosition } from '../types/internship';

interface PositionDetailModalProps {
  position: InternshipPosition | null;
  onClose: () => void;
  onNavigate?: (direction: 'prev' | 'next') => void;
  currentIndex?: number;
  totalCount?: number;
  onSelectSkill?: (skill: string) => void;
}

export function PositionDetailModal({
  position,
  onClose,
  onNavigate,
  currentIndex = 0,
  totalCount = 0,
  onSelectSkill,
}: PositionDetailModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const { copiedKey, copy } = useCopyFeedback();
  const isOpen = Boolean(position);

  // Capture opener element once on open and restore focus on close.
  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.focus();

    return () => {
      document.body.style.overflow = '';
      const opener = previousFocusRef.current;
      previousFocusRef.current = null;
      requestAnimationFrame(() => opener?.focus());
    };
  }, [isOpen]);

  // Handle Escape, ArrowLeft/Right role navigation, and Tab focus trapping.
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key === 'ArrowLeft' && onNavigate && totalCount > 1) {
        onNavigate('prev');
        return;
      }

      if (event.key === 'ArrowRight' && onNavigate && totalCount > 1) {
        onNavigate('next');
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onNavigate, totalCount]);

  if (!position) return null;

  const deptOverview = DEPARTMENT_OVERVIEWS[position.track];
  const isCopied = copiedKey === position.id;

  const handleShareRole = () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}?track=${encodeURIComponent(position.track)}&role=${encodeURIComponent(position.id)}#posisi`;
    void copy(shareUrl, position.id);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-position-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        onClick={onClose}
        className="animate-yg-backdrop-enter fixed inset-0 cursor-pointer bg-black/80 backdrop-blur-md"
      />

      <div
        ref={dialogRef}
        tabIndex={-1}
        className="animate-yg-modal-enter relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-2xl border border-white/15 bg-[#0A0F18] shadow-2xl shadow-[#073C8A]/40 focus:outline-none"
      >
        <div className="h-1 w-full bg-gradient-to-r from-[#88CF71] via-[#00DFFF] to-[#145BAB]" />

        <div className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-white/10 bg-[#0A0F18]/95 px-5 py-4 backdrop-blur-md sm:px-6 sm:py-5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex rounded-full border border-[#145BAB]/45 bg-[#073C8A]/40 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#2DC3E4]">
                {deptOverview.label}
              </span>
              {totalCount > 1 && (
                <span className="font-mono text-[11px] text-slate-400">
                  {currentIndex + 1} / {totalCount}
                </span>
              )}
            </div>
            <h3
              id="modal-position-title"
              className="mt-2 text-xl font-bold text-white sm:text-2xl"
            >
              {position.title}
            </h3>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {onNavigate && totalCount > 1 && (
              <div className="hidden items-center gap-1 sm:flex">
                <button
                  type="button"
                  onClick={() => onNavigate('prev')}
                  aria-label="Role sebelumnya"
                  title="Role sebelumnya (Panah Kiri)"
                  className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 transition-colors hover:border-[#2DC3E4]/45 hover:bg-white/10 hover:text-white"
                >
                  <ChevronLeft className="h-4.5 w-4.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('next')}
                  aria-label="Role berikutnya"
                  title="Role berikutnya (Panah Kanan)"
                  className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 transition-colors hover:border-[#2DC3E4]/45 hover:bg-white/10 hover:text-white"
                >
                  <ChevronRight className="h-4.5 w-4.5" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={handleShareRole}
              aria-label={`Salin tautan role ${position.title}`}
              title="Salin tautan langsung ke role ini"
              className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs font-semibold transition-colors ${
                isCopied
                  ? 'border-[#80CA69]/50 bg-[#042F1E]/80 text-[#88CF71]'
                  : 'border-white/10 bg-white/5 text-slate-300 hover:border-[#2DC3E4]/45 hover:bg-white/10 hover:text-white'
              }`}
            >
              {isCopied ? (
                <>
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="hidden sm:inline">Tersalin</span>
                </>
              ) : (
                <>
                  <Link2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="hidden sm:inline">Salin Link</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup detail posisi"
              className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="space-y-6 px-5 py-6 sm:px-6">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-white/8 bg-[#05070B] p-3">
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-[#2DC3E4]" />
                Sistem Kerja
              </div>
              <p className="mt-1 text-xs font-bold text-white">
                {position.workMode}
              </p>
            </div>
            <div className="rounded-xl border border-white/8 bg-[#05070B] p-3">
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <Clock className="h-3.5 w-3.5 text-[#2DC3E4]" />
                Durasi
              </div>
              <p className="mt-1 text-xs font-bold text-white">
                {position.duration}
              </p>
            </div>
            <div className="rounded-xl border border-[#80CA69]/30 bg-[#042F1E]/60 p-3">
              <div className="flex items-center gap-1.5 text-xs text-[#88CF71]">
                <Wallet className="h-3.5 w-3.5" />
                Benefit
              </div>
              <p className="mt-1 text-xs font-bold text-white">
                {position.allowance}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-white/8 bg-[#05070B] px-4 py-3 text-xs leading-relaxed text-slate-300">
            <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[#2DC3E4]" />
            <p className="text-justify">{deptOverview.description}</p>
          </div>

          <p className="text-justify text-sm leading-relaxed text-slate-200">
            {position.summary}
          </p>

          <div>
            <h4 className="text-sm font-bold text-white">
              Fokus &amp; Tanggung Jawab:
            </h4>
            <ul className="mt-3 space-y-2.5">
              {position.responsibilities.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2DC3E4]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white">
              Kualifikasi yang Kami Cari:
            </h4>
            <ul className="mt-3 space-y-2.5">
              {position.requirements.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#88CF71]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-sm font-bold text-white">You will learn:</h4>
              {onSelectSkill && (
                <span className="font-mono text-[10.5px] text-slate-400">
                  Klik skill untuk cari role serupa
                </span>
              )}
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {position.youWillLearn.map((skill) =>
                onSelectSkill ? (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => onSelectSkill(skill)}
                    className="rounded-lg border border-white/10 bg-[#05070B] px-3 py-1 font-mono text-xs font-medium text-slate-200 transition-colors hover:border-[#2DC3E4]/50 hover:bg-[#073C8A]/35 hover:text-white"
                  >
                    {skill}
                  </button>
                ) : (
                  <span
                    key={skill}
                    className="rounded-lg border border-white/10 bg-[#05070B] px-3 py-1 font-mono text-xs font-medium text-slate-200"
                  >
                    {skill}
                  </span>
                )
              )}
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 flex flex-col gap-3 border-t border-white/10 bg-[#070B12]/95 px-5 py-4 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs text-slate-400">
              Pendaftaran resmi dibuka melalui Linktree YouthGrowth Ventures.
            </p>
            {onNavigate && totalCount > 1 && (
              <div className="flex shrink-0 items-center gap-1 sm:hidden">
                <button
                  type="button"
                  onClick={() => onNavigate('prev')}
                  aria-label="Role sebelumnya"
                  className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-slate-300"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('next')}
                  aria-label="Role berikutnya"
                  className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-slate-300"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
          <a
            href={PROGRAM_CONFIG.linktreeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#80CA69] px-5 py-2.5 text-sm font-bold text-[#030A06] shadow-lg shadow-[#042F1E]/50 transition-all hover:bg-[#88CF71]"
          >
            Lamar via Linktree
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
