import { ArrowUp } from 'lucide-react';
import youthgrowthLogo from '../assets/youthgrowth-logo.png';
import { INTERNSHIP_POSITIONS, PROGRAM_CONFIG } from '../data/internshipData';

interface FooterProps {
  onSelectPosition: (positionId: string) => void;
}

export function Footer({ onSelectPosition }: FooterProps) {
  return (
    <footer className="relative bg-[#030407] text-slate-400">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-emerald-500/40 to-blue-500/40" />

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-4">
            <div className="flex flex-col items-start gap-2.5">
              <img
                src={youthgrowthLogo}
                alt={PROGRAM_CONFIG.brandName}
                className="h-10 w-auto object-contain sm:h-11"
              />
              <span className="rounded-full border border-blue-500/25 bg-blue-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-blue-300">
                {PROGRAM_CONFIG.programName} &bull; 100% WFH
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {PROGRAM_CONFIG.aboutShort}
            </p>
            <p className="mt-4 font-mono text-xs text-slate-500">
              {PROGRAM_CONFIG.contactEmail} &bull;{' '}
              {PROGRAM_CONFIG.instagramHandle}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Navigasi Halaman
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="#tentang"
                  className="transition-colors hover:text-emerald-400"
                >
                  Tentang &amp; Benefit
                </a>
              </li>
              <li>
                <a
                  href="#posisi"
                  className="transition-colors hover:text-emerald-400"
                >
                  Departemen &amp; Posisi
                </a>
              </li>
              <li>
                <a
                  href="#alur"
                  className="transition-colors hover:text-emerald-400"
                >
                  Alur Seleksi
                </a>
              </li>
              <li>
                <a
                  href="#alumni"
                  className="transition-colors hover:text-emerald-400"
                >
                  Cerita Alumni &amp; Proyek
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="transition-colors hover:text-emerald-400"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Open Positions */}
          <div className="md:col-span-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Posisi {PROGRAM_CONFIG.programName}
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-x-4 gap-y-2 text-xs sm:grid-cols-2">
              {INTERNSHIP_POSITIONS.map((pos) => (
                <li key={pos.id}>
                  <a
                    href="#daftar"
                    onClick={() => onSelectPosition(pos.id)}
                    className="transition-colors hover:text-blue-400"
                  >
                    {pos.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/8 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; 2027 {PROGRAM_CONFIG.brandName} &mdash;{' '}
            {PROGRAM_CONFIG.programName}.
          </p>
          <a
            href="#hero"
            className="inline-flex items-center gap-1.5 font-medium text-slate-400 transition-colors hover:text-emerald-400"
          >
            Kembali ke atas
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
