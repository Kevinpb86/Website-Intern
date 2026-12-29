import { useEffect } from 'react';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Clock,
  MapPin,
  Wallet,
  X,
} from 'lucide-react';
import type { InternshipPosition } from '../types/internship';

interface PositionDetailModalProps {
  position: InternshipPosition | null;
  onClose: () => void;
  onApply: (positionId: string) => void;
}

export function PositionDetailModal({
  position,
  onClose,
  onApply,
}: PositionDetailModalProps) {
  useEffect(() => {
    if (!position) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [position, onClose]);

  if (!position) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-position-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
      />

      {/* Modal Panel */}
      <div className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0A0F18] shadow-2xl shadow-blue-950/50">
        <div className="h-1 w-full bg-gradient-to-r from-emerald-400 via-teal-400 to-blue-500" />

        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-white/10 bg-[#0A0F18]/95 px-6 py-5 backdrop-blur-md">
          <div>
            <span className="inline-flex rounded-full border border-blue-500/30 bg-blue-500/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-blue-300">
              {position.track}
            </span>
            <h3
              id="modal-position-title"
              className="mt-2 text-2xl font-bold text-white"
            >
              {position.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail posisi"
            className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-6 px-6 py-6">
          {/* Quick Metadata Pills */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-white/8 bg-[#05070B] p-3">
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-blue-400" />
                Sistem
              </div>
              <p className="mt-1 text-xs font-bold text-white">
                {position.workMode}
              </p>
            </div>
            <div className="rounded-xl border border-white/8 bg-[#05070B] p-3">
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <Clock className="h-3.5 w-3.5 text-blue-400" />
                Durasi
              </div>
              <p className="mt-1 text-xs font-bold text-white">
                {position.duration}
              </p>
            </div>
            <div className="rounded-xl border border-white/8 bg-[#05070B] p-3">
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <Briefcase className="h-3.5 w-3.5 text-blue-400" />
                Kuota
              </div>
              <p className="mt-1 text-xs font-bold text-white">
                {position.quota} Orang
              </p>
            </div>
            <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3">
              <div className="flex items-center gap-1.5 text-xs text-emerald-300">
                <Wallet className="h-3.5 w-3.5" />
                Uang Saku
              </div>
              <p className="mt-1 text-xs font-bold text-emerald-200">
                {position.allowance}
              </p>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-slate-300">
            {position.summary}
          </p>

          <div>
            <h4 className="text-sm font-bold text-white">
              Apa yang akan kamu kerjakan:
            </h4>
            <ul className="mt-3 space-y-2.5">
              {position.responsibilities.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white">
              Kualifikasi yang kami cari:
            </h4>
            <ul className="mt-3 space-y-2.5">
              {position.requirements.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white">
              Tools &amp; Teknologi yang digunakan:
            </h4>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {position.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-lg border border-white/10 bg-[#05070B] px-3 py-1 font-mono text-xs font-medium text-slate-200"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky Footer CTA */}
        <div className="sticky bottom-0 flex flex-col gap-3 border-t border-white/10 bg-[#070B12]/95 px-6 py-4 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-400">
            Siap bergabung? Klik lamar untuk mengisi form di bawah.
          </p>
          <a
            href="#daftar"
            onClick={() => {
              onApply(position.id);
              onClose();
            }}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-400 px-5 py-2.5 text-sm font-bold text-[#04080F] shadow-lg shadow-emerald-500/25 transition-all hover:bg-emerald-300"
          >
            Lamar Posisi Ini
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
