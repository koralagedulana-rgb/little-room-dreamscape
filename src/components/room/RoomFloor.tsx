import { useId } from "react";

const W = 1200;
const H = 264;
const VX = 600;
const VY = -340;
const ROW_HEIGHTS = [18, 22, 26, 30, 35, 40, 44, 49] as const;
const TONES = [
  "var(--floor-plank-1)",
  "var(--floor-plank-2)",
  "var(--floor-plank-3)",
  "var(--floor-plank-4)",
] as const;

// Staggered butt-joint x positions (defined at the baseboard y = 0)
const ROW_JOINTS: readonly (readonly number[])[] = [
  [-240, 70, 310, 560, 825, 1085, 1440],
  [-240, 175, 445, 705, 955, 1210, 1440],
  [-240, 45, 290, 540, 795, 1040, 1440],
  [-240, 145, 395, 650, 915, 1175, 1440],
  [-240, 15, 255, 515, 760, 1020, 1440],
  [-240, 125, 375, 625, 885, 1140, 1440],
  [-240, 60, 320, 575, 835, 1095, 1440],
  [-240, 165, 420, 680, 945, 1205, 1440],
];

const px = (x0: number, y: number) => VX + (x0 - VX) * ((y - VY) / -VY);
const r1 = (n: number) => Math.round(n * 10) / 10;

interface Plank {
  key: string;
  y1: number;
  y2: number;
  x1L: number;
  x1R: number;
  x2L: number;
  x2R: number;
  tone: string;
  grainOffset: number;
  grainDir: number;
  row: number;
  showJoint: boolean;
}

function buildFloor() {
  const planks: Plank[] = [];
  const rowTops: number[] = [];
  let y = 0;

  for (let row = 0; row < ROW_HEIGHTS.length; row++) {
    const h = ROW_HEIGHTS[row] ?? 30;
    const y1 = y;
    const y2 = y + h;
    rowTops.push(y1);
    const joints = ROW_JOINTS[row] ?? [-240, 1440];

    for (let col = 0; col < joints.length - 1; col++) {
      const a = joints[col] ?? -240;
      const b = joints[col + 1] ?? 1440;
      const toneIndex = (row * 3 + col * 2 + (row % 2)) % TONES.length;
      planks.push({
        key: `${row}-${col}`,
        y1,
        y2,
        x1L: r1(px(a, y1)),
        x1R: r1(px(b, y1)),
        x2L: r1(px(a, y2)),
        x2R: r1(px(b, y2)),
        tone: TONES[toneIndex] ?? TONES[0],
        grainOffset: ((row * 17 + col * 31) % 7) - 3,
        grainDir: (row + col) % 2 === 0 ? 1 : -1,
        row,
        showJoint: col > 0,
      });
    }
    y = y2;
  }

  return { planks, rowTops };
}

const { planks: PLANKS, rowTops: ROW_TOPS } = buildFloor();

export function RoomFloor() {
  const uid = useId();
  const wallShadowId = `${uid}-wall-shadow`;
  const sheenId = `${uid}-sheen`;
  const vignetteId = `${uid}-vignette`;
  const depthId = `${uid}-depth`;

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      className="pointer-events-none block h-full w-full"
    >
      <defs>
        <linearGradient id={wallShadowId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="oklch(0.06 0.02 25)" stopOpacity="0.62" />
          <stop offset="28%" stopColor="oklch(0.08 0.02 25)" stopOpacity="0.28" />
          <stop offset="72%" stopColor="oklch(0.08 0.02 25)" stopOpacity="0.06" />
          <stop offset="100%" stopColor="oklch(0.08 0.02 25)" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={sheenId} cx="52%" cy="34%" r="54%" fx="50%" fy="28%">
          <stop offset="0%" stopColor="var(--floor-sheen)" stopOpacity="0.26" />
          <stop offset="48%" stopColor="var(--floor-sheen)" stopOpacity="0.09" />
          <stop offset="100%" stopColor="var(--floor-sheen)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={depthId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="oklch(0.1 0.02 25)" stopOpacity="0.16" />
          <stop offset="45%" stopColor="oklch(0.5 0.05 40)" stopOpacity="0" />
          <stop offset="100%" stopColor="oklch(0.06 0.02 25)" stopOpacity="0.24" />
        </linearGradient>
        <radialGradient id={vignetteId} cx="50%" cy="40%" r="68%">
          <stop offset="52%" stopColor="oklch(0.06 0.02 25)" stopOpacity="0" />
          <stop offset="100%" stopColor="oklch(0.05 0.02 25)" stopOpacity="0.42" />
        </radialGradient>
      </defs>

      <rect width={W} height={H} fill="var(--room-floor)" />

      {/* Staggered mahogany planks with wood grain & perspective joints */}
      {PLANKS.map((p) => {
        const h = p.y2 - p.y1;
        const ym1 = r1(p.y1 + h * 0.27);
        const ym2 = r1(p.y1 + h * 0.56);
        const ym3 = r1(p.y1 + h * 0.8);
        const xMidL = r1((p.x1L + p.x2L) / 2);
        const xMidR = r1((p.x1R + p.x2R) / 2);
        const xCx = r1((xMidL + xMidR) / 2 + p.grainOffset * 9);
        const curve = r1(h * 0.14 * p.grainDir);
        const seamW = r1(1.1 + p.row * 0.14);
        const pegX1 = r1(p.x1L + (p.x2L - p.x1L) * 0.32 + 7);
        const pegY1 = r1(p.y1 + h * 0.32);
        const pegX2 = r1(p.x1L + (p.x2L - p.x1L) * 0.68 + 7);
        const pegY2 = r1(p.y1 + h * 0.68);

        return (
          <g key={p.key}>
            <path
              d={`M${p.x1L} ${p.y1} L${p.x1R} ${p.y1} L${p.x2R} ${p.y2} L${p.x2L} ${p.y2} Z`}
              fill={p.tone}
            />
            {/* Fine mahogany grain */}
            <path
              d={`M${p.x1L + 6} ${ym1} Q${xCx} ${r1(ym1 + curve)} ${p.x1R - 6} ${ym1}`}
              fill="none"
              stroke="var(--floor-grain-dark)"
              strokeWidth={r1(0.8 + p.row * 0.08)}
              opacity="0.34"
            />
            <path
              d={`M${xMidL + 8} ${ym2} Q${r1(xCx - p.grainOffset * 6)} ${r1(ym2 - curve * 0.9)} ${xMidR - 8} ${ym2}`}
              fill="none"
              stroke="var(--floor-grain-light)"
              strokeWidth={r1(0.75 + p.row * 0.07)}
              opacity="0.22"
            />
            <path
              d={`M${p.x2L + 10} ${ym3} Q${r1(xCx + p.grainOffset * 4)} ${r1(ym3 + curve * 0.7)} ${p.x2R - 10} ${ym3}`}
              fill="none"
              stroke="var(--floor-grain-dark)"
              strokeWidth={r1(0.7 + p.row * 0.06)}
              opacity="0.26"
            />
            {/* Perspective butt-joint seam, bevel & pegged plank ends */}
            {p.showJoint && (
              <>
                <line
                  x1={p.x1L}
                  y1={p.y1}
                  x2={p.x2L}
                  y2={p.y2}
                  stroke="var(--floor-groove)"
                  strokeWidth={seamW}
                  opacity="0.88"
                />
                <line
                  x1={r1(p.x1L + 1.5)}
                  y1={p.y1 + 1}
                  x2={r1(p.x2L + 1.5)}
                  y2={p.y2 - 1}
                  stroke="var(--floor-bevel)"
                  strokeWidth="0.7"
                  opacity="0.24"
                />
                <circle cx={pegX1} cy={pegY1} r={r1(0.85 + p.row * 0.08)} fill="var(--floor-groove)" opacity="0.38" />
                <circle cx={pegX2} cy={pegY2} r={r1(0.85 + p.row * 0.08)} fill="var(--floor-groove)" opacity="0.38" />
              </>
            )}
          </g>
        );
      })}

      {/* Tongue-and-groove horizontal seams with satin bevel highlights */}
      {ROW_TOPS.map((y1, idx) => (
        <g key={y1}>
          {idx > 0 && (
            <>
              <line
                x1={0}
                y1={y1}
                x2={W}
                y2={y1}
                stroke="var(--floor-groove)"
                strokeWidth={r1(1.1 + idx * 0.16)}
                opacity="0.9"
              />
              <line
                x1={0}
                y1={r1(y1 + 1.2 + idx * 0.08)}
                x2={W}
                y2={r1(y1 + 1.2 + idx * 0.08)}
                stroke="var(--floor-bevel)"
                strokeWidth="0.8"
                opacity="0.26"
              />
            </>
          )}
        </g>
      ))}

      {/* Satin polish sheen, baseboard contact shadow, and corner depth */}
      <rect width={W} height={H} fill={`url(#${sheenId})`} />
      <rect width={W} height={H} fill={`url(#${depthId})`} />
      <rect width={W} height={58} fill={`url(#${wallShadowId})`} />
      <rect width={W} height={H} fill={`url(#${vignetteId})`} />
    </svg>
  );
}