import { useId } from 'react';

interface SectionHorizonDividerProps {
  fromBg: string;
  toBg: string;
  variant?: 'green-to-blue' | 'blue-to-green';
}

export function SectionHorizonDivider({
  fromBg,
  toBg,
  variant = 'green-to-blue',
}: SectionHorizonDividerProps) {
  const uid = useId().replace(/:/g, '');
  const rimGradId = `yg-rim-${uid}`;
  const bevelGradId = `yg-bevel-${uid}`;
  const domeGlowId = `yg-dome-glow-${uid}`;

  const leftColor = variant === 'green-to-blue' ? '#80CA69' : '#2DC3E4';
  const midColor = variant === 'green-to-blue' ? '#00DFFF' : '#88CF71';
  const rightColor = variant === 'green-to-blue' ? '#145BAB' : '#418D4D';

  return (
    <div
      aria-hidden="true"
      className="relative h-16 w-full overflow-hidden select-none sm:h-24"
      style={{ backgroundColor: fromBg }}
    >
      {/* 3D Atmospheric Horizon Halo radiating upward from the arc apex */}
      <div
        className="pointer-events-none absolute top-1 left-1/2 h-24 w-[76%] -translate-x-1/2 rounded-full blur-2xl sm:h-28"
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

          <radialGradient id={domeGlowId} cx="50%" cy="14%" r="46%">
            <stop offset="0%" stopColor={midColor} stopOpacity="0.16" />
            <stop offset="55%" stopColor={rightColor} stopOpacity="0.06" />
            <stop offset="100%" stopColor={toBg} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Foreground 3D Dome Surface fading seamlessly into next section */}
        <path
          d="M 0 92 Q 720 12 1440 92 L 1440 96 L 0 96 Z"
          fill={toBg}
        />

        {/* Soft Downward 3D Horizon Light Spill inside the Dome */}
        <path
          d="M 0 92 Q 720 12 1440 92 L 1440 96 L 0 96 Z"
          fill={`url(#${domeGlowId})`}
        />

        {/* Secondary Lower Bevel Highlight for 3D Rim Thickness */}
        <path
          d="M 0 95 Q 720 18 1440 95"
          fill="none"
          stroke={`url(#${bevelGradId})`}
          strokeWidth="1.25"
        />

        {/* Primary Luminous 3D Horizon Rim */}
        <path
          d="M 0 92 Q 720 12 1440 92"
          fill="none"
          stroke={`url(#${rimGradId})`}
          strokeWidth="2.3"
        />
      </svg>
    </div>
  );
}
