import { useId } from 'react';

export type DividerShape =
  | 'arch'
  | 'valley'
  | 'wave-descend'
  | 'wave-ascend'
  | 'prism-valley';

interface DividerShapeSpec {
  strokePath: string;
  bevelPath: string;
  areaPath: string;
  haloPosClass: string;
  glowCx: string;
  glowCy: string;
}

const DIVIDER_SHAPES: Record<DividerShape, DividerShapeSpec> = {
  arch: {
    strokePath: 'M 0 90 Q 720 12 1440 90',
    bevelPath: 'M 0 93 Q 720 18 1440 93',
    areaPath: 'M 0 90 Q 720 12 1440 90 L 1440 96 L 0 96 Z',
    haloPosClass: 'top-1 left-1/2 -translate-x-1/2',
    glowCx: '50%',
    glowCy: '18%',
  },
  valley: {
    strokePath: 'M 0 12 Q 720 88 1440 12',
    bevelPath: 'M 0 16 Q 720 92 1440 16',
    areaPath: 'M 0 12 Q 720 88 1440 12 L 1440 96 L 0 96 Z',
    haloPosClass: 'bottom-1 left-1/2 -translate-x-1/2',
    glowCx: '50%',
    glowCy: '64%',
  },
  'wave-descend': {
    strokePath: 'M 0 20 C 460 4 980 92 1440 76',
    bevelPath: 'M 0 24 C 460 8 980 96 1440 80',
    areaPath: 'M 0 20 C 460 4 980 92 1440 76 L 1440 96 L 0 96 Z',
    haloPosClass: 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
    glowCx: '50%',
    glowCy: '48%',
  },
  'wave-ascend': {
    strokePath: 'M 0 76 C 460 92 980 4 1440 20',
    bevelPath: 'M 0 80 C 460 96 980 8 1440 24',
    areaPath: 'M 0 76 C 460 92 980 4 1440 20 L 1440 96 L 0 96 Z',
    haloPosClass: 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
    glowCx: '50%',
    glowCy: '48%',
  },
  'prism-valley': {
    strokePath: 'M 0 18 L 690 64 Q 720 67 750 64 L 1440 18',
    bevelPath: 'M 0 22 L 690 68 Q 720 71 750 68 L 1440 22',
    areaPath: 'M 0 18 L 690 64 Q 720 67 750 64 L 1440 18 L 1440 96 L 0 96 Z',
    haloPosClass: 'bottom-1 left-1/2 -translate-x-1/2',
    glowCx: '50%',
    glowCy: '68%',
  },
};

interface SectionHorizonDividerProps {
  fromBg: string;
  toBg: string;
  variant?: 'green-to-blue' | 'blue-to-green';
  shape?: DividerShape;
}

export function SectionHorizonDivider({
  fromBg,
  toBg,
  variant = 'green-to-blue',
  shape = 'arch',
}: SectionHorizonDividerProps) {
  const uid = useId().replace(/:/g, '');
  const rimGradId = `yg-rim-${uid}`;
  const bevelGradId = `yg-bevel-${uid}`;
  const domeGlowId = `yg-dome-glow-${uid}`;

  const leftColor = variant === 'green-to-blue' ? '#80CA69' : '#2DC3E4';
  const midColor = variant === 'green-to-blue' ? '#00DFFF' : '#88CF71';
  const rightColor = variant === 'green-to-blue' ? '#145BAB' : '#418D4D';
  const spec = DIVIDER_SHAPES[shape];

  return (
    <div
      aria-hidden="true"
      className="relative h-12 w-full overflow-hidden select-none sm:h-20 md:h-24"
      style={{ backgroundColor: fromBg }}
    >
      {/* 3D Atmospheric Horizon Halo positioned along the curve */}
      <div
        className={`pointer-events-none absolute h-20 w-[88%] rounded-full sm:h-28 sm:w-[80%] md:h-32 ${spec.haloPosClass}`}
        style={{
          background:
            variant === 'green-to-blue'
              ? 'radial-gradient(ellipse at center, rgba(0, 223, 255, 0.24) 0%, rgba(128, 202, 105, 0.14) 42%, rgba(20, 91, 171, 0.08) 70%, transparent 100%)'
              : 'radial-gradient(ellipse at center, rgba(136, 207, 113, 0.24) 0%, rgba(45, 195, 228, 0.16) 42%, rgba(4, 47, 30, 0.10) 70%, transparent 100%)',
        }}
      />

      {/* Crisp SVG 3D Curved Horizon */}
      <svg
        viewBox="0 0 1440 96"
        preserveAspectRatio="none"
        className="relative block h-full w-full"
      >
        <defs>
          <linearGradient id={rimGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={leftColor} stopOpacity="0" />
            <stop offset="16%" stopColor={leftColor} stopOpacity="0.48" />
            <stop offset="44%" stopColor={midColor} stopOpacity="0.95" />
            <stop offset="50%" stopColor="#E6FDFF" stopOpacity="1" />
            <stop offset="56%" stopColor={midColor} stopOpacity="0.95" />
            <stop offset="84%" stopColor={rightColor} stopOpacity="0.48" />
            <stop offset="100%" stopColor={rightColor} stopOpacity="0" />
          </linearGradient>

          <linearGradient id={bevelGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={leftColor} stopOpacity="0" />
            <stop offset="28%" stopColor={leftColor} stopOpacity="0.2" />
            <stop offset="50%" stopColor={midColor} stopOpacity="0.38" />
            <stop offset="72%" stopColor={rightColor} stopOpacity="0.2" />
            <stop offset="100%" stopColor={rightColor} stopOpacity="0" />
          </linearGradient>

          <radialGradient id={domeGlowId} cx={spec.glowCx} cy={spec.glowCy} r="46%">
            <stop offset="0%" stopColor={midColor} stopOpacity="0.16" />
            <stop offset="55%" stopColor={rightColor} stopOpacity="0.06" />
            <stop offset="100%" stopColor={toBg} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Foreground 3D Surface fading seamlessly into next section */}
        <path d={spec.areaPath} fill={toBg} />

        {/* Soft Downward 3D Horizon Light Spill */}
        <path d={spec.areaPath} fill={`url(#${domeGlowId})`} />

        {/* Secondary Lower Bevel Highlight for 3D Rim Thickness */}
        <path
          d={spec.bevelPath}
          fill="none"
          stroke={`url(#${bevelGradId})`}
          strokeWidth="1.25"
        />

        {/* Primary Luminous 3D Horizon Rim */}
        <path
          d={spec.strokePath}
          fill="none"
          stroke={`url(#${rimGradId})`}
          strokeWidth="2.3"
        />
      </svg>
    </div>
  );
}
