import { useEffect, useRef, useState } from 'react';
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
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const maxScrollRef = useRef<number>(0);
  const sectionOffsetsRef = useRef<{ id: string; top: number }[]>([]);
  const clickLockUntilRef = useRef<number>(0);
  const isScrolledRef = useRef<boolean>(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelectNav = (id: string) => {
    clickLockUntilRef.current = Date.now() + 750;
    setActiveSection(id);
  };

  useEffect(() => {
    let rafId = 0;

    const syncMetrics = () => {
      const scrollY = window.scrollY;
      maxScrollRef.current = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      sectionOffsetsRef.current = NAV_LINKS.map((item) => {
        const el = document.getElementById(item.id);
        return el
          ? { id: item.id, top: el.getBoundingClientRect().top + scrollY }
          : null;
      }).filter((entry): entry is { id: string; top: number } => entry !== null);
    };

    const updateScroll = () => {
      rafId = 0;
      const top = window.scrollY;
      const nextScrolled = top > 20;
      if (nextScrolled !== isScrolledRef.current) {
        isScrolledRef.current = nextScrolled;
        setIsScrolled(nextScrolled);
      }

      if (sectionOffsetsRef.current.length < NAV_LINKS.length) {
        syncMetrics();
      }

      if (Date.now() >= clickLockUntilRef.current) {
        if (top < 120) {
          setActiveSection('hero');
        } else {
          const offsets = sectionOffsetsRef.current;
          const triggerY = top + 160;
          let matched = 'hero';
          for (let i = offsets.length - 1; i >= 0; i--) {
            if (offsets[i].top <= triggerY) {
              matched = offsets[i].id;
              break;
            }
          }
          const lastSection = offsets[offsets.length - 1];
          if (
            maxScrollRef.current > 0 &&
            top >= maxScrollRef.current - 40 &&
            lastSection &&
            lastSection.top <= top + window.innerHeight * 0.55
          ) {
            matched = lastSection.id;
          }
          setActiveSection(matched);
        }
      }

      if (progressBarRef.current) {
        const ratio =
          maxScrollRef.current > 0
            ? Math.min(1, Math.max(0, top / maxScrollRef.current))
            : 0;
        progressBarRef.current.style.transform = `scaleX(${ratio})`;
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    const clearClickLock = () => {
      clickLockUntilRef.current = 0;
    };

    const onResize = () => {
      syncMetrics();
      onScroll();
    };

    syncMetrics();
    updateScroll();

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            syncMetrics();
            onScroll();
          })
        : null;
    resizeObserver?.observe(document.documentElement);

    const mainEl = document.getElementById('main-content');
    const mutationObserver =
      mainEl && typeof MutationObserver !== 'undefined'
        ? new MutationObserver(() => {
            syncMetrics();
            onScroll();
          })
        : null;
    if (mainEl) {
      mutationObserver?.observe(mainEl, { childList: true });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('wheel', clearClickLock, { passive: true });
    window.addEventListener('touchstart', clearClickLock, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('wheel', clearClickLock);
      window.removeEventListener('touchstart', clearClickLock);
      resizeObserver?.disconnect();
      mutationObserver?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        requestAnimationFrame(() => menuButtonRef.current?.focus());
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (
        headerRef.current &&
        event.target instanceof Node &&
        !headerRef.current.contains(event.target)
      ) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [mobileMenuOpen]);

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-40">
      {/* Live YouthGrowth Brand Scroll Progress Bar */}
      <div className="h-0.5 w-full bg-transparent">
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-gradient-to-r from-[#88CF71] via-[#2DC3E4] to-[#145BAB] will-change-transform"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      <div className="mx-auto max-w-6xl px-3 pt-2.5 sm:px-6 sm:pt-3 lg:px-8">
        <div
          className={`relative flex transform-gpu items-center justify-between overflow-hidden rounded-2xl border px-3.5 py-2.5 transition-[background-color,border-color,box-shadow] duration-300 sm:px-5 ${
            isScrolled
              ? 'border-[#2DC3E4]/25 bg-gradient-to-b from-[#10192A]/95 via-[#090F1A]/95 to-[#05080F]/98 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),inset_0_-1px_0_rgba(0,0,0,0.65),0_22px_48px_-12px_rgba(0,0,0,0.9),0_0_30px_-10px_rgba(45,195,228,0.28)] backdrop-blur-lg'
              : 'border-white/14 bg-gradient-to-b from-[#0E1624]/86 via-[#090F1A]/80 to-[#060910]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),inset_0_-1px_0_rgba(0,0,0,0.5),0_16px_38px_-14px_rgba(0,0,0,0.75),0_0_24px_-10px_rgba(45,195,228,0.2)] backdrop-blur-md'
          }`}
        >
          {/* Top 3D Luminous Specular Rim */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-10 top-0 h-px transition-opacity duration-300 ${
              isScrolled ? 'opacity-100' : 'opacity-75'
            }`}
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(136,207,113,0.65) 32%, rgba(0,223,255,0.9) 50%, rgba(20,91,171,0.65) 68%, transparent 100%)',
            }}
          />

          {/* Brand */}
          <a
            href="#hero"
            onClick={() => handleSelectNav('hero')}
            aria-label={`${PROGRAM_CONFIG.brandName} — Kembali ke atas`}
            className="group relative flex items-center gap-3 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2DC3E4]"
          >
            <img
              src={youthgrowthLogo}
              alt={PROGRAM_CONFIG.brandName}
              className="h-7 w-auto shrink-0 object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.55)] transition-transform duration-200 group-hover:scale-[1.03] lg:h-9"
            />
            <span className="hidden rounded-full border border-[#80CA69]/40 bg-gradient-to-b from-[#042F1E]/90 to-[#021C12]/90 px-2.5 py-0.5 font-mono text-[11px] font-medium whitespace-nowrap text-[#88CF71] shadow-[inset_0_1px_0_rgba(136,207,113,0.28),0_2px_6px_rgba(0,0,0,0.35)] lg:inline-block">
              Growthernship
            </span>
          </a>

          {/* Desktop Links */}
          <nav aria-label="Navigasi Utama" className="relative hidden items-center md:flex md:gap-0.5 lg:gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => handleSelectNav(item.id)}
                  className={`whitespace-nowrap rounded-xl border py-1.5 text-xs font-medium transition-all md:px-2.5 lg:px-3.5 ${
                    isActive
                      ? 'border-white/15 bg-gradient-to-b from-white/[0.14] to-white/[0.04] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_2px_8px_rgba(0,0,0,0.4)]'
                      : 'border-transparent text-slate-400 hover:border-white/8 hover:bg-white/[0.05] hover:text-slate-100'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="relative flex items-center gap-2.5">
            <a
              href={PROGRAM_CONFIG.linktreeUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Buka portal pendaftaran resmi YouthGrowth di Linktree (tab baru)"
              className="group/cta hidden shrink-0 items-center gap-1.5 rounded-xl border border-[#A8E591]/55 bg-gradient-to-b from-[#94DC7C] via-[#80CA69] to-[#62AD4C] px-3 py-1.5 text-xs font-bold whitespace-nowrap text-[#031208] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_2px_0_#2A611E,0_8px_20px_-5px_rgba(128,202,105,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_3px_0_#2A611E,0_12px_24px_-4px_rgba(136,207,113,0.75)] active:translate-y-0.5 active:shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_1px_0_#2A611E] sm:inline-flex lg:gap-2 lg:px-3.5"
            >
              <span>Daftar Sekarang</span>
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#031208]/12 shadow-[inset_0_1px_1px_rgba(3,18,8,0.22),0_1px_0_rgba(255,255,255,0.35)] transition-transform duration-200 group-hover/cta:scale-105">
                <ArrowUpRight className="h-3 w-3 stroke-[2.5] text-[#031208] transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
              </span>
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={
                mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'
              }
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/14 bg-gradient-to-b from-white/10 to-white/[0.03] text-slate-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_2px_6px_rgba(0,0,0,0.35)] transition-all hover:border-[#2DC3E4]/40 hover:text-white active:scale-95 md:hidden"
            >
              <span className="relative h-4 w-4" aria-hidden="true">
                <Menu
                  className={`absolute inset-0 h-4 w-4 transition-all duration-300 ease-out ${
                    mobileMenuOpen
                      ? 'rotate-90 scale-0 opacity-0'
                      : 'rotate-0 scale-100 opacity-100'
                  }`}
                />
                <X
                  className={`absolute inset-0 h-4 w-4 transition-all duration-300 ease-out ${
                    mobileMenuOpen
                      ? 'rotate-0 scale-100 opacity-100'
                      : '-rotate-90 scale-0 opacity-0'
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Menu Curtain Dropdown */}
        <div
          aria-hidden={!mobileMenuOpen}
          className={`grid transition-all duration-300 ease-out md:hidden ${
            mobileMenuOpen
              ? 'mt-2 grid-rows-[1fr] opacity-100'
              : 'pointer-events-none mt-0 grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden">
            <div className="rounded-2xl border border-white/14 bg-gradient-to-b from-[#0E1624]/95 to-[#060910]/98 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_20px_45px_rgba(0,0,0,0.85)] backdrop-blur-xl">
              <nav aria-label="Navigasi Mobile" className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      tabIndex={mobileMenuOpen ? undefined : -1}
                      onClick={() => {
                        handleSelectNav(item.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'border-[#2DC3E4]/35 bg-[#145BAB]/25 text-[#2DC3E4] shadow-[inset_0_1px_0_rgba(45,195,228,0.2)]'
                          : 'border-transparent text-slate-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
                <a
                  href={PROGRAM_CONFIG.linktreeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={mobileMenuOpen ? undefined : -1}
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl border border-[#A8E591]/55 bg-gradient-to-b from-[#94DC7C] via-[#80CA69] to-[#62AD4C] px-4 py-2.5 text-sm font-bold text-[#031208] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_2px_0_#2A611E]"
                >
                  <span>Daftar Sekarang</span>
                  <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
                </a>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
