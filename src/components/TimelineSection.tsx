import { useRef, useState, type KeyboardEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import announcementStage1Icon from '../assets/announcement-stage1-icon.png';
import cvScreeningIcon from '../assets/cv-screening-icon.png';
import finalAnnouncementIcon from '../assets/final-announcement-icon.png';
import interviewProcessIcon from '../assets/interview-process-icon.png';
import registrationIcon from '../assets/registration-icon.png';
import { PROGRAM_CONFIG, SELECTION_STAGES } from '../data/internshipData';
import type { SelectionStage, TimelineIconName } from '../types/internship';

const TIMELINE_ICON_MAP: Record<
  TimelineIconName,
  { src: string; sizeClass: string; glowClass: string }
> = {
  RegistrationForm: {
    src: registrationIcon,
    sizeClass: 'h-8 w-8',
    glowClass: 'drop-shadow-[0_0_8px_rgba(248,113,113,0.3)]',
  },
  CvScreening: {
    src: cvScreeningIcon,
    sizeClass: 'h-7 w-7',
    glowClass: 'drop-shadow-[0_0_8px_rgba(45,195,228,0.4)]',
  },
  AnnouncementStage1: {
    src: announcementStage1Icon,
    sizeClass: 'h-7 w-7',
    glowClass: 'drop-shadow-[0_0_8px_rgba(248,113,113,0.35)]',
  },
  InterviewProcess: {
    src: interviewProcessIcon,
    sizeClass: 'h-7 w-7',
    glowClass: 'drop-shadow-[0_0_8px_rgba(45,195,228,0.4)]',
  },
  FinalAnnouncement: {
    src: finalAnnouncementIcon,
    sizeClass: 'h-9 w-9',
    glowClass: 'drop-shadow-[0_0_8px_rgba(136,207,113,0.35)]',
  },
};

interface StageCardProps {
  stage: SelectionStage;
  index: number;
  isSelected: boolean;
  isCompleted: boolean;
  onSelect: (step: string) => void;
  className?: string;
}

function TimelineStageCard({
  stage,
  index,
  isSelected,
  isCompleted,
  onSelect,
  className = '',
}: StageCardProps) {
  const icon = TIMELINE_ICON_MAP[stage.iconName];
  const isGreenAccent = index % 2 === 0;

  return (
    <article
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
      aria-label={`Tahap ${stage.step}: ${stage.title}`}
      onMouseEnter={() => onSelect(stage.step)}
      onClick={() => onSelect(stage.step)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onSelect(stage.step);
        }
      }}
      className={`contain-card yg-hover-lift-sm group relative flex min-w-0 cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border p-5 sm:p-6 transition-[transform,border-color,box-shadow,background-color] duration-300 ${
        isSelected
          ? isGreenAccent
            ? '-translate-y-1 border-[#80CA69]/55 bg-gradient-to-b from-[#101A26] via-[#0B121D] to-[#070B12] shadow-[0_22px_50px_-15px_rgba(65,141,77,0.38)]'
            : '-translate-y-1 border-[#2DC3E4]/55 bg-gradient-to-b from-[#0E1828] via-[#0A111D] to-[#070B12] shadow-[0_22px_50px_-15px_rgba(20,91,171,0.45)]'
          : isCompleted
            ? 'border-white/15 bg-gradient-to-b from-[#0D1420] to-[#070B12] hover:border-[#80CA69]/40'
            : 'border-white/10 bg-gradient-to-b from-[#0C121D] to-[#070B12] hover:border-[#2DC3E4]/40'
      } ${className}`}
    >
      {/* Top Luminous Hairline Edge */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-7 top-0 h-px bg-gradient-to-r from-transparent ${
          isGreenAccent ? 'via-[#88CF71]/90' : 'via-[#00DFFF]/90'
        } to-transparent transition-opacity duration-300 ${
          isSelected ? 'opacity-100' : 'opacity-30 group-hover:opacity-80'
        }`}
      />

      {/* Top-Right Radial Spotlight Glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-24 -right-20 h-56 w-56 rounded-full transition-opacity duration-300 ${
          isGreenAccent
            ? 'bg-[radial-gradient(circle,rgba(65,141,77,0.26)_0%,transparent_70%)]'
            : 'bg-[radial-gradient(circle,rgba(20,91,171,0.28)_0%,transparent_70%)]'
        } ${
          isSelected ? 'opacity-100' : 'opacity-35 group-hover:opacity-80'
        }`}
      />

      <div className="relative">
        {/* Card Header: Topic Icon + Stage Label + Status Pill */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <span
              className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border shadow-inner transition-all duration-300 ${
                isGreenAccent
                  ? isSelected
                    ? 'border-[#80CA69]/55 bg-[#042F1E] text-[#88CF71] shadow-[0_0_20px_-4px_rgba(128,202,105,0.5)]'
                    : 'border-[#80CA69]/30 bg-[#042F1E]/70 text-[#88CF71] group-hover:border-[#80CA69]/45'
                  : isSelected
                    ? 'border-[#2DC3E4]/55 bg-[#073C8A]/75 text-[#00DFFF] shadow-[0_0_20px_-4px_rgba(0,223,255,0.5)]'
                    : 'border-[#145BAB]/40 bg-[#073C8A]/45 text-[#2DC3E4] group-hover:border-[#2DC3E4]/50'
              }`}
            >
              <img
                src={icon.src}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className={`${icon.sizeClass} object-contain ${icon.glowClass}`}
              />
            </span>
            <span className="font-mono text-[11px] font-semibold tracking-wider text-slate-400">
              STAGE {stage.step}
            </span>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold transition-colors sm:px-3 sm:text-[11px] ${
              isSelected
                ? isGreenAccent
                  ? 'border-[#80CA69]/45 bg-[#042F1E]/80 text-[#88CF71]'
                  : 'border-[#2DC3E4]/45 bg-[#073C8A]/65 text-[#00DFFF]'
                : 'border-white/10 bg-[#04060A]/90 text-[#2DC3E4]'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isGreenAccent ? 'bg-[#88CF71]' : 'bg-[#00DFFF]'
              }`}
            />
            {stage.focusTag}
          </span>
        </div>

        <h3 className="mt-5 text-lg font-bold text-white lg:whitespace-nowrap">
          {stage.title}
        </h3>
        <p className="mt-2 text-justify text-[13.5px] leading-relaxed text-slate-300/90 lg:min-h-[5.4rem]">
          {stage.description}
        </p>
      </div>

      {/* Recessed Bento Footer Tip Dock */}
      <div
        className={`relative mt-4 rounded-xl border bg-[#04060A]/95 bg-dot-matrix p-3.5 transition-colors duration-300 ${
          isSelected
            ? isGreenAccent
              ? 'border-[#80CA69]/30'
              : 'border-[#2DC3E4]/30'
            : 'border-white/8'
        }`}
      >
        <div className="flex items-center justify-between gap-2 border-b border-white/8 pb-2 font-mono text-[10px]">
          <span className="inline-flex items-center gap-1.5 font-semibold text-slate-400">
            <Lightbulb
              className={`h-3 w-3 shrink-0 ${
                isGreenAccent ? 'text-[#88CF71]' : 'text-[#2DC3E4]'
              }`}
              aria-hidden="true"
            />
            TIPS TAHAPAN
          </span>
          <span
            className={`font-semibold ${
              isGreenAccent ? 'text-[#88CF71]' : 'text-[#2DC3E4]'
            }`}
          >
            {stage.tipLabel}
          </span>
        </div>
        <p className="mt-2 text-left text-xs leading-relaxed text-slate-300 lg:min-h-[2.4rem]">
          {stage.note}
        </p>
      </div>
    </article>
  );
}

interface FlowArrowBadgeProps {
  active: boolean;
  accent?: 'green' | 'blue';
  positionClass: string;
}

function FlowArrowBadge({
  active,
  accent = 'green',
  positionClass,
}: FlowArrowBadgeProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 ${positionClass}`}
    >
      <span
        className={`inline-flex h-7 w-7 items-center justify-center rounded-full border transition-all duration-300 ${
          active
            ? accent === 'green'
              ? 'border-[#80CA69]/60 bg-[#042F1E] text-[#88CF71] shadow-[0_0_16px_rgba(128,202,105,0.45)]'
              : 'border-[#2DC3E4]/60 bg-[#073C8A] text-[#00DFFF] shadow-[0_0_16px_rgba(0,223,255,0.45)]'
            : 'border-white/15 bg-[#090E17] text-slate-400'
        }`}
      >
        <ArrowRight className="h-3.5 w-3.5" />
      </span>
    </div>
  );
}

export function TimelineSection() {
  const [activeStage, setActiveStage] = useState<string>(SELECTION_STAGES[0].step);
  const railButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeIndex = Math.max(
    0,
    SELECTION_STAGES.findIndex((stage) => stage.step === activeStage),
  );
  const progressPercent =
    SELECTION_STAGES.length > 1
      ? (activeIndex / (SELECTION_STAGES.length - 1)) * 100
      : 0;

  const handleRailArrow = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const offset = event.key === 'ArrowRight' ? 1 : -1;
    const nextIdx =
      (index + offset + SELECTION_STAGES.length) % SELECTION_STAGES.length;
    setActiveStage(SELECTION_STAGES[nextIdx].step);
    railButtonRefs.current[nextIdx]?.focus();
  };

  const topRowStages = SELECTION_STAGES.slice(0, 3);
  const bottomRowStages = SELECTION_STAGES.slice(3, 5);

  return (
    <section
      id="alur"
      className="relative overflow-hidden bg-[#04060A] pt-8 pb-14 sm:pt-12 sm:pb-22"
    >
      {/* Subtle YouthGrowth Atmospheric Depth Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/2 h-[28rem] w-4/5 -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(45,195,228,0.12)_0%,rgba(65,141,77,0.10)_45%,transparent_72%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <span className="inline-flex items-center rounded-full border border-[#145BAB]/40 bg-[#073C8A]/35 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#2DC3E4]">
            Selection Timeline &bull; Alur Rekrutmen
          </span>
          <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:whitespace-nowrap lg:text-[1.95rem] xl:text-[2.15rem]">
            Alur rekrutmen dari{' '}
            <span className="text-gradient-gb">
              pendaftaran hingga pengumuman akhir
            </span>
          </h2>
          <p className="mt-3 w-full text-justify text-sm leading-relaxed text-slate-400 sm:text-base">
            Lima tahapan seleksi resmi Growthernship yang terstruktur agar kamu
            dapat mempersiapkan diri dan memantau setiap progres dari masa
            pendaftaran hingga hasil akhir.
          </p>
        </div>

        {/* Desktop Interactive 5-Stage Progress Rail */}
        <div className="relative mt-11 mb-7 hidden lg:block">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[18px] right-[10%] left-[10%] h-[3px] overflow-hidden rounded-full bg-white/10"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#80CA69] via-[#2DC3E4] to-[#00DFFF] shadow-[0_0_16px_rgba(0,223,255,0.6)] transition-all duration-500 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="relative grid grid-cols-5 gap-3">
            {SELECTION_STAGES.map((stage, index) => {
              const isSelected = index === activeIndex;
              const isCompleted = index < activeIndex;
              const isGreenNode = index % 2 === 0;

              return (
                <div
                  key={stage.step}
                  className="flex flex-col items-center gap-2 text-center"
                >
                  <button
                    ref={(el) => {
                      railButtonRefs.current[index] = el;
                    }}
                    type="button"
                    aria-current={isSelected ? 'step' : undefined}
                    aria-label={`Tahap ${stage.step}: ${stage.title}`}
                    onMouseEnter={() => setActiveStage(stage.step)}
                    onClick={() => setActiveStage(stage.step)}
                    onKeyDown={(event) => handleRailArrow(event, index)}
                    className={`relative z-10 inline-flex h-9 w-9 items-center justify-center rounded-full font-mono text-xs font-bold transition-all duration-300 ${
                      isSelected
                        ? isGreenNode
                          ? 'scale-110 bg-gradient-to-br from-[#88CF71] to-[#2DC3E4] text-[#030A06] shadow-[0_0_24px_rgba(136,207,113,0.55)] ring-4 ring-[#88CF71]/20'
                          : 'scale-110 bg-gradient-to-br from-[#2DC3E4] to-[#145BAB] text-white shadow-[0_0_24px_rgba(0,223,255,0.55)] ring-4 ring-[#00DFFF]/20'
                        : isCompleted
                          ? 'border border-[#80CA69]/55 bg-[#042F1E] text-[#88CF71] shadow-md shadow-[#042F1E]/50'
                          : 'border border-white/15 bg-[#0A0F18] text-slate-400 hover:border-[#2DC3E4]/50 hover:text-white'
                    }`}
                  >
                    {isCompleted ? (
                      <Check className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      stage.step
                    )}
                  </button>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveStage(stage.step)}
                    onClick={() => setActiveStage(stage.step)}
                    className={`font-mono text-[11px] font-medium transition-colors ${
                      isSelected
                        ? isGreenNode
                          ? 'text-[#88CF71]'
                          : 'text-[#00DFFF]'
                        : isCompleted
                          ? 'text-slate-300'
                          : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {stage.shortLabel}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Desktop 3 + 2 Serpentine Bento Flowchart */}
        <div className="hidden lg:block">
          {/* Row 1: Stages 01 -> 02 -> 03 */}
          <div className="relative grid grid-cols-3 gap-6">
            {topRowStages.map((stage, idx) => (
              <TimelineStageCard
                key={stage.step}
                stage={stage}
                index={idx}
                isSelected={idx === activeIndex}
                isCompleted={idx < activeIndex}
                onSelect={setActiveStage}
              />
            ))}

            <FlowArrowBadge
              active={activeIndex >= 1}
              accent="blue"
              positionClass="left-[calc(33.333%-4px)]"
            />
            <FlowArrowBadge
              active={activeIndex >= 2}
              accent="green"
              positionClass="left-[calc(66.667%+4px)]"
            />
          </div>

          {/* Serpentine Turnaround Connector: Stage 03 -> Stage 04 */}
          <div aria-hidden="true" className="relative h-14 w-full">
            <svg
              viewBox="0 0 1000 56"
              preserveAspectRatio="none"
              className="h-full w-full overflow-visible"
            >
              <defs>
                <linearGradient
                  id="yg-timeline-curve"
                  x1="100%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#88CF71" />
                  <stop offset="50%" stopColor="#00DFFF" />
                  <stop offset="100%" stopColor="#2DC3E4" />
                </linearGradient>
              </defs>
              <path
                d="M 841 0 L 841 16 Q 841 28 829 28 L 342 28 Q 330 28 330 40 L 330 56"
                fill="none"
                stroke="url(#yg-timeline-curve)"
                strokeWidth={activeIndex >= 3 ? '2.4' : '1.75'}
                strokeOpacity={activeIndex >= 3 ? '0.95' : '0.45'}
                className="transition-all duration-300"
              />
              <polygon
                points="324,49 336,49 330,57"
                fill="#00DFFF"
                fillOpacity={activeIndex >= 3 ? '0.95' : '0.55'}
                className="transition-opacity duration-300"
              />
            </svg>
          </div>

          {/* Row 2: Stages 04 -> 05 centered with identical card width */}
          <div className="relative mx-auto grid w-[calc(66.6667%-8px)] grid-cols-2 gap-6">
            {bottomRowStages.map((stage, offset) => {
              const idx = offset + 3;
              return (
                <TimelineStageCard
                  key={stage.step}
                  stage={stage}
                  index={idx}
                  isSelected={idx === activeIndex}
                  isCompleted={idx < activeIndex}
                  onSelect={setActiveStage}
                />
              );
            })}

            <FlowArrowBadge
              active={activeIndex >= 4}
              accent="green"
              positionClass="left-1/2"
            />
          </div>
        </div>

        {/* Mobile & Tablet Grid */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:hidden">
          {SELECTION_STAGES.map((stage, index) => (
            <TimelineStageCard
              key={stage.step}
              stage={stage}
              index={index}
              isSelected={index === activeIndex}
              isCompleted={index < activeIndex}
              onSelect={setActiveStage}
              className={
                index === SELECTION_STAGES.length - 1
                  ? 'sm:col-span-2 sm:mx-auto sm:w-[calc(50%-8px)]'
                  : ''
              }
            />
          ))}
        </div>

        {/* SLA & Action Banner */}
        <div className="mt-9 flex flex-col gap-4 rounded-2xl border border-[#80CA69]/30 bg-gradient-to-r from-[#042F1E]/60 via-[#0B1019] to-[#073C8A]/45 p-5 shadow-lg shadow-[#042F1E]/20 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-start gap-3.5">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#80CA69]/35 bg-[#042F1E]/80 text-[#88CF71]">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="text-justify text-sm leading-relaxed text-slate-300">
              <strong className="font-semibold text-white">
                Seleksi Bahasa Indonesia &amp; Terbuka Nasional:
              </strong>{' '}
              Seluruh tahapan seleksi Growthernship dijalankan secara daring
              sehingga pelajar maupun mahasiswa dari seluruh Indonesia dapat
              mengikutinya dengan mudah.
            </p>
          </div>
          <a
            href={PROGRAM_CONFIG.linktreeUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Buka portal pendaftaran resmi YouthGrowth di Linktree (tab baru)"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-[#80CA69]/45 bg-[#80CA69]/15 px-4 py-2.5 text-sm font-semibold text-[#88CF71] transition-all hover:bg-[#80CA69] hover:text-[#030A06]"
          >
            Daftar via Linktree
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
