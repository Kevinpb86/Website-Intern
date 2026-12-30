import { useEffect } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Layers,
  MapPin,
  Wallet,
  X,
} from 'lucide-react';
import { DEPARTMENT_OVERVIEWS } from '../data/internshipData';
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

  const deptOverview = DEPARTMENT_OVERVIEWS[position.track];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-position-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 cursor-pointer bg-black/80 backdrop-blur-md transition-opacity"
      />

      <div className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0A0F18] shadow-2xl shadow-[#073C8A]/40">
        <div className="h-1 w-full bg-gradient-to-r from-[#88CF71] via-[#00DFFF] to-[#145BAB]" />

        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-white/10 bg-[#0A0F18]/95 px-6 py-5 backdrop-blur-md">
          <div>
            <span className="inline-flex rounded-full border border-[#145BAB]/45 bg-[#073C8A]/40 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#2DC3E4]">
              {deptOverview.label}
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

        <div className="space-y-6 px-6 py-6">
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
            <h4 className="text-sm font-bold text-white">You will learn:</h4>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {position.youWillLearn.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-white/10 bg-[#05070B] px-3 py-1 font-mono text-xs font-medium text-slate-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 flex flex-col gap-3 border-t border-white/10 bg-[#070B12]/95 px-6 py-4 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-400">
            Siap bergabung? Klik lamar untuk memilih role ini di formulir.
          </p>
          <a
            href="#daftar"
            onClick={() => {
              onApply(position.id);
              onClose();
            }}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#80CA69] px-5 py-2.5 text-sm font-bold text-[#030A06] shadow-lg shadow-[#042F1E]/50 transition-all hover:bg-[#88CF71]"
          >
            Lamar Posisi Ini
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
