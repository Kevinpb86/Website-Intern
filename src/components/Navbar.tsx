import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import youthgrowthLogo from '../assets/youthgrowth-logo.png';
import { PROGRAM_CONFIG } from '../data/internshipData';

const NAV_LINKS = [
  { label: 'Tentang', href: '#tentang', id: 'tentang' },
  { label: 'Posisi', href: '#posisi', id: 'posisi' },
  { label: 'Alur Seleksi', href: '#alur', id: 'alur' },
  { label: 'Alumni & Proyek', href: '#alumni', id: 'alumni' },
  { label: 'FAQ', href: '#faq', id: 'faq' },
];

export function Navbar() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const top = window.scrollY;
      setIsScrolled(top > 20);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (top / docHeight) * 100) : 0);

      const sections = ['hero', ...NAV_LINKS.map((l) => l.id), 'daftar'];
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 140) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      {/* Live YouthGrowth Brand Scroll Progress Bar */}
      <div className="h-0.5 w-full bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-[#88CF71] via-[#2DC3E4] to-[#145BAB] transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="mx-auto max-w-6xl px-4 pt-3 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between rounded-2xl border px-4 py-3 transition-all duration-300 sm:px-5 ${
            isScrolled
              ? 'border-white/12 bg-[#070B12]/88 shadow-2xl shadow-black/60 backdrop-blur-xl'
              : 'border-white/10 bg-[#070B12]/50 backdrop-blur-md'
          }`}
        >
          {/* Brand */}
          <a
            href="#hero"
            aria-label={`${PROGRAM_CONFIG.brandName} — Kembali ke atas`}
            className="group flex items-center gap-3 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2DC3E4]"
          >
            <img
              src={youthgrowthLogo}
              alt={PROGRAM_CONFIG.brandName}
              className="h-8 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02] sm:h-9"
            />
            <span className="hidden rounded-full border border-[#80CA69]/35 bg-[#042F1E]/60 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#88CF71] lg:inline-block">
              Growthernship
            </span>
          </a>

          {/* Desktop Links */}
          <nav aria-label="Navigasi Utama" className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-white/10 text-white shadow-inner'
                      : 'text-slate-400 hover:bg-white/5 hover:text-slate-100'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <a
              href="#daftar"
              className="hidden items-center gap-1.5 rounded-xl bg-[#80CA69] px-4 py-2 text-xs font-bold text-[#030A06] shadow-[0_0_20px_-4px_rgba(128,202,105,0.45)] transition-all hover:bg-[#88CF71] active:scale-[0.98] sm:inline-flex"
            >
              Daftar Sekarang
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={
                mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'
              }
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="mt-2 rounded-2xl border border-white/12 bg-[#0A0F18]/95 p-3 shadow-2xl backdrop-blur-xl md:hidden">
            <nav aria-label="Navigasi Mobile" className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#145BAB]/25 text-[#2DC3E4]'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href="#daftar"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#80CA69] px-4 py-2.5 text-sm font-bold text-[#030A06]"
              >
                Daftar Sekarang
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
