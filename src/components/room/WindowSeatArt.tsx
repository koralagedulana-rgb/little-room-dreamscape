import { useId } from "react";

export function WindowSeatArt() {
  const id = useId();
  return (
    <svg viewBox="0 0 180 100" className="h-full w-full overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-velvet`} x2="0" y2="1">
          <stop stopColor="var(--seat-velvet-highlight)" />
          <stop offset="1" stopColor="var(--seat-velvet)" />
        </linearGradient>
        <linearGradient id={`${id}-linen`} x2="1" y2="1">
          <stop stopColor="var(--seat-linen)" />
          <stop offset="1" stopColor="var(--seat-linen-shadow)" />
        </linearGradient>
      </defs>
      <ellipse cx="90" cy="98" rx="89" ry="3" fill="var(--seat-shadow)" opacity=".4" />
      {/* Velvet and embroidered linen pillows. */}
      <g transform="rotate(-9 29 30)">
        <rect x="12" y="9" width="34" height="35" rx="6" fill="var(--seat-forest)" stroke="var(--seat-forest-shadow)" />
        <path d="M17 15 Q29 12 41 15 M17 38 Q29 41 41 38" fill="none" stroke="var(--seat-forest-highlight)" />
        <circle cx="29" cy="27" r="1.5" fill="var(--seat-forest-shadow)" />
      </g>
      <g transform="rotate(7 48 33)">
        <rect x="35" y="21" width="27" height="24" rx="5" fill="var(--seat-linen)" stroke="var(--seat-linen-shadow)" />
        <path d="M48 39 V26 M48 35 Q40 34 42 29 Q48 29 48 35 M48 32 Q55 32 54 26 Q48 26 48 32" fill="none" stroke="var(--seat-forest)" strokeWidth=".8" />
      </g>
      <g transform="rotate(9 150 29)">
        <rect x="134" y="10" width="32" height="34" rx="6" fill="var(--seat-gold-fabric)" stroke="var(--seat-brass-shadow)" />
        <rect x="137" y="13" width="26" height="28" rx="4" fill="none" stroke="var(--seat-brass)" strokeWidth=".7" />
        <circle cx="150" cy="27" r="1.5" fill="var(--seat-brass-shadow)" />
      </g>
      <path d="M11 38 Q15 34 23 34 H157 Q165 34 169 38 L174 47 Q176 51 169 51 H11 Q4 51 6 47Z" fill={`url(#${id}-velvet)`} stroke="var(--seat-velvet-shadow)" />
      <path d="M14 37 H166 M9 48 H171" stroke="var(--seat-brass)" strokeWidth=".7" opacity=".65" />
      {[35, 70, 105, 140].map(x => <g key={x}><ellipse cx={x} cy="42" rx="3" ry="1.2" fill="var(--seat-velvet-shadow)" /><circle cx={x} cy="41.8" r=".8" fill="var(--seat-velvet-highlight)" /></g>)}
      {/* Angled walnut ledge, panelled drawers and recessed book cubby. */}
      <path d="M4 51 H176 L180 56 H0Z" fill="var(--seat-wood-top)" />
      <path d="M5 51.6 H175" stroke="var(--seat-wood-highlight)" />
      <path d="M0 56 H180 V60 H0Z" fill="var(--seat-wood)" />
      <rect x="6" y="60" width="168" height="34" fill="var(--seat-wood-shadow)" />
      <rect x="64" y="63" width="52" height="28" fill="var(--seat-cubby)" />
      {[13, 124].map(x => <g key={x}>
        <rect x={x} y="63" width="43" height="27" rx="1" fill="var(--seat-wood)" stroke="var(--seat-cubby)" />
        <rect x={x + 3} y="66" width="37" height="21" fill="none" stroke="var(--seat-wood-highlight)" strokeWidth=".7" />
        <path d={`M${x + 15} 75 q6 5 12 0`} fill="none" stroke="var(--seat-brass)" strokeWidth="1.5" />
        {[15, 27].map(dx => <circle key={dx} cx={x + dx} cy="75" r="1.2" fill="var(--seat-brass)" />)}
      </g>)}
      {["var(--seat-velvet)", "var(--seat-forest)", "var(--seat-gold-fabric)", "var(--seat-forest-shadow)"].map((fill, i) => <g key={fill}>
        <rect x={67 + i * 6} y={i % 2 ? 67 : 70} width="5" height={i % 2 ? 24 : 21} fill={fill} />
        <path d={`M${68 + i * 6} 74 h3 M${68 + i * 6} 87 h3`} stroke="var(--seat-brass)" strokeWidth=".7" />
      </g>)}
      <rect x="94" y="86" width="19" height="4" fill="var(--seat-forest)" />
      <rect x="95" y="87" width="17" height="2" fill="var(--seat-linen)" />
      <rect x="96" y="81" width="16" height="4" fill="var(--seat-velvet)" />
      <path d="M4 94 H176 V98 H4Z M7 98 H22 L19 100 H8Z M158 98 H173 L172 100 H161Z" fill="var(--seat-wood-shadow)" />
      <path d="M4 94 H176" stroke="var(--seat-wood-highlight)" strokeWidth=".7" />
      {/* A casually draped knitted throw. */}
      <path d="M122 38 Q138 35 153 39 Q158 53 157 66 L156 82 Q141 86 126 82 Q123 63 125 53Z" fill={`url(#${id}-linen)`} stroke="var(--seat-linen-shadow)" strokeWidth=".7" />
      {[131, 140, 149].map(x => <path key={x} d={`M${x} 41 q3 9 0 17 q-3 9 0 23`} fill="none" stroke="var(--seat-linen-shadow)" strokeWidth="1" opacity=".6" />)}
      {[128, 132, 136, 140, 144, 148, 152, 155].map(x => <path key={x} d={`M${x} 83 l-.5 4`} stroke="var(--seat-linen)" strokeWidth="1" strokeLinecap="round" />)}
    </svg>
  );
}