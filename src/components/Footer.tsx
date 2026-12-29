import { ArrowUp } from 'lucide-react';
import youthgrowthLogo from '../assets/youthgrowth-logo.png';
import { DEPARTMENT_OVERVIEWS, PROGRAM_CONFIG } from '../data/internshipData';
import type { TrackCategory } from '../types/internship';

interface FooterProps {
  onSelectTrack: (track: TrackCategory) => void;
}

export function Footer({ onSelectTrack }: FooterProps) {
  return (
    <footer className="relative bg-[#010101] text-slate-400">
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 lg:px-8 lg:pt-12 lg:pb-16">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex flex-col items-start gap-2.5">
              <img
                src={youthgrowthLogo}
                alt={PROGRAM_CONFIG.brandName}
                className="h-10 w-auto object-contain sm:h-11"
              />
              <span className="rounded-full border border-[#145BAB]/40 bg-[#073C8A]/35 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#2DC3E4]">
                {PROGRAM_CONFIG.programName} &bull; 100% WFH
              </span>
            </div>
            <p className="mt-4 max-w-sm text-justify text-sm leading-relaxed text-slate-400">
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
                  className="transition-colors hover:text-[#88CF71]"
                >
                  Tentang &amp; Special Benefits
                </a>
              </li>
              <li>
                <a
                  href="#posisi"
                  className="transition-colors hover:text-[#88CF71]"
                >
                  Departemen &amp; Posisi
                </a>
              </li>
              <li>
                <a
                  href="#alur"
                  className="transition-colors hover:text-[#88CF71]"
                >
                  Alur Seleksi
                </a>
              </li>
              <li>
                <a
                  href="#alumni"
                  className="transition-colors hover:text-[#88CF71]"
                >
                  Cerita Alumni &amp; Proyek
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="transition-colors hover:text-[#88CF71]"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* 5 Departments */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              5 Departemen {PROGRAM_CONFIG.programName}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {Object.values(DEPARTMENT_OVERVIEWS).map((dept) => (
                <li key={dept.track}>
                  <a
                    href="#posisi"
                    onClick={() => onSelectTrack(dept.track)}
                    className="inline-flex items-center gap-2 transition-colors hover:text-[#00DFFF]"
                  >
                    <span>{dept.label}</span>
                    <span className="font-mono text-[11px] text-slate-500">
                      ({dept.roleCount} Role)
                    </span>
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
            className="inline-flex items-center gap-1.5 font-medium text-slate-400 transition-colors hover:text-[#88CF71]"
          >
            Kembali ke atas
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
