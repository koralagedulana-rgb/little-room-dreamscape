import { useId } from "react";

const FIELD_STARS: ReadonlyArray<readonly [number, number]> = [
  [70, 10.8],
  [130, 10.8],
  [67, 23.3],
  [133, 23.3],
  [42, 18],
  [158, 18],
];

function Rosette({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {[0, 45, 90, 135].map((rotation) => (
        <path
          key={rotation}
          d="M0 0 C-1.8 -1.2 -1.8 -3.2 0 -4 C1.8 -3.2 1.8 -1.2 0 0Z"
          fill="var(--rug-brass)"
          transform={`rotate(${rotation})`}
        />
      ))}
      <circle r="1.15" fill="var(--rug-parchment)" />
      <circle r="0.45" fill="var(--rug-oxblood-dark)" />
    </g>
  );
}

function Palmette({ x, y, rotation = 0, scale = 1 }: { x: number; y: number; rotation?: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotation}) scale(${scale})`}>
      <path d="M0 4 C-1 1 -5 0 -5 -3 C-2 -3 -1 -2 0 0 C1 -2 2 -3 5 -3 C5 0 1 1 0 4Z" fill="var(--rug-brass)" />
      <path d="M0 3 C-2 0 -2 -4 0 -6 C2 -4 2 0 0 3Z" fill="var(--rug-parchment)" />
      <path d="M0 4 V-4 M0 1 L-3 -1 M0 1 L3 -1" fill="none" stroke="var(--rug-oxblood-dark)" strokeWidth="0.55" />
      <path d="M-4 4 Q0 2 4 4" fill="none" stroke="var(--rug-brass-light)" strokeWidth="0.6" />
    </g>
  );
}

function VineSprig({ x, y, flip = false }: { x: number; y: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <path d="M-8 2 Q-2 -5 7 0 Q10 2 8 4" fill="none" stroke="var(--rug-brass)" strokeWidth="0.65" />
      <path
        d="M-4 -1 Q-7 -5 -8 -1 Q-6 1 -4 -1Z M1 -1 Q0 -5 3 -3 Q4 -1 1 -1Z M6 1 Q9 -2 10 1 Q9 3 6 1Z"
        fill="var(--rug-emerald)"
        stroke="var(--rug-brass-light)"
        strokeWidth="0.3"
      />
      <circle cx="-7" cy="2" r="0.8" fill="var(--rug-parchment)" />
    </g>
  );
}

export function RugArt() {
  const id = useId();
  const clipId = `${id}-clip`;
  const fieldGradient = `${id}-field`;
  const borderGradient = `${id}-border`;
  const weavePattern = `${id}-weave`;

  return (
    <svg viewBox="0 0 200 36" className="h-full w-full overflow-visible">
      <defs>
        <clipPath id={clipId}>
          <path d="M20 0 H180 L200 36 H0Z" />
        </clipPath>
        <linearGradient id={fieldGradient} x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0" stopColor="var(--rug-oxblood-light)" />
          <stop offset="0.48" stopColor="var(--rug-oxblood)" />
          <stop offset="1" stopColor="var(--rug-oxblood-dark)" />
        </linearGradient>
        <linearGradient id={borderGradient} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--rug-indigo-light)" />
          <stop offset="1" stopColor="var(--rug-indigo)" />
        </linearGradient>
        <pattern id={weavePattern} width="3" height="2" patternUnits="userSpaceOnUse">
          <path d="M0 0.35 H3 M0 1.35 H3" stroke="var(--rug-parchment)" strokeWidth="0.18" opacity="0.08" />
          <path d="M0.7 0 V2 M2.2 0 V2" stroke="var(--rug-shadow)" strokeWidth="0.16" opacity="0.12" />
        </pattern>
      </defs>

      {/* Soft contact shadow and hand-knotted fringe. */}
      <path d="M20 1.2 H180 L202 37 H-2Z" fill="var(--rug-shadow)" opacity="0.34" />
      {Array.from({ length: 33 }, (_, index) => {
        const x = 4 + index * 6;
        return (
          <g key={x} opacity={index % 3 === 0 ? 0.72 : 0.9}>
            <path d={`M${x} 34.8 Q${x - 0.5} 35.5 ${x - 0.8} 36`} fill="none" stroke="var(--rug-fringe)" strokeWidth="0.65" />
            <path d={`M${x + 1} 34.8 Q${x + 1.3} 35.4 ${x + 1.5} 36`} fill="none" stroke="var(--rug-fringe-shadow)" strokeWidth="0.45" />
          </g>
        );
      })}

      <g clipPath={`url(#${clipId})`}>
        {/* Midnight indigo guard border with aged brass pinstripes. */}
        <path d="M20 0 H180 L200 36 H0Z" fill={`url(#${borderGradient})`} />
        <path d="M22 1.2 H178 L196.5 34 H3.5Z" fill="none" stroke="var(--rug-brass)" strokeWidth="0.8" />
        <path d="M25 3 H175 L193 32 H7Z" fill="none" stroke="var(--rug-brass-light)" strokeWidth="0.45" opacity="0.8" />
        <path d="M28.5 5.7 H171.5 L187 29.1 H13Z" fill="none" stroke="var(--rug-brass)" strokeWidth="1.5" />
        <path d="M30.5 6.7 H169.5 L184 27.7 H16Z" fill={`url(#${fieldGradient})`} stroke="var(--rug-oxblood-dark)" strokeWidth="0.7" />

        {/* Tiny star rosettes follow the top and near border in perspective. */}
        {[39, 59.5, 80, 100, 120, 140.5, 161].map((x) => (
          <Rosette key={`top-${x}`} x={x} y={3.8} scale={0.43} />
        ))}
        {[24, 49.3, 74.7, 100, 125.3, 150.7, 176].map((x) => (
          <Rosette key={`bottom-${x}`} x={x} y={31.1} scale={0.53} />
        ))}
        {[10, 16.5, 23].map((y, index) => (
          <g key={y}>
            <Rosette x={24 - index * 5.3} y={y} scale={0.42} />
            <Rosette x={176 + index * 5.3} y={y} scale={0.42} />
          </g>
        ))}

        {/* Forest-green corner spandrels and fine botanical arabesques. */}
        <path d="M30 7 H55 L42 12 L34 19Z M170 7 H145 L158 12 L166 19Z M18 27 H46 L35 23 L26 18Z M182 27 H154 L165 23 L174 18Z" fill="var(--rug-emerald)" opacity="0.9" />
        <path d="M34 8 L45 10 L36 15 M166 8 L155 10 L164 15 M24 25 L37 23 L29 20 M176 25 L163 23 L171 20" fill="none" stroke="var(--rug-brass-light)" strokeWidth="0.55" />
        <VineSprig x={51} y={15} />
        <VineSprig x={149} y={15} flip />
        <VineSprig x={51} y={22} flip />
        <VineSprig x={149} y={22} />
        <Palmette x={55} y={18} rotation={-90} scale={0.65} />
        <Palmette x={145} y={18} rotation={90} scale={0.65} />

        {/* Stepped Heriz medallion, layered like an antique library carpet. */}
        <path d="M100 7.6 L108 10.3 L119 10.1 L122 13.2 L133 17.2 L122 21.2 L119 24.3 L108 24.1 L100 26.8 L92 24.1 L81 24.3 L78 21.2 L67 17.2 L78 13.2 L81 10.1 L92 10.3Z" fill="var(--rug-indigo)" stroke="var(--rug-brass-light)" strokeWidth="0.85" />
        <path d="M100 9.6 L107 12 L116 11.8 L119 14.5 L126 17.2 L119 19.9 L116 22.6 L107 22.4 L100 24.8 L93 22.4 L84 22.6 L81 19.9 L74 17.2 L81 14.5 L84 11.8 L93 12Z" fill="var(--rug-oxblood-light)" stroke="var(--rug-brass)" strokeWidth="0.7" />
        <path d="M100 11.5 L106 14 L113 17.2 L106 20.4 L100 23 L94 20.4 L87 17.2 L94 14Z" fill="var(--rug-emerald)" stroke="var(--rug-parchment)" strokeWidth="0.55" />
        <Rosette x={100} y={17.2} scale={1.05} />
        {[0, 90, 180, 270].map((rotation) => (
          <path key={rotation} d="M100 10.5 L102 12.8 L100 14.2 L98 12.8Z" fill="var(--rug-parchment)" transform={`rotate(${rotation} 100 17.2)`} opacity="0.85" />
        ))}

        {/* Small field stars fill the negative space without flattening the medallion. */}
        {FIELD_STARS.map(([x, y]) => (
          <path key={`${x}-${y}`} d={`M${x} ${y - 1.4} L${x + 1.1} ${y} L${x} ${y + 1.4} L${x - 1.1} ${y}Z`} fill="var(--rug-brass-light)" opacity="0.85" />
        ))}

        {/* Woven pile, slightly abraded highlights, and a darker near edge. */}
        <path d="M20 0 H180 L200 36 H0Z" fill={`url(#${weavePattern})`} pointerEvents="none" />
        <path d="M35 9 Q70 6 95 9 T165 8 M28 25 Q62 22 83 25 T174 24" fill="none" stroke="var(--rug-parchment)" strokeWidth="0.45" opacity="0.09" />
        <path d="M2 34.5 H198" stroke="var(--rug-shadow)" strokeWidth="1.2" opacity="0.35" />
      </g>
    </svg>
  );
}
