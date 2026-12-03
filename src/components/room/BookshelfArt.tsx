import { useId } from "react";

type BookSpec = [x: number, w: number, h: number, color: string, title?: boolean];
type VineLeaf = [x: number, y: number, rot: number, scale: number, tone: string];

const TOP_BOOKS: BookSpec[] = [
  [10.5, 6.8, 37, "var(--shelf-oxblood)", true],
  [17.8, 7.2, 40, "var(--shelf-emerald)", true],
  [25.5, 6.2, 34, "var(--shelf-burgundy)"],
  [32.2, 7.2, 39, "var(--shelf-plum)", true],
  [39.9, 6.4, 36, "var(--shelf-emerald)"],
];

const MID_BOOKS: BookSpec[] = [
  [10.5, 6.4, 34, "var(--shelf-plum)", true],
  [17.4, 7.0, 38, "var(--shelf-oxblood)", true],
  [24.9, 6.4, 32, "var(--shelf-emerald)"],
];

const BOT_BOOKS: BookSpec[] = [
  [69.5, 6.6, 29, "var(--shelf-oxblood)", true],
  [76.6, 6.8, 27, "var(--shelf-emerald)", true],
  [83.9, 6.4, 28, "var(--shelf-plum)"],
];

const CROWN_LEAVES: VineLeaf[] = [
  [74.5, 86, -42, 0.9, "var(--botanical-dark)"],
  [79, 83.5, -10, 0.95, "var(--botanical-green)"],
  [83.5, 85.5, 36, 0.9, "var(--botanical-dark)"],
  [76, 88.5, -24, 0.85, "var(--botanical-light)"],
  [81.5, 88, 22, 0.9, "var(--botanical-light)"],
  [79, 86.5, 4, 0.8, "var(--botanical-green)"],
];

const TRAIL_LEFT: VineLeaf[] = [
  [73.2, 93, -38, 0.82, "var(--botanical-dark)"],
  [71.0, 99.5, -22, 0.86, "var(--botanical-green)"],
  [72.6, 106, 26, 0.8, "var(--botanical-light)"],
  [70.2, 112.5, -28, 0.74, "var(--botanical-green)"],
  [71.6, 118.2, 14, 0.62, "var(--botanical-light)"],
];

const TRAIL_CENTER: VineLeaf[] = [
  [78.5, 94.5, 22, 0.86, "var(--botanical-green)"],
  [80.2, 101, 34, 0.9, "var(--botanical-light)"],
  [77.8, 108, -28, 0.84, "var(--botanical-dark)"],
  [80.6, 114.8, 28, 0.82, "var(--botanical-green)"],
  [78.2, 121.4, -22, 0.74, "var(--botanical-light)"],
  [79.6, 127.6, 12, 0.6, "var(--botanical-green)"],
];

const TRAIL_RIGHT: VineLeaf[] = [
  [84.6, 93.5, 42, 0.8, "var(--botanical-dark)"],
  [86.8, 99.8, 28, 0.82, "var(--botanical-green)"],
  [85.2, 106.5, -18, 0.76, "var(--botanical-light)"],
  [87.6, 113.2, 24, 0.68, "var(--botanical-green)"],
  [86.5, 118.6, -10, 0.56, "var(--botanical-light)"],
];

function HeartLeaf({ leaf }: { leaf: VineLeaf }) {
  const [x, y, rot, s, fill] = leaf;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M0 0 C-2.4 -1.2 -3.4 1.6 0 4.6 C3.4 1.6 2.4 -1.2 0 0Z" fill={fill} />
      <path d="M0 0.4 V3.8" stroke="var(--botanical-vein)" strokeWidth="0.35" opacity="0.65" />
      <path d="M-1 1.2 C-0.5 0.7 0 0.8 -0.2 1.8" fill="none" stroke="var(--botanical-gloss)" strokeWidth="0.3" opacity="0.45" />
    </g>
  );
}

function BookRow({ books, baseY }: { books: BookSpec[]; baseY: number }) {
  return (
    <>
      {books.map(([x, w, h, fill, title], i) => {
        const y = baseY - h;
        return (
          <g key={i}>
            <rect x={x} y={y} width={w} height={h} rx="0.4" fill={fill} />
            <rect x={x} y={y} width="1.3" height={h} fill="var(--seat-shadow)" opacity="0.36" />
            <rect x={x + w - 0.8} y={y} width="0.8" height={h} fill="var(--seat-linen)" opacity="0.1" />
            <rect x={x + 0.8} y={y - 0.6} width={w - 1.6} height="0.8" fill="var(--shelf-parchment)" opacity="0.6" />
            {[0.22, 0.46, 0.72, 0.88].map((f) => (
              <rect key={f} x={x + 0.3} y={y + h * f} width={w - 0.6} height="0.75" fill="var(--seat-brass)" opacity="0.85" />
            ))}
            {title && (
              <rect x={x + 1.2} y={y + h * 0.28} width={w - 2.4} height="4.2" rx="0.3" fill="var(--seat-brass-shadow)" stroke="var(--seat-brass)" strokeWidth="0.35" />
            )}
          </g>
        );
      })}
    </>
  );
}

export function BookshelfArt() {
  const id = useId();
  const brass = `url(#${id}-brass)`;
  const recess = `url(#${id}-recess)`;
  const pot = `url(#${id}-pot)`;
  return (
    <svg viewBox="0 0 100 160" className="h-full w-full overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-brass`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="var(--botanical-brass-light)" />
          <stop offset="0.52" stopColor="var(--botanical-brass)" />
          <stop offset="1" stopColor="var(--botanical-brass-shadow)" />
        </linearGradient>
        <linearGradient id={`${id}-recess`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="var(--shelf-recess-deep)" />
          <stop offset="0.25" stopColor="var(--shelf-recess)" />
          <stop offset="1" stopColor="var(--shelf-recess-deep)" />
        </linearGradient>
        <linearGradient id={`${id}-pot`} x1="0" y1="0" x2="1" y2="0">
          <stop stopColor="var(--shelf-terracotta-shadow)" />
          <stop offset="0.38" stopColor="var(--shelf-terracotta)" />
          <stop offset="1" stopColor="var(--shelf-terracotta-shadow)" />
        </linearGradient>
      </defs>
      {/* Floor contact shadow */}
      <ellipse cx="50" cy="160" rx="52" ry="3.2" fill="var(--seat-shadow)" opacity="0.38" />
      {/* 2.5D angled crown top plane & stepped dentil cornice */}
      <path d="M5 0 H95 L100 5.5 H0Z" fill="var(--seat-wood-top)" />
      <path d="M7 0.8 H93 L97 4.2 H3Z" fill="var(--seat-wood-highlight)" opacity="0.55" />
      <rect x="0" y="5.5" width="100" height="4.8" fill="var(--seat-wood)" />
      <rect x="0" y="5.5" width="100" height="0.8" fill="var(--seat-wood-highlight)" opacity="0.7" />
      <rect x="2" y="8" width="96" height="0.6" fill={brass} opacity="0.7" />
      <rect x="1" y="10.3" width="98" height="2" fill="var(--seat-wood-shadow)" />
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x={5 + i * 7.8} y="10.4" width="3.8" height="1.6" fill="var(--seat-wood-highlight)" opacity="0.45" />
      ))}
      {/* Walnut carcass & beadboard interior recess */}
      <rect x="2" y="12.3" width="96" height="135.7" fill="var(--seat-wood-shadow)" />
      <rect x="8" y="14" width="84" height="134" fill={recess} />
      {[16, 24, 32, 40, 48, 56, 64, 72, 80, 88].map((x) => (
        <g key={x}>
          <line x1={x} y1="14" x2={x} y2="148" stroke="var(--seat-shadow)" strokeWidth="0.65" opacity="0.55" />
          <line x1={x + 0.7} y1="14" x2={x + 0.7} y2="148" stroke="var(--seat-wood-highlight)" strokeWidth="0.35" opacity="0.12" />
        </g>
      ))}
      {/* Ambient occlusion shadows under cornice and along side cheeks */}
      <rect x="8" y="14" width="84" height="3.2" fill="var(--seat-shadow)" opacity="0.55" />
      <rect x="8" y="14" width="2.4" height="134" fill="var(--seat-shadow)" opacity="0.4" />
      <rect x="89.6" y="14" width="2.4" height="134" fill="var(--seat-shadow)" opacity="0.45" />
      {/* Fluted pilasters with antique brass capitals and base collars */}
      {[2, 92].map((px, idx) => (
        <g key={px}>
          <rect x={px} y="12.3" width="6" height="135.7" fill="var(--seat-wood)" />
          <rect x={px + (idx === 0 ? 0.8 : 4.2)} y="12.3" width="1" height="135.7" fill={idx === 0 ? "var(--seat-wood-highlight)" : "var(--seat-shadow)"} opacity="0.45" />
          <line x1={px + 2.2} y1="19" x2={px + 2.2} y2="142" stroke="var(--seat-shadow)" strokeWidth="0.6" opacity="0.55" />
          <line x1={px + 3.8} y1="19" x2={px + 3.8} y2="142" stroke="var(--seat-shadow)" strokeWidth="0.6" opacity="0.55" />
          <rect x={px + 0.4} y="13.5" width="5.2" height="3.6" rx="0.4" fill={brass} opacity="0.9" />
          <rect x={px + 0.8} y="14.5" width="4.4" height="0.7" fill="var(--seat-wood-shadow)" opacity="0.5" />
          <rect x={px + 0.4} y="143.5" width="5.2" height="2.6" rx="0.3" fill={brass} opacity="0.85" />
        </g>
      ))}
      {/* Bevelled mahogany shelf boards with brass inlay & Roman numeral plates */}
      {[
        [58, "I"],
        [103, "II"],
      ].map(([y, num]) => (
        <g key={num as string}>
          <path d={`M8 ${(y as number) - 1.5} H92 L92 ${y as number} H8Z`} fill="var(--seat-wood-top)" opacity="0.75" />
          <rect x="8" y={y as number} width="84" height="4.2" fill="var(--seat-wood)" />
          <rect x="8" y={y as number} width="84" height="0.7" fill="var(--seat-wood-highlight)" opacity="0.6" />
          <rect x="10" y={(y as number) + 2.1} width="33" height="0.5" fill={brass} opacity="0.55" />
          <rect x="57" y={(y as number) + 2.1} width="33" height="0.5" fill={brass} opacity="0.55" />
          <rect x="44.5" y={(y as number) + 0.7} width="11" height="2.8" rx="0.5" fill={brass} stroke="var(--seat-brass-shadow)" strokeWidth="0.35" />
          <text x="50" y={(y as number) + 2.8} fontSize="2.2" fontFamily="Georgia, serif" fontWeight="700" textAnchor="middle" fill="var(--seat-wood-shadow)">{num as string}</text>
          <rect x="8" y={(y as number) + 4.2} width="84" height="2.2" fill="var(--seat-shadow)" opacity="0.5" />
        </g>
      ))}
      {/* Top shelf: antiquarian tomes, leaning folio with silk ribbon, brass armillary sphere */}
      <BookRow books={TOP_BOOKS} baseY={58} />
      <g transform="rotate(14 55 58)">
        <rect x="49.5" y="25.5" width="6.8" height="32.5" rx="0.4" fill="var(--shelf-burgundy)" />
        <rect x="49.5" y="25.5" width="1.2" height="32.5" fill="var(--seat-shadow)" opacity="0.3" />
        <rect x="49.8" y="32" width="6.2" height="0.8" fill={brass} />
        <rect x="49.8" y="47" width="6.2" height="0.8" fill={brass} />
        <path d="M52.8 58 L51.4 63.5 L52.7 62.3 L54 63.6 L54 58Z" fill="var(--shelf-wax)" />
      </g>
      {/* Antique brass armillary sphere */}
      <g>
        <ellipse cx="76.5" cy="57.6" rx="7.2" ry="1.4" fill="var(--seat-wood-shadow)" stroke={brass} strokeWidth="0.5" />
        <path d="M72.2 57.2 Q76.5 53.5 80.8 57.2Z" fill={brass} />
        <rect x="75.5" y="49.8" width="2" height="5.2" fill={brass} />
        <ellipse cx="76.5" cy="52" rx="2.3" ry="0.9" fill="var(--botanical-brass-light)" />
        <path d="M66.2 42.5 A11.2 11.2 0 0 0 86.8 42.5" fill="none" stroke={brass} strokeWidth="1.2" />
        <line x1="68" y1="48" x2="85" y2="30" stroke={brass} strokeWidth="0.85" />
        <path d="M84.8 30.2 L86.6 28.4 L85.5 31.2Z" fill="var(--botanical-brass-light)" />
        <circle cx="76.5" cy="39" r="9.6" fill="none" stroke={brass} strokeWidth="1.1" />
        <ellipse cx="76.5" cy="39" rx="9.4" ry="3.2" fill="none" stroke={brass} strokeWidth="0.85" />
        <ellipse cx="76.5" cy="39" rx="3.8" ry="9.4" fill="none" stroke={brass} strokeWidth="0.8" opacity="0.9" />
        <ellipse cx="76.5" cy="39" rx="9.6" ry="2.6" fill="none" stroke="var(--botanical-brass-light)" strokeWidth="1.45" transform="rotate(-24 76.5 39)" opacity="0.9" />
        <ellipse cx="76.5" cy="39" rx="9.6" ry="2.6" fill="none" stroke="var(--seat-wood-shadow)" strokeWidth="0.45" strokeDasharray="1.2 1.4" transform="rotate(-24 76.5 39)" />
        <circle cx="76.5" cy="39" r="2.7" fill="var(--seat-brass-shadow)" stroke={brass} strokeWidth="0.55" />
        <circle cx="75.6" cy="38.1" r="0.9" fill="var(--botanical-brass-light)" opacity="0.85" />
      </g>
      {/* Bottom shelf: leather archive boxes, rolled parchment scrolls, brass bookend & encyclopedias */}
      {[
        [10.5, 125, 24.5, 23, "DOCS"],
        [38, 121, 24.5, 27, "MISC"],
      ].map(([x, y, w, h, label]) => (
        <g key={label as string}>
          <rect x={x as number} y={y as number} width={w as number} height={h as number} rx="0.9" fill="var(--seat-wood)" stroke="var(--seat-wood-shadow)" strokeWidth="0.7" />
          <rect x={(x as number) + 2.2} y={(y as number) + 2.4} width={(w as number) - 4.4} height={(h as number) - 4.8} rx="0.5" fill="none" stroke="var(--seat-wood-highlight)" strokeWidth="0.5" opacity="0.6" />
          <rect x={(x as number) + 6.2} y={(y as number) + 6.5} width="12" height="5.2" rx="0.4" fill="var(--shelf-parchment)" stroke={brass} strokeWidth="0.75" />
          <text x={(x as number) + 12.2} y={(y as number) + 10.1} fontSize="2.5" fontFamily="Georgia, serif" fontWeight="700" textAnchor="middle" fill="var(--seat-wood-shadow)">{label as string}</text>
          <path d={`M${(x as number) + 9} ${(y as number) + (h as number) - 5.5} q3.2 3 6.4 0`} fill="none" stroke={brass} strokeWidth="1.1" strokeLinecap="round" />
        </g>
      ))}
      {/* Rolled parchment manuscripts with crimson wax seal on top of left archive box */}
      <g>
        <rect x="13" y="120.5" width="18.5" height="4.2" rx="2" fill="var(--shelf-parchment)" stroke="var(--shelf-parchment-shadow)" strokeWidth="0.5" />
        <ellipse cx="14.5" cy="122.6" rx="1.2" ry="1.9" fill="var(--shelf-parchment-shadow)" />
        <rect x="15" y="117.2" width="16.5" height="3.6" rx="1.7" fill="var(--shelf-parchment)" stroke="var(--shelf-parchment-shadow)" strokeWidth="0.5" />
        <rect x="21.8" y="117" width="1.6" height="7.8" fill="var(--shelf-wax)" />
        <circle cx="22.6" cy="121.6" r="1.4" fill="var(--shelf-wax)" stroke="var(--seat-brass)" strokeWidth="0.3" />
      </g>
      {/* Ornate antique brass bookend & heavy encyclopedias */}
      <path d="M64.5 148 H69.5 V133 Q65 135 66 141 Q67 145 64.5 146Z" fill={brass} />
      <BookRow books={BOT_BOOKS} baseY={148} />
      {/* Middle shelf: books, horizontal marbled folios, miniature framed print, brass hourglass */}
      <BookRow books={MID_BOOKS} baseY={103} />
      <g>
        <rect x="34" y="97.8" width="21" height="5.2" rx="0.6" fill="var(--shelf-emerald)" />
        <rect x="35" y="99.7" width="19" height="1.2" fill="var(--shelf-parchment)" opacity="0.65" />
        <rect x="35.5" y="93" width="18.5" height="4.8" rx="0.6" fill="var(--shelf-oxblood)" />
        <rect x="36.5" y="94.8" width="16.5" height="1" fill={brass} opacity="0.7" />
        <rect x="35" y="88.5" width="19" height="4.5" rx="0.6" fill="var(--shelf-plum)" />
        <rect x="36" y="90.2" width="17" height="1" fill="var(--shelf-parchment)" opacity="0.55" />
      </g>
      {/* Miniature brass-framed landscape resting atop the folio stack */}
      <g>
        <rect x="38.5" y="71.5" width="12.5" height="17" rx="0.6" fill={brass} />
        <rect x="40" y="73" width="9.5" height="14" fill="var(--shelf-recess-deep)" />
        <path d="M40 85 Q43 79 45.5 82 T49.5 80.5 V87 H40Z" fill="var(--shelf-emerald)" />
        <circle cx="46.2" cy="76.5" r="1.5" fill="var(--shelf-parchment)" opacity="0.8" />
      </g>
      {/* Vintage brass hourglass */}
      <g>
        <rect x="57.8" y="84.5" width="8.4" height="1.4" rx="0.4" fill={brass} />
        <rect x="57.8" y="101.6" width="8.4" height="1.4" rx="0.4" fill={brass} />
        <line x1="59" y1="85.9" x2="59" y2="101.6" stroke={brass} strokeWidth="0.65" />
        <line x1="65" y1="85.9" x2="65" y2="101.6" stroke={brass} strokeWidth="0.65" />
        <path d="M59.8 86 H64.2 Q64 91.5 62 93.8 Q64 96 64.2 101.5 H59.8 Q60 96 62 93.8 Q60 91.5 59.8 86Z" fill="var(--shelf-parchment)" opacity="0.22" stroke="var(--shelf-parchment)" strokeWidth="0.4" />
        <path d="M60.5 89.2 H63.5 L62 93.2Z" fill="var(--botanical-brass-light)" opacity="0.85" />
        <path d="M60.3 101.3 Q62 97.6 63.7 101.3Z" fill="var(--botanical-brass-light)" opacity="0.9" />
      </g>
      {/* Potted trailing botanical vine in aged terracotta & brass-rimmed pot */}
      <g>
        <ellipse cx="79" cy="102.8" rx="7.6" ry="1.3" fill="var(--seat-shadow)" opacity="0.4" />
        <path d="M72.4 90.2 H85.6 L83.8 102.6 H74.2Z" fill={pot} />
        <rect x="71.6" y="88.4" width="14.8" height="2.4" rx="0.7" fill={brass} />
        <rect x="73.2" y="95.4" width="11.6" height="0.8" fill={brass} opacity="0.6" />
        <ellipse cx="79" cy="88.6" rx="6.2" ry="1.2" fill="var(--botanical-soil)" />
        {CROWN_LEAVES.map((leaf, i) => <HeartLeaf key={i} leaf={leaf} />)}
      </g>
      {/* Plinth base with bay III brass plate and bracket feet */}
      <rect x="2" y="148" width="96" height="4.2" fill="var(--seat-wood-shadow)" />
      <rect x="44.5" y="148.7" width="11" height="2.8" rx="0.5" fill={brass} stroke="var(--seat-brass-shadow)" strokeWidth="0.35" />
      <text x="50" y="150.8" fontSize="2.2" fontFamily="Georgia, serif" fontWeight="700" textAnchor="middle" fill="var(--seat-wood-shadow)">III</text>
      <rect x="0" y="152.2" width="100" height="3.2" fill="var(--seat-wood)" />
      <rect x="0" y="152.2" width="100" height="0.7" fill="var(--seat-wood-highlight)" opacity="0.55" />
      <path d="M3 155.4 H15 L12.5 160 H5.5Z" fill="var(--seat-wood-shadow)" />
      <path d="M85 155.4 H97 L94.5 160 H87.5Z" fill="var(--seat-wood-shadow)" />
      {/* Cascading botanical vine tendrils draping over the middle shelf edge */}
      <g className="botanical-sway" style={{ transformOrigin: "79px 89px" }}>
        <path d="M74.5 89.5 Q71 99 71.8 109 T71.5 120" fill="none" stroke="var(--botanical-stem)" strokeWidth="0.7" />
        <path d="M79 89.5 Q81 101 78.6 112 T79.6 130" fill="none" stroke="var(--botanical-stem)" strokeWidth="0.8" />
        <path d="M83.5 89.5 Q87.5 98 86 108 T86.8 120" fill="none" stroke="var(--botanical-stem)" strokeWidth="0.7" />
        {TRAIL_LEFT.map((leaf, i) => <HeartLeaf key={`l${i}`} leaf={leaf} />)}
        {TRAIL_CENTER.map((leaf, i) => <HeartLeaf key={`c${i}`} leaf={leaf} />)}
        {TRAIL_RIGHT.map((leaf, i) => <HeartLeaf key={`r${i}`} leaf={leaf} />)}
      </g>
    </svg>
  );
}